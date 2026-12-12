# Kaca & krom

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 71. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/3d-mengilap.html`.

Bentuk abstrak lembut (bola, kapsul, torus gemuk, lempeng bundar, kubus membulat) dari kaca buram dan krom melayang di latar gradasi pastel terang yang perlahan berganti warna. Kaca memburamkan dan sedikit membiaskan apa pun di belakangnya (angka, ikon, bentuk lain), krom memantulkan gradasi itu dengan lembut, dan bayangan halus jatuh ke latar. Temponya tenang dan mulus: bentuk berputar, menyusun diri, berubah wujud, dan teks muncul dari balik kaca, dari buram ke tajam. Adegan pindah dengan satu bentuk besar lewat dekat kamera sehingga layar buram sesaat. Beda dari 3D mengilap: siang terang, tanpa lantai cermin hitam, tanpa flare, kacanya buram.

**Cocok untuk**: fitur dan manfaat produk digital, fintech dan aplikasi (ilustrasi), branding, opener dan intro, angka kunci yang dipamerkan dengan tenang.

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh terdekat: `kotakBulat()` (untuk lempeng pipih pakai versi `kotakBulat(w,h,d,r)` dari `3d-explainer.html`; versi `3d-mengilap.html` hanya kubus) dan pola lingkungan PMREM (`ENV`); lingkungannya dibuat terang seperti `3d-explainer.html`, yaitu `pmrem.fromEquirectangular()` dari kanvas gradasi pastel dengan dua strip putih lembut dan satu strip `#5A4F9A` tipis.
- Render: `NoToneMapping`, tanpa shadow map, tiga pass per frame: latar + benda di belakang kaca (layer 1) ke render target setengah resolusi → satu pass blur (13 sampel Poisson, radius 18 px layar = 9 px di target ½) → render penuh (`cam.layers.set(1)` lalu `enableAll()`). Pass blur ±.06 dtk/frame; total masih di bawah target.
- **9:16**: fov 36, jarak 9–11, elevasi 0–8°; bentuk utama di y 450–1150 selebar ≤ 760 px; takarir y 1250–1480 paling banyak dua baris. 16:9: fov 28, jarak 10–12.
- **Huruf**: Sora 700 (judul 96 px, kata kunci `#7B6CFF`), Sora 400 (takarir 60 px).
- **Palet wajib**: gradasi `#F7D6E6` → `#D5E3FF` → `#E4F5EE`, tint kaca `#FFFFFF` alfa .14, krom `#E6E9F0`, aksen `#7B6CFF`, teks `#1C1A2B`, bayangan `#B9B4D6`.

**Resep teknis**
- Latar = bidang besar `ShaderMaterial` gradasi tiga warna diagonal yang bergeser `t·.03`, ditambah dither ±1/255 supaya gradasi tidak berpita di MP4.
- Bentuk halus (tanpa `flatShading`, 48–96 segmen): `SphereGeometry`, `TorusGeometry(1,.45,48,96)`, kapsul dari `LatheGeometry` (r128 belum punya `CapsuleGeometry`), `kotakBulat()`.
- Krom = `MeshStandardMaterial` metalness 1, roughness .08–.15, `envMap` PMREM terang; strip ungu tipis di lingkungan menjaga kontur krom tetap terbaca.
- Kaca buram = `ShaderMaterial`: baca render target blur di `gl_FragCoord.xy/uRes` + offset `normal.xy·.03` (bias), campur tint putih .12, tepi Fresnel putih `pow(1−|n·v|,3)`, derau 1 px beralfa .04. Benda dan teks di belakang kaca masuk `layers` 1; kaca sendiri tidak.
- Bayangan = bidang bertekstur radial `#B9B4D6` alfa .35 di latar di belakang tiap bentuk, digeser dan diskalakan menurut posisi bentuk.
- Berubah wujud: bola ↔ kubus membulat dari satu `BoxGeometry` bersegmen yang sama: posisi verteks di-lerp antara versi dinormalkan (bola) dan versi kotak.

**Gerak khas**
- Bentuk berputar lambat pada sumbu miring dan melayang ±.1; formasi berganti dengan pegas 0,8 dtk.
- Kaca meluncur melewati teks atau angka: di balik kaca buram, di luar kaca tajam.
- Gradasi latar berganti per adegan dalam 1 dtk; transisi = bentuk besar lewat dekat kamera.

**Jebakan**
- `MeshPhysicalMaterial.transmission` di r128 tidak memburamkan isi di belakangnya; buram harus dari render target + blur.
- Kaca yang ikut layer 1 membaca dirinya sendiri dan tampak hitam di tepi.
- Lingkungan tanpa strip gelap membuat krom putih datar.

**Jangan**
- Memakai lantai cermin hitam, latar gelap, flare, atau neon (itu 3D mengilap dan Neon gelap).
- Menampilkan logo, ikon aplikasi, atau bentuk produk bermerek.
