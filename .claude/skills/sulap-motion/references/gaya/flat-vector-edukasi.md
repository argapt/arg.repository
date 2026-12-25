# Flat vector edukasi

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 42. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-panggung.html` ditambah contoh terdekat `assets/contoh/quiz-style.html`.

Infografis sains vektor yang serba bulat di latar biru tinta pekat. Objek berwarna cerah datar diberi satu bayang sisi yang lebih gelap dan satu kilap kecil, tanpa garis tepi, gradasi, atau blur. Tokoh mungil berkepala bulat (tinggi 60–90 px) berjalan, melompat, dan berkerumun di sekitar objek raksasa (sel, planet, kota), sementara angka, cincin progres, dan batang membulat tumbuh di sampingnya. Kamera pindah adegan dengan zoom menembus skala: masuk ke satu objek, lalu dunia berikutnya muncul dari dalamnya.

**Cocok untuk**: sains dan skala (tubuh, sel, planet), ekonomi dan angka besar, kesehatan, "bagaimana jika…?", perbandingan ukuran.

**Starter dan setelan**
- `assets/starter-explainer-panggung.html` (SVG, jam `tl`, MODUL SUARA). Dari `quiz-style.html` diambil pembuat bentuk `N`, `G`, `R`, `CI`, `PA`, `LN`, `TX`, gradasi `lin()` (hanya untuk latar), `mix()`, dan pola `render(t)` yang menulis ulang atribut tiap frame tanpa tween. Panggung kuis, maskot, penonton, dan tombol tidak dipakai.
- Render: SVG tanpa filter; bayangan berupa bentuk datar yang lebih gelap, bukan blur.
- **9:16**: subjek utama lingkaran r 300 di (540, 760); judul atau angka di y 200–360; kerumunan tokoh mungil di pita y 1050–1300, x 80–1000; takarir 64 px di y 1360–1480.
- **Huruf**: judul dan angka **Baloo 2** 800 (96–160 px); label dan takarir **Lexend** 500–600 (44–64 px).
- **Palet wajib**: latar `#1B2140` → `#28305A`, cincin latar `#323B6E`, kuning `#FFC94A`, oranye `#FF8A4C`, merah muda `#FF6F91`, toska `#3CD1C2`, biru `#4C9BFF`, krem `#FFF8EC`. Paling banyak tiga aksen di satu bingkai.

**Resep teknis**
- Bentuk bulat datar: lingkaran atau persegi membulat berisi warna datar + bayang sisi kanan bawah (bentuk sama diklip setengah, warna `mix(warna,'#1B2140',.25)`) + kilap elips putih α .35 di kiri atas.
- Tokoh mungil: kepala lingkaran r 14, badan kapsul 20×34, dua titik mata. Ratusan tokoh dibuat dari satu `<symbol>` dan `<use>`, berjalan dengan naik-turun 3 px yang fasenya berbeda.
- Infografis: angka menghitung naik (`Math.round` dari nilai yang di-ease), cincin progres dari `LN` + `stroke-dasharray`, batang membulat yang tumbuh, dan panah lengkung bertitik. Satuan ditulis kecil di bawah angka.
- Zoom menembus skala 0,8 dtk: grup dunia diskala 1 → 25 ke satu titik di objek, sementara adegan berikutnya tumbuh 0,04 → 1 dari titik yang sama (ease in-out).
- Latar hidup: bintik partikel melayang pelan, cincin latar berputar ±0,5°/dtk.
- Label berupa pil membulat krem dengan teks biru tinta dan garis penunjuk ke objek.

**Gerak khas**
- Semua unsur masuk dengan pop elastis 0 → 1,08 → 1 (0,3 dtk), berurutan tiap 0,05 dtk.
- Tokoh mungil tidak pernah diam: berjalan, melompat, menunjuk.
- Kamera dorong pelan 1 → 1,04 per adegan.
- Pindah adegan dengan zoom menembus skala.

**Jebakan**
- Gradasi dan blur pada objek menjadikannya 3D lembut.
- Membuat elemen SVG baru tiap frame lambat; buat sekali, lalu ubah atributnya.
- Huruf tipis di latar gelap sulit dibaca; Lexend minimal 500.
- Terlalu banyak warna dalam satu bingkai membuat infografis ramai.

**Jangan**
- Meniru tokoh burung atau gaya khas kanal sains animasi terkenal.
- Memakai garis tepi hitam, kertas, atau tekstur.
- Menampilkan angka tanpa sumber sebagai fakta; tandai "data contoh" bila perlu.
