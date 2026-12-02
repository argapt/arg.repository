# Terminal hijau

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 76. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-kanvas.html` ditambah contoh terdekat `assets/contoh/neon-gelap.html`.

Layar tabung monokrom komputer lawas yang memenuhi bingkai: kaca hitam kehijauan bersudut membulat, garis pindai rapat, pantulan miring samar, dan
teks fosfor hijau yang diketik huruf demi huruf dengan kursor kotak berkedip. Huruf yang baru muncul menyala lebih terang lalu meredup. Angka tampil
sebagai batang blok `█▓▒░` yang terisi, tabel bergaris, dan peringatan berwarna terbalik. Pindah adegan dengan layar dibersihkan baris demi baris;
pembuka dan penutup = tabung menyala dari satu titik dan padam menjadi garis.

**Cocok untuk**: cara kerja internet, data, dan keamanan siber, "apa yang terjadi saat kamu menekan…", misteri dan teka-teki, teaser.

**Starter dan setelan**
- `starter-explainer-kanvas`, `POST={mode:0,cahaya:true,bloom:1.1,butir:.05,vig:.6}`: tanpa WebGL, jadi tetap jalan di lingkungan render yang gagal
  menggambar WebGL. Dari contoh terdekat diambil pola dua kanvas: teks fosfor di `gc` (`lighter`) sebagai sumber bloom, kaca dan pantulan di `g`, dan
  `gelap()` / `terang()` untuk blok terbalik. Ringan: ±0,12 dtk/frame.
- **9:16**: teks di x 90–930, y 200–1480, 32 kolom × 22 baris; huruf 46 px (16:9: 50 px, 60 kolom × 16 baris).
- **Huruf**: **Fira Code** 500 untuk semua teks (punya glif kotak dan blok); judul = teks yang sama berskala 2 dengan baris kosong.
- **Palet wajib** (hanya hijau): kaca `#030B06`, pendar `#0E3A1E`, fosfor `#4BFF7E`, redup `#1C7A3C`, sorot `#D2FFE0`, bezel `#14160F`.

**Resep teknis**
- Kisi karakter tetap: tiap huruf di `(x0+kolom·lw, y0+baris·lh)`, `lw` = lebar glif terukur; teks tidak pernah di-tween posisinya.
- Ketik: huruf ke-n tampil di `t0 + n/28` + jeda acak `hash` 0,1–0,25 dtk di spasi tertentu; terang = `1 + .8·e^(−6u)` sejak muncul.
- Kursor kotak setinggi baris, berkedip 2 Hz, diam menyala saat sedang mengetik; gulung = semua baris naik satu `lh` tanpa ease.
- Garis pindai: pola 1 × 3 px (baris gelap α .35) di atas komposit; satu pita terang lebar 140 px turun pelan 0,2 layar/dtk.
- Kaca: sudut membulat r 70 lewat `clip`, gradien radial `#0E3A1E` → `#030B06`, pantulan miring putih α .04, bezel di luar klip.
- Batang `████▓▒░░` tumbuh per karakter, α .6 (glif blok bertumpuk di `lighter` jadi garis putih), angkanya menghitung naik; peringatan = blok fosfor + teks `gelap()`.

**Gerak khas**
- Baris perintah `> ` diketik, jeda sebentar, lalu keluaran mengalir cepat (60–90 huruf/dtk) dan layar menggulung.
- Kursor berkedip di setiap jeda, jadi layar tidak pernah diam.
- Layar dibersihkan baris demi baris dari atas (0,3 dtk) saat ganti gagasan; tabung padam ke garis di akhir.

**Jebakan**
- Teks yang digambar di `g` tidak ikut bloom dan tampak seperti cetakan; fosfor harus di `gc`.
- Lebih dari ±10 baris terbaca sekaligus di 9:16 terlalu padat: baris lama diredupkan (α .45) atau digulung keluar.
- Bloom di atas 1,3 meleburkan huruf 46 px: naikkan terang huruf baru, bukan bloomnya.

**Jangan**
- Menampilkan antarmuka sistem operasi, logo, atau nama perusahaan komputer.
- Memakai warna lain, ikon bergambar, atau teks yang muncul dengan fade halus.
