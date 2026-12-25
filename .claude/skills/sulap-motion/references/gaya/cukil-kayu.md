# Cukil kayu

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 47. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/ukiran-tembaga-berwarna.html`.

Adegan 3D yang dicetak seperti linocut: bidang tinta hitam pekat yang dicungkil, jadi bentuk muncul dari garis putih bekas pisau cukil yang
mengikuti lekuk benda, kertas gading berserat, tinta sedikit pecah, dan hanya **satu warna aksen** dari pelat kedua yang agak meleset. Tempo
tenang dan berat, garis mendidih 8 fps, pindah adegan dengan rol tinta. Beda dari Ukiran tembaga berwarna: hitam dominan, garis putih, tanpa cat air.

**Cocok untuk**: kisah perjuangan, buruh dan petani, sejarah pergerakan, cerita rakyat, isu sosial, poster ajakan.

**Starter dan setelan**
- Starter 3D: `SHOTS` + `jalur()`, `kanvasTeks()`, `FONT`. Dari contoh terdekat diambil render target `rtS` RGBA + `DepthTexture`, material
  `EM()` (alfa = tinta), garis `lset()`, kontur `silR()`, dan satu pass layar penuh `POSTFS`; `rtFull`, `POST`, dan `getar()` tidak dipakai.
- WebGL `antialias:false`, `NoToneMapping`, PCFSoft 2048, satu matahari rendah berbayang + hemisfer .3; `U.uSpx` 13 px (lebih kasar dari ukiran), langit ×1,9.
- **9:16** (`TEGAK`): fov 58 → 54 (16:9: 38 → 35), jarak 15–19 m, elevasi 12–18°, titik lihat dinaikkan 1 m supaya subjek di y 300–1150 (tokoh heroik:
  jarak 3,5–4 m, kamera 0,5 m di atas tanah menengadah, matahari aksen ±13° tepat di belakang kepala); takarir mulai y 1240 di kolom x 70–930, paling banyak tiga baris.
- **Huruf**: judul **Ultra** 110–130 px lewat `kanvasTeks()` di spanduk atau papan dunia (ikut tercetak; material jenis 4 butuh `map` juga); takarir HTML **Bitter** 800 72 px
  tinta di pita kertas bertepi sobek, kata kunci warna aksen.
- **Palet wajib**: tinta `#141210`, kertas `#F2EEE4`, kertas bayang `#DCD3C0`, tinta pecah `#3A332C`, aksen merah `#C8402A` (pengganti
  yang boleh: nila `#2C4C86` atau kunyit `#D99A22`). Satu video satu aksen.

**Resep teknis**
- Balik logika `hatchInk()`: `dk` > .8 tinta penuh; .25–.8 tinta dikurangi garis cukil `lset()` selebar (1 − dk)·.9 dengan arah `hm` seperti
  di ukiran (meridian untuk benda tegak, datar untuk tanah dan dinding); `dk` < .25 kertas dengan serpih sisa cukilan dari `hash`.
- Garis cukil meruncing: lebarnya dikali `smoothstep` dari noise di sepanjang garis, jadi ujungnya lancip seperti bekas pisau V.
- Pelat aksen: material aksen menulis RGB = warna aksen; di `POSTFS` aksen dicetak dulu, digeser (2, −1) px dengan butir sendiri, lalu
  tinta hitam di atasnya. Aksen hanya untuk 1–2 benda (matahari, bendera, api).
- Tinta pecah: di bidang hitam, piksel dengan `vn2(p/1.7)` > .86 menjadi kertas; kontur `silR()` diberi gerigi noise ±1 px.
- Langit = bola dengan garis cukil melingkar konsentris di sekitar matahari dan awan bergaris. Benda berulang memakai `InstancedMesh`;
  satu pass layar penuh ±0,2–0,35 dtk/frame di 1920×1080.

**Gerak khas**: kamera mendorong pelan atau menengadah dari sudut rendah sehingga tokoh terasa heroik. Benda bergerak nyata (bendera, asap
bergaris, padi bergoyang) dan garis cukil mendidih 8 fps. Pindah adegan: rol tinta menyapu kiri ke kanan 0,5 dtk; di kanan rol hanya kertas,
di kirinya adegan baru (posisi rol sebagai uniform `POSTFS`). Momen: aksen menyebar dari satu titik sementara hitam tetap diam.

**Jebakan**
- Bagian terang yang masih bergaris rapat terlihat abu-abu; biarkan sorotan benar-benar kertas.
- Semua permukaan dengan satu arah garis membuat gambar datar; bedakan `hm` per bahan.

**Jangan** memakai gradien halus, abu-abu tanpa garis, atau lebih dari satu aksen; jangan menyalin poster propaganda, karya seniman tertentu, atau simbol partai.
