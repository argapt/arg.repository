# Angka besar kinetik

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 85. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-data.html` ditambah contoh terdekat `assets/contoh/grafik-balap.html`.

Tipografi poster datar ala cetak Swiss: satu angka raksasa memenuhi layar, digitnya menggulung seperti penghitung lalu mendarat dengan hentakan, satuannya meluncur masuk dari balik garis, dan perbandingan cepat menyusul ("= 47 lapangan bola", deret ikon yang berlipat). Latar berganti warna di tiap angka baru lewat sapuan lingkaran dari angka itu: krem, tinta, merah-oranye, kobalt. Tempo mengikuti VO: angka mendarat tepat pada kata angkanya, ketukan 0,5–0,8 dtk, tidak pernah diam lebih dari 0,6 dtk. Tanpa bayangan, kilau, atau 3D; kontras warna adalah efeknya.

**Cocok untuk**: fakta berangka yang mengejutkan, statistik dan persen, intro dan opener, iklan dengan satu angka hasil, rekap tahunan.

**Starter dan setelan**
- `starter-explainer-data`: kanvas 2D `render(t)`, `fmt`, `bagi()`, `teks()`, `mix()`, `eo`, `bk`, kalimat per kata `DATA.kalimat`, dan MODUL SUARA. Dari `grafik-balap.html` diambil `JM` + `tahunPada()` sebagai kurva hitung (kunci `[detik, nilai]`), blur gerak tiga salinan, stiker pop, dan baris sumber. Tanpa WebGL.
- **9:16**: angka pusat (540, 760), lebar ≤ 860 px (420–620 px tinggi huruf; mengecil sampai batas itu, bukan di bawah 220); satuan 96 px di y 1000; kalimat 64 px y 1200–1400; sumber 30 px y 1470. 16:9: angka 520–700 px di kiri-tengah, satuan 110 px di kanannya, kalimat y 900.
- **Huruf**: Anton 400 (angka, satu ketebalan), Figtree 800 (satuan, kalimat, stiker), Figtree 600 (sumber).
- **Palet wajib**: krem #F2ECE0, tinta #141414, merah-oranye #FF4A1C, kobalt #2238D6, abu hangat #B9B2A6, putih #FFFFFF.

**Resep teknis**
- Odometer per kolom digit: `q=v/10^p`, `pos₀=q` untuk satuan dan `posₚ=floor(q)+sm((posₚ₋₁ mod 10)−9)` untuk p > 0 (carry dari posisi kolom di bawahnya, bukan dari pecahan q, supaya angka akhir diam utuh); strip 0–9 digeser `−pos·tinggi` dan diklip ke kotak kolom. Lebar kolom = digit Anton terlebar (diukur sekali sesudah font termuat); titik ribuan kolom sempit sendiri.
- Kurva hitung v(t): ease-out eksponensial 0,9–1,4 dtk ke nilai akhir, lalu mendarat: skala 1,08 → 1 dengan `bk()` 0,25 dtk + guncang 6 px meluruh.
- Satuan dan kalimat masuk dari balik garis: diklip persegi, naik 0,25 dtk `eo`; keluar dengan klip menyapu ke atas.
- Ganti latar: lingkaran warna berikut membesar dari pusat angka (r = `eo(u/.35)` × diagonal), warna angka berganti ke pasangan kontrasnya (krem ↔ tinta, merah-oranye → krem, kobalt → putih). Ganti latar hanya saat angka baru, bukan tiap kata.
- Perbandingan: ikon sederhana digambar kode (goresan tebal, satu warna) berjajar grid dan muncul berurutan 0,02 dtk/ikon (≤ 120 ikon), atau dua batang datar yang tumbuh; konversinya dihitung dari data bersumber.
- Selalu ada gerak: angka bernapas (skala 1 ± .008, 0,7 Hz) dan geser pelan 4 px/dtk di antara ketukan.

**Gerak khas**
- Hitung naik berblur → mendarat menghentak → satuan meluncur → sapuan warna ke angka berikutnya.
- Angka besar mengecil dan pindah ke pojok kiri atas (60 px) sebagai "angka sebelumnya" saat angka pembanding masuk.
- Penekanan: satu digit atau kata kunci diberi kotak merah-oranye yang tumbuh dari kiri 0,2 dtk.
- Waktu tiap kata dari "Waktu per kata" di `references/suara-elevenlabs.md`.

**Jebakan**
- Angka panjang ("1.200.000") melewati 860 px: tulis "1,2 juta" dengan "juta" sebagai satuan.
- Sapuan warna tiap 0,3 dtk melelahkan mata; satu ganti latar per angka (±2–3 dtk).
- Mengukur lebar digit sebelum Anton termuat menggeser semua kolom di frame awal; muat lewat `document.fonts.load` dulu.

**Jangan**
- Memakai angka tanpa sumber (tandai "data contoh" bila rekaan) atau klaim hasil produk yang tidak bisa dibuktikan.
- Menambah bayangan, gradien, bevel, glow, atau lebih dari dua warna selain latar dalam satu layar.
