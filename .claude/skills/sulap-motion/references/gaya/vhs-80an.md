# VHS 80-an

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 74. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/liminal-horror.html`.

Rekaman kamera video keluarga atau acara TV 80-an yang terang dan ceria: ruang tamu berpesta, panggung studio warna-warni, halaman sekolah siang.
Warna jenuh yang luntur ke samping, hitam terangkat keunguan, garis pindai halus, pita tracking yang sesekali merayap, tanggal kamera oranye, dan
judul acara yang diketik. Kamera genggam zoom maju-mundur; pindah adegan lewat "rekam-berhenti" (gambar beku, pita derau, adegan baru). Bedanya dengan
Liminal Horror: terang, ramai, hangat, dan tidak menegangkan.

**Cocok untuk**: nostalgia dan "dulu vs sekarang", sejarah keluarga dan acara, tren 80–90-an, iklan bernuansa kenangan.

**Starter dan setelan**
- `starter-explainer-3d`; dari contoh terdekat diambil shader VHS `POST.mode=2` versi `uAcak` (derau aman untuk video panjang), `genggam()` untuk
  goyang tangan, dan `osdGambar()` sebagai pola OSD di kanvas 2D di atas gambar (tetap tajam di luar pass VHS).
- Render: `rtFull` 0,4 resolusi, ACES 1,1, `POST={mode:2,grain:.12,vig:.35}`, garis pindai starter dipakai lagi; ±0,2 dtk/frame.
- **9:16**: fov 62 (16:9: 42), jarak 7–9, tinggi mata 1,4–1,6; tanggal di (915, 1416) rata kanan, judul di x 90 y 214–420.
- **Huruf**: OSD dan tanggal **Share Tech Mono** 64–70 px; judul acara dan takarir **Righteous** 96–110 px / 54 px bergaris hitam 6 px.
- **Palet wajib**: `#E0533F` `#F2C14E` `#3FA7A0` `#4A6FB5` krem `#F3E6CC`, hitam `#2A1F2E`, tanggal `#FF9A3C`, OSD `#F6F4EC`.

**Resep teknis**
- Dunia `lowpoly()` + `MeshLambertMaterial` berwarna palet, `DirectionalLight` hangat + `HemisphereLight` terang, tanpa bayangan.
- Luntur warna: di shader, kanal merah digeser `+.004` dan kroma dikaburkan 8 ketukan mendatar; luma tetap tajam (khas pita).
- Pita tracking: pita `bd` dari starter dengan kekuatan .02 hanya 0,6 dtk tiap 4–6 dtk; di luar itu .004.
- Rekam-berhenti 0,35 dtk: `render(tBeku)` diulang, `bd` .05 di seluruh layar, lalu adegan baru dengan garis putih di tepi bawah.
- Judul acara diketik di kanvas OSD 2D, bukan di dunia 3D: huruf ke-n muncul di `t0+n/14`, kursor kotak berkedip 3 Hz.
- Tanggal kamera `JUN.12 1987` + jam yang berjalan dari `t`; zoom digital "x8" sesaat saat fov menyempit.

**Gerak khas**
- Zoom genggam: fov 42 → 24 dalam 0,5 dtk lalu menahan, kadang meleset dan dikoreksi.
- Rekam-berhenti di tiap ganti topik; pita tracking merayap naik di bidikan panjang.
- Tokoh lowpoly melambai ke kamera, balon dan konfeti bergoyang; tidak ada bidikan yang diam.

**Jebakan**
- Grain di atas .2 dan render 0,24 membuat gambar kelam seperti Liminal Horror; jaga terang dan render 0,4.
- `uT` mentah di `sin()` GPU jadi gelombang sesudah ±15 dtk: pakai `uAcak` dari contoh. OSD dan takarir di kanvas 2D atas, bukan di dunia 3D, supaya
  tidak ikut kabur oleh pass VHS.

**Jangan**
- Memakai satu cahaya kuning di ruang gelap, sosok samar, atau OSD REC putih ala Liminal Horror.
- Menampilkan logo stasiun TV, kaset, atau kamera.
