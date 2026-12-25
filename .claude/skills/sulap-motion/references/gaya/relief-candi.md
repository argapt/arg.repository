# Relief candi

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 73. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/3d-sinematik.html`.

Dinding batu andesit tersusun blok yang dipahat relief timbul orisinal (tokoh, perahu, pohon, hewan, rumah panggung) dan reliefnya bergerak pelan seperti panel cerita yang hidup: tokoh batu melangkah, perahu bergoyang, ombak ukiran beriak, semuanya patah-patah seperti batu. Cahaya senja keemasan menyapu dari samping sehingga tiap pahatan berbayang tajam; lumut di sela blok dan debu emas melayang di berkas cahaya. Kamera menyusuri dinding panel demi panel, dan teks muncul seolah dipahat langsung ke batu. Beda dari Cat minyak dan Ukiran tembaga berwarna: bahan batu 3D nyata satu warna, bukan lukisan atau cetakan.

**Cocok untuk**: sejarah dan legenda Nusantara, cerita rakyat, kisah berurutan, budaya dan pariwisata sejarah, asal-usul tradisi.

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh terdekat: `teksturMedan()` (peta tinggi → normal map + albedo), `fbm2`, `dataTex()`, `fitShadow()`, dan shader film di POST (butiran 24 fps + vinyet elips).
- Render: ACES 1,05, `PCFSoftShadowMap` 2048, satu matahari senja `#FFC27A` 2,8 yang 60–80° dari normal dinding (cahaya sapu), hemisfer `#b07a90/#2B2328` 1,0 (lebih lemah dari itu bayangan pahatan hitam pekat); `POST` grain .05, vig .5. Dinding 115 ribu verteks = berat sedang (±.3 dtk/frame).
- **9:16**: fov 40, jarak 6–7,5 dari dinding, elevasi 0–6°; satu panel relief (lebar ±4 unit) mengisi y 300–1150; teks pahat dan takarir y 1200–1480. 16:9: fov 32, jarak ±10, dua panel + pita teks terlihat utuh.
- **Huruf**: Forum 400 (teks pahat, judul 96–120 px), EB Garamond 600 (takarir 64 px `#F3E3C8`, bayangan `0 4px 18px rgba(20,12,16,.8)`).
- **Palet wajib**: batu `#6E6A63`, batu terang `#A1988A`, sela `#2B2328`, lumut `#5B6A43`, langit senja `#F2A15E` → `#6A3E5C`, cahaya `#FFC27A`, debu `#FFD9A0`.

**Resep teknis**
- Dinding = `PlaneGeometry(12,6,480,240)` yang verteksnya digeser peta tinggi dari kanvas: alur sambungan blok berselang yang tipis dan dangkal (4 px, setengah gelap; alur dalam membuat dinding seperti bata), bingkai panel timbul dan bidang panel cekung, siluet latar relief putih di hitam yang diblur 3–5 px (tepi pahat membulat), lalu `fbm2` halus untuk pori batu. `teksturMedan()` dari peta yang sama → normal detail.
- Relief yang bergerak = mesh sendiri per tokoh atau benda (`PlaneGeometry` 160 × 160 segmen dari kanvas tingginya sendiri, topeng siluet `alphaMap` + `alphaTest:.5`, bahan batu terang `#A1988A` tanpa normal map, `customDepthMaterial` beralfa supaya bayangannya ikut bentuk) 0,02 di depan dinding; anggota badan bagian terpisah ber-pivot. Waktunya dibulatkan `floor(t*12)/12` supaya bergerak patah-patah seperti batu.
- Albedo: batu `#6E6A63` + variasi per blok (`hash`) + lumut di alur (tinggi rendah × derau) + noda air tegak.
- Teks pahat: teks Forum ditulis cekung (hitam) di kanvas tinggi panel teks; topeng terungkap kiri → kanan `u(t)` dengan percik debu `Points` di ujung pahat. Tinggi huruf ≥ 90 px supaya bayangannya terbaca.
- Arah matahari berputar 3–5° sepanjang adegan sehingga bayangan pahatan bergeser; debu emas = `Points` aditif di berkas cahaya.
- `fitShadow()` ke panel yang sedang dilihat, `bias −.0004`, `normalBias .01`.

**Gerak khas**
- Kamera menyusuri dinding 0,4 unit/dtk dan berhenti (`tahan:true`) di tiap panel.
- Tokoh relief bergerak 12 fps; ombak dan daun ukiran beriak dengan menggeser fase peta tingginya.
- Pindah adegan: cahaya meredup ke bayangan, panel berikutnya tersapu cahaya; retak kecil dan serpih batu saat momen dramatis.

**Jebakan**
- Cahaya dari depan membuat relief rata; cahaya harus menyapu dari samping.
- Segmen < 40 per unit atau peta tinggi tanpa blur membuat tepi pahat bergerigi.
- Gerak halus 30 fps membuat batu terasa seperti karet.

**Jangan**
- Menyalin panel relief, arca, atau ornamen candi nyata mana pun; tokoh, cerita, dan motifnya dibuat sendiri.
- Mewarnai batu dengan cat, atau memakai simbol keagamaan sebagai hiasan lucu.
