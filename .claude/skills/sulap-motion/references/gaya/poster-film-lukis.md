# Poster film lukis

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 55. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/cat-minyak.html`.

Poster bioskop lukisan tangan era 70-an yang bergerak: kolase wajah tokoh orisinal yang besar di langit merah-ungu dan adegan aksi di
bawahnya, dua cahaya keras (jingga dari bawah, toska dari belakang), dicat dengan sapuan kuas tebal yang jenuh, lalu judul berhuruf tangan
raksasa berekstrusi kuning ke merah di kertas berlipat. Beda dari Poster retro (14): cat kuas, bukan sablon raster; dari Cat minyak (15): warna menyala, bukan pernis museum.

**Cocok untuk**: kisah heroik dan petualangan, sejarah yang dramatis, teaser dan pembuka acara, promo sinematik, legenda.

**Starter dan setelan**
- Starter 3D: `SHOTS` + `jalur()`, `FONT`. Dari contoh terdekat diambil `RT()`, `renderFrame(t)`, dan rantai 5 pass `mST → mBH →
  mBV → mAKF → mPaint` (`flowAt`, `uR`, `tCanvas`); `uR` 4, impasto dikurangi ±40 %, pernis kuning diganti penguat
  jenuh 1,25 dan kontras 1,18. `NoToneMapping`, tanpa shadow map seperti contoh. Judul dan takarir di kanvas 2D di atas WebGL.
- **9:16** (format poster asli): fov 50, jarak 9–12 m, kamera sedikit di bawah subjek menengadah 6–10°; wajah y 180–760, aksi y 700–1080,
  judul y 1100–1360, tagline y 1390–1480. 16:9 = spanduk bioskop lebar: fov 34, wajah di kiri, judul di kanan.
- **Huruf**: judul **Shrikhand** 150–220 px (ekstrusi buatan sendiri); tagline dan takarir **Antonio** 700 60–72 px kapital krem.
- **Palet wajib**: merah senja `#C0282D`, jingga api `#F07A2A`, kuning judul `#FFD23A`, toska tepi `#2BB3B1`, ungu malam `#3A1D4A`,
  kulit `#C98758`, krem `#FFF1CF`, hitam biru `#141225`.

**Resep teknis**
- Langit = bola shader merah senja → ungu malam, sinar dari belakang kepala; kota: kunci `#FF8A3D` dari bawah, tepi `#2BC4C4`, hemisfer ungu .25.
- Tokoh orisinal = lukisan 2D di kanvas 1024² (profil setengah badan menghadap judul: dahi, hidung, bibir, dagu, rahang dalam satu jalur),
  dipasang sebagai bidang `MeshBasicMaterial` yang menghadap kamera supaya ikut rantai lukis. Isi: gradasi dua cahaya (ungu bayang → kulit
  → jingga api di sisi depan), ±1700 sapuan pendek searah bentuk berwarna cahaya di titiknya, rambut dari helai melengkung, mata/alis/bibir
  berupa sapuan gelap, tepi toska putus-putus (`setLineDash`) di punggung kepala dan bahu, tepi krem di garis wajah (kepala bola 3D terbaca
  sebagai boneka). Adegan aksi = siluet kendaraan, kuda, atau gedung dengan ledakan sprite kanvas yang berdenyut.
- Judul: 10–14 salinan `fillText` hitam biru bergeser (3, 4) px sebagai ekstrusi → isi gradien kuning → jingga → merah → garis krem 6 px;
  dimiringkan dengan shear kecil di `setTransform` dan ditimpa noise `multiply` alfa .15 sebagai bekas kuas.
- Blok kredit = garis krem tipis berpola + satu tagline ≥ 40 px. Kertas poster: overlay lipatan empat bagian, sudut sobek, butir halus. Rantai 5 pass + kanvas tokoh ±0,35–0,48 dtk/frame; jangan menambah pass.

**Gerak khas**: kamera mendorong pelan ke wajah, sinar di belakang kepala berputar, ledakan dan debu di adegan bawah bergerak terus. Judul
menghentak (skala 1,3 → 1 dalam 0,18 dtk + cahaya putih sekejap .15 dtk), takarir muncul per kalimat seperti tagline. Pindah adegan: poster
baru dilukis masuk, ambang noise naik 0 → 1 dalam 0,6 dtk di `mPaint` mengikuti arah sapuan.

**Jebakan**
- `uR` 5 atau lebih melebur mata dan mulut; sapuan yang terlalu rapat di leher terlihat seperti bulu; teks yang ikut pass lukis menjadi bercak, jadi semua huruf di kanvas 2D.
- Pernis kuning dari contoh membuat warna kusam seperti museum; jenuhkan, jangan dikuningkan.

**Jangan** meniru poster, judul, atau tokoh film nyata, wajah aktor, logo studio, atau label rating; jangan memakai raster titik atau foto.
