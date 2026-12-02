# Kamar isometrik 3D

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 64. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/denah-3d.html`.

Satu ruangan yang dipotong: lantai dan dua dinding belakang saja, diputar 45° dan dilihat dari sudut isometrik (lensa sangat panjang, hampir tanpa perspektif), melayang
di latar ungu malam yang polos. Isinya penuh barang detail seperti meja kerja, rak buku, tanaman, poster, lampu meja, karpet, dan kucing, diterangi lampu interior hangat
dan cahaya jendela senja ungu-biru. Barang yang dibicarakan terangkat dan berpendar dengan label pil, dan adegan berganti saat ruangan berputar 90° atau kamar baru tumbuh
dari lantai. Beda dari Denah 3D: bukan tur rumah dari denah, tetapi satu kamar mungil yang penuh cerita dan nyaman.

**Cocok untuk**: rutinitas dan produktivitas, kerja dari rumah, kamar kos, "isi tas/meja…", tips rumah tangga.

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh diambil `kotakBulat()`, `kotak()`, `sofa()`, `meja()`, `kasur()`, `tanaman()`, `lemari()`, `nakas()`, `texLantai()`, pola dinding naik `dindingDari()`, label pil HTML `.lbl .pil`, `NoToneMapping`, dan `rtFull` + blur kedalaman tipis.
- `POST={grain:.01,vig:.3,dofKuat:.12,dofR:12,fokus:34,kabut:0}`. Satu bayangan 2048; ±0,3 dtk/frame.
- Isometrik dengan `PerspectiveCamera` berfov kecil dari jauh (bukan `OrthographicCamera`, supaya `jalur()` dan blur tetap jalan): yaw 45°, elevasi 35,26°, `near` 1, `far` 200. 16:9: fov 14, jarak 34. **9:16**: fov 20, jarak 36; ruangan 6 × 6 unit selebar ±820 px di y 600–1350, judul di y 220–480.
- **Huruf**: **Quicksand 700** (judul, label pil, takarir).
- **Palet wajib**: latar `#3B3363`, dinding `#F2E3CF`, lantai kayu `#C08A5B`, teal `#2F8F8A`, oranye lampu `#F2A04B`, cahaya lampu `#FFD58A`, mustard `#E2B33C`, jendela ungu `#6C6AC8`.

**Resep teknis**
- Potongan: lantai `kotak()` tebal .25 + dua dinding tebal .2; tepi potongan diberi warna lebih terang daripada muka dinding supaya ketebalannya terbaca. Tanpa dinding depan dan tanpa atap.
- Kamera: posisi = target + jarak·normalize(1, .816, 1), diputar yaw lewat kunci `SHOTS`.
- Barang: fungsi perabot contoh + barang kecil dari `kotakBulat()`; buku di rak satu `InstancedMesh` (±60) dengan `setColorAt`; layar monitor emissive bertekstur kanvas polos tanpa UI aplikasi.
- Cahaya: 1–2 `PointLight` hangat tanpa bayangan + bohlam emissive, dan satu `DirectionalLight` dingin dari jendela yang membuat bayangan 2048 dengan frustum ±5 mengikuti ruangan; jendela emissive bergradasi senja.
- Tokoh berwajah lengkap (kepala bola, mata, alis, mulut) duduk atau berjalan di kamar; kucing bernapas dan mengibaskan ekor.
- Label pil HTML menempel di titik 3D dengan tangkai, seperti label ruang di contoh.

**Gerak khas**
- Kamar dibangun: lantai meletup, dinding naik, lalu barang jatuh dan memantul satu per satu.
- Barang yang dibicarakan terangkat .3 unit, berpendar, dan label pilnya meletup.
- Lampu menyala satu per satu dan jendela berganti senja → malam.
- Ruangan berputar 90° dengan pegas, atau kamera mendorong ke satu sudut; selalu ada gerak kecil (asap kopi, daun, kucing).

**Jebakan**
- Fov kecil dari jauh tanpa `near`/`far` yang disesuaikan merusak presisi kedalaman, sehingga blur dan bayangan bergaris.
- Frustum bayangan yang terlalu besar membuat bayangan kasar; jaga ±5 unit.
- Barang di bawah 20 px di 9:16 jadi bising; barang utama ≥ 80 px, sisanya dikurangi.

**Jangan**
- Dinding depan atau atap yang menutup ruang.
- Perabot, poster, atau layar dengan logo merek atau tampilan aplikasi tertentu.
