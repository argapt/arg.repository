# Peta perjalanan

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 82. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-kanvas.html` ditambah contoh terdekat `assets/contoh/cat-air.html`.

Peta datar yang digambar sendiri: laut toska pudar berkisi lintang-bujur, daratan krem dengan cincin garis pantai, dan satu garis rute merah bata yang tumbuh dari kota ke kota. Di kepala rute ada kendaraan kecil (pesawat, kapal, bus, motor) yang menghadap arah jalan, pin jatuh memantul di tiap persinggahan, dan kartu HUD gelap menghitung jarak serta waktu tempuh. Kamera menyusur rute dengan sedikit tertinggal, mendekat saat tiba, dan menjauh lebar di akhir. Takarir kata demi kata di bawah; pindah adegan cukup dengan kamera terbang ke rute berikutnya, tanpa potongan.

**Cocok untuk**: mudik dan rute perjalanan, jalur perdagangan dan ekspedisi sejarah, "seberapa jauh…?", promo wisata, rute pengiriman barang.

**Starter dan setelan**
- `starter-explainer-kanvas`: dua kanvas BENDA + CAHAYA, kamera `SHOTS {t,x,y,z}` lewat `kamera()`, `lapis()`, `keLayar()`, `sprite()`, `glow()`, dan `TAKARIR`. Dari `cat-air.html` diambil cara kamera menyusur dunia yang lebar dan susunan pil + takarir. Render `POST.mode=0` (tanpa WebGL) dengan `butir:.05`, `vig:.3`, `bloom:.5`; cahaya hanya di pin dan kepala rute.
- **9:16**: kepala rute dijaga di (540, 900); HUD dua kolom di x 70–930, y 150–330 ("JARAK" | "WAKTU", angka 64 px); label kota pil 40 px yang posisinya dari `keLayar()` lalu dijepit ke x 70–930, y 360–1200 (tak muat di atas → taruh di bawah pin, jangan menimpa HUD); takarir 72 px di y 1260–1480. Pembuka `CAM.z` .55 (seluruh rute), saat tiba 1,8. 16:9: HUD kiri atas (64, 56)–(660, 210), kepala rute di (960, 560), takarir y 800.
- **Huruf**: Hanken Grotesk 800 (judul, nama kota, takarir), Hanken Grotesk 600 italic (nama laut), Spline Sans Mono 600 (jarak, waktu, koordinat).
- **Palet wajib**: laut #A8CEC8, laut dalam #86B5B2, darat #F2E8D0, garis pantai #6F8F8A, batas/jalan #D7C6A1, rute #D2452B, pin #FFF8EC, HUD #1E2B36.

**Resep teknis**
- Proyeksi Mercator sendiri dengan k dalam px per radian: `x=k·(lon−lon0)·π/180`, `y=y0−k·ln(tan(π/4+lat·π/360))` (k = 200·180/π memberi 200 px per derajat bujur). Koordinat kota dari sumber terbuka, ditulis di baris sumber.
- Daratan dari data garis pantai domain publik yang disederhanakan (Douglas–Peucker ±0,5 px di skala akhir) atau pulau fiktif dari kurva halus. Dipanggang sekali ke kanvas seukuran wilayah × zoom terbesar (≤ 4096 px): isi darat → tiga cincin pantai di laut (goresan 18/10/4 px, α .10/.18/.6) → kisi putih α .22 tiap 1° (wilayah satu pulau) sampai 5° (wilayah lebar) → nama laut → bintik kertas dari `hash` ±3. Per frame cukup satu `drawImage` di bawah `lapis()`.
- Rute = polyline ≤ 400 titik dengan panjang kumulatif; antar kota dibelokkan (bézier, titik kendali tegak lurus 10–18 % jarak, ke arah daratan supaya rute pesisir tidak masuk laut). Jalur rencana putus- putus `setLineDash([22,16])` α .35 dengan `lineDashOffset=−t·40`, lalu jalur jadi 9 px #D2452B di atas tepi putih 15 px sampai panjang s(t).
- Kendaraan = sprite dipanggang, diputar ke `atan2` dari titik s−6 ke s+6 km layar; pesawat diberi bayangan (+10, +14) α .25.
- Pin = tetes `bezierCurveTo` + lubang krem, jatuh dari −80 px dengan `ob()` 0,45 dtk saat s melewati kota, cincin riak `glow()` di CAHAYA 0,8 dtk.
- Jarak di HUD dari haversine koordinat (bukan panjang piksel), titik ribuan, digit bergulir; waktu dari jadwal bersumber atau ditandai "perkiraan".

**Gerak khas**
- Pembuka lebar: seluruh rute rencana mengalir putus-putus, lalu kamera menyelam ke kota awal dan pin pertama jatuh.
- Kepala rute melaju dengan kamera tertinggal ±0,35 dtk; makin cepat, kamera sedikit menjauh (z −.1).
- Tiba: rem ease-out, pin memantul, pil kota pop 0,15 dtk kemudian, angka HUD berhenti dan berdenyut sekali.
- Penutup: kamera mundur ke seluruh rute, total jarak dan waktu membesar di HUD.

**Jebakan**
- Peta dipanggang di resolusi layar lalu di-zoom 1,8 menjadi buram: panggang di skala zoom terbesar.
- Mercator melebarkan lintang tinggi, jadi jarak dari panjang piksel salah; selalu haversine.
- `setLineDash` di polyline ribuan titik tiap frame berat: sederhanakan dulu, dan jalur jadi digambar sebagai segmen sampai s.

**Jangan**
- Memakai ubin, tangkapan layar, ikon pin, atau warna jalan khas layanan peta mana pun; semua peta digambar kode.
- Menyajikan jarak atau waktu rekaan sebagai data nyata (tandai "data contoh"), atau menggambar batas wilayah sengketa tanpa catatan.
