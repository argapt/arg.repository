# Film bisu

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 75. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-panggung.html` ditambah contoh terdekat `assets/contoh/stickman.html`.

Film hitam-putih 1910–20-an dari proyektor: gambar abu hangat yang bergetar dan berkedip, butiran kasar, goresan putih, debu hitam, dan vinyet bulat
gelap. Tokoh vektor orisinal (topi, kumis, gaun panjang) bergerak terlalu cepat dan patah-patah seperti 16 fps. Kalimat muncul sebagai **kartu
tulisan** hitam berbingkai hias yang memenuhi layar di antara adegan, bukan takarir. Pindah adegan dengan iris lingkaran yang menutup lalu membuka.

**Cocok untuk**: sejarah penemuan dan "dulu orang…", kisah lucu sebab-akibat, kebiasaan sehari-hari yang dilebih-lebihkan, teaser.

**Starter dan setelan**
- `starter-explainer-panggung`; dari contoh terdekat diambil pembuat bentuk SVG (`N`, `G`, `R`, `LN`, `PA`, `CI`, `EL`), sendi `J()`, `ik()` untuk
  lengan-kaki, `pendar()` untuk vinyet, dan daftar `TIAP` per frame. Tanpa WebGL.
- Render: SVG abu tanpa filter warna; butiran = kanvas 2D di atas SVG, 6 ubin derau 256² dipilih ulang 16×/dtk; ±0,15 dtk/frame.
- **9:16**: panggung satu set tegak, tokoh di y 900–1450 skala 1,25; kartu tulisan memenuhi layar dengan teks di x 110–930 dan y 560–1360, tiga baris
  paling banyak; bingkai hias boleh lewat zona aman.
- **Huruf**: kartu tulisan **Gloock** 96–110 px (9:16: 88–100 px); baris kecil **Cormorant Garamond** 600 italic 54 px.
- **Palet wajib** (hanya ini): hitam `#0E0D0B`, bayang `#2B2925`, abu `#5C5850`, abu terang `#9A958A`, perak `#D8D2C4`, putih `#F1ECDF`.

**Resep teknis**
- Gerak 16 fps: semua pose memakai `tq=Math.floor(t*16)/16`, dan gerak tokoh dipercepat ×1,4 (jalan cepat bergoyang, lengan berayun lebar).
- Getar gambar: grup dunia digeser `(hash(k)-.5)*5` px dan `(hash(k+3)-.5)*3` px per `k=Math.floor(t*16)`; tiap 2–3 dtk satu loncatan 12 px.
- Goresan: 1–3 garis tegak 1–2 px `#F1ECDF` α .5 di x acak per 1/16 dtk; debu = 2–4 gumpal hitam kecil (`PA` dari 6 titik acak) yang hidup 1/16 dtk.
- Kedip = persegi `#F1ECDF` α .03–.09 menurut `hash(Math.floor(t*16))`. Vinyet = `pendar()` hitam α .85 di tepi; iris = `clipPath` lingkaran yang
  jari-jarinya `easeIO` dari 0 → `hypot(W,H)/2`.
- Kartu tulisan: isi `#0E0D0B`, bingkai ganda perak 6 + 2 px, ukiran sudut dari `PA` (sulur) dan kartu ikut bergetar dan berkedip.

**Gerak khas**
- Tokoh masuk dari samping dengan jalan cepat, tersandung, topinya terbang lalu ditangkap.
- Kartu tulisan tampil 1,6–2,4 dtk; adegan sesudahnya dibuka iris dari tokoh utama.
- Kamera diam seperti kamera film awal; aksi datang dari tokoh dan benda, bukan dari gerak kamera.

**Jebakan**
- Butiran yang dihitung per piksel tiap frame lambat: pakai ubin derau yang sudah jadi dan geser saja.
- Pose yang dikuantisasi dengan getar gambar halus terasa palsu: getar juga 16 fps.
- Kartu tulisan lebih dari 12 kata tidak terbaca dalam 2 dtk; pecah menjadi dua kartu.

**Jangan**
- Meniru tokoh komedian film bisu yang dikenal (bowler + tongkat + kumis sikat) atau memakai potongan film asli.
- Menambah sepia jenuh, takarir di bawah, atau garis pindai TV.
