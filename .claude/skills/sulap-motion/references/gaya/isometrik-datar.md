# Isometrik datar

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 43. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-data.html` ditambah contoh terdekat `assets/contoh/grafik-balap.html`.

Kota, kantor, atau gudang 2D isometrik 30° di atas pulau petak tanah yang mengambang di latar krem polos. Tiap blok punya tiga sisi pastel (atas paling terang, kiri sedang, kanan paling gelap) tanpa perspektif dan tanpa garis tepi. Mobil kecil dan orang mungil beredar di jalur grid, pohon bulat bergoyang, jendela menyala, bangunan tumbuh dari tanah satu per satu, dan label pil melayang dengan garis penunjuk. Kamera hanya bergeser lurus dan zoom pelan, dan adegan berganti saat pulau berikutnya meluncur masuk dari kanan bawah.

**Cocok untuk**: cara kerja sistem (logistik, rantai pasok, layanan, sekolah, kantor), alur pelanggan, tata kota, data bisnis per lokasi.

**Starter dan setelan**
- `assets/starter-explainer-data.html` (satu kanvas, `render(t)` fungsi murni, jam `tl`), dengan latar gelap diganti krem. Dari `grafik-balap.html` diambil `shade()` untuk tiga sisi blok, `mix()`, `bulat()` untuk pil label, dan `teks()`. `nilai()` di sana khusus deret data per tahun; untuk satu angka label cukup `Math.round` dari nilai yang di-ease. Batang berbendera dan tahun hantu tidak dipakai.
- Proyeksi `iso(x,y,z)` = `[ox+(x-y)*.866*s, oy+(x+y)*.5*s-z*s]` (isometrik 2:1). Urutan gambar belakang → depan menurut x + y lalu z, dihitung sekali.
- **9:16**: pulau 7×7 petak, s 64 px, berpusat (540, 900) sehingga lebarnya ±776 px (x 152–928); label di y 200–420; takarir 60 px di y 1350–1480.
- **Huruf**: judul dan label **Outfit** 700 (judul 88 px, label 40 px); angka **DM Mono** 500.
- **Palet wajib**: latar `#F6F1E9`, tanah `#CFE6D4`, jalan `#B8BCCB`, lilac `#C9C2EE`, peach `#F7C6A8`, biru muda `#A9D3F0`, kuning `#F6E3A1`, tinta `#3A3F5C`. Sisi kiri `shade(warna,.86)`, sisi kanan `shade(warna,.72)`.

**Resep teknis**
- Blok `(x, y, w, d, h)` = tiga poligon. Jendela = jajaran genjang kecil berjarak tetap di sisi kiri dan kanan, menyala `#FFF3C4` bergiliran menurut fungsi acak berbenih (`hash` satu baris seperti di starter lain, karena starter data belum punya).
- Tumbuh: `h` naik dari 0 dengan ease back 0,4 dtk, dan bayang tanah (jajaran genjang `rgba(58,63,92,.12)` ke kanan bawah) ikut memanjang.
- Kendaraan dan orang bergerak di ruas lurus sepanjang sumbu x atau y saja, dan sprite-nya dicerminkan saat arah berganti. Pohon = dua lingkaran bertumpuk di atas batang pendek, bergoyang ±2°.
- Label: pil `bulat()` putih + garis penunjuk tegak ke atap + titik; angka di dalamnya menghitung naik (`Math.round` dari nilai yang di-ease), dengan pemisah ribuan titik.
- Grafik isometrik: batang = blok tipis di atas pelat, tingginya dari data, dengan angka di atas tiap batang.
- Pulau berikut masuk 0,6 dtk sepanjang sumbu isometrik sementara pulau lama keluar; tanpa larut.

**Gerak khas**
- Kendaraan dan orang beredar tanpa henti; asap dan awan kecil isometrik hanyut.
- Blok tumbuh berurutan tiap 0,08 dtk dengan sedikit lewat sasaran.
- Kamera geser lurus sepanjang sumbu isometrik, zoom 1 → 1,08.
- Label meletup lalu angkanya menghitung.

**Jebakan**
- Urutan gambar yang salah membuat blok depan tertutup blok belakang.
- Sudut 45° atau titik hilang membuatnya terasa 3D, bukan isometrik.
- Pastel tanpa satu warna gelap membuat label tenggelam; teks selalu tinta `#3A3F5C`.
- Koordinat pecahan membuat tepi berkedip saat kamera bergeser; bulatkan ke 0,5 px.

**Jangan**
- Memakai Three.js, perspektif, atau bayangan blur.
- Memasang logo atau ikon perusahaan dan aplikasi di gedung.
- Memakai latar gelap.
