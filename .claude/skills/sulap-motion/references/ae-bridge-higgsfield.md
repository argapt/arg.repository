# After Effects via bridge Higgsfield — merakit kartun panggung langsung di AE

Baca dokumen ini bila user sudah membuka proyek After Effects, bridge Higgsfield (MCP `ae_*`)
tersambung, dan user meminta explainer dibangun **langsung di dalam AE**. Patokan angka dari satu
build explainer kartun panggung (VO 103 detik, 10 panggung, 20 karakter bersendi, 96 aset PNG):
sekitar 67 menit dari comp master hingga contact sheet terakhir, sekitar 100 panggilan tool AE, 0
kredit Higgsfield. Aturan gaya tetap mengacu pada `kartun-panggung.md`; dokumen ini hanya membahas
CARA merakitnya melalui bridge.

## Kemampuan dan keterbatasan bridge

| Bisa | Tidak bisa (beserta solusinya) |
|---|---|
| `ae_build_scene_from_lottie` membuat comp + precomp + layer shape sederhana dalam sekali jalan | Lottie berukuran besar (>~60 KB) — pecah: Lottie hanya untuk **kerangka**, isinya lewat op atomik |
| `ae_batch` menjalankan puluhan op (`add_shape_layer`, `add_null_layer`, `import_image`, `modify_layer`, `set_keyframes`, `set_expression`) dalam satu panggilan | `apply_gradient`, `get_layer_info`, `export_frame` di dalam batch → seluruh batch gagal; panggil secara terpisah |
| `add_shape_layer` rectangle (dengan `roundness`) dan ellipse, warna `{r,g,b}` 0–1 | Path/poligon/bintang, stroke, gradient pada shape → gambar sebagai SVG di luar AE, render ke PNG, lalu impor |
| `ae_import_image` PNG/JPG/WAV (WAV memunculkan peringatan "hidden property" yang tidak berbahaya) | SVG ("invalid file type"); file di folder sementara/virtual milik aplikasi agent sering tak terlihat oleh AE → salin aset ke folder biasa dulu (misalnya `C:/aset-ae/`) |
| `ae_apply_gradient` Gradient Ramp 2 stop / 4-Color pada shape statis (langit) | Gradient di layer yang berkeyframe; gradient di dalam batch |
| `set_expression` pada Position/Scale/Rotation/Opacity/Anchor | Expression pada properti efek atau path; `ae_reorder_layers` selalu "layer not found" → **urutan tumpukan = urutan pembuatan**, jadi buat dari belakang ke depan |
| `ae_export_contact_sheet` (5–8 titik waktu) dan `ae_export_frame` → URL r2.dev | Membuka URL r2.dev dari Indonesia (diblokir) → relay: `media_import_url(url)` di MCP Higgsfield → `curl https://d2ol7oe51mr4n9.cloudfront.net/<user>/<media_id>.png` → Read. Relay terkadang gagal ("Something went wrong"); ekspor ulang, URL baru biasanya berhasil |
| `ae_get_layer_info`, `ae_list_layers`, `ae_list_compositions` untuk memverifikasi angka | Menyimpan proyek, merender, menghapus comp. User harus menekan **Ctrl+S**; MP4 dibuat lewat Render Queue atau `aerender.exe` |

Jebakan bridge yang paling sering muncul:

1. **Null baru selalu lahir di (960,540).** Kalau `add_null_layer` langsung dijadikan parent → semua
   anak yang belum berkeyframe meloncat −960,−540. Segera jalankan `modify_layer` anchorPoint `[0,0]`
   + position `[0,0]` pada null tersebut SEBELUM parenting apa pun.
2. **Parenting ke CAM yang sudah berkeyframe** ikut "membakar" transform CAM ke anaknya: posisi
   ikut bergeser, skala ikut mengecil. Setelah di-parent, atur ulang position/scale anak secara
   eksplisit (atau parent dulu, baru animasikan CAM belakangan).
3. **Keyframe pada layer yang punya parent memakai ruang induk.** Mata di dalam kepala bukan
   `[932,472]` (koordinat comp) melainkan `[-28,-2]` (relatif terhadap pusat kepala). Salah ruang =
   bagian wajah terlempar keluar frame.
4. **Batch yang sukses sebagian.** Bila satu op gagal dengan `stopOnError:false`, op lainnya tetap
   dijalankan; periksa `results[i].ok` satu per satu, jangan mengulang seluruh batch.
5. **Lottie: posisi anak ditulis dalam ruang comp**, bukan relatif terhadap induk; converter juga
   membuat comp ganda bila namanya sama dan membuang gradient/gambar/mask/expression. `ip/op/st`
   pada layer precomp diterjemahkan dengan benar — manfaatkan itu untuk timing master.
6. **Contact sheet di dalam precomp yang di-zoom oleh master tampak buram** → kamera jangan
   ditaruh di layer precomp master, melainkan null `CAM` di dalam setiap panggung.

## Arsitektur yang sudah terbukti

```
# <judul>                     comp master 1920×1080 30fps, durasi = VO
├─ VO (wav)                   detik 0
└─ > P01 … > P10              layer precomp, ip/op dari jeda VO, st = ip (lokal mulai 0)
     ### P01 <nama panggung>  precomp, durasi = segmen + 0,6 dtk (P04 +8 dtk bila dipakai ulang sebagai penutup)
     ├─ langit                rect seukuran comp dari Lottie → ae_apply_gradient
     ├─ CAM                   null, anchor [0,0] pos [0,0]; SEMUA layer dunia di-parent ke sini
     ├─ bukit, tanah, …       PNG 2× dari SVG, scale 50, anchor dari manifest, pos = pivot comp
     ├─ <tokoh> ROOT + 29 bagian   shape asli AE (lihat rig)
     └─ lapisan gelap/pagi/api  PNG/rect overlay, dibuat TERAKHIR (paling atas), opacity berkeyframe
```

**Kamera = null CAM.** Untuk menyorot titik (x,y) pada zoom z:
`CAM.Position = [960 − x·z, 540 − y·z]`, `CAM.Scale = [100z, 100z]`. Pakai keyframe dengan
`influence` 50–75 untuk ease. Zoom tidak boleh < 1,08 (Hukum 1 kartun panggung).

**Comp dipakai ulang sebagai panggung lain** (penutup memakai panggung api unggun): tambahkan layer
precomp kedua di master dengan `st` = ip − waktu_lokal_mulai; animasi bagian penutup diletakkan di
waktu lokal itu (contoh: detik 13), dipisahkan dari adegan pertama dengan keyframe hold ganda
(12,93 → 12,967) agar tidak terjadi interpolasi antar adegan.

**Aksen geser 96 px** (cukup sekali, saat pergantian zaman): keyframe Position layer precomp di master
— P08 960→864 (0,3 dtk, influence 70→10), P09 1056→960 (0,4 dtk, influence 10→80); tambahkan Scale
100→111 dan 111→100 di waktu yang sama supaya tepi comp tidak terbuka.

## Tahapan kerja

0. Rundown per panggung dikunci pada jeda VO (`vo-pauses.html` atau `ffmpeg silencedetect`), plus
   daftar kamera per panggung `(t, x, y, z)`. Style brief kartun panggung tetap wajib.
1. **Kerangka lewat satu Lottie kecil**: comp master + setiap precomp yang hanya berisi layer
   `langit`, layer precomp di master dengan `ip/op/st`. Impor WAV VO ke master.
2. **Aset ilustrasi dari kode** (`scripts/ae/bridge/aset-svg.py`): setiap aset = satu fungsi
   penggambar (rect/ellipse/path halus) di koordinat lokal dengan pivot yang sudah ditentukan;
   skrip menulis SVG + `manifest.json` berisi `png, pos, anchor(px 2×), scale 50`. Render semuanya
   dengan `node scripts/ae/bridge/svg2png.cjs <folder>` (puppeteer, PNG transparan seukuran SVG 2×).
   Gambar hanya yang masuk zona kamera: bagian di luar zoom ≥1,08 tidak perlu digambar.
3. **Satu `ae_batch` per panggung**, berurutan dari belakang → depan:
   `add_null_layer CAM` → `modify_layer` CAM anchor/pos 0 → `import_image` + `modify_layer` (anchor,
   position, scale 50, opacity awal) untuk tiap aset → `modify_layer parentLayerName:"CAM"` untuk
   semuanya → `set_keyframes` kamera & aset → `set_expression` gerak idle.
   `ae_apply_gradient` untuk langit dipanggil terpisah SEBELUM batch.
4. **Karakter**: `python scripts/ae/bridge/rig-tokoh.py "<comp>" <prefix> <x> <gy> <skala> [varian]`
   mencetak sekitar 90 op; tambahkan `modify_layer <prefix> ROOT parentLayerName CAM` lalu atur ulang
   position/scale ROOT (jebakan 2). Kirim sebagai satu `ae_batch` per karakter (sekitar 15 KB).
   Setelah rig jadi, batch kedua berisi pose/aksi + expression idle.
5. **Verifikasi setiap panggung** dengan `ae_export_contact_sheet` di 5–8 waktu penting → relay →
   periksa. Yang dicek: rig utuh (sendi tidak terlepas), latar tidak bergeser (jebakan 1–2), overlay
   berada di atas, ≥10 benda bergerak. Terakhir, contact sheet **master** pada satu waktu per
   panggung + waktu transisi.
6. **Penyerahan**: minta user menekan Ctrl+S (bridge tidak bisa menyimpan), hapus comp uji coba,
   render lewat Render Queue atau
   `"C:/Program Files/Adobe/Adobe After Effects 2026/Support Files/aerender.exe" -project … -comp "# …" -output ….mp4`.
   Sebutkan kompromi yang masih tersisa (misalnya urutan layer yang tidak bisa disusun ulang).

## Rig karakter native (`rig-tokoh.py`)

Pola yang terbukti: **buat shape di posisi comp → `modify_layer` anchor = titik sendi (koordinat
layer, relatif pusat bentuk) + position = titik sendi (koordinat comp) → parent**. Parenting yang
"meloncat" tetap menjaga tampilan, dan Rotation berputar tepat di sendinya.

```
<p> ROOT (null, pelvis = gy − 214s, anchor [50,50])
├─ paha-L/R (anchor [0,−52s], sendi pinggul ±24s) → betis (lutut gy−112s) → kaki (mata kaki gy−16s)
└─ torso (anchor [0,76s], sendi pelvis)
   ├─ lengan-L/R (bahu ±52s, gy−340s) → lenganbawah (siku gy−262s) → tangan (pergelangan gy−190s)
   ├─ tunik-rumbai, leher
   └─ kepala (anchor [0,72s], leher gy−398s)
      └─ telinga, rambut-1..5, janggut (varian utama/anggota3), mata-L/R, alis-L/R, hidung, mulut
```

Urutan pembuatan = urutan tumpukan: kaki belakang (R) → lengan belakang (R) → torso → kepala + wajah →
lengan depan (L). Skala 0,75 (jauh), 0,85–0,9 (panggung normal), 1,15–1,4 (close-up). Varian
kulit/tunik/rambut ada di `VAR`; jangan menambah varian yang memakai nama merek/tokoh nyata.

Angka ekspresi/aksi yang digunakan (seluruhnya deterministik dari `time`):

| Gerakan | Expression / keyframe |
|---|---|
| Bernapas | torso Scale `[value[0], value[1]*(1+Math.sin(time*2.4)*0.015)]` (fase berbeda per tokoh) |
| Berkedip | mata Scale `var c=(time+0.4)%3.3; c<0.12?[value[0],value[1]*0.1]:value` |
| Berjalan (digate) | paha `value ± sin((time−t0)*11)*24`, betis `max(0, ±sin(…−1))*20`, lengan berlawanan `*18`, ROOT y `−abs(sin)*6` — hanya di dalam `t0<time<t1` |
| Melompat | ROOT Position 3× (0,25 dtk turun-naik 55 px), paha `−abs(sin(π·2t))*25`, betis `+35` |
| Melempar melengkung | lengan Rotation 0 → −20 (ancang-ancang) → 110 (lepas, influence 30) → 0; benda: 3 keyframe Position (tangan → puncak → tangan penerima) + Rotation 540–720 |
| Melambai | lengan Rotation −150 ↔ −120 setiap 0,3 dtk |
| Memeluk/cemas | lengan-R −35, lenganbawah-R −60, lengan-L −70, lenganbawah-L −40; alis ±15; mulut Scale `[70,60]` |
| Kaget/senang | mulut Scale `[130,260]` dalam 0,03 dtk; mata Position bergeser ±10 di ruang kepala |
| Tidur | ROOT Rotation −90 (cut, hold ganda), mata Scale `[110,12]`, napas 1,6 Hz amplitudo 0,03 |
| Api | lidah api Scale `1+sin(time*13..21)*0.07..0.18`, Rotation `sin(time*8..10)*4..5`; cahaya api PNG opacity 30, Scale bernapas 3 % |
| Lalat/bintang/semak | Position `sin/cos` amplitudo 30–80 px; bintang Opacity `value*(0.85+sin(time*2.3)*0.15)`; semak Rotation `sin(time*1.7)*2` |

## Kompromi pada build ini (sampaikan ke user sejak awal)

- Urutan layer mengikuti urutan pembuatan; benda yang harus melintas DI DEPAN tokoh wajib dibuat
  setelah tokoh, atau dibuat ulang.
- Aset ilustrasi berupa PNG raster; mengubah warna/bentuk = mengedit skrip SVG, render ulang, lalu
  ganti footage. Karakter tetap vektor dan bisa diedit sepenuhnya di AE.
- Tanpa motion blur, tanpa efek selain Gradient Ramp; blur/glow bisa ditambahkan user di AE.
- Setiap karakter = sekitar 15 KB teks perintah yang harus ditulis lengkap (bridge tidak membaca
  file op); 20 karakter ≈ 300 KB. Inilah penyumbang waktu terbesar, bukan latensi bridge (rata-rata
  `ae_batch` 6,5 dtk, contact sheet 12 dtk, relay 7 dtk).

## Daftar periksa bridge

- [ ] CAM: anchor `[0,0]`, position `[0,0]` sebelum punya anak; kamera hanya di CAM, layer precomp
      master diam (kecuali aksen geser 96 px)
- [ ] Semua layer dunia ber-parent ke CAM; setelah di-parent, posisi/skala aset dicek lewat
      `ae_get_layer_info` (tanah harus `[0,0]`, scale `[50,50]`)
- [ ] Urutan pembuatan: langit → latar jauh → tanah → properti → tokoh → benda yang dilempar →
      overlay cahaya/malam
- [ ] Keyframe bagian tubuh di ruang induk; hold ganda (Δ1 frame) untuk cut di dalam panggung yang
      dipakai ulang
- [ ] Contact sheet setiap panggung diperiksa langsung (via relay bila r2 diblokir), lalu contact
      sheet master satu waktu per panggung
- [ ] `apply_gradient` / `get_layer_info` / `export_*` tidak pernah dimasukkan ke `ae_batch`
- [ ] Pesan penutup: Ctrl+S, hapus comp uji, perintah `aerender`, daftar kompromi
