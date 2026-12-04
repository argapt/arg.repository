# Arcade vektor

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 78. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-kanvas.html` ditambah contoh terdekat `assets/contoh/neon-gelap.html`.

Layar mesin arcade vektor awal 80-an: hitam pekat tanpa isi warna, semua benda hanya garis tipis bercahaya yang meninggalkan jejak fosfor sesaat.
Kapal, planet, roket, grafik, dan huruf tersusun dari ruas lurus yang berputar dan melayang; ledakan adalah ruas-ruas yang terpental. Skor dan angka
besar ditulis dengan huruf garis di atas layar. Benda baru tergambar ruas demi ruas, dan pindah adegan lewat semua garis yang tersedot ke tengah lalu
dunia baru tergambar ulang.

**Cocok untuk**: antariksa dan fisika gerak, angka yang dihitung naik, "level" dan tantangan, intro kanal gim, teaser teknologi.

**Starter dan setelan**
- `starter-explainer-kanvas`, `POST={mode:0,cahaya:true,bloom:1.2,butir:.04,vig:.4}`, `mulai('#020406')`, tanpa WebGL, ±0,1 dtk/frame. Dari
  contoh terdekat diambil goresan berlapis ala `strokeArc()` (lebar beralfa rendah → inti putih), semua garis di `gc` (`lighter`) supaya ikut bloom.
- **9:16**: skor di (90, 160) rata kiri dan (930, 160) rata kanan, arena y 300–1450, takarir y 1300–1460, benda ×1,25 (16:9: skor di y 70).
- **Huruf**: skor dan angka besar = huruf garis buatan sendiri (glif = daftar ruas di kisi 4 × 6, tinggi 90–140 px); takarir dan label **Audiowide**
  60–72 px digambar `strokeText` 2,2 px, bukan diisi.
- **Palet wajib**: hitam `#020406`, garis `#E6F2FF`, biru `#5CB8FF`, kuning `#FFE45C`, magenta `#FF5CD1`, hijau `#7CFFB2`; satu benda satu warna.

**Resep teknis**
- Benda = `[[x0,y0,x1,y1],…]` di koordinat lokal, diputar dan diskala sendiri; ujung ruas yang bertemu diberi titik terang kecil.
- Jejak fosfor: benda bergerak digambar juga di `t − i/60` untuk i 1–4 dengan alfa `.4^i`; tetap fungsi dari t, tanpa sisa frame.
- Tergambar ruas demi ruas: ruas ke-k tampil di `t0 + k·.03`, ruas yang sedang digambar memanjang dari ujung awal.
- Ledakan: tiap ruas benda diberi arah dan putaran dari `hash`, terlempar dan meredup 0,8 dtk, plus 20 titik percik.
- Bintang = 80 titik 1–2 px yang berkedip `hash(floor(t·8))`; garis cakrawala atau orbit = poligon 64 ruas.

**Gerak khas**
- Benda melayang dan berputar pelan terus; kapal berbelok dengan jejak fosfor tipis.
- Skor melonjak dengan angka berkedip 3 kali di tiap fakta, layar sedikit bergetar 6 px saat ledakan.
- Garis tersedot ke tengah 0,4 dtk lalu dunia baru tergambar ruas demi ruas.

**Jebakan**
- Garis di atas 3 px plus bloom menjadi pita tebal: inti 1,2–1,6 px, pendar dari goresan lebar beralfa rendah.
- Teks yang diisi (`fillText`) memecah kesan vektor; huruf garis kecil di bawah 60 px tidak terbaca di HP.
- Terlalu banyak warna sekaligus terasa seperti Neon gelap: paling banyak tiga warna garis per adegan.

**Jangan**
- Meniru kapal, musuh, atau tata layar gim arcade yang dikenal (batu bergerigi + kapal segitiga khas), atau nama dan logonya.
- Memakai bidang berwarna, gradien isi, atau tekstur.
