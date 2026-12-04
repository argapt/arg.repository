# Timeline sejarah

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 84. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-data.html` ditambah contoh terdekat `assets/contoh/grafik-balap.html`.

Ruang arsip museum yang gelap: latar hijau botol tua bervinyet, satu garis waktu emas pudar yang terus bergulir, dan tahun raksasa serif krem yang berganti dengan digit bergulir seperti penghitung mekanis. Tiap peristiwa adalah kartu berbingkai putih tulang berisi foto arsip duotone (hijau tua → krem) atau ikon garis yang digambar kode, judul pendek, dan satu baris keterangan; kartu jatuh miring sedikit dan menempel saat penanda tahunnya lewat. Garis berjalan lambat di masa sepi, cepat melompati abad, dan berhenti 2–3 dtk di tiap peristiwa. Takarir kata demi kata di bawah; pindah era dengan gulir cepat berblur, tanpa potongan.

**Cocok untuk**: sejarah negara dan kota, riwayat penemuan, biografi tokoh yang sudah wafat, evolusi sebuah benda, "dulu vs sekarang" lintas dekade.

**Starter dan setelan**
- `starter-explainer-data`: satu kanvas 2D `render(t)`, `teks()`, `bagi()`, `bulat()`, `mix()`, `eo`, `bk`, dan kalimat per kata `DATA.kalimat`. Dari `grafik-balap.html` diambil jadwal tahun Hermite monoton `JM` + `tahunPada()` (kunci `jalan:[[detik,tahun],…]`, dua kunci sama = tahan), garis waktu berisi dengan kenop, dan baris sumber. Tanpa WebGL.
- **9:16**: garis waktu **tegak** di x 150, y 150–1500, bergulir ke atas; tahun besar rata kanan x 930, y 330; kartu di x 210–930 (foto 4:3 lebar 600, judul 52 px, keterangan 40 px, dua baris paling banyak); takarir 66 px di y 1300–1440; sumber 30 px y 1480. 16:9: garis mendatar y 760 bergulir ke kiri, tahun besar kiri atas (70, 300), kartu di atas garis, takarir y 880.
- **Huruf**: Bodoni Moda 700 (tahun besar 220–260 px, angka lurus), Source Sans 3 700 (judul kartu, takarir), Source Sans 3 600 (keterangan, sumber).
- **Palet wajib**: latar #10241D → #08140F, garis redup #3C5A4C, emas #CFA75B, krem #EFE6D2, putih tulang #F6F1E6, merah anggur #8E2B35, redup #9DB2A5.

**Resep teknis**
- Posisi gulir = `tahunPada(t)` dipetakan lewat skala bertingkat per era (mis. 1500–1900: 2 px/tahun, 1900–2025: 14 px/tahun), jadi abad sepi dilewati cepat tetapi garis tetap bersambung.
- Tahun besar odometer: tiap kolom digit menggulung sendiri, kolom ke-p bergerak hanya saat kolom di bawahnya melewati 9 (`q=tahun/10^p`, `pos₀=q`, `posₚ=floor(q)+sm((posₚ₋₁ mod 10)−9)`), diklip per kolom; lebar kolom = digit terlebar supaya tidak bergoyang.
- Foto duotone dipanggang sekali saat dimuat: `filter='grayscale(1) contrast(1.15)'` ke kanvas bantu, lalu `multiply` hijau #10241D dan `screen` krem #EFE6D2. Bingkai 14 px + bayangan (0, 12) blur 30 α .45, rotasi ±2° dari `hash` nomor kartu.
- Kartu masuk saat penanda lewat: jatuh 60 px + putar 4° → posisi dengan `bk()` 0,45 dtk; keluar memudar ke α .35 dan mengecil .9, tetap di garis.
- Node lingkaran emas r 14 menyala saat dilewati (cincin membesar 1 → 2, α 1 → 0, 0,6 dtk); garis terisi emas sampai posisi sekarang, sisanya redup.
- Tanpa foto: ikon garis digambar kode (goresan 6 px krem, ujung bulat) di kotak duotone yang sama.

**Gerak khas**
- Gulir mengalir lalu melambat tepat di tahun peristiwa (Hermite, tidak pernah patah), kartu jatuh menempel, tahun berhenti menggulung.
- Lompatan abad: gulir cepat dengan blur gerak tiga salinan α .16 (cara blur bar `grafik-balap.html`), digit tahun berputar kabur.
- Peristiwa puncak: latar berdenyut ke merah anggur α .25 sesaat dan kartu sedikit membesar (zoom 1,08).
- Penutup: kamera mundur memperlihatkan seluruh garis dengan semua node menyala.

**Jebakan**
- Bodoni dengan angka gaya lama turun di bawah garis; pastikan angka lurus atau ukur tinggi digit sebelum menyusun kolom.
- Foto arsip berwarna campur membuat layar kacau; semua foto lewat duotone yang sama.
- Kartu yang berdekatan tahunnya saling timpa: kartu lama bergeser ke kiri node dan kartu baru ke kanannya (16:9), atau beri jarak minimal 380 px (9:16).

**Jangan**
- Memakai foto berhak cipta tanpa izin; hanya foto domain publik atau milik user, sumbernya ditulis.
- Menulis tahun atau peristiwa tanpa sumber, atau menampilkan tokoh yang masih hidup tanpa izin user.
