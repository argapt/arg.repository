# Koran tua

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 54. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-piksel.html` ditambah contoh terdekat `assets/contoh/manga-page.html`.

Halaman koran tua yang hidup: kertas kuning kecokelatan bernoda dan berlipat, nama koran berhuruf gotik, judul berita besar yang menghentak,
dan foto raster titik kasar yang bergerak di bingkainya. Kamera menelusuri halaman dari judul ke foto, spidol merah melingkari angka penting,
dan narasi tampil sebagai kliping yang ditempel miring. Adegan berganti dengan koran baru yang berputar masuk dari tengah layar.

**Cocok untuk**: sejarah abad ke-20, "pada hari ini", peristiwa dan penemuan besar, mitos lawas yang diluruskan, berita gaya retro.

**Starter dan setelan**
- Rig starter piksel (jam `tl`, `render(t)`, pemutar, MODUL SUARA); lapis piksel dibuang, diganti satu kanvas penuh `W×H`, tanpa WebGL. Dari
  contoh terdekat diambil `raster()` (`Path2D`), pola `panggangKertas()`, `kotak()` untuk kliping, dan `acak()`; panel dan efek bunyi tidak dipakai.
- **9:16**: halaman tabloid 1000 × 1500 di x 40–1040, y 120–1620; nama koran y 170–290, judul 2–3 baris y 320–700, foto 860 × 460 di
  y 740–1200, kliping takarir y 1250–1480. 16:9: halaman 1760 × 1000, judul di kiri, foto di kanan.
- **Huruf**: nama koran rekaan **UnifrakturMaguntia** 90–110 px; judul **Abril Fatface** 110–150 px; subjudul dan kliping **PT Serif** 700 56–64 px.
- **Palet wajib**: kertas `#E6D9B5`, kertas tepi `#C9B27F`, tinta `#1D1A16`, tinta pudar `#4B443B`, noda `#A8834C`, spidol merah `#9C2A20`.

**Resep teknis**
- Kertas dipanggang sekali: warna dasar + derau, 12–20 noda cokelat (gradien radial alfa .05–.15), tepi menggelap, lipatan tengah (garis
  terang + gelap 1 px), dan sobekan kecil di pinggir.
- Kolom isi = garis abu tinta pudar setebal huruf kecil dengan panjang acak berbenih, bukan teks kecil yang harus dibaca; garis kolom 2 px.
- Foto: adegan sederhana (siluet orang, kereta, asap) digambar ke kanvas kecil 240 × 128, dibaca `getImageData`, lalu `raster()` dengan
  `nada(x,y)` dari kanvas itu (`jarak` 7), diperbarui 12 fps sehingga geraknya tersendat seperti film lama.
- Judul menghentak: skala 1,25 → 1 dalam 0,18 dtk, lalu goresan tinta 2 px alfa .3 di sekeliling huruf (tinta merembes).
- Lingkaran spidol: elips tidak tertutup dari titik yang bergoyang ±4 px, tumbuh 0,4 dtk, lebar 7 px, dua lapis alfa .6 dan 1.
- Koran berputar: halaman berikut dipanggang ke kanvas, masuk dengan putar 4π → 0 dan skala .05 → 1 dalam 0,9 dtk (ease-out) + dua
  salinan bayangan alfa .25. Raster foto per frame: ±0,1–0,2 dtk/frame.

**Gerak khas**: kamera menggeser dan mendekat pelan per kunci (z 1 → 1,12) dari nama koran ke judul, foto, lalu kliping. Judul menghentak
di tiap berita baru, spidol merah melingkari angka atau kata kunci, dan kliping takarir ditempel miring ±3° satu per kalimat. Pindah adegan:
koran baru berputar masuk; penutup berupa tumpukan koran.

**Jebakan**
- Raster tanpa `Path2D` membuat `stroke()` berikutnya menggores semua titik (kotak hitam), sama seperti di contoh.
- Huruf gotik untuk judul atau takarir sulit dibaca; `getImageData` dari kanvas besar tiap frame lambat (foto cukup dari kanvas kecil).

**Jangan** memakai nama atau tata letak koran nyata, foto asli tokoh, berita palsu tentang orang nyata, atau warna selain spidol merah.
