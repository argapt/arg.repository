# Whiteboard animation

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 44. Gaya resep: belum ada contoh lengkap, jadi titik awalnya rig `assets/starter-explainer-piksel.html` ditambah contoh terdekat `assets/contoh/chalkboard-style.html`.

Papan putih yang panjang dan bersih. Tangan berlengan kemeja memegang spidol hitam dan terlihat menggambar ilustrasi garis demi garis, lalu menulis judul dan label dengan huruf spidol tebal. Garis hitamnya opak tanpa butir, dengan satu-dua aksen merah dan biru. Bedanya dengan Chalkboard Style: papannya putih, alatnya spidol, tangannya realistis, dan tidak ada yang dihapus. Begitu satu ilustrasi selesai, kamera bergeser ke bagian papan yang masih kosong, dan di akhir zoom keluar memperlihatkan seluruh papan yang tersambung panah.

**Cocok untuk**: explainer bisnis dan proses, presentasi jualan, langkah-langkah, ringkasan buku, edukasi orang dewasa.

**Starter dan setelan**
- Rig dari `assets/starter-explainer-piksel.html` (jam `tl`, `render(t)`, pemutar, MODUL SUARA, FOOTAGE) dengan satu kanvas penuh. Dari `chalkboard-style.html` diambil `garisP`, `lingkaranP`, `panahP`, `poliP`, `arsirP`, `sambung`, `ubahP`, progres `kapur()`, `tulis()`, dan `teksKapur()`, `LAJU`, `posTangan()` dan `tangan()`, serta `zoom()` dengan `KAMERA`. Butir `GR`, `hapus()`, papan hijau, kayu, dan rak dibuang.
- Dunia = satu papan sepanjang 3–4 layar; kamera menggeser x (16:9) atau y (9:16). Unsur yang selesai dipanggang ke kanvas papan, jadi per frame hanya unsur aktif yang digambar. Tanpa WebGL.
- **9:16**: bagian-bagian papan ditumpuk tegak (1920 px per bagian); ilustrasi di x 90–990, y 260–1250; judul di y 160–260 dan label di y 1300–1480; tangan dari kanan bawah.
- **Huruf**: judul **Permanent Marker** 96 px; label **Architects Daughter** 54 px (9:16: 60 px).
- **Palet wajib**: papan `#FBFBF8` dengan pantulan diagonal `rgba(255,255,255,.6)` dan bekas samar `rgba(150,160,170,.05)`, tinta `#1A1A1A`, merah `#D7322E`, biru `#2457C5`, kulit `#E9BB98`, garis kulit `#9B6B4E`, manset `#E7EEF6`, badan spidol `#F2F2F2`.

**Resep teknis**
- Tinta spidol = goresan tunggal opak 6–9 px berujung bulat. Awal dan akhir jalur diberi titik r + 1 px (tinta mengendap). Arsir aksen pakai `arsirP` berjarak 10 px, atau isi datar alfa .85.
- Urutan per ilustrasi: garis luar (`poliP`, `lingkaranP`), detail, lalu warna aksen. Tangan berganti spidol dalam 0,1 dtk: keluar bingkai, lalu masuk dengan tutup spidol berwarna lain.
- Tangan kanan lebih besar dan lebih nyata daripada tangan Chalkboard: jari berbuku, kuku, dan bayangan lembut di papan (geser (25, 35), alfa .15). Spidol dipegang miring 40°, dan ujungnya adalah titik progres.
- Variasi: tangan menarik potongan ilustrasi jadi dari luar bingkai lalu menempelkannya ke papan.
- Tempo: garis 1.500–2.500 px/dtk dan teks 12–15 huruf/dtk; tulis `dur` tiap unsur sendiri. Ilustrasi cukup 6–20 goresan.
- Kamera: tiap ilustrasi selesai → geser satu layar 0,7 dtk (ease in-out) sambil zoom 1 → .92 → 1; zoom keluar ke seluruh papan di akhir.

**Gerak khas**
- Tangan hampir tidak pernah lepas dari papan.
- Garis tergambar progresif mengikuti ujung spidol.
- Ilustrasi yang jadi bergerak kecil lewat `ubahP` (roda berputar, panah berdenyut).
- Kamera menggeser papan dan zoom keluar di akhir.

**Jebakan**
- Butir kapur atau papan gelap menjadikannya Chalkboard Style.
- Menghapus papan meniru Chalkboard Style; di sini kamera yang pindah.
- Putih murni `#FFFFFF` dengan tinta pekat silau di ponsel; pakai `#FBFBF8` dan pantulan.
- Ilustrasi terlalu detail membuat tempo melambat.

**Jangan**
- Menampilkan merek atau logo spidol.
- Memakai huruf mesin di papan; semua teks ditulis tangan.
- Meniru tokoh atau tata papan kanal whiteboard terkenal.
