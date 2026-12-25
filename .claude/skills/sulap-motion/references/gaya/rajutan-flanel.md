# Rajutan & flanel

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 58. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/papercraft.html`.

Dunia kerajinan tekstil: bukit, rumah, awan, dan matahari dari lapisan kain flanel tebal dengan tepi potongan gunting dan jahitan jelujur yang terlihat, tokoh boneka
rajut bertusuk V dengan mata kancing. Cahaya jendela pagi yang lembut dari samping, serat halus tanpa kilap, palet hangat redup. Teks berupa huruf flanel yang dijahit di
papan kain, dan adegan dibuka oleh jahitan yang tumbuh tusuk demi tusuk. Beda dari Papercraft: bahannya kain lembut berlapis dengan benang dan jahitan, bukan kertas lipat
bersudut tajam di meja prakarya.

**Cocok untuk**: cerita keluarga dan anak, kebiasaan baik, dongeng pendek, produk rumahan dan kerajinan.

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh diambil pola tekstur kanvas `kertas()`/`muka()` (diganti serat kain), `matK()` (map + `bumpMap`), `mata()` + `blink()`, `InstancedMesh` untuk potongan kecil, `rtFull` + `DepthTexture` → blur kedalaman, `NoToneMapping`, dan satu lampu berbayangan 2048 yang dipatok lewat `aimKey()`.
- `POST={dofKuat:.5,dofR:20,fokus:10,vig:.3,expo:1.0}`. Jahitan 3D lewat satu `InstancedMesh` (≤ 3000) masih ±0,35 dtk/frame.
- 16:9: fov 32, jarak 10–12, elevasi 24–30°. **9:16**: fov 46, jarak 11–13, elevasi 28–34°; papan kain judul di y 250–560, tokoh di y 800–1400.
- **Huruf**: **Sniglet 800** (huruf flanel dan judul), **Sniglet 400** (takarir dan label kecil).
- **Palet wajib**: bata `#B8473A`, mustard `#D9A23A`, zaitun `#7E8B3E`, denim `#3F6A8F`, mawar tua `#C9707A`, krem benang `#F1E6CF`, kayu `#6B4A33`, benang putih `#FAF6EE`.

**Resep teknis**
- Flanel: kanvas warna dasar + ±4000 helai serat pendek acak (garis 1 px, panjang 3–6 px, alfa .08, lebih terang/gelap dari dasar) sebagai `map`; satu kanvas serat abu sebagai `bumpMap` (`bumpScale:.01`), `roughness:1`.
- Lapisan kain: `Shape` dengan tepi digeser derau kecil (potongan gunting tidak sempurna) → `ExtrudeGeometry` depth .06, `bevelSize:.015`; lapisan bertumpuk dari belakang ke depan dengan jarak .03.
- Jahitan jelujur: di bentuk datar digambar di kanvas (garis putus 14/10 px, lebar 4 px, warna benang kontras, bayang 1 px) 4 % dari tepi; di bentuk 3D memakai silinder pendek di satu `InstancedMesh` sepanjang `getSpacedPoints()` kontur yang digeser ke dalam.
- Rajutan: kanvas pola tusuk V berulang (sel 24 × 32 px, dua elips miring berbayang) dengan `RepeatWrapping`, dipakai sebagai `map` dan `bumpMap` (`bumpScale:.03`) di badan silinder dan kepala bola tokoh.
- Tokoh berwajah lengkap: mata kancing (silinder pendek gelap berlubang empat + kilau), alis dan mulut jahitan, pipi bulatan flanel mawar, kelopak flanel yang turun saat `blink()`.
- Teks: `kanvasTeks()` Sniglet 800 krem atau putih di bidang flanel, diberi bayang jatuh kecil (`shadowBlur` 6) dan dikelilingi jahitan putus-putus; benang lepas dibuat dari `TubeGeometry` radius .012 yang tumbuh lewat `setDrawRange`.

**Gerak khas**
- Jahitan tumbuh tusuk demi tusuk (8–12 tusuk/dtk) mengikuti tepi, lalu bentuknya terisi warna.
- Lapisan flanel menempel satu per satu dengan pegas pelan (turun .3 unit + rotasi kecil), seperti ditempel di papan.
- Tokoh rajut bergoyang lunglai, kepala sedikit terlambat dari badan, dan sering berkedip; papan teks berayun seperti digantung jepitan.
- Pindah adegan: kamera menggeser menyamping melewati jahitan sambungan antarpanel kain (0,8 dtk).

**Jebakan**
- Tekstur rajut di kutub bola melar; kutub diputar ke belakang atau badan memakai silinder.
- Ribuan jahitan sebagai mesh terpisah memperlambat render; satukan dalam satu `InstancedMesh`, dan untuk bentuk datar cukup gambar di kanvas.
- ACES membuat flanel kusam dan abu-abu; tetap `NoToneMapping`.

**Jangan**
- Bahan mengilap, plastik, atau garis kontur hitam.
- Motif kain, boneka, atau tokoh rajut yang meniru merek atau tokoh terkenal.
