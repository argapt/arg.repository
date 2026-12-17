# Catatan waktu render (container 4 inti, tanpa GPU)

| # | Video / proses | Setelan | Frame | Waktu | Per frame |
|---|---|---|---|---|---|
| 1 | Night Watchman, uji 8 detik | 1080p, 30 fps, 1 proses | 240 | 11 mnt 06 dtk | 2,8 dtk |
| 2 | Night Watchman, penuh | 1080p, 30 fps, 1 proses | 1.906 | 84,8 mnt | 2,67 dtk |
| 3 | The Extra Plate, penuh | 1080p, 24 fps, 4 proses paralel | 1.636 | 71,8 mnt | 2,63 dtk (gabungan) |
| 4 | Uji 720p (`--escala 0.667`) | 24 fps | 48 | 86 dtk | 1,8 dtk |
| 5 | Pembanding 1080p | 24 fps | 48 | 132 dtk | 2,75 dtk |
| 6 | Uji bayangan hidup / mati | 720p | 48 | 82 / 70 dtk | 1,7 / 1,45 dtk |
| 7 | **Tomorrow's Newspaper, penuh** | 720p→1080×1920, 24 fps, 1 proses, bayangan per bidikan, + musik latar | 1.736 | **21 mnt 54 dtk** (05:49:15 → 06:11:09, termasuk padu audio ±30 dtk) | **0,76 dtk** |
| 8 | Tomorrow's Newspaper, remix audio | `--padu-ulang` | - | ±30 dtk | - |
| 9 | **The Miracle Hospital, penuh** | 720p→1080×1920, 24 fps, 1 proses, tanpa bayangan, + musik latar | 1.647 | **17 mnt 34 dtk** (10:02:52 → 10:20:26, termasuk padu audio) | **0,64 dtk** |
| 10 | The Miracle Hospital, remix audio (4 efek diturunkan) | `--padu-ulang` | - | ±30 dtk | - |
| 11 | **City Volunteer, penuh** | 720p→1080×1920, 24 fps, 1 proses, tanpa bayangan, + musik latar | 2.146 | **20 mnt 9 dtk** (13:49:30 → 14:09:39, termasuk padu audio) | **0,56 dtk** |
| 12 | **The Monday Confession, penuh** | 720p→1080×1920, 24 fps, 1 proses, tanpa bayangan, + musik latar | 2.134 | **15 mnt 27 dtk** (06:38:39 → 06:54:06 UTC, termasuk padu audio) | **0,43 dtk** |
| 13 | The Monday Confession, remix audio (5 efek diturunkan) | `--padu-ulang` | - | ±30 dtk | - |
| 14 | **The Morgue, penuh** | 720p→1080×1920, 24 fps, 1 proses, tanpa bayangan, + musik latar | 2.274 | **15 mnt 22 dtk** (03:59 → 04:15 UTC, termasuk padu audio) | **0,41 dtk** |
| 15 | The Morgue, remix audio (8 efek diturunkan) | `--padu-ulang` | - | 19 dtk | - |
| 16 | **The Last Broadcast, penuh** | 720p→1080×1920, 24 fps, 1 proses, tanpa bayangan, + musik latar | 2.496 | **20 mnt 1 dtk** (05:58 → 06:18 UTC, termasuk padu audio) | **0,48 dtk** |
| 17 | The Last Broadcast, remix audio (4 efek diturunkan) | `--padu-ulang` | - | 23 dtk | - |
| 18 | **The Next Recipient, penuh** | 720p→1080×1920, 24 fps, 1 proses, tanpa bayangan, + musik latar | 2.836 | **22 mnt 42 dtk** (04:50 → 05:13 UTC, termasuk padu audio) | **0,48 dtk** |
| 19 | **The Next Recipient, render ulang penuh** (nama Miracle Hospital) | 720p→1080×1920, 24 fps, 1 proses, tanpa bayangan, + musik latar | 2.836 | **22 mnt 46 dtk** (09:10 → 09:33 UTC, termasuk padu audio) | **0,48 dtk** |
| 20 | **The Empty Grave, penuh** (model Polyfork disisipkan, 33 GLB) | 720p→1080×1920, 24 fps, 1 proses, tanpa bayangan, + musik latar | 2.590 | **23 mnt 41 dtk** (09:58 → 10:22 UTC, termasuk padu audio) | **0,55 dtk** |
| 21 | Uji kota modern, SEBELUM optimasi (48 frame, jalan distrik kota, ±1,9 juta segitiga, 1 gumpalan sekota) | 720p→1080×1920, 24 fps, 1 proses, tanpa bayangan, tanpa audio | 48 | **51 dtk** (00:48:49 → 00:49:40 UTC; muat halaman ±14 dtk) | **±0,79 dtk** |
| 22 | Uji kota modern, SESUDAH optimasi (gabung per petak 64 m + benda kecil > 80 m disembunyikan) | sama dengan baris 21 | 48 | **43 dtk** (00:50:42 → 00:51:25 UTC; muat halaman ±13 dtk) | **±0,64 dtk** |
| 23 | **The Price of Nothing, penuh** (kota modern + rumah sakit, 11 properti Polyfork, ±30 tokoh) | 720p→1080×1920, 24 fps, 1 proses, bayangan di bidikan bertokoh, + musik latar | 2.072 | **25 mnt 19 dtk** (07:42:23 → 08:07:42 UTC, termasuk padu audio) | **0,73 dtk** |
| 24 | **Pasar Mimpi, penuh** (kota modern + 6 lapak botol bercahaya, kamar terpisah, kabut sprite, 0 model Polyfork, ±25 tokoh) | 720p→1080×1920, 24 fps, 1 proses, bayangan di bidikan bertokoh siang/sore, + musik latar | 2.736 | **30 mnt 15 dtk** (04:50:19 → 05:20:34 UTC, termasuk padu audio) | **0,66 dtk** |
| 25 | **Pasar Mimpi, render ulang** (kamera dimundurkan 1,2–1,8× di bidikan bertokoh) | sama dengan baris 24 | 2.736 | **32 mnt 16 dtk** (06:41:45 → 07:14:01 UTC, termasuk padu audio) | **0,71 dtk** |
| 26 | **Pintu Tambahan, penuh** (kota modern + 10 pintu tambahan, bengkel terpisah, portal render-ke-tekstur kota seberang, 45 sprite awan buram, ±15 tokoh) | 720p→1080×1920, 24 fps, 1 proses, bayangan hanya di bidikan siang, + musik latar | 3.131 | **29 mnt 33 dtk** (08:40:23 → 09:09:56 UTC, termasuk padu audio) | **0,57 dtk** |

Tomorrow's Newspaper ±3,5× lebih cepat per frame daripada render 1080p (baris 2–3) dan ±2,4× lebih cepat
daripada uji 720p (baris 4). Penyebab pasti belum diukur; dugaan: 720p + bayangan hanya di bidikan yang butuh
+ banyak bidikan malam dengan sedikit objek. Musik latar tidak menambah waktu render frame (hanya pada padu audio).

The Miracle Hospital (baris 9) ±16% lebih cepat per frame daripada Tomorrow's Newspaper (0,64 vs 0,76 dtk), dengan setelan yang sama
kecuali bayangan dimatikan di semua bidikan.

City Volunteer (baris 11) ±12% lebih cepat per frame daripada The Miracle Hospital (0,56 vs 0,64 dtk) dan ±26% lebih cepat daripada
Tomorrow's Newspaper (0,76 dtk), dengan setelan sama (tanpa bayangan). Dugaan: banyak bidikan dalam ruangan kecil dan ruang gelap dengan sedikit objek.

The Monday Confession (baris 12) ±23% lebih cepat per frame daripada City Volunteer (0,43 vs 0,56 dtk) dan ±43% lebih cepat daripada
Tomorrow's Newspaper (0,76 dtk), setelan sama. Dugaan: hampir semua bidikan di ruangan kecil (interogasi, lobi, sel) tanpa kota besar.

The Morgue (baris 14) ±5% lebih cepat per frame daripada The Monday Confession (0,41 vs 0,43 dtk) dan ±27% lebih cepat daripada
City Volunteer (0,56 dtk), setelan sama. Dugaan: kebanyakan bidikan di ruangan tertutup (kamar mayat, arsip gelap, kamar mandi); bidikan kota hanya sedikit.

The Last Broadcast (baris 16) ±17% lebih lambat per frame daripada The Morgue (0,48 vs 0,41 dtk), setelan sama. Dugaan: lebih banyak
lampu titik yang aktif bersamaan (studio 4, bunker 3 + lilin, api rumah sakit) dan bidikan kota/peristiwa berkabut yang lebih luas.

The Next Recipient (baris 18) sama cepat per frame dengan The Last Broadcast (0,48 vs 0,48 dtk), setelan sama; total 2 mnt 41 dtk lebih lama
karena 340 frame lebih banyak (118 vs 104 dtk). Dugaan: bangsal dengan 6 tokoh dan ruang mesin (22 mesin, 12 selang, 4 lampu titik) seberat studio dan bunker.

Render ulang The Next Recipient (baris 19) praktis sama dengan baris 18 (22 mnt 46 dtk vs 22 mnt 42 dtk, selisih 4 dtk): hanya teks papan dan kartu yang berubah.

The Empty Grave (baris 20) 0,55 dtk/frame, ±14% lebih lambat per frame daripada The Next Recipient (0,48): model Polyfork (gedung frontier, ±80 nisan, ±260 pelayat instanced) lebih berat daripada balok buatan sendiri, sesuai uji Polyfork sebelumnya (0,56). Total tetap mirip (23 mnt 41 dtk vs 22 mnt 42 dtk) karena frame lebih sedikit (2.590 vs 2.836). Peringatan sfx-laci menutup VO diperbaiki (vol .2→.1) lewat --padu-ulang.

Uji kota modern (baris 21–22, hanya 48 frame, tidak di-commit): kota besar ±1,9 juta segitiga membuat render ±0,79 dtk/frame,
±44% lebih lambat daripada The Empty Grave (0,55). Optimasi per petak + saring benda kecil menurunkannya ke ±0,64 dtk/frame
(±19% lebih cepat dari sebelum optimasi, ±16% lebih lambat dari The Empty Grave), gambar praktis sama. Video 60 dtk (±1.440 frame)
di kota ini diperkirakan ±16 mnt render frame. Muat halaman ±13 dtk sekali per render (model 20 MB).

The Price of Nothing (baris 23) 0,73 dtk/frame: ±14% lebih lambat per frame daripada uji kota modern sesudah optimasi (0,64, baris 22) dan ±33% lebih lambat
daripada The Empty Grave (0,55, baris 20). Penyebab: bayangan matahari aktif di hampir semua bidikan (uji kota tanpa bayangan) dan lebih banyak tokoh.
Total 25 mnt 19 dtk vs 23 mnt 41 dtk (The Empty Grave): +1 mnt 38 dtk walau frame lebih sedikit (2.072 vs 2.590). Tanpa peringatan audio.

Pasar Mimpi (baris 24) 0,66 dtk/frame: ±10% lebih cepat per frame daripada The Price of Nothing (0,73, baris 23), setara uji kota modern sesudah optimasi (0,64, baris 22).
Penyebab: bidikan malam/pasar/ungu/kamar tanpa bayangan matahari, kamar tidur menyembunyikan seluruh kota, dan tanpa model Polyfork.
Total 30 mnt 15 dtk vs 25 mnt 19 dtk: +4 mnt 56 dtk karena frame ±32% lebih banyak (2.736 vs 2.072, video 114 dtk). Tanpa peringatan audio, puncak -1,3 dBTP.

Pasar Mimpi render ulang (baris 25) 0,71 dtk/frame: ±7% lebih lambat daripada render pertama (0,66, baris 24), +2 mnt 1 dtk total untuk frame yang sama.
Penyebab: kamera lebih jauh memperlihatkan lebih banyak kota (bangunan, mobil, warga, lampu) di setiap bingkai. Masih ±3% lebih cepat per frame daripada The Price of Nothing (0,73). Tanpa peringatan audio.

Pintu Tambahan (baris 26) 0,57 dtk/frame: ±20% lebih cepat per frame daripada Pasar Mimpi render ulang (0,71, baris 25) dan ±14% lebih cepat daripada Pasar Mimpi pertama (0,66, baris 24).
Penyebab: ±40% bidikan di bengkel tertutup (seluruh kota disembunyikan), bayangan hanya di bidikan siang, dan sedikit lampu titik; portal cermin (render kedua 400×864) hanya di satu bidikan.
Total 29 mnt 33 dtk vs 32 mnt 16 dtk (baris 25): 2 mnt 43 dtk lebih singkat walau frame ±14% lebih banyak (3.131 vs 2.736, video 130 dtk). Tanpa peringatan audio, puncak -1,3 dBTP.

**Aturan: setiap video baru WAJIB mencatat waktu render (mulai, selesai, frame, dtk/frame) sebagai baris baru
di tabel ini dan membandingkannya dengan baris sebelumnya di laporan akhir.**
