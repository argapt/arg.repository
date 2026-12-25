# Zoom bumi

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 72. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/3d-sinematik.html`.

Satu tarikan kamera dari antariksa: bumi berawan dengan pendar atmosfer di langit berbintang, lalu kamera menukik, awan tersibak, daratan membesar menjadi peta datar bergaris pantai, sungai, dan jalan, lalu peta itu berdiri menjadi kota 3D. Blok gedung naik dari tapaknya, jalan peta menjadi jalan sungguhan dengan titik kendaraan, dan penanda merah menunjuk tempatnya sementara koordinat dan ketinggian mono terus berubah. Kecepatan zoom terasa tetap karena jaraknya berubah eksponensial. Beda dari Diorama 3D: skala bergerak dari planet ke jalan, warna peta siang netral, tanpa faset dan senja.

**Cocok untuk**: "di mana…?", lokasi peristiwa, cerita kota dan tempat, pembuka video perjalanan atau berita, usaha lokal dan properti (ilustrasi).

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh terdekat: `fbm2` untuk benua dan awan, `dataTex()` untuk tekstur dari array, bola langit shader `BackSide` (pola lapis langit + lapis dunia ditulis di `references/gaya/3d-sinematik.md`), dan `hermiteKF()` untuk kunci kamera; jarak kamera tetap dihitung eksponensial.
- Render: ACES 1,0 multisampel; tanpa bayangan di antariksa, `DirectionalLight` berbayangan 2048 hanya di babak kota; `POST.mode=0` grain .025, vig .45.
- Tiga babak berskala sendiri, disambung crossfade 0,4 dtk saat isi layar sama: (1) bumi r 1, kamera 3 → 1,05; (2) bidang peta 100 × 100, kamera tegak lurus dari 60 → 14; (3) kota (blok ±0,25 unit, tinggi ≤ 0,4), kamera 14 → 3 sambil miring 0° → 55°. Jarak `d = d0·(d1/d0)^u`, near/far per babak.
- **9:16**: fov 50 (16:9: 36); bumi selebar ±860 px di awal; penanda di tengah y ±800; koordinat di (70, 150); takarir y 1250–1480.
- **Huruf**: Schibsted Grotesk 800 (nama tempat 110 px, takarir 70 px), Azeret Mono 500 (koordinat, ketinggian "12.400 km", 34 px).
- **Palet wajib**: antariksa `#02040A`, laut `#0F3D6E`, daratan `#4E7A3E`/`#9C8A5A`, atmosfer `#6FB8FF`, awan `#F2F5F8`, peta `#F6F2EA`, blok `#D8D2C6`, penanda `#FF4A3D`.

**Resep teknis**
- Bumi = `SphereGeometry(1,96,64)` bertekstur kanvas 2048 × 1024 equirectangular: benua fiksi dari `fbm2` berambang, atau garis pantai wilayah nyata dari 40–120 titik lon/lat kira-kira + pil "ilustrasi peta". Awan = bola r 1,01 beralfa yang berputar lebih cepat dan tersibak di sekitar target; atmosfer = bola r 1,05 `BackSide` aditif `pow(1−|n·v|,3)` (dari ketinggian rendah r 1,02 cukup; lebih tebal tampak seperti cakrawala kedua) + kabut biru tipis r 1,01. Bintang = `Points` 3.000 di bola jauh. Di bawah ±1,3 r tambahkan tambalan wilayah resolusi tinggi (`SphereGeometry` dengan `phiStart/thetaStart`, kanvas 4096 untuk ±40°) supaya pantai tetap tajam.
- Peta = bidang bertekstur `kanvasTeks()` 2048: daratan, tapak blok, jalan kecil, lalu laut dan sungai (supaya jalan tidak menyeberangi air), lalu jalan raya sebagai jembatan; tingkat detail kedua (12 × 12 unit, kanvas 4096, digambar dari fungsi tata kota yang sama) di-crossfade sebelum pikselnya terlihat, `anisotropy` 8.
- Kota = tapak blok yang sama → satu `InstancedMesh` `BoxGeometry` (±600) dengan `setColorAt` tiga nada, `scale.y` naik berpegas berurutan dari penanda keluar; tanah tetap memakai tekstur peta sehingga jalannya sama.
- Kendaraan = `InstancedMesh` kecil yang posisinya fungsi t di sepanjang polyline jalan.
- Penanda = bola + kerucut merah + cincin berdenyut, ukurannya dikali jarak kamera supaya tetap sama di layar sepanjang zoom.
- Koordinat dan ketinggian HTML dihitung dari `d(t)` tiap frame, format angka id-ID.

**Gerak khas**
- Satu tarikan 6–9 dtk tanpa potong; bumi berputar pelan dan awan memudar saat kamera turun di bawah ±0,3. Momen paling khas (untuk thumbnail): kamera ±0,08 r di atas permukaan menghadap target, lengkung bumi + atmosfer di sepertiga atas, angkasa hitam di atasnya.
- Kamera tegak lurus di babak peta, lalu miring ke sudut kota; blok naik bergelombang dari penanda.
- Penutup: kamera mengitari penanda sementara kendaraan terus berjalan.

**Jebakan**
- Satu kamera untuk skala 10⁴ × berkedip (presisi kedalaman): babak terpisah dengan near/far sendiri, atau `logarithmicDepthBuffer:true`.
- Jarak yang di-lerp linear terasa melambat lalu menabrak: interpolasi logaritma jarak.
- Tekstur peta tunggal buram dari dekat: siapkan tingkat detail kedua.

**Jangan**
- Memakai tile, citra satelit, atau antarmuka layanan peta bermerek.
- Memakai faset bersegi dan kabut senja jingga (itu Diorama 3D), atau memotong di tengah zoom.
