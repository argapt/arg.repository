# Buku cerita anak

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 46. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-kanvas.html` ditambah contoh terdekat `assets/contoh/cat-air.html`.

Halaman buku cerita bergambar yang terbuka di meja. Ilustrasinya gouache lembut: opak, matte, berkapur, bertepi sapuan kuas kering, dengan bintik pigmen. Tokohnya hewan orisinal (kelinci, beruang, burung, kura-kura) berpipi merona dengan mata titik berkilau. Paletnya hangat dan pudar (hijau sage, merah bata, mustard, biru kelabu). Teks cerita bercetak serif di bidang kertas yang kosong, lipatan tengah buku berbayang lembut, kamera mendekat pelan berparalaks kecil, dan adegan berganti dengan halaman dibalik.

**Cocok untuk**: dongeng dan cerita anak, nilai kebaikan, cerita sebelum tidur, sains anak yang lembut, iklan keluarga.

**Starter dan setelan**
- `assets/starter-explainer-kanvas.html`, `POST={mode:0, cahaya:false, butir:.06, vig:.3}`, tanpa WebGL. Mode 1 tidak dipakai karena gouache opak, bukan transparan. `sp()`, `lumpy()`, `limb()`, `sprite()` (lapis latar dipanggang), dan `kertas()` sudah ada di starter; dari `cat-air.html` hanya diambil pola kuas kering `DRY`/`PATW` (putih di lembah kertas). `paint()` (multiply) tidak dipakai; semua isi `source-over`.
- **9:16**: satu halaman tegak (tepi halaman bertumpuk di kanan sebagai ganti lipatan tengah, bayang jilid di kiri); kepala halaman y ±220; vinyet ilustrasi y 260–1140; teks cerita 2–3 baris di kotak x 90–930, y 1200–1470 (bungkus kata per lebar 840 px); tokoh skala 1,2.
- **Huruf**: **Fraunces** saja, `SOFT` 100. Muat `https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,600,100;1,9..144,800,100&display=swap` lewat `<link>`: SOFT satu nilai membuat berkas font yang dikirim sudah lembut, jadi `ctx.font` kanvas (yang tidak mengenal `font-variation-settings`) ikut lembut. Panggil `document.fonts.load('600 56px Fraunces')` dan `('italic 800 110px Fraunces')` sebelum render pertama. Teks cerita 600, 56 px (9:16: 62 px); judul 800 italic, 110 px; kepala halaman 800 italic, 40 px.
- **Palet wajib**: kertas `#F4ECDD`, sage `#9DB38A`, hijau tua `#56704F`, merah bata `#C8664A`, mustard `#E0B04A`, biru kelabu `#7E9DB5`, krem bulu `#EED9BF`, cokelat hangat `#6B4A3A` (garis dan teks).

**Resep teknis**
- Sapuan gouache: isi bentuk `sp()` dengan warna opak, lalu 20–60 sapuan lengkung 10–24 px (alfa .22, ±12 % lebih terang atau gelap; ±6 % tidak terlihat) diklip ke bentuk dan searah bentuknya. Tepinya diberi goresan pendek di sepanjang garis tepi, panjang 10–30 px, dengan jarak, geser tegak lurus, dan lebar diacak berbenih (sebagian dilewati), warna isi; ±15 % goresan diisi pola `PATW` sebagai bekas kuas kering. Jarak tetap atau `setLineDash` terbaca seperti jahitan atau tepi perangko.
- Kapur dan cahaya: bintik `rgba(255,250,240,.12)` dan butiran bawaan mode 0. Bayang = warna yang lebih gelap dan lebih dingin, `source-over`, bertepi lembut (sprite blur 4 px), tidak pernah hitam.
- Tokoh hewan: kepala `lumpy()` besar, mata titik hitam dengan satu kilau, pipi radial `#E79A86` α .5, telinga dan ekor berpegas, badan `limb()`; garis cokelat tipis hanya di beberapa tepi.
- Vinyet bertepi sobek: lapis ilustrasi diklip `sp()` bentuk `lumpy()` 40 titik, amp .035 (16:9 di (960, 520) r 800 × 300; 9:16 di (510, 700) r 430 × 440), lalu tepinya digores seperti tepi kering di atas, warna kertas, lebar ±22 px.
- Buku (16:9): lipatan tengah = gradasi gelap α .25 selebar 80 px + garis terang tipis; tepi halaman bertumpuk 4 lapis 3 px; meja kayu gelap terlihat sedikit di tepi bingkai.
- Balik halaman 0,7 dtk: halaman dipotong strip tegak yang diskala-x menurut kosinus sudut lipat, sisi belakangnya `#E9DFCC`, dan bayangan jatuh di halaman bawah.
- Teks cerita muncul kata demi kata (pudar 0,2 dtk), kata kunci berwarna merah bata. Label topik: halaman sesudah judul diberi kepala halaman berisi judul cerita (cokelat α .7, rata tengah di atas vinyet), ikut kamera. Sapuan dipanggang ke sprite saat siap; hanya tokoh dan benda bergerak yang dilukis per frame.

**Gerak khas**
- Kamera dorong pelan dengan paralaks halus (latar .9, tokoh 1, depan 1,1).
- Tokoh bernapas, berkedip tiap 2–3 dtk, telinga dan ekor bergoyang.
- Daun, kelopak, dan kupu-kupu melayang pelan.
- Halaman dibalik di tiap adegan.

**Jebakan**
- `multiply` dan transparansi menjadikannya Cat air; gouache harus opak.
- Sapuan acak per frame membuat tekstur berkedip; panggang dengan benih.
- Warna terlalu jenuh menghilangkan kelembutan buku cerita.
- Teks di atas bagian ilustrasi yang ramai sulit dibaca; letakkan di bidang kertas kosong.

**Jangan**
- Meniru tokoh hewan dari buku cerita atau film anak terkenal.
- Memakai garis hitam tebal, warna neon, atau foto.
- Menampilkan halaman dari buku yang benar-benar ada.
