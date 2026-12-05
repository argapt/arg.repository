---
name: kota-kecil
description: Aturan kerja membuat video cerita bergaya "Kota Kecil" — lingkungan kota dan warga diambil dari mesin littlecity.io (kartun gambar tangan, three.js, MIT), sedangkan cerita, kamera, takarir, audio, dan render mengikuti alur skill di-kota-ini + sulap-motion (Rowan sebagai narator, VO bahasa Inggris, takarir satu kata, kontrak window.OPENER, render_mp4.py). Pakai setiap kali user meminta video "kota kecil", "littlecity", kota gambar tangan, video dengan bahan littlecity, atau melanjutkan proyek di folder kota-kecil/, walaupun kata "skill" tidak disebut. Untuk kota balok ala Roblox pakai di-kota-ini.
---

# Kota Kecil — aturan kerja

Skill ini memakai ulang alur `di-kota-ini` dan `sulap-motion` (muat keduanya juga). Bedanya hanya pada **bahan**:
lingkungan dan warga digambar oleh mesin littlecity.io, bukan dibangun dari balok three.js sendiri.
Pipeline dan proyek uji ada di `kota-kecil/` (baca `kota-kecil/README.md` untuk API `KOTA.buatKota`).
**Mulai proyek baru dengan menyalin `kota-kecil/uji-kamera/` ke `kota-kecil/<judul-proyek>/`, bukan dari nol.**

Tanda status di bawah:
- ✅ **berlaku apa adanya**
- 🔁 **berlaku dengan perubahan** (perubahannya ditulis)
- ⏳ **belum bisa** (menunggu langkah 2: Rowan versi littlecity dan sutradara tokoh). Sebelum itu siap, beri tahu user dan jangan diam-diam melewatinya.
- ❌ **tidak berlaku** di gaya ini (alasannya ditulis)

---

## A. Aturan lama dari `di-kota-ini`, ditulis ulang

### A1. Alur kerja
| # | Aturan | Status di Kota Kecil |
|---|---|---|
| 1 | Tawarkan 3 ide dari sudut pandang Rowan (hook, apa yang Rowan temukan, twist satu kalimat); user memilih | ✅ |
| 2 | Tulis naskah VO: tabel 10 adegan di `vo-script.md` (adegan, cahaya, naskah) | 🔁 kolom "cahaya" diganti **waktu hari + cuaca** (`day/dusk/night/dawn`, `clear/fog/rain/...`); tambahkan baris **seed + watak kota** di kepala file |
| 3 | Buat suara dengan ElevenLabs, waktu per kata dari hasil poll (atau Scribe) | ✅ |
| 4 | Rakit `index.html` dari proyek contoh: konstanta waktu dari VO, tabel `BIDIKAN`, takarir, HUD, `AUDIO_PLAN` | 🔁 contohnya `kota-kecil/uji-kamera/index.html`; BIDIKAN berformat jangkar-distrik (B3) |
| 5 | Cek visual dengan `snap.mjs` dan lembar kontak sebelum render penuh | ✅, ditambah peta tampak atas lebih dulu (B4) |
| 6 | Render dengan aturan render cepat, kirim MP4, commit dan push | 🔁 aturan render versi Kota Kecil (bagian C) |

### A2. Rowan, tokoh utama
| Aturan | Status |
|---|---|
| Satu tokoh tetap di semua cerita; setiap cerita dari sudut pandang Rowan (narator "I/my" sekaligus tokoh di layar) | ✅ |
| Rowan yang menemukan keanehan dan menyadari twist; penonton hanya tahu apa yang Rowan tahu | ✅ |
| Kamera sering di sudut Rowan (POV, balik bahu, reaksi wajah) | 🔁 POV sudah bisa (kamera mata, B3). Balik bahu dan reaksi wajah ⏳ |
| Ciri: rambut oranye `#ee7413` berponi lancip, jumper hijau `#2f8a4a` berhoodie, kaos putih, celana cokelat `#7a4a24` | 🔁 warna dan ciri tetap, tapi dibentuk dengan gaya figur littlecity (kepala bulat, garis tinta) ⏳ |
| Kode `karakter/rowan.js` disisipkan sesudah `bicara()` | ❌ khusus mesin balok. Diganti Rowan versi littlecity ⏳ |

### A3. Aturan VO
| Aturan | Status |
|---|---|
| Bahasa Inggris, ±60 detik (±150 kata), 10 adegan; satu paragraf = satu klip = satu adegan (`vo1.mp3`…`vo10.mp3`) | ✅ |
| Suara Town Story Narrator `PIQKGLU4IzkvudZ9Jh44`, model `eleven_v4`, `generations_count` 1; jangan mengkloning suara kreator lain | ✅ |
| Nada tenang, datar, bercerita; kejutan di adegan 8–10; struktur: aturan kota → ketenangan palsu → tanda aneh → bukti → twist → ancaman penutup | ✅ |
| Dialog dalam kutip lurus, pembicara disebut sebelum kutipan (`I said, "..."`), tag paksa `{rowan}` / `{lain}` | ✅ (tetap ditulis begitu supaya siap untuk aturan mulut) |
| Angka ditulis seperti diucapkan supaya cocok dengan takarir | ✅ |
| URL hasil ElevenLabs kedaluwarsa ±2 jam: unduh segera; poll sesuai `poll_after_seconds` | ✅ |
| Efek suara lewat node sfx, pangkas sunyi, atur level; hemat kredit, jangan mengulang generasi | ✅ |

### A4. Aturan mulut
| Aturan | Status |
|---|---|
| Narasi tidak menggerakkan mulut; mulut bergerak hanya saat dialog dalam kutip, untuk semua tokoh | ⏳ warga littlecity berwajah polos (tanpa mata dan mulut). Sampai langkah 2 selesai: **hindari close-up wajah saat dialog**, ambil dialog dari jauh, dari belakang, atau dari POV Rowan |
| Jendela waktu dari `karakter/alat/ucapan.py`, `const UCAP=[...]` sebelum kode tokoh, tinjau peringatan "hanya N/M kata cocok" | ✅ alatnya tetap dipakai, hasilnya untuk Rowan littlecity ⏳ |

### A5. Takarir dan tampilan
| Aturan | Status |
|---|---|
| Satu kata mengikuti VO, waktu per kata; buang `[tag]` audio; kosongkan di akhir klip | ✅ (`takarir()` di contoh) |
| `PETA` angka dan kata kunci (Forty-eight → 48) | ✅ |
| "TOK" kuning tiap pukulan kentongan; HUD hitung dengan "-1" merah | ✅ bila cerita membutuhkannya (salin dari `the-night-watchman`) |
| Cahaya per adegan lewat `suasana()`, lampu jendela lewat `lampu()` | 🔁 diganti `jadwalWaktu` (B5). Lampu jendela, lampu jalan, bintang, dan bulan dinyalakan mesin littlecity sendiri saat malam; `lampu()` tidak ada |
| Layar hitam lewat overlay `#hitam` | ✅ |
| Default 9:16, `?r=169` untuk 16:9 | ✅ (bidikan dirancang untuk 9:16; 16:9 harus dicek ulang dengan snap) |
| Semua gerak dihitung dari `tl.time()` (deterministik) | ✅ diperketat (B6) |

### A6. Render (daftar periksa)
Ditulis ulang lengkap di **bagian C**. Ringkasnya:

| Aturan | Status |
|---|---|
| 1 · 720p lewat `--escala 0.667` | 🔁 **pakai `--escala 0.5`** (C1) |
| 2 · 24 fps (30 bila TikTok/Reels diminta) | ✅ |
| 4 · Bayangan hanya di adegan yang butuh | ❌ littlecity tidak memakai shadow map three.js; bayangannya bagian dari gambar tinta, tidak ada biaya terpisah untuk dimatikan |
| 5 · Matikan lampu titik dan objek tak terlihat | 🔁 sudah dikerjakan mesin (kota dipotong per chunk dengan frustum culling). Yang masih bisa dilakukan: jangan menyusun kota lebih besar dari yang dibutuhkan |
| 7 · Frame diam dipakai ulang | 🔁 hanya untuk layar hitam penuh dan kartu judul; adegan kota selalu bergerak (burung, asap, warga) |
| 8 · Render paralel hanya bila mesin mendukung | ✅ (container 4 inti tanpa GPU: jangan) |
| Musik latar `musik-latar.mp3` di `AUDIO_PLAN.music` (vol .13, `loop:false`, `pudar:2`) | ✅ salin ke `assets/audio/` proyek |
| Waktu render dicatat dan dibandingkan | 🔁 dicatat di `kota-kecil/waktu-render.md` (tabel sendiri, karena mesinnya beda) |
| `--padu-ulang` bila hanya audio yang berubah; render lama di latar belakang; segmen `.render-*/` bisa dilanjutkan | ✅ |
| Peringatan efek menutup VO: turunkan `vol`, remix | ✅ |
| Setelah render: cek jumlah frame, durasi, track audio, peringatan; kirim lewat SendUserFile | ✅ |

### A7. Jebakan kamera
| Aturan | Status |
|---|---|
| Pada pandangan menghadap +z, x kecil tampak di kanan | 🔁 diganti konvensi littlecity (B3): yaw 0 menghadap −z, dan di situ **x besar di kanan** |
| 9:16 lebih sempit: naikkan fov atau mundurkan kamera | ✅ |
| Hindari kamera dari belakang kepala tokoh | ✅ |
| Cek tiap bidikan dengan snap, terutama close-up dan ruang dalam | ✅ (ruang dalam rumah tidak ada di littlecity: cerita "di dalam rumah" diambil dari luar jendela) |
| Nama konstanta bisa bertabrakan | ✅ (sekarang dengan nama di bundle: pakai `KOTA_`, bukan `KOTA`) |

### A8. Penutup pekerjaan
| Aturan | Status |
|---|---|
| Jangan push MP4 (`*.mp4` di `.gitignore`), jangan `git add -f` | ✅ |
| Commit dan push sumber (index.html, vo-script.md, aset audio) di branch kerja; hasil uji berawalan `uji-` | ✅ |
| Jangan memutuskan sendiri bila aturan tidak bisa dijalankan; tanya dulu | ✅ |
| Setelah mengubah skill, salin ke `~/.claude/skills/<nama>` | ✅ (untuk skill ini: `~/.claude/skills/kota-kecil`) |

### A9. Pelajaran The Extra Plate
| Aturan | Status |
|---|---|
| Struktur `sumber/` + `rakit.py` untuk proyek panjang | ✅ boleh dipakai bila `index.html` sudah panjang |
| Waktu per kata dari hasil poll, simpan `voN.json` | ✅ |
| Ukuran ruang makan (LY, SEAT, TOP), tinggi tokoh 5,3, `duduk()` | ❌ khusus mesin balok |
| Satu ruang dipakai ulang untuk beberapa rumah | ❌ (littlecity tidak punya ruang dalam) |
| 9:16 maksimal 2–3 tokoh dalam satu bingkai dekat | ✅ |
| `UCAP` harus `const` dan dideklarasikan sebelum kode tokoh | ✅ untuk langkah 2 |

---

## B. Aturan baru khusus gaya Kota Kecil

### B1. Bahan dan lisensi
- Mesin: `kota-kecil/mesin/kota-kecil.js` (bundle littlecity pada commit terkunci + patch `entri/littlecity.patch`).
  **Jangan mengedit bundle langsung.** Ubah `mesin/entri/*`, lalu jalankan `bash kota-kecil/mesin/siapkan.sh` dan commit bundle barunya.
- littlecity berlisensi MIT (© Derek Yao). **Kredit wajib**: teks kecil "town: littlecity.io" di pojok bawah setiap video
  (sudah ada di contoh, `#kredit`), dan sebut littlecity.io di deskripsi unggahan.
- Jangan memakai nama, logo, atau musik littlecity (`public/music`) sebagai merek video. Kita hanya memakai mesin gambarnya.

### B2. Kota
- Pilih kota dengan `seed` + `watak` (harbour, marble, castle, market, river, farming, hill, gardens). Catat keduanya di `vo-script.md`:
  kota yang sama hanya terbentuk dari seed dan watak yang sama, dan **offset kamera tidak boleh dipindah ke kota lain tanpa dicek ulang**.
- Pilih watak yang sesuai cerita: misteri pelabuhan → `harbour`, desa terpencil → `farming`, kota tua → `castle` atau `hill`.
- Untuk adegan khusus (rumah tertentu, jalan sepi, satu menara), susun sendiri dengan `kota: b => {...}` (API pembangun littlecity)
  daripada mencari sudut yang pas di kota generator.
- `KOTA_.distrik` memberi nama tempat (alun-alun, great-market, housing0, chapel, harbour, …) untuk jangkar bidikan.

### B3. Kamera dan BIDIKAN
- Format: `{t, waktu, jangkar, k:[P0, P1, L0, L1, fov]}`. P = posisi mata, L = titik yang dilihat, **relatif ke jangkar distrik**.
  Gerak P0→P1 dan L0→L1 memakai ease in-out.
- Satuan dunia: 1 = satu kolom grid (peta 48×48). y diukur dari tanah jangkar; tanah level 1 = y 0,8.
  **Tinggi mata orang ±1,1 di atas tanah**; sudut rendah 0,7–0,8; udara 9–16.
- Konvensi littlecity: yaw 0 menghadap −z (utara), 90 menghadap −x. Pitch positif = mendongak. Fungsi `mata()` di contoh menghitungnya dari P dan L.
- fov 50–60 untuk 9:16 (udara 50, jalan 52, sudut rendah 56–60). Lebih dari 65 membuat bangunan dekat melengkung.
- **Kamera tidak boleh berada di dalam atau menempel pada benda.** Mesin tidak mencegahnya: tembok, pohon, tugu, dan tenda pasar mudah menutupi seluruh layar.
- Gerakan kamera pelan (dolly ≤ 2 kolom per bidikan pendek). Kota gambar tangan terlihat "goyang" kalau kamera bergerak cepat dekat bangunan.

### B4. Cara memilih sudut (wajib sebelum menulis BIDIKAN)
1. **Peta tampak atas**: bidikan sementara `k:[[0,27.7,.01],[0,27.7,.01],[0,0,0],[0,0,0],60]` di jangkar, snap satu frame,
   beri garis grid (pusat gambar = jangkar + 0,5; ±62 px per kolom pada 1080×1920; atas layar = −z, kanan = +x).
2. Tandai ruang terbuka: alun-alun, lapangan pasar, jalan lebar, dermaga, padang. Kamera setinggi mata hanya boleh berdiri di sana.
3. Uji beberapa kandidat sekaligus (satu kandidat per detik di halaman sementara), lalu buat lembar kontak dan pilih.
4. Snap setiap bidikan di **awal, tengah, dan akhir**: benda depan bisa masuk bingkai di tengah gerakan.

### B5. Waktu hari, cuaca, dan suasana
- Waktu hari per bidikan lewat `jadwalWaktu(t)` (diturunkan dari `waktu` di BIDIKAN). Pergantian waktu terjadi **seketika**,
  jadi letakkan pergantiannya di batas bidikan atau di balik layar hitam.
- Malam di littlecity sudah gelap-biru dengan jendela kuning, bintang, dan bulan: itu bahan utama suasana horor.
  Senja memberi warna kertas krem-oranye yang sendu.
- Musim dan cuaca (`musim`, `cuaca`: fog, rain, storm, snow, …) **berlaku untuk seluruh video**. Kabut dan hujan belum diuji
  di kamera mata: snap dulu, dan ukur waktu render sebelum memakainya di video penuh.
- Gaya gambar littlecity (pastel, garis tinta) **tidak diubah** lewat shader. Suasana seram dibangun dari waktu hari, sudut kamera,
  layar hitam, musik, efek suara, dan naskah.

### B6. Determinisme
- Hidup kota (warga, burung, asap, perahu) disimulasikan oleh `KOTA_.seek(t)` dengan langkah tetap 1/24 detik dari awal,
  ditambah **pemanasan 20 detik** supaya warga sudah keluar rumah di detik 0. Jangan memanggil simulasi di luar `seek`.
- Jangan memakai `Math.random()` atau jam di halaman. Semua yang bergerak dihitung dari `t`.
- Jendela malam dan warga mengikuti jam kota: hasil seek ke detik yang sama selalu sama, ke arah mana pun seek bergerak.

### B7. Warga dan tokoh
- Sekarang warga **hidup sendiri** (berjalan, mengobrol, pulang saat malam) dan tidak bisa diarahkan. Pakai sebagai latar keramaian atau kesepian.
- Tokoh yang harus beraksi tepat waktu (Rowan, penjaga, sosok misterius) menunggu sutradara tokoh ⏳.
  Sebelum itu ada, tulis cerita yang aksinya bisa ditunjukkan lewat tempat, cahaya, dan POV Rowan, atau minta izin user.
- Wajah warga polos: jangan pakai close-up wajah sebagai momen emosi sampai Rowan versi littlecity punya ekspresi ⏳.

### B8. Struktur proyek
```
kota-kecil/
  mesin/                 bundle + sumber entri + siapkan.sh (bersama untuk semua proyek)
  <judul-proyek>/
    index.html           salinan uji-kamera: memuat ../mesin/kota-kecil.js
    vo-script.md         seed, watak, tabel 10 adegan (waktu hari + cuaca, naskah)
    assets/audio/        vo1..vo10.mp3, voN.json, efek, musik-latar.mp3
  waktu-render.md        catatan waktu render semua proyek Kota Kecil
```

---

## C. Render — DAFTAR PERIKSA WAJIB (versi Kota Kecil)
Kerjakan setiap butir. **Jika ada yang tidak bisa dijalankan, BERHENTI dan minta persetujuan user**, lalu sebutkan di laporan butir mana yang terpenuhi.

- [ ] **C1 · Skala render `--escala 0.5`.** Di bawah rasio piksel 1,5, littlecity otomatis memakai super-sampling 2×, jadi 0,5 × 2 = tepat 1080×1920 dengan tepi halus.
  (`0.667` justru menggambar 1,33×: 0,78 vs 0,57 dtk/frame.) Untuk draf cepat boleh `?ss=1` (garis bergerigi) atau `?tinta=half` (garis kabur), **jangan untuk hasil akhir**.
- [ ] **C2 · 24 fps** (`--fps 24`), kecuali TikTok/Reels meminta 30.
- [ ] **C3 · Kota secukupnya.** Kota susunan sendiri hanya sebesar yang terlihat. Kota generator tidak perlu dipangkas, karena chunk di luar pandangan sudah dibuang mesin.
- [ ] **C4 · Frame diam dipakai ulang** hanya untuk layar hitam penuh dan kartu judul.
- [ ] **C5 · Musik latar** terpasang di `AUDIO_PLAN.music`.
- [ ] **C6 · Waktu render dicatat** di `kota-kecil/waktu-render.md` dan dibandingkan dengan baris sebelumnya di laporan akhir.
- [ ] **C7 · Render paralel** hanya bila lolos uji 48 frame di mesin ber-GPU. Di container 4 inti tanpa GPU tidak dipakai; laporkan alasannya.
- [ ] **C8 · Pemeriksaan akhir**: jumlah frame, durasi sama dengan `DURATION`, resolusi 1080×1920, track audio, tanpa peringatan `menutup`, lembar kontak dari MP4 akhir, kredit littlecity terlihat.

Perintah:
```sh
cd kota-kecil/<proyek>
node ../../.claude/skills/sulap-motion/scripts/snap.mjs cek 0.5 2 4 --jpg            # cek visual
python3 ../../.claude/skills/sulap-motion/scripts/render_mp4.py . --fps 24 --escala 0.5 --out <nama>.mp4   # di latar belakang
python3 ../../.claude/skills/sulap-motion/scripts/render_mp4.py . --fps 24 --out <nama>.mp4 --padu-ulang     # audio saja
```
Patokan kecepatan (container 4 inti tanpa GPU, `--escala 0.5`): ±0,57 dtk/frame, jadi video 60 detik (1.440 frame) ±14 menit.

---

## D. Yang belum ada (langkah berikutnya)
1. Rowan versi littlecity: ciri dan warna tetap, wajah dengan ekspresi dasar, dan mulut yang bergerak hanya saat dialog (`UCAP`).
2. Sutradara tokoh: menaruh, memindah, memutar, dan mengganti pose tokoh per waktu, termasuk warga pilihan dengan `look` tetap.
3. Uji kabut, hujan, dan salju dengan kamera mata, plus biaya render-nya.
Sampai butir-butir ini selesai, aturan bertanda ⏳ di atas belum bisa dipenuhi. Sampaikan ke user sebelum memulai cerita yang membutuhkannya.
