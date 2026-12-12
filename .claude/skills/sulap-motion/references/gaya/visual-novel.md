# Visual novel

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 80. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-kanvas.html` ditambah contoh terdekat `assets/contoh/kartun-berkarakter.html`.

Adegan gim visual novel: latar ilustrasi lembut yang sedikit kabur (ruang kelas sore, atap sekolah, warung, kamar), satu atau dua tokoh orisinal
setengah badan bergaya anime dengan garis tepi tipis dan bayangan dua nada, dan kotak dialog transparan di bawah dengan label nama. Teks diketik huruf
demi huruf, mulut tokoh bergerak selama mengetik, dan ekspresinya berganti dengan loncatan kecil. Momen penting tampil sebagai ilustrasi penuh
berkilau, dan pertanyaan tampil sebagai tombol pilihan. Pindah adegan dengan pudar ke hitam atau latar geser.

**Cocok untuk**: cerita orang pertama dan curhat, "kenapa…?" sehari-hari, kuis pilihan, tips sekolah dan kerja, iklan satu tokoh.

**Starter dan setelan**
- `starter-explainer-kanvas`, `POST={mode:0,cahaya:true,bloom:.5,butir:.03,vig:.25}`, tanpa WebGL, ±0,15 dtk/frame. Dari contoh terdekat: `mata()`
  + jadwal `KEDIP`, latar `sprite()` ber-blur dengan paralaks `lapis()`, `sinar()` untuk cahaya jendela, `bokeh()`; kotak dialog digambar di `g`.
- **9:16**: tokoh x 540, kepala y 420–700, terpotong y 1400; kotak y 1170–1480, teks x 100–930, nama (100, 1120); tombol pilihan
  720 × 92 di x 180–900, y 740 dan 852, tepat di bawah dagu (16:9: tokoh x 1250, kotak y 770, tombol 640 × 88 di x 330–970, y 330 dan 438).
- **Huruf**: dialog **M PLUS Rounded 1c** 500 46–50 px; label nama dan tombol pilihan **M PLUS Rounded 1c** 800 40–44 px. Elipsis
  ditulis tiga titik biasa `...`, karena `…` di huruf ini tergambar `···` di tengah baris.
- **Suara**: satu suara per tokoh, dipilih sekali lewat `suara-elevenlabs.md` §3 (2–3 opsi per tokoh sesuai umur, jenis kelamin, dan
  sifatnya; dua tokoh dibedakan jelas, mis. nada tinggi dan rendah), nama + id tiap tokoh dicatat di `vo-script.md`; satu klip = satu kotak = satu tokoh.
- **Palet wajib**: kotak `#1E2A4A`, bingkai `#F6F1FF`, nama `#E86A92`, teks `#FFFFFF`, kulit `#F2C9A8` / `#D99A80`, sore `#F6D9C4`, langit `#A9C9E8`.

**Resep teknis**
- Tokoh = sprite per ekspresi (biasa, senang, kaget, sedih) tanpa mata, tepi 3 px `#3A2A3A`; mata digambar tiap frame dengan `mata()` (kedip, lirik).
- Napas: badan `scale(1, 1+.006·sin(t·2,1))` dari bahu; rambut depan bergoyang ±2 px dengan fase berbeda.
- Ketik ber-VO: tiap kata diketik huruf demi huruf selama kata itu diucapkan (waktu kata dari `kataScribe` atau `waktuKata` di
  `suara-elevenlabs.md`, ±15 huruf/dtk); tanpa VO huruf ke-n tampil di `t0 + n/32`. Mulut berganti bentuk tiap 0,09 dtk selama ada kata yang berbunyi dan menutup di tanda baca dan jeda.
- Ganti ekspresi: sprite ditukar sambil tokoh meloncat 14 px (0,18 dtk), plus ikon kecil (tanda seru, keringat, hati) di dekat kepala.
- Kotak dialog: persegi membulat r 22, isi α .82, bingkai 3 px, segitiga `▼` di pojok kanan bawah yang memantul saat kalimat selesai;
  jalur kotak, label nama, dan tombol pilihan juga diisi di `gc` dengan `gelap()`, kalau tidak berkas sinar dan bokeh menembus kotak.
- Tombol pilihan: 2–3 pil bertumpuk berjarak 20 px di koordinat di atas (pil ketiga 9:16 di y 964), satu menyala `#E86A92` dan "ditekan" (skala .96) sebelum cerita lanjut.

**Gerak khas**
- Tokoh masuk dari samping dengan pudar + geser 60 px; dua tokoh bergantian maju dan meredup sesuai siapa yang bicara.
- Latar bergeser pelan (paralaks 2 lapis), debu cahaya melayang di berkas sinar.
- Ilustrasi momen penting masuk dengan layar putih sekejap 0,15 dtk, lalu kamera mendorong 1 → 1,06.

**Jebakan**
- Garis tepi di atas 4 px dan kepala besar menggeser gaya ke Kartun berkarakter: tepi tipis, proporsi remaja, mata besar berkilau.
- Tokoh yang hanya berganti ekspresi tanpa napas dan kedip terasa seperti slide.
- Lebih dari 3 baris di kotak dialog memaksa huruf mengecil: pecah ke kotak berikutnya.

**Jangan**
- Menyalin tokoh, logo, atau antarmuka gim visual novel yang dikenal; tokoh dan kostumnya orisinal.
- Memakai gaya chibi 3D atau kartun berkepala bulat; ini ilustrasi 2D berproporsi remaja.
