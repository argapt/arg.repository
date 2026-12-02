---
name: di-kota-ini
description: Aturan kerja membuat video cerita bergaya 11 "Di kota ini" (In this town, kota balok 3D ala Roblox) di atas skill sulap-motion — horor/misteri dengan plot twist, voice over bahasa Inggris, takarir satu kata, tokoh utama bernama Rowan (rambut oranye, baju putih, celana cokelat) dan semua cerita dari sudut pandang Rowan, aturan mulut hanya bergerak saat dialog, dan aturan render cepat. Pakai setiap kali user meminta video "di kota ini", "in this town", cerita kota balok/Roblox, atau menyebut Rowan, tokoh utama, narator kota balok, atau serial horor kota ini, walaupun kata "skill" tidak disebut.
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
- Rambut oranye `#ee7413` (gaya `acak`), baju putih polos, celana cokelat. Jangan diubah antarcerita.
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

## 5. Takarir dan tampilan
- Teks di layar: **satu kata mengikuti VO**, waktu dari Scribe per kata. Buang `[tag]` audio, kosongkan takarir di akhir tiap klip.
- Angka dan kata kunci boleh dipetakan (`PETA`), misalnya Forty-eight menjadi 48.
- Tulisan "TOK" kuning di setiap pukulan kentongan. HUD hitung (misalnya "46 LIGHTS ON") dengan penurunan merah "-1".
- Cahaya per adegan lewat `suasana('siang'|'sore'|'senja'|'malam')`. Lampu jendela menyala atau padam lewat `lampu()`, layar hitam lewat overlay `#hitam`.
- Default 9:16 (`?r=169` untuk 16:9). Semua gerak dihitung dari `tl.time()` (deterministik).

## 6. Render
Terapkan `aturan-render-cepat.md` (di samping file ini): 720p lalu diperbesar, 24 fps (kecuali TikTok/Reels diminta 30), bayangan per adegan, matikan lampu dan objek tak terlihat, frame diam dipakai ulang, render paralel.
- Container tanpa GPU ±2,7 dtk per frame (video 63 dtk ±1,5 jam). Mac M1 jauh lebih cepat: sambungkan lewat Remote Control bila user mau.
- Perubahan audio saja: `render_mp4.py . --out x.mp4 --padu-ulang` (detik, tanpa render frame).
- Jalankan render lama di latar belakang, jangan menunggu aktif. Segmen 10 detik tersimpan di `.render-*/`, jadi bisa dilanjutkan.
- Peringatan sting menutup VO (selisih < 6 dB): turunkan volume efek, remix dengan `--padu-ulang`.
- Setelah selesai: cek jumlah frame, durasi, track audio, tanpa peringatan; kirim lewat SendUserFile.

## 7. Jebakan kamera (pelajaran dari proyek contoh)
- Pada pandangan menghadap +z, x lebih kecil tampak di kanan layar.
- 9:16 jauh lebih sempit: framing lebar dari 16:9 terpotong; naikkan fov atau mundurkan kamera.
- Hindari kamera dari belakang kepala tokoh; arahkan dari depan. Pastikan tokoh lain tidak menutupi jendela atau wajah.
- Cek setiap bidikan dengan snap, terutama close-up wajah (jangan terlalu dekat) dan adegan di dalam kamar.
- Nama konstanta di kode contoh bisa bertabrakan (`WB` adalah array warna batu); pakai nama baru yang unik.

## 8. Penutup tiap pekerjaan
Commit dan push di branch kerja. Jangan memuat berkas besar tanpa alasan (MP4 ±55 MB memicu peringatan GitHub). Hasil uji sementara diberi awalan `uji-` (sudah di-.gitignore).
