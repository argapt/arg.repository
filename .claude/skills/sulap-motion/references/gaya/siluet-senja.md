# Siluet senja

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 81. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-panggung.html` ditambah contoh terdekat `assets/contoh/stickman.html`.

Ruangan sore yang tenang: semua benda dan tokoh orisinal adalah siluet ungu kecokelatan di depan jendela besar yang bercahaya. Matahari rendah
masuk sebagai petak jingga miring di lantai dan dinding, dengan bayangan kusen dan tirai yang bergoyang, debu berkilau di berkasnya, dan garis hangat
tipis di tepi siluet. Jam dinding terus berdetak; waktu bergeser dari sore keemasan ke senja merah muda, petak cahaya naik ke dinding dan memerah.
Tempo pelan; pindah adegan lewat jarum jam yang berputar cepat sementara cahaya ikut bergeser.

**Cocok untuk**: refleksi dan cerita pribadi, kebiasaan harian dan waktu ("ke mana perginya 3 jam?"), nostalgia, kesehatan mental.

**Starter dan setelan**
- `starter-explainer-panggung`, tanpa WebGL, ±0,1 dtk/frame. Dari contoh terdekat: `G` `R` `PA` `CI` `EL` `LN`, `J()` + `ik()`, `pendar()`, `linier()`,
  berkas `SINAR` (`screen`), persegi multiply seperti `MALAM`, `jarumJam` / `jarumMenit`, `takarir()` + `tataTakarir()`.
- **9:16**: jendela x 560–1000 y 260–900, jam (230, 360) r 80, tokoh y 700–1250, takarir y 1250–1480 (16:9: jendela x 1180–1760, takarir y 860).
- **Huruf**: takarir **Spectral** 400 italic 64–72 px, kata aktif **Spectral** 700 italic; judul pembuka 110 px.
- **Palet wajib**: siluet `#1C1020`, dinding `#2E1A2C`, langit `#FFD08A #F48B6A #B8507A`, cahaya `#FFB070`, takarir `#FBEBDD`, kata aktif `#FFC36B`.

**Resep teknis**
- Ruangan digambar sekali sebagai siluet (kursi, meja, rak, tanaman, cangkir); tepi yang menghadap jendela diberi `LN` 2 px `#FFB070` α .7.
- Petak cahaya = poligon kaca jendela yang diproyeksikan miring ke lantai dan dinding, dikurangi kusen (`clip-path`), dengan `screen`; sudut dan
  tinggi petak = jam dunia, satu fungsi dari t, jadi semua bayangan bergerak serempak.
- Waktu: warna langit, petak, dan persegi multiply di-`lerp` dari sore ke senja menurut jam dunia itu; jarum detik melangkah tiap 1 dtk.
- Debu: 30–40 titik `CI` cahaya muda yang hanya tampak di dalam petak cahaya (`clip-path` yang sama), melayang pelan dan berkilau.
- Tirai: `PA` bergelombang dengan sinus 0,4 Hz; bayangannya di lantai ikut bergoyang karena dipotong dari poligon petak.

**Gerak khas**
- Tokoh bergerak pelan dan nyata (menuang teh, membalik halaman, menyiram tanaman), napas dan kepala menoleh.
- Petak cahaya merambat pelan sepanjang video; tidak ada frame yang benar-benar diam.
- Ganti adegan: jarum menit berputar 1 putaran dalam 0,8 dtk, cahaya melompat ke jam berikutnya.

**Jebakan**
- Siluet hitam murni tampak seperti lubang: pakai `#1C1020` dan beri garis tepi hangat.
- Petak cahaya yang bergerak sendiri tanpa jendela dan jam terasa acak: semuanya dari satu jam dunia.
- Takarir krem di atas petak cahaya terang tenggelam: letakkan di lantai yang gelap atau beri bayangan lembut gelap.

**Jangan**
- Memakai layar kertas berlampu, lubang hias, atau boneka bertangkai ala Wayang siluet.
- Memberi warna isi pada tokoh atau benda; warna hanya di cahaya, langit, dan takarir.
