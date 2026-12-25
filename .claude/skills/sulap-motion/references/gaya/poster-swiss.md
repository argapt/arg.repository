# Poster Swiss

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 51. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-data.html` ditambah contoh terdekat `assets/contoh/grafik-balap.html`.

Tipografi bergerak bergaya Swiss modernis: kisi kolom tegas, huruf sans tebal rata kiri yang sangat besar, angka terpotong tepi bingkai, dan
bentuk geometri primer (lingkaran, persegi, segitiga, garis tebal) merah, hitam, dan satu warna primer lain di putih datar. Elemen melompat
dari sel ke sel kisi dengan hentakan pendek dan bentuk berputar tepat 90°. Beda dari Poster retro (14): tanpa kertas tua, raster, 3D, dan ilustrasi.

**Cocok untuk**: angka dan statistik, definisi dan istilah, langkah berurutan, pengumuman acara, teknologi dan desain.

**Starter dan setelan**
- Starter data: satu kanvas 2D, `render(t)` fungsi murni dari t, tanpa WebGL. Dari contoh terdekat diambil `teks()` (dengan `ls` negatif),
  `bagi()` untuk memecah kalimat per lebar kolom, `bulat()`, `fmt()`, serta ease `eo` dan `bk`. Bendera, batang, dan tahun hantu tidak dipakai.
- **9:16**: 6 kolom lebar 126 px, parit 20 px, x 70–926; garis dasar 24 px; judul mulai y 170, angka besar boleh keluar tepi kanan, takarir
  y 1250–1480 di 4 kolom kiri. 16:9: 12 kolom, margin 96 px, parit 24 px.
- **Huruf**: judul dan angka **Inter Tight** 900 140–320 px (tracking −0,03 em); takarir **Inter Tight** 700 60 px; label **Inter Tight**
  500 38 px kapital berspasi.
- **Palet wajib**: putih `#F2F0EB`, hitam `#111111`, merah `#E1251B`, biru `#1F4E9C`, kuning `#F2C200`, abu `#8E8E8A`. Satu adegan memakai
  merah + hitam + paling banyak satu warna lain.

**Resep teknis**
- `GRID={kol,parit,dasar}` dan dua fungsi posisi (kolom ke x, baris ke y); semua elemen ditulis dalam satuan kisi, jadi 9:16 dan 16:9 cukup beda angka kolom.
- Lompat sel: posisi lama ke baru dengan `bk()` 0,3 dtk; bentuk berputar 90° dengan `eo` 0,25 dtk. Tidak ada gerak melayang lambat.
- Kata masuk: tiap kata diklip persegi di garis dasarnya dan naik dari bawah garis dalam 0,22 dtk, jeda antar kata 0,06 dtk.
- Garis tebal 12–16 px tergambar kiri ke kanan; lingkaran tumbuh dari 0 dengan `bk()`; segitiga masuk berputar dari sudut.
- Kisi tampil tipis (alfa .08) di awal tiap adegan lalu memudar; tanda potong kecil di pojok bingkai tetap ada.
- Angka raksasa dipotong tepi bingkai dan menghitung naik dengan `fmt()`. Hanya bidang datar: ±0,03–0,06 dtk/frame.

**Gerak khas**: hentakan pendek 0,2–0,3 dtk lalu diam sebentar, berulang seperti ketukan, dan selalu ada satu elemen yang bergerak. Kata
disusun naik dari garis dasar, satu kata kunci berganti menjadi blok merah berhuruf putih, dan pita teks berjalan mendatar di satu baris
kisi. Pindah adegan: blok merah menyapu kolom demi kolom (jeda 0,03 dtk per kolom), lalu terbuka ke adegan baru.

**Jebakan**
- Rata tengah dan jarak acak merusak kesan Swiss; semua tepi kiri jatuh di garis kolom.
- Huruf raksasa di 9:16 yang dikecilkan supaya muat kehilangan tenaga; pecah per kata dengan `bagi()`.

**Jangan** memakai bayangan, gradien, tekstur kertas, raster titik, atau ilustrasi tokoh; jangan meniru poster museum, festival, atau merek tertentu.
