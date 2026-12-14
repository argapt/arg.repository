---
name: di-kota-ini
description: Aturan kerja membuat video cerita bergaya 11 "Di kota ini" (In this town, kota balok 3D ala Roblox) di atas skill sulap-motion — horor/misteri dengan plot twist, voice over bahasa Inggris, takarir satu kata, tokoh utama bernama Rowan (rambut oranye berponi lancip, jaket jumper hijau berhoodie, celana cokelat) dan semua cerita dari sudut pandang Rowan, aturan mulut hanya bergerak saat dialog, dan aturan render cepat. Pakai setiap kali user meminta video "di kota ini", "in this town", cerita kota balok/Roblox, atau menyebut Rowan, tokoh utama, narator kota balok, atau serial horor kota ini, walaupun kata "skill" tidak disebut.
---

# Di kota ini (gaya 11) — aturan kerja

Skill ini melengkapi `sulap-motion` (muat skill itu juga: kontrak `window.OPENER`, `AUDIO_PLAN`, render, snap).
Proyek contoh yang sudah jadi dan teruji: `the-night-watchman/` (index.html, vo-script.md, assets/audio). **Mulai proyek baru dengan menyalin
`the-night-watchman/index.html` lalu mengganti adegan, bukan dari nol.**

## 1. Alur kerja
1. **Tawarkan 3 ide** dari sudut pandang Rowan (hook, apa yang Rowan lihat atau temukan, plot twist satu kalimat). User memilih satu.
2. **Tulis naskah VO** (bagian 3), tabel 10 adegan di `vo-script.md`: adegan, cahaya, naskah.
3. **Buat suara** dengan ElevenLabs (bagian 3), lalu transkripsi tiap klip dengan Scribe untuk waktu per kata.
4. **Rakit `index.html`** dari proyek contoh: konstanta waktu dari durasi VO, tabel kamera `BIDIKAN`, takarir, HUD, `AUDIO_PLAN`.
5. **Cek visual dengan `snap.mjs`** (dari dalam folder proyek) sebelum render penuh. Susun lembar kontak dan nilai dengan mata.
6. **Render sesuai aturan render cepat** (bagian 6), kirim MP4 ke user, commit dan push.

## 2. Rowan, tokoh utama
Satu tokoh tetap di semua cerita. **Setiap cerita dari sudut pandang Rowan**: Rowan narator (VO orang pertama "I/my") sekaligus tokoh yang terlihat di layar.
Rowan yang menemukan keanehan dan menyadari plot twist; penonton hanya tahu apa yang Rowan tahu. Kamera sering memakai sudut Rowan (POV, dari balik bahu, reaksi wajah).
- Rambut oranye `#ee7413` (gaya `rowan`: poni lancip sampai alis, tanpa duri lain; dibuat di `karakter/rowan.js`), jaket jumper hijau berhoodie (resleting atas dibuka, kaos putih di dalam), celana cokelat. Jangan diubah antarcerita.
- Kode: `karakter/rowan.js` (membuat `ROWAN` dan helper `mulut()`). Sisipkan tepat sesudah fungsi `bicara()` di `index.html`.
- Kartu karakter: `karakter/rowan.md`.

## 3. Aturan VO
- Bahasa Inggris, ±60 detik (±150 kata, ±800 karakter), 10 adegan. **Satu paragraf = satu klip = satu adegan** (`assets/audio/vo1.mp3` … `vo10.mp3`).
- Suara default: **Town Story Narrator** (`PIQKGLU4IzkvudZ9Jh44`, suara rancangan "A", pria agak nasal), model `eleven_v4`, `generations_count` 1. Jangan mengkloning suara kreator lain.
- Narator selalu Rowan (orang pertama: "I", "my", "me"). Nada: tenang, datar, bercerita; kejutan di adegan 8–10. Struktur: aturan kota, ketenangan palsu, tanda aneh, bukti, twist, ancaman penutup.
- **Dialog dalam tanda kutip lurus `"..."`, dan pembicara disebut di kalimat yang sama sebelum kutipan**: `I said, "..."` (Rowan) atau `he said, "..."` / `the watchman said, "..."` (tokoh lain). Tag paksa: `{rowan}"..."` atau `{lain}"..."`.
- Jumlah kata di klip dan angka (misalnya Forty-eight) ditulis seperti diucapkan, supaya Scribe cocok dengan takarir.
- Hasil URL ElevenLabs kedaluwarsa ±2 jam: unduh segera. Poll `creative_get_flow_run_status` sesuai `poll_after_seconds`.
- Efek suara dibuat lewat node sfx (`creative_add_flow_node`, `duration_seconds`) lalu `creative_run_flow_nodes`. Pangkas awal sunyi dan atur level (kentongan +7 dB dengan gema, loop malam +16 dB, 10 detik). Kredit gratis terbatas: hemat, jangan mengulang generasi.

## 4. Aturan mulut (berlaku untuk SEMUA tokoh)
- Narasi VO **tidak** menggerakkan mulut. Wajah dasar saja (`netral`, `senyum`, `tegang`, `seringai`, ...). Jangan memanggil `bicara()` langsung.
- Mulut bergerak hanya saat dialog dalam kutipan diucapkan: pakai `mulut(tokoh, t, 'rowan'|'lain', wajahDasar)`.
- Buat jendela waktunya dengan `karakter/alat/ucapan.py` (naskah.tsv + hasil Scribe + daftar `A[i]`), tempel hasilnya `const UCAP=[...]` sebelum `rowan.js`. Tanpa dialog, `UCAP` kosong dan mulut tidak pernah bergerak.
- Tinjau peringatan "hanya N/M kata cocok" dari alat itu: naskah dan Scribe harus selaras.

## 4a. Ekspresi wajah (21)
- Bawaan (kepala contoh): `senyum` `netral` `bicara` `napas` `melongo` `teriak` `kaget` `tegang` `seringai`.
- Tambahan (`karakter/wajah.js`, WAJIB disisipkan sesudah `const UCAP` dan sebelum `rowan.js`; `rakit.py` terbaru di `the-last-broadcast/` sudah melakukannya):
  `sedih` (kabar buruk) · `menangis` (duka, air mata) · `marah` (konfrontasi) · `takut` (ketegangan, keringat) · `ngeri` (momen twist: mata putih berpupil titik, mulut menganga) ·
  `curiga` (menyelidiki) · `bingung` · `lega` (ketenangan palsu) · `tertawa` (warga ceria) · `lelah` (penyintas, tokoh tua) · `sinis` (senyum miring) · `kosong` (mata putih tanpa pupil: kesurupan / "bukan dirinya").
- Pakai sebagai wajah dasar: `taruh(tk,…,'takut')`, `eks(tk,'ngeri')`, atau `mulut(tk,t,'lain','sedih')`. Variasikan ekspresi per bidikan; jangan hanya `tegang`/`kaget`.
- Poni Rowan menutupi sebagian alis: untuk Rowan utamakan ekspresi yang terbaca dari mata dan mulut (takut, ngeri, sedih, menangis, lega, tertawa, lelah, kosong).
- Pratinjau semua ekspresi: `python3 uji-wajah/sumber/rakit.py`, lalu snap `uji-wajah/index.html?clean=1&r=169` (`&tk=b` = tokoh berambut klimis).

## 5. Takarir dan tampilan
- Teks di layar: **satu kata mengikuti VO**, waktu dari Scribe per kata. Buang `[tag]` audio, kosongkan takarir di akhir tiap klip.
- Angka dan kata kunci boleh dipetakan (`PETA`), misalnya Forty-eight menjadi 48.
- Tulisan "TOK" kuning di setiap pukulan kentongan. HUD hitung (misalnya "46 LIGHTS ON") dengan penurunan merah "-1".
- Cahaya per adegan lewat `suasana('siang'|'sore'|'senja'|'malam')`. Lampu jendela menyala atau padam lewat `lampu()`, layar hitam lewat overlay `#hitam`.
- Default 9:16 (`?r=169` untuk 16:9). Semua gerak dihitung dari `tl.time()` (deterministik).

## 6. Render — DAFTAR PERIKSA WAJIB
Sebelum render penuh, kerjakan setiap butir berikut (rincian di `aturan-render-cepat.md`). **Jika ada butir yang tidak bisa dijalankan, BERHENTI dan minta persetujuan user dulu. Jangan memutuskan sendiri untuk melewatinya, dan sebutkan di laporan butir mana yang terpenuhi.**
- [ ] Aturan 1, 720p: `render_mp4.py . --escala 0.667` (kanvas WebGL diperkecil, keluaran tetap 1080×1920). Halaman harus membaca `?rs=` (sudah ada di `the-night-watchman/index.html`; proyek baru yang disalin darinya otomatis punya).
- [ ] Aturan 2, 24 fps (`--fps 24`, kecuali TikTok/Reels diminta 30).
- [ ] Aturan 4, bayangan hanya di adegan yang butuh.
- [ ] Aturan 5, matikan lampu titik dan objek yang tidak terlihat per adegan.
- [ ] Aturan 7, frame diam dipakai ulang.
- [ ] Musik latar (bagian 10) terpasang di `AUDIO_PLAN.music`.
- [ ] Waktu render dicatat dan dibandingkan (bagian 10, `waktu-render.md`).
- [ ] Aturan 8, render paralel: HANYA bila mesin mendukung (di container 4 inti tanpa GPU terukur tidak lebih cepat, jadi jangan dipakai; uji 48 frame dulu bila ragu, dan laporkan alasannya).
- Render paralel (hanya bila lolos uji): `render_mp4.py . --fps 24 --escala 0.667 --dari A --sampai B --tanpa-audio --out parte-N.mp4` untuk N rentang yang sama panjang (jalankan di latar belakang), sambung dengan `ffmpeg -f concat -safe 0 -i daftar.txt -c copy`, lalu padukan audio: `render_mp4.py . --fps 24 --out nama.mp4 --padu-ulang`.
- Container tanpa GPU ±2,7 dtk per frame di 1080p. Mac M1 jauh lebih cepat: sambungkan lewat Remote Control bila user mau.
- Perubahan audio saja: `--padu-ulang` (detik, tanpa render frame).
- Jalankan render lama di latar belakang (sleep di foreground diblokir). Segmen 10 detik tersimpan di `.render-*/`, jadi bisa dilanjutkan.
- Peringatan sting/efek menutup VO (selisih < 6 dB): turunkan `vol` efek di AUDIO_PLAN, remix dengan `--padu-ulang`.
- Setelah selesai: cek jumlah frame, durasi, track audio, tanpa peringatan; kirim lewat SendUserFile.

## 7. Jebakan kamera (pelajaran dari proyek contoh)
- Pada pandangan menghadap +z, x lebih kecil tampak di kanan layar.
- 9:16 jauh lebih sempit: framing lebar dari 16:9 terpotong; naikkan fov atau mundurkan kamera.
- Hindari kamera dari belakang kepala tokoh; arahkan dari depan. Pastikan tokoh lain tidak menutupi jendela atau wajah.
- Cek setiap bidikan dengan snap, terutama close-up wajah (jangan terlalu dekat) dan adegan di dalam kamar.
- Nama konstanta di kode contoh bisa bertabrakan (`WB` adalah array warna batu); pakai nama baru yang unik.

## 8. Penutup tiap pekerjaan
- **JANGAN push video hasil render (`*.mp4`) ke GitHub.** `.gitignore` repo sudah mengabaikan `*.mp4`; kirim video ke user lewat SendUserFile saja. Jangan `git add -f` MP4.
- Commit dan push sumber (index.html, sumber/, vo-script.md, aset audio) di branch kerja. Hasil uji sementara berawalan `uji-`.
- **Jangan memutuskan sendiri**: kalau aturan di skill ini atau aturan user tidak bisa dijalankan, tanya user dulu sebelum menyimpang.
- Setelah mengubah skill, salin ke `~/.claude/skills/di-kota-ini` supaya sesi lain memakai versi terbaru.

## 9. Pelajaran dari The Extra Plate (`the-extra-plate/`)
- Struktur proyek: `sumber/` (konstanta.js, ucap.js, tengah.js, ekor.js, audio.js) + `sumber/rakit.py` yang merakit `index.html` dari kepala `the-night-watchman/index.html`. Edit di `sumber/`, lalu `python3 the-extra-plate/sumber/rakit.py`. `rakit.py` memotong AUDIO_PLAN bawaan contoh.
- Waktu per kata datang dari hasil poll `creative_get_flow_run_status` (tidak perlu Scribe, hemat kredit). Simpan sebagai `voN.json` `{'words':[...]}`.
- Ruang makan: lantai LY=.35, dudukan kursi SEAT=1.85, permukaan meja TOP=2.95 (nilai lebih tinggi membuat tokoh tenggelam). Tokoh tinggi 5,3; `duduk(tk,alas)` meletakkan kaki di alas-1,5·skala.
- Satu ruang dipakai ulang untuk rumah Rowan dan tiga rumah tetangga lewat slot jendela di dinding depan (x -2.6..2.6, y 2.4..6.4 pada z=+7); warna dinding diganti per rumah. Beri nama grup unik (`RMAKAN`, bukan `RUANG`).
- 9:16: maksimal 2–3 tokoh duduk dalam satu bingkai. `tBata` adalah fungsi, sedangkan `tBeton`, `tKayu`, `tPapan`, `tRumput`, `tTrotoar`, `tDaun` adalah tekstur.
- `UCAP` harus `const` dan dideklarasikan SEBELUM `rowan.js`.
- Cek semua bidikan dengan lembar kontak sebelum render penuh.

## 10. Musik latar dan catatan waktu render (aturan user, berlaku untuk SEMUA video di kota ini)
- **Setiap video memakai musik latar yang sama**: `musik/musik-latar.mp3` (lagu "In this town - Dreamcore Roblox Nostalgia", file dari user, 182 dtk, disimpan di git atas permintaan user). Salin ke `assets/audio/musik-latar.mp3` proyek baru.
- Pasang di AUDIO_PLAN: `music:{src:'assets/audio/musik-latar.mp3',vol:.13,loop:false,pudar:2}`. Volume .13 sudah diuji bersama VO; kalau lebih panjang dari 182 dtk pakai `loop:true`.
- Jangan mengunduh musik dari YouTube (403 dan melanggar ToS); user yang menyediakan file.
- Setelah render, volume efek yang menutup VO (peringatan `menutup`) diturunkan, lalu remix `--padu-ulang`. Contoh yang lolos: cetak .15, sting .1–.15, massa .2, pintu .3, gemuruh .25.
- **Catat waktu render** (jam mulai, selesai, jumlah frame, dtk/frame) sebagai baris baru di `waktu-render.md`, dan di laporan akhir bandingkan dengan render sebelumnya.
- Render ditulis dengan `--out nama.mp4` relatif ke folder proyek: jangan mengulang nama folder (sebelumnya terbuat folder bersarang).

## 10. Aturan baru sesudah The Empty Grave (`the-empty-grave/`)
- **Bicara = mulut saja.** `mulut()` di `rowan.js` sekarang memanggil `bicaraMulut()` (di `wajah.js`): mata, alis, keringat, air mata
  tetap dari ekspresi dasar; hanya area mulut yang diganti mulut terbuka 3 tingkat. Jadi pilih ekspresi dasar yang cocok
  (`mulut(ARTHUR,t,'lain','takut')`) dan jangan memanggil `bicara()` lama.
- **Jalan dan lari** pakai `karakter/gerak.js` (sisipkan sesudah `rowan.js` di `rakit.py`):
  `tempuh(tk, P3, x0,z0, x1,z1, t0, t, 'jalan'|'lari'|'mengendap'|'santai', ek)` — kecepatan nyata (jalan 4,2, lari 11 satuan/dtk),
  fase kaki mengikuti jarak (telapak tidak meluncur), tokoh menghadap arah gerak, berhenti di tujuan. Lari: langkah panjang,
  siku ditekuk, badan condong ke depan. Untuk pose di tempat: `gerakPose(tk, mode, fase)`. Kamera bidikan lari harus ikut bergerak.
- **Lingkungan dari Polyfork dulu.** Semua bangunan dan properti (perabot, ranjang, lemari, meja, kursi, rak, lemari arsip, pintu sel,
  peti mati, penyangga/easel, bingkai foto kosong, sekop, api unggun, lentera, nisan, pagar, pohon, ubin jalan/lantai/dinding)
  dicari dulu di katalog Polyfork (`catalog.json` dari repo lucas-martinic/polyfork-catalog, 4.118 model gratis; GLB di
  `https://polyfork.dev/cdn/<id>.glb`). Buatan manual hanya untuk yang tidak ada: teks/dokumen cerita, foto wajah tokoh,
  lubang tanah, kerumunan jauh (instanced), efek api/cahaya. Hanya mesh gratis (CC BY 4.0) yang boleh di-commit; cantumkan kredit
  di README. Versi HD dan modul `.mjs` jangan di-commit.
- Pola rakit dengan model: lihat `the-empty-grave/sumber/rakit.py` (GLB disisipkan base64, `window.PF_SIAP`), skala 1 m = 3 satuan,
  `pf(id, grup, x, z, ry, skala)`. Cek ukuran (bounding box) dan arah depan model dengan snap sebelum menyusun bidikan.
- **Konektor MCP Polyfork** (bila tersambung): cari model dengan `search_assets` (q, `compact: true`, ukuran nyata `size_m`),
  pasangan satu adegan dengan `find_matching`, isi kit dengan `get_kit`, detail/ukuran dengan `get_asset`. Unduh GLB dari URL `glb`.
  Catatan Polyfork: model tampak ±1/3 lebih gelap di bawah ACES tone mapping exposure 1 (kepala proyek contoh memakai ACES);
  naikkan `ex` di MODE adegan berisi model Polyfork bila tampak kusam, uji dengan snap.
- **Waktu & cuaca**: `lingkungan/cuaca.js` (sisipkan sesudah tengah.js; panggil `cuacaReset()` di awal `render(t)`).
  MODE baru `hujan`, `salju`, `badai` (+ siang/sore/senja/malam bawaan). Fungsi: `hujan(t,pusat,k)`, `salju(t,pusat,k)`, `debu(t,pusat,k)`,
  `petir(t,[detik])` (kilat layar + cahaya), `basah(grup,k)`, `lapisSalju(grup,k)`, `goyang(obj,t,k)` (angin),
  `suasanaAntara('sore','malam',u)` (transisi dalam satu bidikan). Kabut: angka kabut di `cahaya()` per bidikan (mis. [10,90] badai).
  Suara hujan/guntur/angin dibuat dengan ElevenLabs sfx bila cerita memakainya.

## 11. Kota/desa utuh dari kit Polyfork (supaya lingkungan tidak hampa)
Untuk adegan kota, desa, atau jalan ramai, **jangan menyusun bangunan satu per satu**. Bangun ulang tempat utuh dari kit Polyfork:
1. Pilih kit yang cocok dengan cerita (`list_kits`; contoh teruji: Frontier Town, 589 penempatan). Ambil dengan `get_kit`:
   URL zip hanya berlaku 15 menit, jadi unduh segera ke folder baru yang kosong (bukan ke repo), lalu ekstrak.
2. Di `rakit.py`: `from kit_tanam import tanam` (dari `lingkungan/`), lalu sisipkan `tanam('<folder kit>')` sebelum GLTFLoader.
   Hasilnya `KIT_DATA` (GLB base64 tanpa tokoh kit), `KIT_LAYOUT`, `KIT_ORANG` (titik orang), `KIT_LAMPU`.
   Salin GLB yang dipakai ke `assets/` proyek bila ingin bisa dirakit ulang tanpa kit (GLB gratis CC BY 4.0; `.mjs` jangan di-commit).
3. Sisipkan `lingkungan/kota-kit.js` sesudah tengah.js. `const KOTAK=kotaKit(asal,{redup:{'street-tile|spoil':.72}})` membangun
   seluruh tata letak kit di grup `KOTAK.grup` (skala ×3, tersembunyi bawaan seperti `grp`). Semua bagian statis **digabung per material**
   (589 objek menjadi beberapa draw call), jadi waktu render tidak naik banyak. `terrain.glb` dipakai apa adanya (matriksnya sudah di file).
   Jangan beri nama `KK` (itu pembuat keyframe kamera).
4. **Tokoh bawaan kit (koboi, sheriff, warga Polyfork) tidak dipakai.** Titiknya (`KOTAK.titik`, meter kit `[x,y,z,ryDerajat]`) diisi
   warga kita: `isiWarga(KOTAK, daftarTokoh, t, ek, lewat, titik)`. Saring titik yang ada di dalam ruangan atau tertutup;
   `lewat` = indeks tokoh yang sedang dipakai adegan.
5. Lampu kit: `KOTAK.lampu` (paling banyak `maksLampu`, bawaan 4). Terlalu banyak PointLight bisa membuat shader gagal.
   Nyalakan saat senja/malam: `KOTAK.lampu.forEach(L=>L.intensity=1.6)`.
6. Supaya terasa ramai di layar: taruh warga dan properti (gerobak, kuda, peti) **dekat kamera** di bidikan dekat, beri 2–4 pejalan
   `tempuh()` di latar, dan pilih sudut yang menampilkan jalan utama. Susun ulang bidikan mengikuti denah kit
   (misalnya letak gereja/bank di kit bisa berbeda dari naskah). Cek semua bidikan dengan snap dan lembar kontak.
7. Catatan teruji: ubin jalan kit tampak pucat dan bergaris di bawah ACES (gelapkan lewat `redup`); skala `s` di LAYOUT bisa
   angka atau `[x,y,z]` (sudah ditangani). Ukuran HTML naik ±16 MB untuk satu kit (wajar).

## 12. KOTA MODERN Rowan (kota tetap, dipakai ulang): `kota-modern/`
Kota besar berpetak (±430×190 m tanpa cincin luar, ±290 bangunan) dari kit NYC + Neighborhood Pathways, supaya latar tiap bidikan penuh:
pusat kota (susunan asli kit NYC: gereja, pemadam, bioskop, subway, diner), distrik umum (sekolah, bank, toserba, stasiun,
menara 60 m, apartemen, taman air mancur), kompleks perumahan (rumah Rowan, taman bermain), cincin gedung/rumah dan sabuk pohon di luar.
- Titik penting: `kota-modern/tempat.json` (meter; x3 di adegan). Rumah Rowan: two-storey-family-house di (-131, 15), menghadap utara ke jalan z=0.
- Rakit: `tanam('kota-modern/model')` + `const TEMPAT=` (tempat.json) + `const KOTA_DATA=` (kota.json), lalu `kota-kit.js`,
  `kota-modern/sumber/kota-modern.js`. `const KMOD=kotaModern([6000,0,0])` (jauh dari dunia contoh; di x 2000 bukit contoh masih terlihat).
- Keramaian: `isiWargaDekat(KMOD, daftar, t, x, z)` menaruh tokoh kita di titik orang terdekat dari sasaran bidikan (215 titik).
  Lampu jalan saat senja/malam: `KMOD.nyalakan(x, z, k)` memindahkan 6 lampu ke tiang terdekat.
- **Render:** panggil `KMOD.saring(cam)` tiap frame sesudah `kamera()` (benda kecil > 80 m disembunyikan; kota digabung per petak 64 m
  sehingga petak di luar pandangan tidak digambar). Teruji: ±0,64 dtk/frame (tanpa optimasi ±0,79), lihat waktu-render.md baris 21–22.
- Contoh teruji (warga tambahan, 10 bidikan pamer kota): `kota-modern/sumber/contoh-adegan.js`; lembar contoh `kota-modern/contoh/lembar-kota.jpg`.
- Mengubah kota: edit `kota-modern/sumber/susun.py` (generator berbenih tetap), unduh ulang kedua kit lewat `get_kit` + GLB tambahan (folder ke-3, daftar di docstring), jalankan ulang.
  Bangunan baru di satu blok: pasang SESUDAH blok terisi lalu kosongkan isinya (lihat rumah sakit), supaya urutan acak dan sisa kota tidak berubah.
- Rumah sakit (Toy Town Hospital) di (-24, 79) menghadap utara ke jalan z=48; taman depan (rumput, bedeng, pagar azalea, bangku) z 57..72 (`rumahSakit`, `tamanRS`).
- Contoh cerita lengkap di kota ini: `the-price-of-nothing/` (toko roti di toko pojok (-12,12), diner (2,34), rumah si pria = pondok (-161,15)).
  Malam di kota ini terlalu terang dengan exposure bawaan: beri bidikan malam `ex:.6` (render() memakai `S.ex||MODE[mode].ex`) dan lampu jalan ±.6.
- Catatan teruji: warna bidang buatan sendiri harus `convertSRGBToLinear()` (kalau tidak tampak pucat); bidang rumput/beton di bawah ubin
  jalan (y -0.16/-0.13 m), kalau sejajar, jalan tertutup rumput. Kamera jangan menembus mobil parkir, tiang lampu, atau pohon: cek dengan snap.

## 13. Tempo gerak (aturan user): kamera & tokoh TIDAK boleh sama lambat di semua bidikan
Alat ada di `karakter/gerak.js` (bagian TEMPO). Pilih tempo menurut isi adegan, jangan biarkan semua bidikan melayang linear.
- **Gaya kamera** = argumen ke-6 `KMK/KOK` (`KB` meneruskannya): `pelan` (rata, renungan/sepi), `dorong` (mulai-berhenti halus, umum),
  `cepat` (bergerak di 35% awal lalu diam: pengungkapan, reaksi), `sentak` (dorong kilat: kaget, tersadar), `akhir` (diam lalu menjauh makin cepat: penutup),
  `diam` (nyaris diam + goyang genggam: dialog, aksi tangan), `tegang` (geser + goyang genggam: bisik, curiga).
  Objek untuk mengatur: `{g:'cepat',a:.1,b:.4,skala:.5,tangan:.02,ikut:ROWAN,y:1.3}`; `ikut` membuat kamera menoleh mengikuti tokoh yang berjalan.
- **Jalan sesuai suasana** (`tempuh`/`JL` mode, kini berakselerasi di awal): `santai`, `jalan`, `ragu`, `lesu`, `bergegas`, `lari`, `riang` (anak melompat), `mengendap`.
  Hitung lama tempuh (jarak ÷ kec) agar tokoh sampai sebelum bidikan habis, dan pastikan titik akhir masih dalam bingkai 9:16 yang sempit.
- **Napas sesuai perasaan**: `napasG(tk,t,s,'tenang'|'cemas'|'lelah'|'riang')`.
- **Gerakan tangan berkurva**, bukan linear: `tempo(t,t0,dur,'out'|'io'|'pantul')` untuk serah/ambil/menoleh;
  `hantam(t,hz)` untuk palu/cangkul (naik pelan, hantam cepat). Gelengan boleh mereda (`geleng(tk,t,k)` dengan k menurun).
- Contoh penerapan per bidikan: `the-price-of-nothing/sumber/ekor.js`.
