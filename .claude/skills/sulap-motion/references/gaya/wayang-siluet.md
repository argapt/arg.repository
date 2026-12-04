# Wayang siluet

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Penjelasan yang dipentaskan sebagai teater bayangan. Layar kertas kuning-jingga disinari lampu dari belakang: pusatnya terang
hampir krem, tepinya jingga tua sampai cokelat gelap, dan nyala lampunya sedikit berdenyut. Semua benda adalah siluet potongan
kertas hitam berlubang hias (deret titik, cungkilan, gerigi, belah ketupat). Di beberapa lubang dipasang kaca warna kecil: mata
hijau, permata merah, jendela kartu hijau, dan bagian terang bulan berwarna krem. Boneka bertangkai bergoyang di tangkainya dan
lengannya bersendi. Papan judul berbingkai titik krem digantung dua tali dan berayun, angka besar serif melayang di atas palang
bertali, dan label pil bertelinga cincin. Renda hitam di tepi atas, rumput dan tunas ikal siluet di bawah, dan bayangan dahan buram
di pojok. Pindah adegan dengan boneka yang didekatkan ke lampu sampai membesar dan kabur, atau dengan tirai renda berlubang yang
turun. Sentuhan Nusantara: gunungan buatan sendiri sebagai pembuka dan penutup, tokoh berblangkon, sinar matahari berkelok seperti
keris, dan di 9:16 batang pisang (gedebog) tempat tangkai boneka ditancapkan.

Contoh lengkap: `assets/contoh/wayang-siluet.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik
awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: legenda dan cerita rakyat, fenomena langit dan alam ("kenapa bulan berubah bentuk?"), sejarah, proses bertahap
yang dibawakan satu tokoh, angka yang dihitung naik, konten anak dan budaya. Satu adegan = satu gagasan dengan 3–5 boneka.

**Starter dan setelan**
- Rig dari `assets/starter-explainer-piksel.html` (jam `tl`, `render(t)`, pemutar, MODUL SUARA, FOOTAGE); lapis piksel dibuang,
  diganti satu kanvas penuh `W×H`, sama seperti Manga page. Tanpa WebGL. Perkakas teater ada di contoh: `sprite()`, `lubang()`,
  `pasang()`, `pasangBuram()`, `papan()`, `tag()`, `angka()`, `kartu()`, `bulan()`, `anak()`, `tangan()`, `sulur()`, `jatuh()`,
  `naik()`/`turun()`, dan semua `buat…()`/`panggangLayar()`.
- **9:16**: garis tanah `GY=1550` (16:9: `GY=H`, kaki di y 1040). Di bawahnya panggung gelap + gedebog (y 1568–1698) yang menutup
  ujung tangkai. Papan judul 860 × 330 di x 500 (dua baris 100 px), label kiri atas di (70, 150) skala .5. Adegan A: angka 200 px
  dengan palang di y 560, bulan (500, 830) skala 1,15 (sesudah papan judul jadi label; selama papan masih tergantung, tepi
  bawahnya y 725, jadi bulan ke (430, 950) skala 1,2; tepi atas bulan = y − 134·skala), kartu di x 150–645 tepi atas 1030, tokoh
  (840, 1525) skala .8 menghadap kiri. Adegan B disusun tegak: matahari (190, 750) skala .72 dengan label di atasnya (y 560), bumi (590, 960), lintasan rx 255 ry 225, kartu "dari Bumi"
  (640, tepi bawah 1492) ditunjuk tangan dari kiri. Papan penutup 860 × 400 tiga baris 80 px. Burung lewat di y 900 skala 2,3.
- Huruf: papan, label, dan kartu **IM Fell English italic** (judul 92–100 px, papan penutup 76–80 px, label pil 38–46 px, label
  kartu 34 px); angka besar **Libre Caslon Text** 190–200 px (angka lurus, bukan angka bergaya lama).
- Palet wajib: siluet `#1B0E07`, isi papan `#24130A`, huruf krem `#F2DDB0`, angka `#2B1509`, kaca hijau `#8CB85C`, kaca merah
  `#C9362A`, terang bulan `#FBE7B4`. Layar (gradien radial dari pusat y .45H) `#F8DC9C #EFB767 #D58936 #93460F #3A1605`. Gedebog
  `#8A5A30 → #2A160A`. Tidak ada warna lain; benda baru tetap hitam, aksennya hanya hijau atau merah.

**Resep teknis**
- Siluet dipanggang sekali ke kanvasnya sendiri (`sprite(w,h,ox,oy,fn)`, titik asal = titik pegang/tumpu): isi hitam →
  `lubang()` (`destination-out`: titik, garis potong 3–7 px, belah ketupat, gerigi) → kaca warna diisikan ke lubang dengan alfa .92.
  Lubang lalu memperlihatkan layar apa pun di belakangnya, termasuk denyut lampu.
- Per frame: `BASE` (gradien + serat kertas + lipatan kain samar) → `CAHAYA` 1000² dengan `screen`, alfa .42 ± denyut (5,3 dan
  13,1 Hz + kedip acak 12 fps), bergeser ±30/20 px → `CABANG` (dipanggang dengan `filter:blur(9px)`, alfa .38–.5, ayun ±.025 rad) →
  adegan → `RUMPUT` → `RENDA` → boneka dekat lampu → `TIRAI` → `VIG` (radial elips, .9 di pojok) → butiran 256² berpola, digeser
  12 fps, alfa .5 → redup lampu (`multiply` ke merah bara `#963E16`, lalu ke hitam).
- **Boneka dekat lampu** = `pasangBuram()`: sprite digambar kecil ke kanvas bantu (faktor blur/2,2) dengan `blur(2px)`, lalu
  diperbesar lagi. Blur 18–26 px hanya ±1 ms; `ctx.filter` langsung di kanvas penuh terlalu mahal. Gunungan: skala ×(1+2,4u),
  x ke kiri sejauh `gx+240·skala·3,4+100`, blur 26u.
- Bulan berfase: sprite gelap bergerigi digambar ke kanvas 300², bagian terang dilubangi dengan `jalurFase(m,p,r)` (separuh
  lingkaran + elips terminator rx = r·cos(2πq); p .5–1 dicerminkan), lalu diisi kaca krem dan kawah. p 0 baru, .25 separuh kanan,
  .5 purnama, .75 separuh kiri. Gerhana = argumen ke-7 `gerhana` 0–1 dengan p .5: bayangan Bumi bulat bertepi lunak masuk dari
  kiri, lalu dari .7 ke 1 bagian tertutup jadi merah tembaga (kaca merah), jadi tidak terbaca sebagai fase.
- Papan: titik gantung di tengah tepi atas, dua tali dari y −10 ke ±.36 lebar, sudut terpotong 14 px, telinga cincin `evenodd`,
  bingkai titik `setLineDash([1,8])`, baris berawalan `"→ "` diberi panah gambar (font serif tidak punya glifnya). Lebar papan
  = maks(lebar tulis, teks terukur + 150).
- `jatuh(t,t0)`: dy = −0,6H·e^(−5,5u)·cos 9u (bagian positif ×.35 supaya pantulnya tidak menabrak isi di bawah), rot = .09·e^(−3u)·sin 7u + ayun diam .012. `naik()` = boneka didorong dari bawah
  layar dalam .4–.5 dtk: (1−u)³·.75H − 30·sin(πu)·u, jadi pantulnya tetap ±10 px berapa pun jaraknya (`back` memantul 180 px di 9:16), `turun()` = ditarik ke bawah .4 dtk. Tangkai = garis 4–7 px dari boneka ke `GY+90`.
- Tokoh `anak()`: badan satu sprite, lengan depan dua ruas (atas 100 px, bawah 82 px + telunjuk) dengan tangkai tangan sendiri;
  `tuju:[x,y]` mengarahkan telunjuk, `pegang:[x,y]` membawa kepalan (`KEPAL`, tanpa telunjuk) ke titik itu lewat IK dua ruas
  (100 + 98 px; benda digambar di titik itu sesudah `anak()`), `lambai:1` melambai. `arah −1` = dicerminkan dengan `scale(-1,1)`.

```js
function pasangBuram(c,s,x,y,sk,rot,blur,a=1){if(blur<.8){pasang(c,s,x,y,sk,rot,a);return;}
  const k=Math.max(1,blur/2.2),w=Math.ceil(s.w*sk/k)+8,h=Math.ceil(s.h*sk/k)+8;
  if(KECIL.width<w||KECIL.height<h){KECIL.width=Math.max(KECIL.width,w);KECIL.height=Math.max(KECIL.height,h);}
  kx.setTransform(1,0,0,1,0,0);kx.clearRect(0,0,w,h);kx.filter='blur(2px)';kx.drawImage(s.c,4,4,s.w*sk/k,s.h*sk/k);kx.filter='none';
  c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha*=a;c.imageSmoothingQuality='high';
  c.drawImage(KECIL,0,0,w,h,-s.ox*sk-4*k,-s.oy*sk-4*k,w*k,h*k);c.restore();}
```

**Gerak khas**: lampu menyala berkedip dari gelap (0,7 dtk) dan padam di akhir (`DUR−.7`; gunungan kembali `DUR−1.1`), jadi
video berulang mulus. Gunungan berayun di tengah lalu didekatkan ke lampu (1 dtk) membuka papan judul yang jatuh di talinya,
memantul, lalu mengecil jadi label kiri atas.
Boneka didorong naik satu per satu, bergoyang ±5 px dan ±.03 rad di tangkainya dengan fase berbeda; angka dihitung naik; kartu
muncul tepat saat hitungannya sampai; tangan bertongkat masuk dari tepi dan mengetuk. Tirai renda turun 1 dtk menutup ganti
adegan; burung mengepak lewat dekat lampu (besar, kabur) sambil adegan lama ditarik turun.

**Jebakan**
- `destination-out` dipakai di kanvas sprite, bukan di kanvas layar: di layar ia melubangi seluruh gambar sampai hitam.
- Kaca warna diisikan sesudah lubang dibuat; kalau diisi di atas hitam, warnanya tercampur gelap dan tidak menyala.
- Font serif klasik tidak punya glif panah dan angka gaya lama turun di bawah garis: pakai panah gambar dan Libre Caslon Text.
- Boneka besar yang kabur di depan harus keluar penuh dari bingkai di akhir gerak; hitung jaraknya dari lebar sprite × skala.
- Tali papan, tangkai, dan lintasan saling silang membuat layar kusut: satu benda paling banyak satu tangkai atau dua tali, dan
  label di dekat lintasan tidak diberi tali.
- Label kartu 34 px adalah batas bawah; teks yang lebih panjang dari ±9 huruf pindah ke label pil.

**Jangan** menyalin tokoh wayang kulit yang dikenal (Punakawan, Pandawa, dan sebagainya) atau gunungan milik dalang tertentu,
menyalin tokoh dan desain acuan (burung hantu bergerigi, kucing di kartu), memberi warna di luar palet, menebalkan cahaya sampai
siluetnya jadi abu-abu, atau memakai foto. Teks layar berbahasa Indonesia.
