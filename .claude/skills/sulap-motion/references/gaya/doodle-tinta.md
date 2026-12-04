# Doodle tinta

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 38. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-panggung.html` ditambah contoh terdekat `assets/contoh/stickman.html`.

Coretan pena di kertas gambar putih gading. Tokoh stickman bergaris tinta tangan yang selalu "mendidih" (garis bergetar 8 fps), diwarnai cat poster pastel yang datar dan sengaja meleset dari garisnya. Tidak ada kamar, cahaya, atau bayangan: cukup garis tanah, satu-dua benda, dan efek doodle (garis gerak, tetes keringat, spiral pusing). Takarir tulisan tangan dengan kata kunci yang digaris bawahi coretan, dan adegan berganti dengan lembar kertas baru yang naik dari bawah.

**Cocok untuk**: cerita lucu sehari-hari, "tipe-tipe orang saat…", tips singkat, perbandingan dua tokoh, iklan ringan yang santai.

**Starter dan setelan**
- `assets/starter-explainer-panggung.html` (SVG, sendi `J()`, jam `tl`, MODUL SUARA). Dari `stickman.html` diambil `ik()` dua tulang untuk lengan dan kaki, `kunci()` untuk posisi tangan per waktu, `lompat()`, `tampak()`, `garis3()` (mengubah atribut `d`, bukan membuat elemen baru), daftar `TIAP` + `render(t)`, dan `takarir()` per kata. Lapis malam `multiply`, cahaya `screen`, kamar, dan peci tidak dipakai.
- Render: SVG tanpa WebGL dan tanpa filter blur. Derau kertas dipanggang sekali di kanvas, lalu dipasang sebagai satu `<image>`; jangan memakai `feTurbulence` per frame.
- **9:16**: garis tanah y 1260 (x 60–1020); satu tokoh skala 1,25 berkaki di (500, 1250), dua tokoh skala 1,05 di x 300 dan 720; kata besar 120 px di y 330–460; takarir 72 px rata tengah x 500, pusat y 1400, pecah di 860 px.
- **Huruf**: **Shantell Sans** saja. Takarir 700 (16:9 62 px di y 980), kata besar dan angka 800 (140 px).
- **Palet wajib**: tinta `#2A211C`, kertas `#FBF7EE`, merah jambu `#F4A7B0`, kuning mentega `#F6D77B`, mint `#A8D8B0`, biru langit `#9CC7E8`, lilac `#C7B3E5`, bayang isi `#E7DCC8`.

**Resep teknis**
- Line boil: tiap garis disimpan sekali sebagai deret titik. Per frame `k=Math.floor(t*8)`, tiap titik digeser tegak lurus `(hash(k*31+i)-.5)*3.2` px, lalu dijadikan path kuadratik halus. Semua frame dalam 1/8 dtk sama, jadi tetap deterministik.
- Tebal tinta tidak rata: tiap garis digores dua kali (5 px, lalu 3,2 px yang digeser .8 px), ujungnya bulat, dan di sudut sengaja menyilang 3–6 px.
- Isi pastel = bentuk yang sama, sedikit lebih kecil dan digeser 4–8 px berbenih. Satu warna per benda, dengan tekstur sapuan cat poster dari satu `<pattern>` garis miring putih α .12. Isi bergetar 4 fps, bukan 8 fps, supaya tidak berkedip.
- Tokoh: kepala lingkaran r 46 berisi pastel (bukan kepala putih bergaris tebal), tiga coretan rambut, badan satu garis, dan lengan-kaki `ik()` 70 + 70. Wajah berupa dua titik dan mulut coretan yang bertukar per kunci waktu (`senang`, `kaget`, `datar`).
- Efek doodle (garis gerak, tetes keringat, bintang empat sudut, tanda seru, spiral) muncul dalam 0,1 dtk dan ikut bergetar. Garis bawah kata kunci tergambar lewat `stroke-dashoffset` dalam 0,25 dtk di atas persegi miring kuning mentega.
- Ganti adegan 0,35 dtk: lembar baru naik dari bawah (ease-out kubik) dengan bayang tepi `rgba(42,33,28,.15)` selebar 30 px.

**Gerak khas**
- Garis selalu bergetar, juga saat tokoh diam.
- Tokoh bergerak pose ke pose 12 fps (waktu dibulatkan ke 1/12 dtk) dengan antisipasi dan lewat sasaran.
- Benda muncul "pop" (skala 0,6 → 1,1 → 1 dalam 0,2 dtk).
- Kamera diam, hanya potong mendekat 1 → 1,25 di punchline.

**Jebakan**
- Getar 30 fps terasa seperti galat dan melelahkan mata; 8 fps yang benar.
- `Math.random` untuk getar membuat render berubah tiap dibuka; pakai `hash(k, i)`.
- Isi yang pas dengan garisnya tampak seperti vektor biasa.
- Ratusan elemen SVG baru per frame memperlambat render; ubah atribut elemen yang sudah ada.

**Jangan**
- Memakai kamar berperabot, cahaya sinematik, atau letupan emas; itu wilayah Stickman.
- Memakai garis hitam sempurna, gradasi, atau bayangan blur.
- Meniru tokoh doodle kanal terkenal.
