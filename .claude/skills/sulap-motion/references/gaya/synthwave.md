# Synthwave

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 77. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-kanvas.html` ditambah contoh terdekat `assets/contoh/neon-gelap.html`.

Perjalanan malam retro-futuristik: langit ungu tua yang menghangat ke magenta dan jingga di cakrawala, matahari besar bergaris mendatar yang separuh
tenggelam, pegunungan rangka kawat, dan lantai grid magenta yang mengalir ke arah penonton. Di tengahnya sebuah mobil orisinal dilihat dari belakang
melaju di jalan bertepi neon dengan lampu belakang merah menyala; pohon palem siluet lewat di kiri-kanan. Semuanya halus dan berpendar (bloom), bukan
piksel. Judul huruf krom, takarir neon sian. Pindah adegan lewat garis cakrawala yang menyala terang lalu dunia berganti warna.

**Cocok untuk**: teknologi dan masa depan, "dulu kita membayangkan…", intro kanal, musik dan hiburan, perjalanan dan kecepatan.

**Starter dan setelan**
- `starter-explainer-kanvas`, `POST={mode:2,wob:0,ca:.002,bloom:1.15,butir:.03,vig:.5}`: komposit neon dengan bloom dual-filter dan aberasi tipis,
  tanpa goyang cairan. Dari contoh terdekat diambil pola dua kanvas (`g` isi gelap, `gc` garis neon `lighter`), `gelap()` / `terang()` untuk benda
  yang menutup grid, dan goresan berlapis ala `strokeArc()`. Ringan: ±0,2 dtk/frame.
- **9:16**: cakrawala y 1120, matahari (540, 1080) r 300, mobil y 1300–1500, judul y 260–520, takarir y 640–880 (16:9: cakrawala y 620).
- **Huruf**: judul **Orbitron** 900 108–120 px berisi gradien krom; takarir dan label **Orbitron** 600 52–60 px.
- **Palet wajib**: langit `#120326 #3B0A57 #B0217A #FF6A3D`, matahari `#FFD23F → #FF3D8B`, grid `#FF2BD6`, sian `#2DE2FF`, lampu `#FF2A3A`.

**Resep teknis**
- Grid: garis mendatar di `z = k + 1 − fract(t·v)`, layar `y = hor + Hc/z`, alfa tiap garis `min(1, 1,8/z)`; garis tegak dari titik hilang ke bawah
  layar. Semua di `gc`, tiga goresan (lebar 9 α .12 → 3,5 α .5 → 1,4 putih-magenta α .95), lalu gradien hitam di `gc` 0,4 tinggi lantai dari cakrawala.
- Matahari: sprite sekali (gradien tegak) di `g`, 6–8 pita `destination-out` mulai 0,3 r di atas pusat, makin ke bawah makin tebal; pendar
  `glow()` α .3 di `gc` (matahari di `gc` + pendar penuh jadi putih), dan cakrawala menutup separuh bawah.
- Gunung: 2 lapis poligon rangka (isi langit tergelap di `g`, tepi sian dan magenta di `gc`), paralaks .15 dan .3 lewat `lapis()`.
- Mobil: bodi trapesium gelap dengan atap miring, dua lampu belakang strip merah di `gc`, pantulan lampu di jalan, ban bergetar 1 px.
- Judul krom: `createLinearGradient` sian muda → putih → garis tegas di tengah → ungu tua → merah muda, tepi magenta di `gc`.

**Gerak khas**
- Grid dan garis jalan mengalir terus ke penonton; tidak ada frame yang diam.
- Palem lewat bergantian kiri-kanan tiap ±1,2 dtk, mobil sedikit bergoyang dan pindah lajur saat ada kata penting.
- Judul masuk dengan kilau cahaya yang menyapu dari kiri; angka besar muncul di langit lalu menyala sekejap seperti lampu neon.

**Jebakan**
- Garis grid yang digambar di `g` tidak berpendar; garis tipis tanpa lapisan lebar tampak seperti diagram, bukan neon.
- Bloom yang terlalu kuat menenggelamkan takarir: takarir di lapis teks HTML dengan bayangan gelap, bukan di `gc`.

**Jangan**
- Menyalin desain mobil bermerek, logo, atau sampul album dan poster film yang dikenal.
- Memakai piksel, dither, atau palet senja Pixel Art 16-bit; Synthwave halus dan bervektor.
