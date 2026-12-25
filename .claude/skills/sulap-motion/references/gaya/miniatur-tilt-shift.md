# Miniatur tilt-shift

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 63. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/lego.html`.

Kota nyata, misalnya jalan raya, pasar, stasiun, atau pelabuhan, dipotret miring dari atas seperti foto tilt-shift: pita fokus mendatar yang tipis di tengah, atas dan
bawah sangat kabur, warna dijenuhkan dan kontras dinaikkan sampai dunia nyata tampak seperti maket mainan. Matahari siang keras dengan bayangan tegas, gerak kendaraan dan
orang dipercepat dan sedikit patah seperti time-lapse. Teks berupa judul sans bersih di zona kabur atas dan label kecil bergaris penunjuk; adegan berganti saat pita fokus
berpindah atau gambar kabur penuh lalu fokus ulang. Beda dari Lego dan Diorama 3D: bendanya realistis, bukan bata bertonjolan atau segi tajam.

**Cocok untuk**: kehidupan kota, lalu lintas dan transportasi, logistik, "sehari di…", data penduduk dan mobilitas.

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh diambil kota `gedung()`, `mobil()`, `jalanMobil()`, `lampu()`, `cahaya(t)`, `halus()`, `kotak()`, dan pass blur dari `rtFull`; `coc` di pass diganti fungsi posisi layar, jadi tidak butuh `DepthTexture`.
- `NoToneMapping` + grading di pass akhir. Satu pass blur ±0,1 dtk/frame; total ±0,35 dtk/frame dengan ≤ 1500 instance.
- 16:9: fov 28, jarak 40–50, elevasi 35–45°. **9:16**: fov 34, jarak 38–48, elevasi 40–55°; pita fokus selebar ±14 % tinggi layar di y ±900–1150, judul di zona kabur atas y 180–520, label di y 600–1450.
- **Huruf**: **Urbanist 800** (judul), **Urbanist 500** (label dan takarir).
- **Palet wajib**: aspal `#5B5F66`, beton `#CFC8BC`, atap terakota `#C8643B`, taman `#5FA845`, kanal `#3AA0B5`, kuning taksi `#F5C33B`, merah bus `#D8433A`, putih marka `#F7F7F2`.

**Resep teknis**
- Blur tilt-shift: satu pass layar penuh membaca `rtFull`; radius = `dofR·smoothstep(lebar, lebar+.25, abs(vUv.y−fokusY))`, 24 ketukan berbentuk cakram yang diputar acak per piksel (`hash` posisi layar) supaya blur tidak berpola titik, dengan sorot terang diberi bobot lebih supaya lampu dan kilau membulat. `fokusY` dan `lebar` dianimasikan per bidikan.
- Grading maket di pass yang sama: saturasi 1,3–1,4, kontras 1,15, vinyet .2.
- Kota: lebih luas dari bingkai (±90 × 70 unit pada jarak 50); gedung kotak bertekstur kanvas jendela berulang (`kanvasTeks()`) dengan kotak AC kecil di atap datar; pohon, mobil, dan orang (kapsul setinggi .02) masing-masing satu `InstancedMesh` yang bergerak di jalur.
- Time-lapse: posisi kendaraan dan orang dihitung dari `tq = Math.floor(t*15)/15*2.5` (dipercepat dan dilompati), sedangkan kamera dan teks tetap membaca t halus.
- Bayangan: satu `DirectionalLight` 2048 yang frustumnya mengikuti fokus + hemisphere biru langit.
- Label: `tempel()` HTML di atas pass (tidak ikut kabur): titik kecil, garis penunjuk 2 px, dan kartu putih pendek.

**Gerak khas**
- Kendaraan dan orang lalu-lalang cepat, lampu lalu lintas berganti cepat.
- Kamera menggeser pelan sejajar jalan sementara pita fokus mengikuti objek yang dibicarakan.
- Rack focus: pita naik atau turun ke objek berikutnya dalam .6 dtk.
- Penanda waktu: bayangan berputar cepat mengikuti matahari.

**Jebakan**
- Kamera yang terlalu rendah (elevasi < 30°) menghilangkan kesan maket; efek ini butuh pandangan dari atas.
- Pita yang terlalu lebar terlihat seperti foto biasa; teks di overlay HTML supaya tidak ikut kabur.
- Memperbarui matriks ribuan instance tiap frame memperlambat render; batasi ≤ 1500 dan bekukan yang di luar bingkai.

**Jangan**
- Bata bertonjolan atau segi low-poly (itu Lego dan Diorama 3D).
- Gedung ikonik yang dikenali, papan iklan, atau kendaraan bermerek.
