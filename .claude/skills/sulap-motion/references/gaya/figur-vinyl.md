# Figur vinyl

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 60. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/chibi-3d-nusantara.html`.

Foto rak koleksi: figur vinyl orisinal berkepala besar (±setengah tinggi badan) berdiri di rak gelap berlampu strip LED hangat, di samping kotak kemasan polos berjendela.
Catnya doff dengan kilau tipis di tepi, detail cat kecil (pipi, pola baju), dan garis sambungan di leher dan bahu. Kamera bergaya foto produk: lensa tele, blur kedalaman,
rim light dari belakang. Figur berganti pose secara patah seperti diatur tangan, label rak kecil memuat teks, dan adegan berganti saat kamera menggeser ke figur
berikutnya di rak. Beda dari Chibi 3D nusantara: ini benda koleksi yang diam di rak dan dipotret, bukan tokoh toon yang hidup di tempat sehari-hari.

**Cocok untuk**: perkenalan tim atau persona, daftar "5 tipe…", seri koleksi, peluncuran produk, profesi.

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh diambil proporsi `chibi()`, jadwal kedip `wajah(t,x,o)`, `lambai()`, `lompat()`, `cahaya(L,ox)` per set, `takarir(t)`, `InstancedMesh`, dan `rtFull` + `DepthTexture` → blur kedalaman. `MeshToonMaterial`/`TM()` diganti `MeshStandardMaterial` (cat doff).
- `NoToneMapping`, `POST={grain:.01,vig:.4,dofKuat:.55,dofR:22,pita:[6.5,8]}`; rim light `DirectionalLight` kuat dari belakang + satu lampu kunci lunak berbayangan 2048. ±0,3 dtk/frame.
- 16:9: fov 24, jarak 7–9, elevasi 4–8°. **9:16**: fov 30, jarak 7–9, elevasi 6–10°; figur setinggi 40–55 % layar dengan kepala di y 450–900, label rak di y 1250–1450.
- **Huruf**: **Bungee** (label kemasan dan judul), **Space Mono 700** (kode seri dan takarir kecil).
- **Palet wajib**: dinding rak `#2B2A33`, kayu rak `#A47551`, LED `#FFD9A0`, mustard `#F2B33D`, toska `#2FA9A0`, karang `#F0715A`, kulit krem `#F6D2B0`, hitam doff `#222026`.

**Resep teknis**
- Figur: kepala `SphereGeometry` di-scale (1.1, 1, 1), badan `LatheGeometry` pendek, lengan dan kaki silinder berujung bulat; garis sambungan gelap tipis di leher dan bahu karena bagian itu bisa diputar.
- Cat doff: `MeshStandardMaterial({roughness:.72, metalness:0})`; pola baju dan pipi dari tekstur kanvas di material putih.
- Wajah dicat (berwajah lengkap: mata besar berkilau dua, alis, mulut, pipi) di kanvas, dipasang di belahan depan `SphereGeometry` parsial berjari-jari 1,003× kepala dengan `polygonOffset`; kedip = kanvas mata tertutup menurut jadwal `wajah()`.
- Rak: papan `BoxGeometry`, strip LED emissive di bawah tiap papan + `PointLight` hangat tanpa bayangan; figur di rak belakang = geometri sama dengan warna lain, dikaburkan blur kedalaman.
- Kemasan: kotak berjendela (bidang transparan opacity .15 + `envMap`) dan label kanvas berisi nama seri orisinal + "No. 03" dalam Space Mono.
- Alas putar: silinder pendek berlabel; teks utama di kartu label rak dari `kanvasTeks()` yang berdiri miring di depan figur.

**Gerak khas**
- Pose patah: lengan dan kepala pindah ke pose baru dengan pegas cepat (.18 dtk), lalu hanya napas sangat kecil.
- Alas berputar pelan (±12 dtk per putaran) saat figur diperkenalkan.
- Kamera menggeser menyamping sepanjang rak, dengan rack focus (pita fokus pindah depan → belakang dalam .5 dtk).
- Tutup kemasan terbuka berpegas dan figur naik keluar; LED rak menyala berurutan dari kiri ke kanan.

**Jebakan**
- Roughness < .5 membuat figur seperti mainan plastik mengilap, > .85 seperti tanah liat.
- Kepala lebih kecil dari ±40 % tinggi menghilangkan kesan figur koleksi.
- Rim light terlalu kuat di 9:16 membakar tepi kepala; jaga intensitasnya ≤ 1,6× lampu kunci.

**Jangan**
- Meniru tokoh, bentuk kepala, wajah khas, atau kemasan lini mainan koleksi yang ada; figur dan nama seri selalu orisinal.
- Logo, nama merek, atau harga di kemasan dan rak.
