---
name: kota-kecil
description: Aturan kerja membuat video cerita versi littlecity ("Kota Kecil") — lingkungan kota dan warga digambar oleh mesin littlecity.io (kartun gambar tangan, three.js, MIT), di atas skill sulap-motion — horor/misteri dengan plot twist, voice over bahasa Inggris, takarir satu kata, tokoh utama Rowan dan semua cerita dari sudut pandang Rowan, aturan mulut hanya bergerak saat dialog, kamera berjangkar distrik, dan aturan render cepat versi littlecity. Pakai setiap kali user meminta video "kota kecil", "versi littlecity", kota gambar tangan, video dengan bahan littlecity, atau melanjutkan proyek di folder kota-kecil/, walaupun kata "skill" tidak disebut. Untuk kota balok ala Roblox ("di kota ini") pakai skill di-kota-ini.
---

# Kota Kecil (versi littlecity) — aturan kerja

Skill ini melengkapi `sulap-motion` (muat skill itu juga: kontrak `window.OPENER`, `AUDIO_PLAN`, `snap.mjs`, `render_mp4.py`).
Ini adaptasi aturan `di-kota-ini` untuk mesin littlecity, ditambah aturan khusus versi ini. **Skill `di-kota-ini` tidak diubah**
dan tetap dipakai untuk versi kota balok. Beberapa berkas dari skill itu dipakai bersama (**hanya dibaca**): musik latar dan `ucapan.py`.

Mesin, API, dan proyek contoh ada di `kota-kecil/` (baca `kota-kecil/README.md` untuk API `KOTA.buatKota`).
**Mulai proyek baru dengan menyalin `kota-kecil/uji-kamera/` ke `kota-kecil/<judul-proyek>/`, lalu mengganti adegan, bukan dari nol.**

## 1. Alur kerja (setiap cerita)
1. **Tawarkan 3 ide** dari sudut pandang Rowan (hook, apa yang Rowan lihat atau temukan, plot twist satu kalimat), masing-masing
   dengan **watak kota** yang cocok (bagian 3). User memilih satu.
2. **Pilih kota**: seed + watak. Buat peta tampak atas dan cari tempat-tempat adegan (bagian 4). Catat di kepala `vo-script.md`.
3. **Tulis naskah VO** (bagian 5), tabel 10 adegan di `vo-script.md`: adegan, tempat (distrik), waktu hari, naskah.
4. **Buat suara** dengan ElevenLabs (bagian 5). Waktu per kata dari hasil poll `creative_get_flow_run_status`, simpan `assets/audio/voN.json`.
5. **Rakit `index.html`** dari proyek contoh: konstanta waktu dari durasi VO, tabel `BIDIKAN` berjangkar distrik, `jadwalWaktu`, takarir, `AUDIO_PLAN`.
6. **Cek visual dengan `snap.mjs`** dari dalam folder proyek: awal, tengah, dan akhir setiap bidikan, lalu lembar kontak, dinilai dengan mata.
7. **Render sesuai daftar periksa** (bagian 9), kirim MP4 ke user lewat SendUserFile, commit dan push sumbernya.

## 2. Rowan, tokoh utama
- Satu tokoh tetap di semua cerita. **Setiap cerita dari sudut pandang Rowan**: Rowan narator (VO orang pertama "I/my") sekaligus tokoh di layar.
  Rowan yang menemukan keanehan dan menyadari twist; penonton hanya tahu apa yang Rowan tahu.
- Ciri tetap (sama dengan versi kota balok, dibentuk dengan gaya figur littlecity: kepala bulat, garis tinta):
  rambut oranye `#ee7413` berponi lancip sampai alis, jumper hijau `#2f8a4a` berhoodie dengan resleting atas terbuka dan kaos putih `#f6f5f0`,
  celana cokelat `#7a4a24`. Jangan diubah antarcerita.
- Kamera sering memakai sudut Rowan: POV (mata Rowan), dari balik bahu, reaksi wajah.
- **Sampai Rowan versi littlecity tersedia** (sutradara tokoh belum ada): Rowan hadir lewat POV dan VO saja. Beri tahu user sebelum
  memulai cerita yang membutuhkan Rowan terlihat di layar.

## 3. Kota
- Kota dibuat dengan `KOTA.buatKota({seed, kota:'tumbuh', watak})`. Watak: `harbour` (pelabuhan), `marble` (kota marmer), `castle` (kastil),
  `market` (pasar), `river` (sungai), `farming` (desa ladang), `hill` (bukit), `gardens` (taman). Pilih yang mendukung cerita
  (misteri pelabuhan → harbour, desa terpencil → farming, kota tua → castle atau hill).
- **Catat seed dan watak di `vo-script.md`.** Kota yang sama hanya terbentuk dari pasangan yang sama, dan offset kamera tidak boleh
  dipindah ke kota lain tanpa dicek ulang.
- Untuk adegan yang butuh tempat tertentu (satu rumah di ujung jalan, menara sepi), susun kota sendiri: `kota: b => {...}`
  (API pembangun littlecity: `b.house`, `b.tower`, `b.plaza`, `b.path`, `b.put('tree',…)`), dengan `medan: 'flat'` atau `'generated'`.
- `KOTA_.distrik` memberi nama tempat (`alun-alun`, `great-market`, `housing0`, `chapel`, `harbour`, `riverside`, …) sebagai jangkar bidikan.
- littlecity tidak punya ruang dalam rumah. Adegan "di dalam rumah" diambil dari luar jendela, dari pintu, atau diganti layar hitam + suara.

## 4. Kamera dan bidikan
- Format `BIDIKAN`: `{t, waktu, jangkar, k:[P0, P1, L0, L1, fov]}`. P = posisi mata, L = titik yang dilihat, **relatif ke jangkar distrik**.
  Gerak P0→P1 dan L0→L1 memakai ease in-out. Semua dari `tl.time()`.
- Satuan dunia: 1 = satu kolom grid (peta 48×48). y dari tanah jangkar (tanah level 1 = y 0,8).
  **Mata orang ±1,1 di atas tanah**; sudut rendah 0,7–0,8; udara 9–16.
- Konvensi littlecity: yaw 0 menghadap −z (utara), 90 menghadap −x; pada yaw 0, **x besar tampak di kanan**. Pitch positif = mendongak.
  Fungsi `mata()` di proyek contoh menghitungnya dari P dan L.
- fov 50–60 untuk 9:16 (udara 50, jalan 52, sudut rendah 56–60). Di atas 65 bangunan dekat melengkung. 9:16 sempit: mundurkan kamera
  daripada menaikkan fov.
- **Kamera tidak boleh berada di dalam atau menempel pada benda.** Mesin tidak mencegahnya: tembok, pohon, tugu, dan tenda pasar
  mudah menutup seluruh layar.
- Gerak kamera pelan: dolly paling jauh ±2 kolom per bidikan pendek. Gerak cepat di dekat bangunan membuat gambar tinta terlihat goyang.
- Hindari kamera dari belakang kepala tokoh; arahkan dari depan. Dalam satu bingkai dekat 9:16 maksimal 2–3 tokoh.

**Cara memilih sudut (wajib sebelum menulis BIDIKAN):**
1. **Peta tampak atas**: bidikan sementara `k:[[0,27.7,.01],[0,27.7,.01],[0,0,0],[0,0,0],60]` di jangkar, snap satu frame, beri garis grid
   (pusat gambar = jangkar + 0,5; ±62 px per kolom pada 1080×1920; atas layar = −z, kanan = +x).
2. Tandai ruang terbuka: alun-alun, lapangan pasar, jalan lebar, dermaga, padang. Kamera setinggi mata hanya boleh berdiri di sana.
3. Uji beberapa kandidat sekaligus (satu kandidat per detik di halaman sementara di scratchpad), buat lembar kontak, pilih.
4. Snap setiap bidikan di awal, tengah, dan akhir: benda depan bisa masuk bingkai di tengah gerakan.

## 5. Aturan VO
- Bahasa Inggris, ±60 detik (±150 kata, ±800 karakter), 10 adegan. **Satu paragraf = satu klip = satu adegan** (`assets/audio/vo1.mp3` … `vo10.mp3`).
- Suara default: **Town Story Narrator** (`PIQKGLU4IzkvudZ9Jh44`, pria agak nasal), model `eleven_v4`, `generations_count` 1.
  Jangan mengkloning suara kreator lain.
- Narator selalu Rowan (orang pertama: "I", "my", "me"). Nada tenang, datar, bercerita; kejutan di adegan 8–10.
  Struktur: aturan kota, ketenangan palsu, tanda aneh, bukti, twist, ancaman penutup.
- **Dialog dalam tanda kutip lurus `"..."`, dan pembicara disebut di kalimat yang sama sebelum kutipan**: `I said, "..."` (Rowan)
  atau `he said, "..."` / `the baker said, "..."` (tokoh lain). Tag paksa: `{rowan}"..."` atau `{lain}"..."`.
- Angka ditulis seperti diucapkan (Forty-eight), supaya waktu per kata cocok dengan takarir.
- Hasil URL ElevenLabs kedaluwarsa ±2 jam: unduh segera. Poll `creative_get_flow_run_status` sesuai `poll_after_seconds`.
- Efek suara lewat node sfx (`creative_add_flow_node`, `duration_seconds`) lalu `creative_run_flow_nodes`. Pangkas awal sunyi, atur level.
  Kredit terbatas: hemat, jangan mengulang generasi.
- Tulis naskah dengan sadar bahan: kota littlecity punya warga yang lalu-lalang, burung, asap cerobong, perahu, lampu jendela malam, bulan,
  dan bintang. Pakai itu sebagai "bukti" visual cerita (jendela yang padam, alun-alun yang mendadak kosong, perahu yang tak pulang).

## 6. Aturan mulut (berlaku untuk SEMUA tokoh)
- Narasi VO **tidak** menggerakkan mulut. Mulut bergerak hanya saat dialog dalam kutipan diucapkan.
- Jendela waktunya dibuat dengan `.claude/skills/di-kota-ini/karakter/alat/ucapan.py` (naskah.tsv + waktu per kata + daftar awal klip),
  hasilnya `const UCAP=[...]` ditempel sebelum kode tokoh. Tanpa dialog, `UCAP` kosong. Tinjau peringatan "hanya N/M kata cocok".
- Warga littlecity berwajah polos. **Sampai tokoh bermulut tersedia**: jangan ambil close-up wajah saat dialog. Ambil dialog dari jauh,
  dari belakang pembicara, atau dari POV Rowan, dan jangan jadikan wajah warga sebagai momen emosi.

## 7. Waktu hari, cuaca, dan suasana
- Waktu hari per bidikan lewat kolom `waktu` (`day`, `dusk`, `night`, `dawn`, atau fase 0..1) yang dialirkan ke `jadwalWaktu`.
  **Pergantian terjadi seketika**: letakkan di batas bidikan atau di balik layar hitam `#hitam`.
- Lampu jendela, lampu jalan, bintang, dan bulan dinyalakan mesin sendiri saat malam. Malam (biru gelap, jendela kuning) adalah
  bahan utama suasana horor; senja (kertas krem-oranye) untuk ketenangan palsu.
- Musim dan cuaca (`musim`, `cuaca`: clear, cloudy, rain, storm, fog, wind, snow) berlaku untuk seluruh video. Sebelum memakai kabut,
  hujan, atau salju: snap dulu dengan kamera mata dan ukur waktu render 48 frame.
- **Gaya gambar littlecity tidak diubah** (tanpa shader atau filter warna tambahan). Seram dibangun dari waktu hari, sudut kamera,
  layar hitam, musik, efek suara, dan naskah.

## 8. Takarir dan tampilan
- Teks di layar: **satu kata mengikuti VO**, waktu dari data per kata. Buang `[tag]` audio, kosongkan takarir di akhir tiap klip.
- Angka dan kata kunci boleh dipetakan (`PETA`), misalnya Forty-eight → 48.
- HUD atau tulisan efek (misalnya "TOK" kuning, hitungan "-1" merah) bila cerita membutuhkannya.
- **Kredit wajib**: teks kecil "town: littlecity.io" di pojok bawah (`#kredit` di proyek contoh), dan sebut littlecity.io di deskripsi unggahan.
  Jangan memakai nama, logo, atau musik littlecity sebagai merek video.
- Default 9:16 (`?r=169` untuk 16:9, bidikan wajib dicek ulang dengan snap).

## 9. Render — DAFTAR PERIKSA WAJIB
Sebelum render penuh, kerjakan setiap butir berikut (rincian di `aturan-render-cepat.md`). **Jika ada butir yang tidak bisa dijalankan,
BERHENTI dan minta persetujuan user dulu. Jangan memutuskan sendiri untuk melewatinya, dan sebutkan di laporan butir mana yang terpenuhi.**
- [ ] Aturan 1, **skala `--escala 0.5`**: di bawah rasio piksel 1,5 littlecity otomatis memakai super-sampling 2×, jadi 0,5 × 2 = tepat
  1080×1920 dengan tepi halus. (`0.667` menggambar 1,33× dan lebih lambat.) Halaman harus membaca `?rs=` (sudah ada di proyek contoh).
- [ ] Aturan 2, 24 fps (`--fps 24`, kecuali TikTok/Reels diminta 30).
- [ ] Aturan 3, kota secukupnya: kota susunan sendiri hanya sebesar yang terlihat. Kota generator tidak dipangkas (chunk di luar pandangan sudah dibuang mesin).
- [ ] Aturan 4, frame diam dipakai ulang untuk layar hitam penuh dan kartu judul.
- [ ] Musik latar (bagian 10) terpasang di `AUDIO_PLAN.music`.
- [ ] Waktu render dicatat di `kota-kecil/waktu-render.md` dan dibandingkan dengan baris sebelumnya.
- [ ] Aturan 5, render paralel: HANYA bila lolos uji 48 frame di mesin ber-GPU. Di container 4 inti tanpa GPU jangan dipakai; laporkan alasannya.
- Mode draf (bukan hasil akhir): `?ss=1` (garis bergerigi) atau `?tinta=half` (garis kabur) untuk uji gerak cepat.
- Perubahan audio saja: `--padu-ulang` (tanpa render frame). Render lama dijalankan di latar belakang; segmen `.render-*/` bisa dilanjutkan.
- Peringatan efek menutup VO (selisih < 6 dB): turunkan `vol` efek di AUDIO_PLAN, remix dengan `--padu-ulang`.
- Setelah selesai: cek jumlah frame, durasi = `DURATION`, 1080×1920, track audio, tanpa peringatan, kredit terlihat; kirim lewat SendUserFile.
- Patokan (container 4 inti tanpa GPU, `--escala 0.5`): ±0,57 dtk/frame, jadi video 60 detik ±14 menit. Mac dengan GPU jauh lebih cepat:
  sambungkan lewat Remote Control bila user mau.

## 10. Musik latar
- Setiap video memakai musik latar yang sama dengan seri: `.claude/skills/di-kota-ini/musik/musik-latar.mp3` (182 dtk, file dari user).
  **Salin** ke `assets/audio/musik-latar.mp3` proyek (jangan dipindah dari skill di-kota-ini).
- `AUDIO_PLAN.music = {src:'assets/audio/musik-latar.mp3', vol:.13, loop:false, pudar:2}`; lebih dari 182 dtk pakai `loop:true`.
- Jangan mengunduh musik dari YouTube; user yang menyediakan file.
- Contoh volume efek yang lolos di samping VO: cetak .15, sting .1–.15, massa .2, pintu .3, gemuruh .25.

## 11. Determinisme dan mesin
- Hidup kota (warga, burung, asap, perahu) disimulasikan hanya oleh `KOTA_.seek(t)`: langkah tetap 1/24 dtk dari awal, ditambah
  **pemanasan 20 dtk** supaya warga sudah keluar rumah di detik 0. Jangan memanggil simulasi di luar `seek`.
- Tidak ada `Math.random()` atau jam di halaman; semua yang bergerak dihitung dari `t`.
- Mesin: `kota-kecil/mesin/kota-kecil.js` (littlecity pada commit terkunci + `entri/littlecity.patch`). **Jangan mengedit bundle langsung**:
  ubah `mesin/entri/*`, jalankan `bash kota-kecil/mesin/siapkan.sh`, cek tipe (`npx tsc --noEmit -p kota-video/tsconfig.json` di `.littlecity`),
  lalu commit bundle barunya. Pakai nama `KOTA_` untuk objek kota di halaman (`KOTA` milik bundle).

## 12. Struktur proyek dan penutup
```
kota-kecil/
  mesin/                 bundle + entri + siapkan.sh (bersama untuk semua proyek)
  <judul-proyek>/
    index.html           salinan uji-kamera, memuat ../mesin/kota-kecil.js
    vo-script.md         seed, watak, tabel 10 adegan (tempat, waktu hari, naskah)
    assets/audio/        vo1..vo10.mp3, voN.json, efek, musik-latar.mp3
  waktu-render.md        catatan waktu render semua proyek versi littlecity
```
- **JANGAN push video hasil render (`*.mp4`).** Kirim lewat SendUserFile. Jangan `git add -f` MP4.
- Commit dan push sumber (index.html, vo-script.md, aset audio) di branch kerja. Hasil uji sementara berawalan `uji-`.
- **Jangan memutuskan sendiri**: kalau aturan di skill ini atau aturan user tidak bisa dijalankan, tanya user dulu sebelum menyimpang.
- Setelah mengubah skill ini, salin ke `~/.claude/skills/kota-kecil` supaya sesi lain memakai versi terbaru.
  Jangan mengubah skill `di-kota-ini` dari pekerjaan versi littlecity.
