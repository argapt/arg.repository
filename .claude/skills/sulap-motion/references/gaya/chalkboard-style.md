# Chalkboard Style

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Pelajaran di papan tulis hijau tua berbingkai kayu: tangan kartun berlengan biru menulis judul, menggambar diagram
kapur, lalu menghapusnya dengan penghapus dan mulai lagi. Semua teks adalah tulisan kapur bertekstur butir di papan,
bukan takarir. Kapurnya warna-warni redup (putih, kuning, merah, oranye, hijau, biru, ungu), ada arsir bergelombang,
tokoh lidi yang tetap di papan, dan rak berisi empat batang kapur serta penghapus. Kamera nyaris diam, hanya didorong
pelan ±3 % tiap adegan. Iramanya cepat: tiap kelompok (judul, atau satu diagram + label) tertulis dalam ±1–2,6 detik.

Contoh lengkap: `assets/contoh/chalkboard-style.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin
sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: sains sehari-hari dan "kenapa…?", rumus dan langkah, perbandingan dua keadaan, materi sekolah,
kanal edukasi anak dan keluarga. Satu adegan = satu ide (judul, diagram, satu kalimat), lalu dihapus.

**Starter dan setelan**
- Rig dari `assets/starter-explainer-piksel.html`: jam `tl`, `render(t)` sebagai fungsi murni, pemutar, MODUL SUARA,
  FOOTAGE. Buang PAL, `Lapis`, teks piksel, dan POST; ganti dengan satu kanvas penuh W×H (`#layar`) + dua kanvas
  bantu seukuran layar (lapis kapur, lapis yang sedang dihapus). Tanpa WebGL.
- Gambar ulang hanya bila `tl.time()` berubah (ticker), dan jangan memakai `shadowBlur` pada lengan: bayangan =
  siluet yang digeser dengan alfa .24.
- Huruf: judul **Andika 700**, label dan catatan **Kalam 700**. 16:9: judul 92 px, catatan 50 px, label 46 px. 9:16:
  judul 104 px dipecah dua baris, catatan 56 px, label 52 px. `teksKapur()` menulis angka di dalam kalimat Kalam
  dengan Andika (`ANGKA`) secara otomatis, karena angka 1 di Kalam terbaca "l"; span `[teks, warna, huruf]` mengganti
  huruf satu span. Muat keduanya dengan `document.fonts.load` sebelum teks dipanggang.
- Palet wajib. Papan: gradasi `#26342E` → `#2C3D36` → `#2D3E37` → `#2A3A34` → `#232F2A` → `#18221E` (atas ke rak),
  vinyet radial alfa .42. Kapur (pigmen, digambar dengan alfa .72): putih `#E6EDE7`, kuning `#EAD98F`, merah `#E07C84`,
  oranye `#ECA25F`, hijau `#9FCF90`, biru `#8CC3DA`, ungu `#B49BE0`. Kayu sisi `#845A32`, atas `#956D3E` → `#734D28`,
  rak `#96673E` → `#7E542E`, muka depan `#664423`. Tangan: kulit `#E7B38D`, garis `#8B5935`, lengan `#2F455E`, sisi
  terang `#3A5472`. Kapur di rak `#F6F8F5 #F7E7A2 #A9D5EE #F0B784`, penghapus kayu `#93653B` + flanel `#8D8F88`.
- Bingkai (dalam px untuk sisi pendek 1080): sisi 20, atas 26, rak 153 dari bawah. Sama untuk 9:16 dan 16:9.
- **9:16** (angka contoh): judul dua baris di garis dasar y 300 dan 420 (baris kedua mulai saat baris pertama selesai),
  dua kotak 300×290 berdampingan di x 180 dan 600, y 480 (label di y 840), gelas 360×550 di (150, 910), tokoh lidi
  di kanan gelas (kepala di 800, 1110; garis tanah sampai x 928). Semua tulisan dan diagram di x 70–930, y 150–1500;
  sisa papan di bawah y 1500 dibiarkan kosong. Penghapus menyapu 6 baris zigzag (y 300–1440); baris yang setinggi
  tokoh lidi berhenti di x 640. Kalimat lebih dari ±12 huruf (judul 104 px) dipecah ke baris berikutnya.

**Resep teknis**
- Papan dipanggang sekali: gradasi, 22 awan bekas hapus (radial terang alfa .025–.065 dipipihkan mendatar), gores
  mendatar samar, vinyet, derau ±5 per piksel, 40 titik debu, lalu kayu dan rak.
- Tekstur butir = satu kanvas topeng (alfa) `GR` yang dipotong dari lapis kapur dengan `destination-out` setiap frame:
  bercak sedang (noise ¼ resolusi diperbesar) + butir halus per piksel + gores mendatar pendek.
- Goresan = jalur titik `[x, y, angkat]`; progres diukur dari panjang. Pembuat jalur: `garisP` (goyah ±1,6 px),
  `lingkaranP` (berputar 1,06 kali, ujung menumpuk seperti tangan), `gelombangP`, `panahP`, `poliP`, `arsirP`
  (garis sejajar bergelombang di dalam bentuk, zigzag bolak-balik), `sambung` (beberapa jalur dengan kapur diangkat).
  Tiap goresan digambar dua kali: lebar+4 alfa .38, lalu lebar penuh. Lebar: diagram 7, arsir 5, pelangi 12, sinar 22.
- Gambar kapur yang sudah jadi bisa hidup: `kapur(jalur, warna, t0, dur, {hidup: t => titikBaru})` menggambar titik
  baru sesudah t0 + dur (fungsi murni t, sama dengan titik asal saat mulai bergerak supaya tidak meloncat).
  `ubahP(titik, {x, y, r, s, ox, oy})` memutar dan menskala di sekitar (ox, oy) lalu menggeser. Contoh: es batu dan
  arsirnya naik-turun ±5 px mulai 6,2 dtk; dipakai juga untuk benda berputar, gembok menutup, lengan tokoh lidi.
- Tempo: di contoh durasi tiap unsur ditulis tangan (`kapur(jalur, warna, t0, dur)`, `tulis(…, {cps})`): garis bentuk
  ±2.000–4.200 px/dtk, arsir dan deret lingkaran ±10.000 px/dtk (.24–.44 dtk), teks 19–20 huruf/dtk. `dur=null` memakai
  `LAJU` dengan jarak kapur diangkat dihitung 35 %, sehingga arsir dan titik-titik jadi lebih dari 2 dtk; tulis `dur`
  sendiri untuk unsur yang rapat. Adegan contoh tertulis 0,4–7,0 dtk lalu dihapus 7,12–7,72. Jadwal unsur bisa dibaca
  dari halaman: `node <folder-skill>/scripts/snap.mjs cek 0 --nilai "E.map(e=>[e.t0,e.dur])"`.
- Teks kapur dipanggang sekali ke kanvas kecil (span berwarna, `fillText` + `strokeText` 1,4 px), lalu ditulis kiri →
  kanan dengan memotong lebar `drawImage`. Ujung kapur = tepi potongan, naik-turun `sin(u·n·π)·.16·ukuran`.
- Penghapus: jalur zigzag; topeng sapuan = persegi 80 × (200 × `sapu`) tiap 7 px sepanjang jalur. Unsur yang
  ditandai `hapus` digambar ke lapis bantu, dipotong sapuan, sisanya menjadi hantu alfa .022. Bekas sapuan = jalur yang
  sama digores `rgba(170,200,185,.022)` selebar penghapus. Hantu dan bekas tiap penghapus memudar selama penghapus
  berikutnya menyapu (`utuh(h,t)`), jadi papan yang dihapus berkali-kali tetap satu lapis sisa; hantu sisa sebelum
  t = 0 (`hantu:true`) disapu oleh penghapus pertama. Jalur zigzag boleh sama untuk semua penghapus.
- Tangan menelusuri semua unsur otomatis: di dalam jendela unsur → ujung kapur di titik progres; jeda ≤ 1,15 dtk dan
  jenis sama → pindah dengan lengkung kecil; selain itu keluar lalu masuk dari kanan bawah, lamanya jarak ke titik luar
  ÷ `LAJU.tangan` 3.400 px/dtk (0,25–0,5 dtk), dan keluar terakhir selesai sebelum `DUR`. Jeda yang lebih pendek dari
  keluar + masuk (kapur → penghapus 0,14 dtk di contoh) → pindah langsung, alat berganti di tengah jalan.
- Kamera: `z` 1 → 1,03 selama adegan, kembali ke 1 saat dihapus, pusat (W/2, 0,38H); di 16:9 seluruh kanvas ikut. Di
  9:16 dorongan itu memotong sisi kayu 20 px, jadi kayu dan rak dipanggang juga ke `BINGKAI` (salinan `BASE` dengan
  bidang papan dikosongkan) dan digambar tanpa transformasi bersama penghapus rak, sebelum tangan.

```js
const LAJU={gores:2200,tulis:1500,tangan:3400};   // px/dtk: durasi otomatis = panjang jalur / 2200, lebar teks / 1500
function lapisKapur(t){K.clearRect(0,0,W,H);
  for(const e of E){if(t<e.t0)continue;const u=cl((t-e.t0)/e.dur),h=e.hapus;
    if(h&&t>=h.t0){if(t>=h.t0+h.dur){K.globalAlpha=.022*utuh(h,t);gambar(K,e,u,t);K.globalAlpha=1;}continue;}
    gambar(K,e,u,t);}                             // gambar(…, t): unsur ber-hidup memakai titik hidup(t)
  /* unsur yang sedang dihapus: ke lapis bantu T2, potong sapuan, tempel */
  K.globalCompositeOperation='destination-out';K.drawImage(GR,0,0);K.globalCompositeOperation='source-over';}   // GR = topeng butir
function render(t){const z=zoom(t),cx=W/2,cy=H*.38;g.setTransform(z,0,0,z,cx*(1-z),cy*(1-z));
  g.drawImage(BASE,0,0);bekasHapus(t);lapisKapur(t);g.globalAlpha=.72;g.drawImage(KC,0,0);g.globalAlpha=1;
  if(TEGAK){g.setTransform(1,0,0,1,0,0);g.drawImage(BINGKAI,0,0);rakDinamis(t);g.setTransform(z,0,0,z,cx*(1-z),cy*(1-z));}else rakDinamis(t);
  tangan(t);g.setTransform(1,0,0,1,0,0);}
/* tangan lokal: ujung kapur (0,0), sumbu +x ke siku, diputar .6 + .12·(x/W − .5) rad.
   jari(c,x0,x1,y,r,warna) = satu jari berbentuk kapsul dari x0 ke x1 di garis y, jari-jari r */
function genggamKapur(c,warna){rr(c,-4,-11,78,22,10);c.fillStyle=warna;c.fill();          // kapur
  telapak(c);                                     // ibu jari di balik telapak lonjong 76×50 di (152,8)
  jari(c,46,150,20,14,'#DDA37E');jari(c,34,142,-4,14,'#E7B38D');}    // dua jari memanjang di atas kapur
```

**Gerak khas**: tulisan muncul sangat cepat mengikuti ujung kapur (19–20 huruf/dtk), garis bentuk ±2.000–4.200
px/dtk, arsir jauh lebih cepat, sinar pelangi satu per satu tiap ±0,085 dtk. Tangan masuk dari kanan bawah, keluar di antara adegan. Gambar
yang sudah jadi boleh ikut bergerak (mengapung, berputar, menunjuk). Penghapus menyapu zigzag seluruh papan ±0,6 dtk,
lalu adegan baru ditulis di atas sisa samar. Dorong pelan 3 % per adegan.

**Jebakan**
- Kapur berpigmen penuh tanpa alfa .72 tampak seperti stiker putih; butir terlalu sedikit tampak seperti font biasa.
- `shadowBlur` pada lengan sepanjang 1.900 px membuat satu frame berdetik-detik; ticker yang menggambar tanpa henti
  saat dijeda membuat pemotret dan render macet.
- Hantu lebih dari ±.03 membuat tulisan lama terbaca di bawah judul baru.
- Gelombang air yang menembus benda terapung tampak salah: potong jalurnya di kiri-kanan benda.
- Di 16:9 tokoh lidi di pojok kanan bawah tertutup lengan saat tangan bekerja di kanan; susun supaya tulisan terakhir
  ada di kiri atau tengah, dan geser penghapus rak supaya tidak menumpuk kaki tokoh.
- Video berulang: beri `hantu:true` pada penghapus terakhir dan mulai tulisan pertama ≥ 0,4 dtk agar t = 0 sama
  dengan akhir.

**Jangan** memakai takarir terpisah, pil topik, atau huruf mesin ketik di atas papan; jangan meniru tokoh lidi dan
tangan acuan persis (buat rambut, topi, ekspresi, dan manset sendiri) atau menyalin kalimat dan topik acuan.
