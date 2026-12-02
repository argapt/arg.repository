# POV doodle

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 39. Gaya resep: belum ada contoh lengkap, jadi titik awalnya rig `assets/starter-explainer-piksel.html` ditambah contoh terdekat `assets/contoh/chalkboard-style.html`.

Penonton melihat lewat mata "aku" yang menunduk ke buku catatan bergaris di meja. Tangan kanan sendiri masuk dari kanan bawah memegang pena, menulis "Hari 1", menggambar doodle kecil, lalu menambah coretan hitungan (empat garis tegak, garis kelima menyilang) setiap hari. Tinta biru-hitam ada di kertas krem bergaris biru muda dengan margin merah, cahaya meja hangat datang dari kiri atas, dan bayangan tangan jatuh di halaman. Kamera bergoyang halus seperti kepala yang bernapas, dan adegan berganti dengan halaman dibalik.

**Cocok untuk**: tantangan dan kebiasaan harian ("hari ke-30 aku…"), progres belajar atau menabung, jurnal, cerita pengalaman orang pertama.

**Starter dan setelan**
- Rig dari `assets/starter-explainer-piksel.html` (jam `tl`, `render(t)`, pemutar, MODUL SUARA, FOOTAGE). Lapis piksel dibuang dan diganti satu kanvas penuh W×H. Dari `chalkboard-style.html` diambil `garisP`, `lingkaranP`, `panahP`, `poliP`, `sambung`, `ubahP`, progres `kapur()` dan `tulis()` dengan `LAJU`, serta `posTangan()` dan `tangan()` yang mengikuti ujung goresan. Butir `GR`, `hapus()`, papan, dan rak tidak dipakai: tinta tidak dihapus, salah tulis dicoret.
- Render kanvas 2D tanpa WebGL. Kertas dipanggang sekali (krem + derau ±4 + garis biru tiap 64 px + margin merah). Bayangan tangan = siluet tangan yang digeser (18, 26) px dengan alfa .18, tanpa `shadowBlur`.
- **9:16**: satu halaman miring −2° memenuhi x 40–1040; tulisan di x 110–930 mulai y 210 dengan jarak baris 92 px; blok hitungan di x 560–920, y 1150–1450; tangan masuk dari (1100, 1900). 16:9: buku terbuka dua halaman (kiri tulisan, kanan doodle) dengan lipatan tengah.
- **Huruf**: **Gloria Hallelujah** saja: judul hari 84 px dan catatan 56 px (16:9: 64 px dan 48 px).
- **Palet wajib**: kertas `#F3EAD3`, garis buku `#B9CFE0`, margin `#E58B83`, tinta `#1E2A44`, stabilo `#F7E36A` (multiply α .55), kulit `#D9A27E`, bayang kulit `#B57E5E`, lengan baju `#7C8C6E`.

**Resep teknis**
- Tinta pena: goresan 4,5 px, lalu goresan kedua 2 px alfa .5 yang digeser .6 px. Di ujung jalur ada titik bulat 3 px seperti pena yang berhenti. Tanpa butir; derau kertas ditimpa `multiply` di atas tinta.
- Coretan hitungan: n jalur `garisP` miring 4°, panjang 120 px, berjarak 30 px; tiap kelompok kelima disilang dari kiri bawah ke kanan atas. Tiap garis 0,18 dtk disertai bunyi pena. Untuk "hari ke-100", hitungan lama sudah jadi dan kamera mendekat ke garis baru.
- Tulisan: `tulis()` 14–16 huruf/dtk (lebih pelan dari kapur). Kata kunci dilingkari `lingkaranP` atau digaris bawahi, dan stabilo = jalur tebal 38 px `multiply` yang disapukan 0,3 dtk.
- Tangan POV: lengan dari tepi kanan bawah ke ujung pena lewat `posTangan()`, sudut tetap ±.75 rad, pena hitam 190 px menonjol dari jari. Saat tidak menulis, tangan terangkat 40 px (bayangannya menjauh dan membesar) atau mengetuk-ngetuk pena.
- Kamera: goyang napas ±3 px dan rotasi ±.004 rad terus-menerus, ditambah dorong 1 → 1,06 ke baris yang sedang ditulis.
- Balik halaman 0,5 dtk: halaman lama dipotong strip tegak 40 px yang diskala-x menurut kosinus sudut lipat, sisi belakangnya `#E4D8BC`.

**Gerak khas**
- Kamera selalu bernapas dan tangan selalu bergerak.
- Coretan hitungan bertambah satu per hari dengan ketukan kecil pena.
- Doodle yang sudah jadi hidup lewat `ubahP` (matahari berputar, hati berdenyut).
- Halaman dibalik di antara bab.

**Jebakan**
- Tangan dari kiri atau dari atas merusak kesan "aku"; selalu dari bawah kanan.
- Tempo kapur (19–20 huruf/dtk) terlalu cepat untuk pena.
- Tangan menutupi baris yang baru ditulis; geser tangan keluar 0,3 dtk sesudah kata kunci.
- Angka "1" dan "7" Gloria Hallelujah perlu dicek terbaca di ukuran ponsel.

**Jangan**
- Memakai papan, kapur, penghapus, atau papan putih dan spidol; itu wilayah Chalkboard Style dan Whiteboard animation.
- Memperlihatkan wajah "aku", kecuali sebagai doodle potret diri.
- Menulis nama aplikasi atau merek pena.
