# Maket putih

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 65. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/diorama-3d.html`.

Model arsitek dari karton busa dan kertas putih polos di alas kayu balsa: tanah berkontur lapis karton, gedung kotak putih berkisi jendela, pohon bola putih di batang
kawat, orang skala abu kecil, semuanya putih gading dengan satu aksen (misalnya garis jalur merah). Matahari rendah yang lunak memberi bayangan panjang dan sudut yang
menggelap, kamera melayang pelan seperti presentasi arsitek, blur kedalaman tipis. Teks berupa label hairline kapital renggang bernomor; adegan berganti saat kamera
terbang ke bagian lain atau lapisan kontur naik. Beda dari Diorama 3D dan Denah 3D: tanpa warna, laut, segi, pena, atau tur interior; skalanya kawasan.

**Cocok untuk**: rencana kota dan kawasan, properti dan pembangunan, proyek publik, sebelum-sesudah tata ruang.

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh diambil tanah terasering `h0()`/`terrH()` dengan `STEP` (tinggi dibulatkan ke lapis), jalur kamera `mkPath()`, cache material `M()`, `rtFull` multisampel (`samples=4`), dan `InstancedMesh` untuk pohon; label `tempel()` dari starter.
- ACES, `toneMappingExposure` 1,0 (contoh 1,08); `PCFSoftShadowMap`, satu matahari rendah berbayangan 2048 + hemisphere .6. ±0,3 dtk/frame.
- 16:9: fov 42 (sama dengan contoh), jarak 22–28, elevasi 28–36°. **9:16**: fov 58 (sama dengan contoh), jarak 22–28, elevasi 32–40°; kawasan utama di y 600–1400, judul di y 200–440, label di x 70–930.
- **Huruf**: **Jost 300** (judul, spasi huruf .12em), **Jost 500** (label kapital dan nomor).
- **Palet wajib**: karton `#F4F2EC`, gading lapis `#E6E1D6`, bayangan hangat `#B9B2A6`, balsa `#D8BE96`, orang skala `#8C8A86`, aksen merah `#D2482E`, aksen abu biru `#6F8396`, latar `#DCD8D0`.

**Resep teknis**
- Kontur: tinggi `Math.floor(h/STEP)*STEP` dengan `STEP` .2–.3 membuat tebing tegak tiap lapis; warna verteks berselang `#F4F2EC`/`#E6E1D6` per lapis dan garis gelap tipis di kaki tiap tebing. Tanpa `flatShading` di muka atas.
- Gedung: `BoxGeometry` putih `roughness:.95`, jendela berupa kanvas kisi abu muda tipis (bukan lubang), kanopi dan balkon dari papan .02; satu bidang akrilik bening (opacity .25) untuk gedung yang disorot.
- Pohon: `IcosahedronGeometry(r,1)` putih di batang kawat (silinder .01 abu) dalam satu `InstancedMesh` (≤ 300); orang skala berupa kapsul pipih abu setinggi .17 sebagai properti. Tokoh yang bercerita dari dekat tetap berwajah lengkap.
- Kesan oklusi: hemisphere kuat + bayangan lunak, ditambah bidang gradasi radial gelap (alfa .25) di kaki tiap gedung.
- Aksen: jalur merah = `TubeGeometry` tipis yang tumbuh lewat `setDrawRange`, titiknya di `terrH(x,z)+.04` supaya tidak terkubur lapis kontur.
- Label hairline: `tempel()` HTML berisi titik 6 px, garis 1,5 px `#3A3A3A`, dan teks Jost 500 kapital 30 px (spasi .14em) dengan nomor bulat "01".

**Gerak khas**
- Lapisan kontur naik satu per satu (jeda .06 dtk) dengan ease halus, lalu gedung tumbuh dari tapaknya (`scale.y` 0 → 1).
- Kamera melayang mulus (orbit pelan + crane) di `mkPath()`, tanpa guncangan.
- Studi bayangan: matahari berputar 20–40° per adegan sehingga bayangan bergeser.
- Label menggambar garisnya dulu (.25 dtk), baru teksnya muncul.

**Jebakan**
- Putih + ACES + exposure tinggi terbakar tanpa detail; jaga putih ≤ .92 lewat lampu, bukan warna material.
- Tanpa bayangan lunak dan sudut yang menggelap, maket tampak seperti render CAD datar.
- Lebih dari satu warna aksen per adegan merusak kesan maket.

**Jangan**
- Warna-warni atau tekstur realistis (bata, rumput, air), laut, atau segi low-poly (itu Diorama 3D).
- Gedung terkenal yang dikenali atau logo pengembang.
