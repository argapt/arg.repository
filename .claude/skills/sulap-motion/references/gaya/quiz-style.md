# Quiz Style

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Acara kuis TV dalam grafis datar: dinding studio biru tua penuh kisi lampu titik, lampu sorot di rel atas, lantai panggung
bercincin, dan siluet penonton di bawah. Di atasnya papan judul merah muda berbohlam, pil nomor soal dan bintang, kartu soal
krem berbohlam tepi, empat tombol A–D biru tua, dan pengatur waktu melingkar yang menyusut. Saat jawaban dibuka, tombol salah
meredup hitam, yang benar menyala kuning bercentang hijau dengan kipas sinar, lalu lencana matahari "JAWABAN", pita fakta
hijau, konfeti, dan penonton yang mengangkat tangan muncul bersamaan. Maskot kartun bergaris tepi gelap di panggung bundar
bereaksi lewat gelembung ucapan.

Contoh lengkap: `assets/contoh/quiz-style.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin
sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: kuis interaktif ("komen jawabanmu"), tebak fakta, uji pengetahuan produk, seri edukasi pemancing komentar,
konten anak dan keluarga. Polanya tetap seperti acuan: tiga soal, tiap soal 7,65 dtk (masuk 0,95, hitung mundur 3,
waktu habis 0,7, jawaban benar 2,55, keluar 0,45), lalu papan skor 4,65 dtk; contoh 27,6 dtk. Judul = label topik
("KUIS KULINER"), tetap di layar dari awal sampai papan skor; pil "SOAL n/3" dan satu bintang per soal.

**Starter dan setelan**
- `assets/starter-explainer-panggung.html`: pakai pembuat bentuk `N/G/R/CI/EL/PA/LN/TX`, sendi `J()`, jam `tl`, kontrol, dan
  MODUL SUARA; buang `scene()/cam()/slide()` dan `character()`. Lapisan di `#world`: `canvas#bg` (studio) → `svg#scene`
  (kipas sinar, papan, tombol, maskot) → `canvas#fx` (penonton, konfeti). Semua digambar `render(t)` dari ticker dan
  `seek(t)`, tanpa tween. Panggungnya ada di contoh, bukan di starter: `latar()` (kisi lampu, lampu sorot, lantai),
  `efek()` (`penonton()`, konfeti, kilau), papan `lay.*` (judul, pil, kartu, tab, tombol, pengatur waktu, lencana, pita,
  gelembung, chip skor, rekap), `isi(i)` (teks soal ke-i; i = jumlah soal → papan skor), maskot `M`, dan `SK()`, `bk()`,
  `elas()`, `mix()`, `lebar()`. Isi soal: `JUDUL`, `SOAL=[{baris, pilihan, benar, fakta, seru, rekap}]`, jadwal `Q`,
  `MUNDUR`, `HABIS_T`, `BUKA`, `KELUAR`; `render(t)` menghitung soal ke-i dan `lt` (detik sejak soal masuk) dari `t`.
- `TEGAK=q.get('r')==='916'` + satu objek tata letak `L` per rasio. Kamera diam; hanya punch-in 3,5 % saat jawaban dibuka.
- **9:16**: kolom x 85–915 (pusat 500) dan y 186–1482, punch-in berporos (500,960) (`L.punch`), sehingga saat membesar
  3,5 % semuanya tetap di x 70–930, y 150–1500. Urutan dari atas: judul y 186 (h 120), pil 326, kartu 436–672, pita 684,
  maskot kiri (200,1050, s .82) + gelembung (300,810) + pengatur waktu/lencana kanan (770,910, r 116), lalu tombol
  satu kolom x 115–885, tinggi 90 (bulatan huruf `hr` 30), jarak 12, mulai y 1076. Satu kolom membuat jawaban panjang tetap satu baris, dan
  tombol benar yang membesar 7 % tidak keluar zona. Konfeti meletup dari kedua ujung tombol benar ke samping-atas
  (`L.konfetiSamping`) dan kilau beredar rx 415, ry 45, jadi label tombol di atasnya tetap terbaca. Papan skor: chip
  0/3–3/3 di kartu (y 566, 140 × 64), rekap tiga baris di tempat tombol (y 1076/1178/1280, tinggi 90). Di bawah y 1500
  hanya lantai dan penonton.
- Huruf: **Lilita One** untuk semua teks, `font-weight:400` (satu ketebalan; 700 jadi tebal palsu). 9:16: judul 100,
  soal 60, tombol 50, pil 46, gelembung dan pita 44, tab 40, "JAWABAN" 34. 16:9: 76/62/48/40/46/42, "JAWABAN" 34.
  Papan judul selebar teks + 2 × .75 ukuran (paling sedikit 560 di 9:16 / 520 di 16:9, paling lebar 830 / 900; huruf
  mengecil bila teks melewatinya), bohlam tiap ±62 px.
- Palet wajib: dinding #0e1662 → #0b1152 → #080e41, lantai #2a359b/#1e2782, penonton #02041c bertepi #3fa8d8; judul
  #e8358a → #d0277b → #c62471, bibir #9a1858, tepi #1c0d3f, bohlam #ffe27a; pil #0c1043 tepi #2b2f86, bintang #f8c630
  (mati #2c2d82), tab #e43388; kartu #fbf7ec → #ece2cc, bohlam #d6c79c, teks #110823; tombol #2c279a → #221e7b, kilap
  #6865cc, bibir #14114f, huruf #fbd13c; benar #fde27a → #fdd152 → #f5af10, bibir #e59507, centang #26d389; redup #262539 →
  #1b1a29, huruf #4c4a59, teks #bdbcc1; busur waktu #26d487 → #f5b020 → #f2554d; lencana #fce487 tepi #f0b21c; pita #26d389
  teks #001319; maskot: garis #3b1424, badan #fde7c8, perut #fff8ee, belang #f7923a / #4a3a44, pipi #ff8fa0, mulut #7a1430,
  headset #1d1a4f; alas #2a2698 tepi #5f8fff.

**Resep teknis**
- **Kisi lampu** (canvas, jarak 47 px, r 5,5): bohlam padam biru #2f5a9e α .3–.5; sebagian kecil menyala bergiliran mengikuti
  gelombang diagonal lima warna. Saat jawaban dibuka, bohlam di sekitar tombol benar menyala krem-kuning dan berkedip
  berselang, sedangkan yang jauh tetap redup:
```js
const kej=Math.sin(t*3.2-(i+j)*.62+h*2.4), dekat=cl(1.25-Math.hypot(x-bt.cx,y-bt.cy)/(Math.max(W,H)*.62));
const nyala=Math.max(cl((kej-.6)/.4)*h*h, menyala*dekat*(.45+.35*((i+j+Math.floor(t*6))%2))*(.6+.4*h));
```
- **Lampu sorot**: elips putih terpotong di tepi atas + rel `rgba(110,160,255,.55)` di y 30; berkas trapesium `lighter` α .08
  → 0 sampai 55 % tinggi; vinyet radial gelap α .6. **Lantai**: pendar radial biru dipipihkan + tiga elips tipis (#6f84f0 →
  #e8c84a saat benar). **Penonton**: kepala `arc` hitam dengan busur tepi #3fa8d8 (1,12π–1,88π); saat benar 70 % mengangkat
  dua tangan `roundRect` yang bergoyang; barisan depan lebih gelap.
- **Tombol** = bibir (y+10) + badan bergradasi + kilap 9 px + bulatan huruf. Saat benar: `gBenar`, bulatan diganti centang,
  pendar `feGaussianBlur 18` kuning di belakang, skala `1+.07·bk(ur/.3)`.
- **Pengatur waktu**: `circle` r−30, `stroke-width 24`, `dasharray=C`, `dashoffset=C·(1−f)` diputar −90°, titik putih di
  ujung; angka `ceil(sisa)` membesar 1,25 → 1 tiap berganti; 30 garis sinar #f2d25a; mahkota emas.
- **Kipas sinar**: 20 baji dalam satu `<g>` di pusat tombol benar, berselang `url(#gSinarA/B)` (radial `userSpaceOnUse` r 560,
  α .9 → .55 → 0), berputar `t·14°`. Kipas paling belakang di `svg#scene`, penonton di `canvas#fx` di depannya, jadi
  sinar berakhir di balik kepala penonton seperti acuan. **Lencana**: matahari 32 gerigi + lingkaran bertepi tinta,
  masuk `elas()` dari −28°; "JAWABAN" + huruf saat jawaban dibuka, "SKOR" + "?" di papan skor.
- **Konfeti** meletup dari tombol benar (sudut −90° ± 69°, laju meluruh `u·e^(−.9u)`, gravitasi `520u²`), memudar di 1,9–2,4 dtk.
  9:16 satu kolom: dari kedua ujung tombol, 29–69° di atas mendatar ke luar, laju ×.4.
- **Maskot** = rig `J()`: akar (lompat), badan (squash), dua lengan bersendi di bahu (rotasi 0 = turun, ±150° = terangkat),
  ekor, mata (kedip `sy`). Bentuk datar bergaris #3b1424 5 px, perut lebih terang, pipi merah muda, dua set mata (bulat
  berkilau / busur senang). Lengan = dua `path` bertumpuk (25 px gelap + 16 px isi) dengan telapak bulat.
- Pop UI: `bk()` back-out c 2,2 selama 0,3–0,4 dtk; `SK(g,cx,cy,s,o)` menskalakan papan di sekitar pusatnya.

**Gerak khas**: judul dan pil turun sekali di awal; tiap soal kartu, tab, dan tombol A→D pop berurutan (jeda 0,1 dtk);
pengatur waktu pop di 0,75 dtk. Maskot menunjuk ke atas, "Hmm…" lalu "Cepat!", bohlam berkejaran, detik terakhir kartu
berkedip merah muda. Waktu habis: angka "0", busur kosong, cincin dan garis sinar merah, jam bergoyang ±8° meluruh, kartu
tetap berkedip, gelembung "Habis!". Buka jawaban: punch-in, yang salah redup seketika, yang benar membesar bersinar,
lencana memantul, bintang soal itu menyala, pita fakta naik, penonton bersorak, maskot melompat 95 lalu 40 px dengan
tangan terangkat. Keluar tiap soal: kartu, tab, tombol, pita, dan lencana menyusut 10 % dan memudar, kartu terlipat
(`scaleY` → 0,1); lengan maskot ikut turun supaya soal berikutnya mulai dari pose yang sama. Papan skor: kartu "Berapa
skor kamu?" dengan chip yang menyala bergiliran tiap 0,4 dtk, rekap pop berurutan, lencana "SKOR ?", gelembung ajakan
berkomentar. Judul, pil, dan maskot baru keluar di 0,45 dtk terakhir video, jadi berulang mulus.

**Jebakan**
- Kisi lampu menyala rata dengan halo besar tampak seperti konfeti; acuan kebanyakan padam biru, yang menyala jarang.
- Kipas sinar r 900 α .95 menutupi lantai; di acuan sinarnya pendek di sekitar tombol dan berakhir di balik penonton.
- Mengukur teks (judul, gelembung, pita, chip rekap) sebelum font termuat, atau di dalam grup yang sedang berskala .001,
  memberi lebar salah: `document.fonts.load('400 60px "Lilita One"')` dulu, lalu ukur dengan satu `<text>` di akar svg
  (`lebar()` di contoh).
- Di 16:9 gelembung di samping maskot menabrak kartu; taruh di atas kepala maskot.

**Jangan** meniru maskot buah bertangkai berdasi kupu-kupu milik acuan, memakai nama kuis acuan, menyalin soal dan fakta
acuan, atau memakai logo dan nama acara TV sungguhan.
