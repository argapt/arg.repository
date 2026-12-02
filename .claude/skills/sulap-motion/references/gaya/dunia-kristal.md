# Dunia kristal

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 68. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/diorama-3d.html`.

Pulau-pulau batu ungu bertingkat yang melayang di malam ungu, dilihat isometrik (sudut tetap, hampir tanpa perspektif). Dari celah batu tumbuh gugus kristal yang berpendar biru es dan menjadi sumber cahaya utama: batu di sekitarnya ikut terang kebiruan, air terjun cahaya mengalir dari tepi pulau, partikel naik pelan, jalan setapak dan jembatan menyambung antarpulau. Adegan pindah dengan pulau berikutnya naik dari awan ungu dan kamera bergeser lurus menyamping (tidak berputar). Beda dari Diorama 3D: bukan udara senja berperspektif, tetapi isometrik malam yang diterangi kristal.

**Cocok untuk**: proses bertingkat atau "level", sumber daya dan energi, batuan dan mineral, fantasi edukatif, intro kanal gim, rangkuman beberapa poin.

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh terdekat: cache bahan `M()` dengan `flatShading`, `glowTex`/`glowMat` untuk pendar kristal, pola `InstancedMesh` hutan kerucut untuk kristal kecil; dari starter: `lowpoly()` untuk batu bergerigi, `tempel()` untuk label.
- Render: ACES 1,1, `PCFSoftShadowMap` 2048 dari satu cahaya bulan ungu `#8a70d8` .9 yang tinggi + hemisfer `#8a6ad0/#140a2a` .7; `POST.mode=0` grain .02, vig .5; `Fog('#2A1650',95,170)` (kamera di jarak ±100: kabut yang mulai lebih dekat memudarkan semuanya).
- Kamera isometrik: `PerspectiveCamera` fov 13, jarak 95–110, azimut 45°, elevasi 35,26°, near 10, far 300 (rig `jalur()` tetap dipakai).
- **9:16**: fov 22 di jarak yang sama; pulau ditumpuk tegak (beda y, bukan berjajar), subjek di y 400–1250, takarir y 1280–1480, label di x 70–930.
- **Huruf**: Kanit 700 (judul 104 px, takarir 76 px), Kanit 500 (label pil 40 px).
- **Palet wajib**: latar `#140A2A` → `#2A1450`, batu atas `#6B4FA8`, sisi `#3E2A6E`, bawah `#24173F`, kristal `#3FD4FF`, inti `#C9F6FF`, aksen `#FF6BD6`, kabut `#2A1650`.

**Resep teknis**
- Pulau = 2–4 tingkat `CylinderGeometry(r,r*.92,h,7)` bertumpuk + dasar kerucut terbalik `ConeGeometry` 7 sisi yang di-`toNonIndexed()` lalu diberi `lowpoly()` amp .25; warna verteks menurut `normal.y` (atas terang, sisi sedang, bawah gelap). Geometri dibuat sekali.
- Kristal = `OctahedronGeometry` di-skala (.25, 1.2, .25); gugus 3–7 batang bersudut hash, `MeshStandardMaterial` emisif `#3FD4FF` .75, transparan .9, `flatShading`, `toneMapped:false` (di bawah ACES biru es memutih). Kristal kecil di semua pulau = satu `InstancedMesh`.
- Cahaya kristal: tiap gugus satu sprite `glowMat('#3FD4FF')` aditif alfa .5 + paling banyak 3 `PointLight` biru 1,0 tanpa bayangan (jarak 8–13, decay 2) di gugus utama; lebih kuat dari itu batu ungu berubah biru.
- Air terjun cahaya = bidang tegak `ShaderMaterial` aditif bergaris `fract(vUv.y*6.+t*1.2)`, anak grup pulau, sedikit di luar tepi yang menghadap kamera (heptagon: sisi di 0,9 r); partikel = `Points` aditif yang naik dengan umur periodik `((t+hash·P)%P)/P`.
- Awan bawah = 3 bidang alfa ungu yang bergeser pelan; kabut menelan bagian bawah pulau.
- Angka atau tingkat ditulis di papan batu lewat `kanvasTeks()`; label `tempel()` = pil `#24173F` bergaris 2 px `#3FD4FF`.

**Gerak khas**
- Pulau melayang naik-turun ±.15 dengan fase berbeda; batu kecil mengorbit pelan.
- Kristal tumbuh keluar dari celah (skala .2 → 1 berpegas 0,6 dtk) disertai letupan pendar; cahaya kristal berdenyut ±0,8 Hz.
- Pindah adegan: kamera geser lurus diagonal 1 dtk, pulau baru naik dari awan; isometrik tidak pernah berubah.

**Jebakan**
- fov kecil tanpa near/far yang sesuai membuat kedalaman berkedip (z-fighting).
- Emisif tanpa sprite pendar tampak seperti plastik biru, bukan cahaya.
- PointLight berbayangan merender 6 kali per lampu: jangan beri bayangan.

**Jangan**
- Memutar kamera ke sudut perspektif lebar, memakai rumput hijau atau langit siang.
- Meniru blok, kristal, atau dunia dari gim tertentu.
