# Risograf

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 48. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-piksel.html` ditambah contoh terdekat `assets/contoh/komik-pop-art.html`.

Cetakan zine risograf yang bergerak: bentuk 2D datar dan huruf tebal dari **2–3 tinta neon** di kertas putih hangat. Tiap tinta punya pelat
sendiri, jadi tumpang tindihnya melahirkan warna baru (pink × biru = ungu), tinta berbintik butir, dan register cetak bergeser lalu bergetar
pelan. Ilustrasi tersendat 12 fps dan tiap adegan dicetak tinta demi tinta. Beda dari Poster retro (14): tanpa 3D, tanpa senja, paling banyak 3 tinta.

**Cocok untuk**: tips dan daftar, fakta gaya hidup, musik dan acara, promo produk anak muda, konten kreatif dan desain.

**Starter dan setelan**
- Rig starter piksel (jam `tl`, `render(t)`, pemutar, MODUL SUARA); lapis piksel dibuang, diganti satu kanvas penuh `W×H`, tanpa WebGL.
  Dari contoh terdekat diambil `benday()` (hanya untuk bayangan), `panggangKertas()`, `letup`, dan `pop()`.
- **9:16**: blok judul y 180–480 (dua baris 120 px), ilustrasi y 520–1180, takarir y 1240–1480 (≤ 3 baris 64 px), semua di x 70–930.
  16:9: teks di kiri x 110–820, ilustrasi di kanan 55 % layar.
- **Huruf**: judul dan angka **Bricolage Grotesque** 800 110–180 px; takarir **Bricolage Grotesque** 700 60–64 px; label **Space Mono** 700 36–40 px.
- **Palet wajib**: kertas `#F3EFE6`, pink fluoresen `#FF48B0`, biru `#0078BF`, kuning `#FFE800`; pengganti yang boleh: oranye fluoresen
  `#FF7A4D`, toska `#00A19B`. Satu video paling banyak tiga tinta, tanpa hitam.

**Resep teknis**
- Tiga kanvas pelat `W×H` berisi topeng (digambar hitam, alfa = kepekatan). Per frame: kertas → tiap pelat diwarnai (kanvas bantu diisi
  warna tinta lalu `destination-in` dengan topeng) → ditumpuk `multiply` ke kanvas utama dengan geser `REG[i]`.
- Register: geser dasar ±3–5 px per pelat ke arah berbeda + getar ±1 px yang berganti 6 kali per detik (`hash(floor(t*6)+i)`). Teks
  ditaruh di pelat biru dengan geser ≤ 2 px supaya tetap tajam.
- Butir: derau 512² dipanggang sekali; tiap pelat berwarna dipotong `destination-out` dengan pola itu (alfa .25–.35, offset beda per
  pelat), ditambah satu pita mendatar yang lebih pudar (rol kering).
- Gradasi hanya lewat `benday()` di satu pelat (`jarak` 9, sudut beda per pelat); bayangan benda = pelat kedua yang digeser, bukan warna gelap.
- Ilustrasi digambar di waktu tersendat `floor(t*12)/12`; kamera dan teks tetap mulus. Tiga pelat + `multiply` ±0,1–0,2 dtk/frame.

**Gerak khas**: adegan baru dicetak tinta demi tinta (kuning di 0, pink +0,15, biru +0,3 dtk), tiap pelat masuk dengan hentakan register.
Bentuk meletup dan berganti pose tersendat 12 fps, angka menghitung naik dalam langkah kasar, stiker bulat dan panah berdenyut di tumpang
tindih warna. Pindah adegan: lembar baru keluar dari mesin, didorong dari bawah 0,5 dtk dengan bayangan tipis di tepinya.

**Jebakan**
- `multiply` dengan alfa rendah membuat warna kusam; topeng pelat harus pekat (alfa ≥ .85) kecuali di butir.
- Geser register besar di teks kecil membuat huruf berbayang ganda; `ctx.filter` blur per pelat terlalu mahal, butir cukup dari pola.

**Jangan** memakai hitam, foto, gradien halus, atau lebih dari tiga tinta; jangan meniru zine, sampul album, atau poster bermerek.
