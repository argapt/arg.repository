# Ukiyo-e

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 49. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-kanvas.html` ditambah contoh terdekat `assets/contoh/cat-air.html`.

Cetakan kayu Jepang yang hidup: bidang warna datar dibatasi garis kunci gelap, langit dan air memudar lewat pita gradasi **bokashi**, ombak
tersusun dari garis sejajar dengan busa berbentuk cakar, dan serat kayu pelat samar di bidang luas. Nila dan biru prusia dengan merah bata dan
kuning padi di kertas washi krem; kamera menggeser seperti membuka gulungan, lapisan berparalaks, adegan berganti di balik pita kabut.

**Cocok untuk**: laut, cuaca, dan musim; cerita perjalanan dan tempat; legenda; fakta alam yang tenang namun dramatis.

**Starter dan setelan**
- Starter kanvas `POST.mode=0`, `POST.cahaya=false`, `POST.bloom=0`, `POST.butir` .05, `POST.vig` .18; tanpa WebGL. Dari contoh terdekat
  diambil susunan lanskap berlapis: `SHOTS` + `kamera()`, `lapis()`, `sp()`, `lumpy()`, dan `sprite()`; `paint()` dan shader cat air tidak dipakai.
- **9:16** (format tiang tegak): langit y 0–560, gunung atau pulau y 560–900, laut y 900–1600; kamera turun dari langit ke ombak (y kunci
  700 → 1000, z 1 → 1,06). Kartu judul di (90, 170) lebar ≤ 420 px; takarir y 1260–1480 di pita kertas berbingkai garis kunci.
- **Huruf**: kartu judul **Shippori Mincho B1** 800 80–96 px, satu kata per baris; takarir **Shippori Mincho B1** 700 60 px warna garis
  kunci, kata kunci merah bata.
- **Palet wajib**: kertas `#EFE4C9`, garis kunci `#2A2421`, nila `#1E3560`, biru prusia `#2E5E8E`, biru muda `#9DBFCB`, bata `#B4532F`,
  kuning padi `#D9A54A`, hijau pinus `#4F6B45`.

**Resep teknis**
- Benda diam (gunung, pinus, rumah, perahu) dipanggang sekali dengan `sprite(x0,y0,w,h,0,fn)`: isi datar dulu, lalu garis kunci 3–5 px
  `lineJoin='round'` di atasnya. Tanpa bayangan jatuh, tanpa gradien kecuali bokashi.
- Bokashi = gradien linear pendek 120–200 px dari warna penuh ke transparan: di atas langit, di cakrawala laut, dan di kaki gunung.
- Ombak digambar per frame: badan `sp()` dari titik yang fasenya berjalan (`sin(x/λ + t·k)`), di dalamnya 6–9 garis sejajar mengikuti
  lengkung puncak (nila dan biru muda berselang); cakar busa = rantai `lumpy()` putih kecil bergaris kunci dengan ukuran berjenjang.
- Serat kayu pelat: tekstur dipanggang sekali (garis bergelombang dari `vn()` + sinus), ditimpa `multiply` alfa .05; kertas washi dari serat pendek berbenih.
- Kartu judul: persegi panjang tegak isi krem, bingkai ganda garis kunci, pita merah bata di tepi atas. Semua 2D: ±0,05–0,12 dtk/frame.

**Gerak khas**: ombak menggulung dalam siklus 2,4 dtk dan busa cakar terlepas menjadi cipratan; perahu naik-turun mengikuti ombak, burung
terbang berbaris, pita awan bergeser lambat. Kamera menggeser mendatar (16:9) atau menurun (9:16) dengan paralaks `lapis()` f .3–1,2.
Pindah adegan: pita kabut krem berujung bulat bertepi bokashi menyapu menutup lalu membuka, 0,6 dtk.

**Jebakan**
- Garis kunci yang dikaburkan atau ditebalkan dengan `shadowBlur` kehilangan kesan cetak; garis harus tajam.
- Gradien di seluruh bidang (bukan pita pendek) dan busa dari lingkaran sempurna yang sama besar membuat gambar terasa digital.

**Jangan** menyalin komposisi cetakan terkenal (misalnya ombak raksasa yang membingkai gunung kecil) atau menulis huruf Jepang tiruan sebagai hiasan.
