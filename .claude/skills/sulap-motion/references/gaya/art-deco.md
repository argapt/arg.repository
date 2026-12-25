# Art Deco

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 50. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-piksel.html` ditambah contoh terdekat `assets/contoh/chalkboard-style.html`.

Ornamen emas di atas hitam pekat yang simetris sempurna: garis ganda tergambar dari sumbu tengah ke dua sisi sekaligus, kipas membuka bilah
demi bilah, sinar matahari berputar pelan, dan bingkai bertingkat seperti gedung tahun 1920-an. Emasnya bergradasi logam dengan kilau yang
menyapu tiap beberapa detik, hurufnya tinggi dekoratif bergaris dalam; tempo anggun, adegan berganti lewat dua daun pintu bermotif.

**Cocok untuk**: produk premium dan perhiasan, sejarah 1920–30-an, gedung dan arsitektur, undangan dan acara, angka besar yang mewah.

**Starter dan setelan**
- Rig starter piksel (jam `tl`, `render(t)`, pemutar, MODUL SUARA); lapis piksel dibuang, diganti satu kanvas penuh `W×H` + satu kanvas EMAS
  seukuran layar, tanpa WebGL. Dari contoh terdekat diambil `jalur(pts)`, `gores(ctx,P,upto)`, dan `titik(P,upto)`; papan, kapur, dan tangan tidak dipakai.
- **9:16**: sumbu simetri x 540; bingkai bertingkat x 70–1010; judul y 200–430; kipas atau matahari berpusat (540, 820) r 330; angka besar
  y 700–940; takarir y 1240–1480 di panel hitam berbingkai emas ganda. 16:9: bingkai x 120–1800, kipas di (960, 560).
- **Huruf**: judul dan angka **Limelight** 100–160 px; takarir **Josefin Sans** 700 60–64 px gading, kata kunci emas terang.
- **Palet wajib**: hitam `#0B0A0C`, hitam hangat `#1A1612`, emas gelap `#7A5A24`, emas `#C9A24C`, emas terang `#F3D98B`, gading `#F3E9D2`,
  giok `#1F5C52` (aksen kedua, paling banyak 10 % layar).

**Resep teknis**
- Emas = `createLinearGradient` diagonal `#7A5A24 #C9A24C #F3D98B #C9A24C #7A5A24`. Ornamen digambar putih di kanvas EMAS, diwarnai sekali
  lewat `source-in`, lalu kilau (pita gading alfa .55 selebar 120 px, melintas tiap 2,6 dtk) digambar `source-atop` sebelum ditempel.
- Simetri: tiap ornamen satu fungsi gambar, dipanggil sekali lalu sekali lagi di bawah `translate(1080,0)` + `scale(-1,1)` (16:9: 1920).
- Garis ganda (4 px dan 1,5 px berjarak 8 px) memakai `jalur()` + `gores()`; `upto` naik dari sumbu ke luar, jadi kedua sisi tumbuh bersamaan.
- Sinar: 28–36 segitiga tipis berselang emas dan hitam hangat, berputar .02 rad/dtk; kipas: 7–9 bilah berputar ke sudut akhir berurutan
  (jeda .06 dtk, ease berpantul kecil sampai 1,06 lalu kembali).
- Huruf di kanvas EMAS: `strokeText` 18 px → `destination-out` `strokeText` 12 px (sisa cincin luar berjarak) → `fillText`; lalu garis hitam 1,5 px di kanvas utama. Latar
  hitam + garis tegak emas alfa .05 tiap 24 px, dipanggang sekali; kilap = sprite bintang empat sudut ditempel `lighter`. ±0,08–0,15 dtk/frame.

**Gerak khas**: garis ganda tumbuh dari sumbu ke dua sisi 0,6–1 dtk lalu kilap kecil menyala di ujungnya; kipas membuka, sinar berputar
terus, kilau emas menyapu huruf dan bingkai; angka bergulir naik di jendela berbingkai dan berhenti dengan pantul kecil. Pindah adegan: dua
daun pintu bermotif menutup dari sisi ke tengah 0,35 dtk lalu membuka ke adegan baru 0,35 dtk.

**Jebakan**
- Titik gradien emas yang terlalu mirip terlihat kuning datar; kilau `source-atop` di kanvas utama ikut menimpa latar hitam (harus di kanvas EMAS).
- `shadowBlur` untuk pendar di puluhan sinar sangat lambat; pakai sprite kilap yang dipanggang.

**Jangan** memakai warna cerah lain, tekstur kertas tua, atau tata letak tidak simetris; jangan meniru logo hotel, kapal, atau gedung terkenal.
