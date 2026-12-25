# Pixel Art 16-bit

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Pixel art gim retro yang halus dan hangat saat senja: piksel kecil (layar dibagi 5, 216×384 di 9:16), palet berindeks 24 warna, gradasi langit ungu → jingga yang dibuat dengan **dithering** Bayer, matahari retro bergaris dengan halo ber-dither, dan dunia berlapis paralaks dari gunung lavender, bukit teal berpohon, semak, tanah berbatu, sampai siluet rumput gelap paling depan. Tokohnya berwajah ekspresif: tubuh digambar per piksel dari fungsi bentuk, berbayang berpita dengan cahaya pinggir jingga dari matahari, bergaris tepi gelap 1 px, mata besar berpupil, alis, pipi, dan mulut yang berganti menurut momen. Gerak sprite 12 fps, HUD gim kecil di pojok, dan bloom halus pada piksel terang. Berbeda dari 8-Bit Pixel Art (grid kasar 160×90, warna datar, kota siluet, koin, HUD skor): di sini pikselnya 2–3× lebih halus, ada dither dan gradasi, kedalaman berlapis, dan tokoh yang berakting.

Contoh lengkap: `assets/contoh/pixel-art-16-bit.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: sains dan fakta sehari-hari yang dibawakan satu tokoh (buah, hewan, benda), "level" yang dilewati satu per satu, cerita dengan reaksi lucu, intro kanal gim, dan konten anak.

**Starter dan setelan**
- `assets/starter-explainer-piksel.html`. `LW=W/5, LH=H/5` (384×216; 9:16 lewat `TEGAK`: 216×384). Zoom `z=1` saja (5× utuh).
- `POST={cahaya:.8,scan:0,vig:1}`. Ganti latar `#vig` dengan vinyet ungu `radial-gradient(120% 95% at 50% 44%,rgba(18,10,38,0) 60%,rgba(18,10,38,.36) 100%)`, dan tambah `#shade` (gradasi `rgba(18,10,38,.34)` di belakang takarir: 16:9 y 790–1080, 9:16 y 1210–1630).
- Bobot cahaya: `GLOW[ORA]=.2; GLOW[CREAM]=.5; GLOW[WHITE]=.75; GLOW[LY]=.12; GLOW[LGR]=.5; GLOW[PGR]=1; GLOW[CORAL]=.05; GLOW[PINK]=.1`. Untuk pendar di belakang tokoh pada momen, `cahaya()` diberi daftar `AURA` (elips berwarna di kanvas ¼).
- Teks di atas kanvas (HTML, bukan piksel): pil **JetBrains Mono 700** 36 px, takarir **Rubik 800** 72 px (76 px di 9:16) putih, kata kunci **#FFD640**, kata muncul .18 dtk. Teks di dalam dunia (HUD) memakai huruf bitmap 3×5 sendiri.
- Palet wajib (indeks berurutan): `#120A26 #1E1140 #2D1954 #4A2470 #742E80 #B0437A #E8685E #FFA25A #FFE3A0 #FFFFFF #FEE647 #FCD542 #E39B2B #A65A24 #5C2E22 #34182A #1F4A4A #2F7348 #44A852 #93E35B #DAFF8E #FB5F76 #5E3C8C #8E5FA8` (INK NIGHT PUR VIO PLUM ROSE CORAL ORA CREAM WHITE LY YEL AMB BRN DBR DIRT TEAL DGR GRN LGR PGR PINK LAV LLAV).
- **9:16** (216×384, angka contoh): cakrawala `HOR=202`, garis pasir `G=250` (y 1250), pasir sampai bawah layar dengan gradasi direntang 2,2×. Kamera mengikuti tokoh seperti 16:9, digeser +27 piksel grid supaya tokoh berdiri di tengah. Pil di (70, 160) px; HUD kotak 50×21 di grid (136, 32), yaitu x 680–930, y 160–265; takarir 76 px mulai y 1290 (dua baris sampai ±1460). Awan dan burung di baris 22–140, rumput depan tinggi penuh. Takarir paling banyak ±18 huruf per baris; kalimat lebih panjang menjadi halaman takarir berikutnya.

**Resep teknis**
- **Bloom tanpa filter CSS** (lebih cepat saat ekspor): CSS `#cahaya` tanpa `filter:blur`. Di `cahaya()`, elips `AURA`
  (`[kekuatan, x, y, rx, ry (piksel kanvas ¼), [r,g,b]]`, diisi ulang tiap frame dari t) dijumlahkan dulu, lalu
  `kabur()` (4 lintasan kotak 5 tap) tepat sebelum `cImg` ditulis.
- **Langit** = tabel pita `[y, warna]`, tiap batas di-dither 7 baris: INK → NIGHT (−70) → PUR (12) → VIO (38) → PLUM (60) → ROSE (80) → CORAL (96) → ORA (106) di 16:9; di 9:16 batasnya −20, 60, 112, 146, 170, 188, 198. Bintang hanya digambar di atas warna langit dan berkelip per 1/6 dtk.
- **Lapis paralaks** (geser = posisi kamera × f): bintang .02, matahari .03, awan .06 (+ hanyut 2,4 px/dtk), burung .2, pulau lavender .1 (tepi LLAV, bawah ber-dither PLUM), laut .3 (memantulkan langit, kolom kilau matahari), bukit teal .5 (tepi CORAL di sisi yang menghadap matahari, pohon kelapa), pasir 1, rumput siluet depan 1,35, debu cahaya .8. Panggil `jangkar(o,0)` sebelum tiap lapis supaya dither tidak "berenang".
- **Pasir dibuat sekali** ke array (900 × 60 baris di 16:9): riak, kerang, kerikil, ORA/AMB → BRN → DBR → DIRT → INK dengan dither, lalu tiap frame cukup disalin dengan geser kamera.
- **Tokoh** = fungsi topeng `f(x,y) → indeks | −1`, digambar: (1) isi topeng ke buffer, (2) piksel kosong yang bersebelahan dengan isi = garis tepi INK, (3) isi. Bayangan berpita dari koordinat melintang `u` (−1 kiri … 1 kanan) + getar dither ±.07: sorot → terang → dasar → bayangan → gelap → **rim ORA** di tepi yang menghadap matahari.
- **Wajah**: mata sprite 7×8 + pupil 2×4 (arah pandang = geser pupil), alis 1 px, pipi PINK, mulut sprite; ekspresi = tabel `[mata, px, py, alis, mulut]`.
- **HUD gim kecil**: kotak bertepi LLAV, isi NIGHT, garis PUR di baris kedua; ikon sprite + label/angka huruf 3×5 berbayang INK; menyala atau berkedip 12 fps pada momen.
- Perkakasnya ada di contoh: `langit()`, `matahari()`, `awan()`, `gambarTopeng()`/`topengIsi()`, `mata()`, `wajah()`, `heart()`, `hud()`, `pchip()` (kurva kamera), dan `takarir()`.

**Gerak khas**: kamera mengikuti tokoh dengan kurva halus yang dibulatkan ke piksel utuh; tokoh berlari 12 fps (6 pose, bob 1 px), mengerem dengan condong, menatap penonton, lalu bereaksi (kaget → lompat dengan squash & stretch, kedip warna 12 fps, cincin dither membesar, flash putih 8 sinar, layar terguncang 2–3 px); partikel kecil melayang dari tubuh; awan hanyut, bintang berkelip, burung mengepak, bunga dan rumput bergoyang; HUD berkedip saat angka berubah.

**Jebakan**
- `teks35()` starter mengubah semua huruf jadi kapital (`µ` ikut berubah): untuk satuan seperti µSv atau BPM pakai `txt3()` contoh (ada `v` dan `µ`) atau buat glif sendiri.
- Dither tanpa `jangkar()` per lapis tampak bergetar saat kamera menggeser.
- Zoom `z` yang tidak membagi 5 dengan pas membuat lebar piksel tidak rata; pakai z=1, dekatkan subjek dengan memperbesar tokoh.
- Tokoh lebih tinggi dari ±95 piksel grid membuat garis tepi 1 px dan mata 7×8 terasa kecil; lebih pendek dari ±55 membuat wajah tak terbaca (gurita contoh ±60).
- Di 16:9 garis tanah harus berada di atas daerah takarir (±75 % tinggi), dan rumput siluet depan dikecilkan ±55 %.
- Pasir/tanah terlalu kuning (LY/YEL) tampak norak di senja; pakai ORA/AMB/BRN dengan sorot CREAM tipis.

**Jangan** memakai balok bata melayang, balok tanda tanya, pipa hijau, jamur, koin, maupun tokoh dan HUD skor khas gim bermerek; jangan menambah garis scan atau kelengkungan CRT, dan jangan memakai warna di luar palet berindeks.
