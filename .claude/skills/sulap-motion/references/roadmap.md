# Roadmap — catatan pengembangan skill

Catatan ini dibuat agar siapa saja (manusia maupun AI) yang kelak membuka skill ini paham asal-usulnya,
bagian mana yang sudah terbukti berhasil, dan ke arah mana penyempurnaan berikutnya.

## Prinsip penyusunan

Hukum-hukum di `anti-ppt.md` dan resep di `techniques.md` lahir dari satu persoalan: hasil yang
terasa seperti presentasi. Prinsip yang dipegang: **yang dimasukkan ke skill hanyalah pelajaran yang
sudah digeneralisasi** — bukan warna, brand, atau kalimat spesifik dari proyek asalnya.

## Yang sudah terbukti (jangan mundur dari titik ini)

- Hukum satu kalimat + satu objek per adegan
- Rig kamera `#world` (latar ikut ter-zoom); push-through hanya bila ada alasannya
- Pan 3D per kata sebagai efek spesial yang dibatasi
- Motion blur berarah lewat filter SVG
- Determinisme penuh → scrub presisi + ekspor frame-by-frame
- Verifikasi visual dengan scrub + screenshot sebelum diserahkan
- Menggali sumber brand asli (logo vektor, token warna, klaim fitur)

## Arah pengembangan (kira-kira berurutan menurut prioritas)

1. **Audio sungguhan.** Saat ini spektrum/beat masih prosedural (sinus + BPM tetap). Tambahkan
   jalur: muat file audio → hitung FFT per frame di muka (offline, sekali saja) → simpan sebagai
   JSON → pemutaran tetap deterministik. JANGAN menganalisis secara real-time di render loop — itu
   merusak determinisme dan ekspor.
2. **Koleksi transisi.** Yang tersedia baru push-through, pan 3D, light leak. Kandidat berikutnya:
   whip-pan horizontal, roll (rotasi rig), rack-focus (blur berpindah di antara dua layer),
   match-cut bentuk (lingkaran spektrum → ikon bulat), zoom menembus huruf O/lubang logo.
3. **Menu konsep, bukan templat rundown.** Templat rundown per genre (misalnya
   hook→fitur→fitur→janji→logo→CTA) membuat semua opener cenderung berkerangka sama. Yang
   dikembangkan adalah menu di `opener-konsep.md`: tambahkan konsep baru dari proyek yang sudah
   diterima, jangan menambah urutan baku.
4. **Starter multi-file.** `assets/starter-opener.html` sengaja dibuat satu file supaya gampang
   disalin; siapkan juga versi terpisah (strukturnya di `architecture.md`) begitu ekosistem skill
   mendukung folder templat.
5. **Ekspor yang lebih mulus.** Alternatif selain potret per frame lewat Chrome: `MediaRecorder` +
   `canvas.captureStream` (cepat, kualitas lebih rendah), atau WebCodecs `VideoEncoder` (terbaik,
   kodenya lebih banyak). Juga preset ffmpeg untuk vertikal 1080×1920 (ubah konstanta stage → semua
   resep tetap berfungsi).
6. **Mempermudah review.** Skrip kecil yang otomatis memotret N momen penting (`tl.time(x)` →
   capture) lalu menyusun contact sheet — mempercepat siklus verifikasi visual yang kini masih manual.
7. **Kalibrasi selera lebih jauh.** Kumpulkan lebih banyak pasangan gagal→berhasil dari proyek-proyek
   berikutnya ke tabel di `anti-ppt.md`. Tabel itulah aset paling berharga skill ini.

## Godaan yang harus ditolak

- **Mengisi starter dengan konten contoh yang terlalu matang** — model akan menyalin gayanya
  mentah-mentah. Starter harus polos dari segi konten — dan juga polos dari segi URUTAN: tanpa adegan
  contoh yang kerangkanya bisa ditiru.
- **Hanya satu jawaban benar untuk tiap kegagalan.** Tabel gagal → berhasil yang cuma memuat satu
  perbaikan akan berubah menjadi templat baru. Tulis perbaikannya dalam bentuk menu (lihat
  `opener-konsep.md`).
- **Menumpuk efek demi efek.** Setiap efek baru wajib lolos uji: apakah ia gerakan kamera /
  pengungkap makna, atau sekadar gimmick? Gimmick cepat basi dalam hitungan bulan.
- **Menulis WAJIB/JANGAN tanpa alasan.** Format skill ini: aturan + alasannya + contoh kegagalannya.
  Aturan tanpa cerita pasti dilanggar oleh model berikutnya.
- **Terikat pada satu library.** GSAP + Three.js hanyalah pilihan bawaan, bukan identitas.
  Prinsipnya (kamera, determinisme, anti-PPT) juga berlaku untuk Remotion, Motion One, atau canvas
  murni.

## Memakai skill ini di AI lain

Folder ini mudah dipindahkan: `SKILL.md` + `references/` + `assets/` + `scripts/` hanya berisi
markdown, HTML, dan skrip. Untuk AI yang tidak mengenal sistem skill: tempelkan isi `SKILL.md`
sebagai instruksi, lampirkan `anti-ppt.md` + `techniques.md` saat sesi desain, `architecture.md` saat
sesi coding, dan berikan `starter-opener.html` sebagai titik awal kode.


## Sudah dikerjakan

- Explainer: gaya kartun+VO di 9:16 — `references/explainer.md`.
  Belum ada starter khusus explainer; kandidat berikutnya: `assets/starter-explainer.html` (stage
  9:16, helper say/unsay/photo/draw/cut/tint, syncAudio) supaya tidak perlu menulis ulang.
- Hasil satu file tanpa server; `seek()` sinkron; angka tabular.
