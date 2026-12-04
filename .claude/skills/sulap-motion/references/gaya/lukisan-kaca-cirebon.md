# Lukisan kaca Cirebon

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 56. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-piksel.html` ditambah contoh terdekat `assets/contoh/wayang-siluet.html`.

Lukisan kaca terbalik ala Cirebon yang hidup: garis hitam tegas dilukis lebih dulu, lalu warna cerah datar seolah dituang dari balik kaca.
Awan mega mendung berlapis pita biru tua ke putih melayang di latar, tokoh dan hewan orisinal berhias titik emas bergerak bersendi, dan
kilau kaca menyapu pelan di atas semuanya dalam bingkai kayu. Tempo hangat dan meriah; adegan berganti dengan panel kaca baru yang bergeser masuk.

**Cocok untuk**: budaya dan kerajinan Nusantara, cerita rakyat, sejarah kota pesisir, batik dan motif, konten anak dan sekolah.

**Starter dan setelan**
- Rig starter piksel (jam `tl`, `render(t)`, pemutar, MODUL SUARA); lapis piksel dibuang, diganti satu kanvas penuh `W×H`, tanpa WebGL. Dari
  contoh terdekat diambil `sprite(w,h,ox,oy,fn)` + `pasang()` untuk bagian bersendi, serta `bez()` dan `poli()` untuk jalur; layar jingga dan lampu tidak dipakai.
- **9:16**: panel kaca berbingkai kayu 34 px di x 40–1040, y 120–1620; tokoh dan motif di x 70–930, y 200–1200; takarir di kartu berlekuk
  y 1250–1480. 16:9: bingkai x 40–1880, tokoh di tengah, mega mendung di kiri dan kanan.
- **Huruf**: judul **Rakkas** 100–140 px merah bergaris emas; takarir **Alegreya Sans** 800 60–64 px hitam di kartu krem, kata kunci merah.
- **Palet wajib**: garis `#111014`, merah `#D3242C`, biru tua `#1C3A8A`, biru `#4F7FD0`, biru muda `#A9C9F0`, emas `#F0B429`, kaca krem
  `#F4F1E6`, kayu `#4A2B18`.

**Resep teknis**
- Tiap tokoh atau motif dipanggang menjadi dua sprite: GARIS (hitam 6–10 px, ujung meruncing) dan WARNA (isi datar per bidang). Per frame:
  latar kaca → WARNA → GARIS → kilau → bingkai, jadi garis selalu di depan warna seperti di kaca terbalik.
- Urutan lukis yang terlihat: GARIS ditampakkan oleh topeng sapu dari atas ke bawah 0,5 dtk, lalu tiap warna "dituang" oleh lingkaran
  topeng yang melebar dari 1–3 titik benih (`destination-in`, 0,4 dtk per warna).
- Mega mendung: jalur awan dari elips lebar yang jari-jarinya dikali 1 + .42·|sin(sudut·lobus/2)| di sisi atas (.16 di bawah), jadi lengkungnya
  bertemu di ujung lancip; lalu 6–7 pita ke dalam (`susut()` terhadap pusat awannya) berwarna
  biru tua → biru → biru muda → kaca krem, garis hitam di tepi luar; pita bergeser ±2 px seperti bernapas.
- Hias titik emas dan sisik di sepanjang tepi tubuh; tanpa bayangan dan gradien di luar pita awan.
- Kilau kaca: dua pita diagonal putih alfa .10–.18 yang bergeser pelan + pantulan buram `screen` alfa .08. Bingkai kayu dipanggang sekali
  bertepi miring terang dan gelap. Semua sprite: ±0,06–0,12 dtk/frame.

**Gerak khas**: awan mega mendung hanyut dan bernapas; tokoh bergerak bersendi (lengan, ekor, sayap) lewat `pasang()` dengan rotasi kecil.
Garis muncul dulu, warna menyusul dituang, label muncul di kartu berlekuk dengan pantul kecil, dan kilau kaca menyapu tiap ±3 dtk. Pindah
adegan: panel kaca baru bergeser masuk dari kanan 0,5 dtk dengan kilau kuat di tepinya.

**Jebakan**
- Warna yang digambar di atas garis membuat garis tipis dan kotor; urutan WARNA → GARIS tidak boleh dibalik.
- Pita mega mendung yang diperkecil terhadap titik asal kanvas jadi miring ke satu sisi; terlalu banyak titik emas membuat teks sulit dibaca.

**Jangan** memakai kaligrafi Arab atau ayat sebagai hiasan, menyalin lukisan kaca pelukis tertentu, atau memakai gradien halus dan warna neon.
