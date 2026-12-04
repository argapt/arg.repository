# Dunia permen

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 61. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/kertas-pop-up.html`.

Negeri permen 3D di siang pastel: bukit krim kocok beralur, pohon lolipop spiral, jalan cokelat batang, sungai sirup karamel yang mengalir, awan permen kapas, dan
sprinkle warna-warni bertaburan. Bahannya bercampur: permen keras yang licin mengilap, krim doff lembut, dan cokelat setengah mengilap, di bawah cahaya lembut berkabut
merah muda. Benda bergoyang seperti jeli, krim tumbuh seperti dipiping, huruf bergaris permen berdiri di papan wafer, dan adegan berganti saat kamera menembus awan permen
kapas. Beda dari Kertas pop-up: bendanya padat, licin, dan bisa dimakan, tanpa tepi potongan kertas.

**Cocok untuk**: kuliner manis, promo toko kue atau jajanan, konten anak, angka dan hadiah yang menyenangkan.

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh diambil `stand()`/`lay()` (Shape → `ExtrudeGeometry`), `wavy()` untuk tepi bukit, `cloudShape()` untuk awan, `ribbonGeo()` untuk jalan dan sungai, `confetti()` + `CBURST` (`InstancedMesh`) untuk sprinkle, pola `mkTree()` untuk pohon lolipop, `popAt()`, dan `takarir()`/`takarirUpdate()`.
- ACES, `toneMappingExposure` .9, kabut `#FFE3EE` tipis (pass: kabut ≤ .12, saturasi 1,15–1,2, karena ACES memucatkan pastel); kilau permen butuh `envMap` dari PMREM langit gradien sederhana (cara `ENV` di `3d-mengilap.html`). ±0,35 dtk/frame dengan ≤ 600 sprinkle.
- 16:9: fov 42, jarak 9–11, elevasi 18–26°. **9:16**: fov 50, jarak 9–11, elevasi 22–30°; lolipop besar di tepi kiri dan kanan sebagai bingkai, papan wafer judul di y 250–520, angka di y 700–1200.
- **Huruf**: **Pacifico** (judul dan huruf permen), **Grandstander 800** (takarir dan angka).
- **Palet wajib**: stroberi `#FF8FB1`, vanila `#FFF4E0`, mint `#A8E6CF`, biru permen `#8EC9FF`, lemon `#FFE27A`, cokelat susu `#8B5A3C`, karamel `#E0A050`, kabut `#FFE3EE`.

**Resep teknis**
- Bukit krim: `LatheGeometry` profil berlekuk dengan puncak runcing, verteksnya digeser `sin(sudut*8)` supaya beralur seperti krim yang dipiping; `MeshStandardMaterial({roughness:.75})`.
- Permen keras: `MeshPhysicalMaterial({roughness:.08, clearcoat:1, transparent:true, opacity:.88, envMap})`; lolipop = cakram `ExtrudeGeometry` ber-bevel dengan tekstur kanvas spiral dua warna + tongkat silinder putih.
- Huruf permen: `kanvasTeks()` Pacifico diisi `createPattern` garis miring stroberi-putih, tepi putih 10 px + cokelat 4 px, sorot putih alfa .5 di atas; dipasang di papan wafer (`BoxGeometry` + tekstur kisi wafer).
- Sprinkle: satu `InstancedMesh` silinder pendek (panjang ±.12) dengan `setColorAt` dari palet, diam bertabur di bukit atau berjatuhan dengan rumus balistik seperti `confetti()`.
- Sungai karamel dan jalan cokelat: `ribbonGeo()` dari jalur, tinggi tiap verteks = tinggi tanah + .12 supaya tanah bergelombang tidak menembus; karamel `#d48f3e` `roughness:.2`, `envMapIntensity` ≤ .4, dengan `map.offset` bergeser menurut t supaya tampak mengalir.
- Goyang jeli: `scale.y = 1 − a`, `scale.x = scale.z = 1 + a/2`, dengan `a = .08·sin(18u)·exp(−5u)` sejak benda mendarat atau disentuh (volume tetap).

**Gerak khas**
- Krim tumbuh berpilin dari bawah (.8 dtk), lalu ujungnya melentur.
- Benda meletup lewat `popAt()` lalu bergoyang seperti jeli.
- Momen puncak: hujan sprinkle dan angka besar dari huruf permen yang jatuh dan memantul.
- Pindah adegan: kamera menembus awan permen kapas (sprite lembut putih-merah muda menutup layar .4 dtk).

**Jebakan**
- Terlalu banyak warna jenuh terasa norak; warna jenuh hanya untuk sprinkle dan permen, bukit dan krim tetap pastel.
- `clearcoat` tanpa `envMap` tidak menghasilkan kilau sama sekali.
- Sprinkle yang terlalu besar tampak seperti pil obat.

**Jangan**
- Merek permen atau cokelat, bentuk kemasan bermerek, atau maskot.
- Kertas, tepi potongan, atau langit kertas (itu wilayah Kertas pop-up).
