# Manga page

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Penjelasan yang tersusun sebagai halaman komik hitam-putih di kertas krem. Panel bersudut miring masuk satu per satu
dengan hentakan kecil, lalu isinya bergerak: raster titik, garis kecepatan memusat, efek bunyi katakana besar bergaris
putih, kotak narasi dan label bertulisan tangan kapital, gelembung kata, dan satu tokoh robot sederhana. Halaman yang
belum terisi memperlihatkan sketsa biru tipis rancangan panelnya, dan cerita pindah halaman dengan halaman digeser
ke kiri. Kesannya seperti membaca manga yang sedang digambar.

Contoh lengkap: `assets/contoh/manga-page.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin
sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: proses bertahap (coba → hasil → atur), cara kerja teknologi dan sains sehari-hari, "kenapa…?",
perbandingan sebelum-sesudah dengan angka besar, konten edukasi untuk remaja. Satu halaman = satu langkah cerita
(2–4 panel).

**Starter dan setelan**
- Rig dari `assets/starter-explainer-piksel.html` (jam `tl`, `render(t)`, pemutar, MODUL SUARA, FOOTAGE); lapis piksel
  dibuang, diganti satu kanvas penuh `W×H`. Tanpa WebGL. Perkakas halaman ada di contoh, bukan di starter: `kotak()`
  (label/narasi, `\n` = baris baru, lebar 0 = teks terukur + 32 px tiap sisi), `gelembung()` (`\n` = baris baru; elips
  rx = lebar teks terukur × .71 + .6 × ukuran, ry = tinggi semua baris × .71 + .35 × ukuran, jadi semua baris muat),
  `garisPusat()` (baji memusat), `garisLaju()`, `bunyi()`, `panah()`,
  `centang()`, `dial()`, `robot()`, `sketsaBiru()`, dan hentakan di `gambarHalaman()`.
- **9:16**: panel ditumpuk tegak di x 40–1040, y 150–1500, parit 26 px dengan tepi miring ±36 px (halaman 1 tiga pita
  ±430 px, halaman 2 pita 1000 + 324 px). Teks, tokoh, dan efek bunyi di x 70–930, jadi label hanya di pojok kiri.
  Di bawah y 1500 halaman kosong bersketsa biru (`garis` = poligon panel + dua panel draf). Huruf tidak dikecilkan:
  label 40 px, gelembung 44–46 px, narasi (54 px) dan gelembung panjang dipecah dengan `\n`, efek bunyi 84–120 px
  (lebar ±1 × ukuran per
  huruf katakana). Isi panel 16:9 boleh dipakai ulang lewat `translate/scale` (kaca pembesar `lup`: skala .85, r 170).
- Huruf: label/narasi/gelembung **Patrick Hand SC** 38–46 px; angka **Archivo Black** 130–150 px; efek bunyi
  katakana **Reggae One** 96–130 px.
- Palet wajib (hanya ini): tinta `#0D0A05`, kertas `#F5F2EA` (+ derau ±3,5), isi panel `#FCF9F3`, putih kotak
  `#FFFDF8`, sketsa biru `#9DB9CB` (alfa .55–.75), abu benda `#BDB8B0`/`#E6E2DA`. Tidak ada warna lain.
- Bingkai panel 7 px, parit 24–28 px, label 56 px tinggi di pojok atas panel, lebar = teks terukur + 64 px.

**Resep teknis**
- `HALAMAN=[{t0,t1,sketsa,garis,panel:[{poly,t0,label,diam(c),hidup(c,u,t),atas(c,u,t)}]}]`; `u` = detik sejak panel
  masuk (t − `t0` panel), `t` = detik global (`t0` di `bunyi()` memakai t global). Saat siap: kanvas tiap halaman =
  kertas + sketsa biru (garis bantu poligon panel ±5 px meleset dan melewati sudut 4 %, lingkaran dobel), dan kanvas
  tiap panel = isi `#FCF9F3` + `diam()` (raster, garis kecepatan) yang diklip poligon. Kanvas panel seukuran kotak batas
  poligonnya + 2 px (digambar di pojok kotak itu), bukan `W×H`: kanvas penuh memakan ±8 MB per panel.
- Per frame: kanvas halaman, lalu tiap panel yang `t ≥ t0`: hentak (skala 1,1 → 1 dan putar −0,03 → 0 dalam 0,2 dtk,
  ease-out kubik), kanvas panel, `hidup()` diklip, bingkai 7 px, label, lalu `atas()` tanpa klip (efek bunyi boleh
  menimpa bingkai).
- Raster = satu `Path2D` berisi lingkaran di grid 45°, jari-jari `√nada · jarak · .62`, `jarak` 7. Pakai `Path2D`
  supaya jalur aktif kanvas tidak terganti (kalau tidak, `stroke()` sesudahnya menggoreskan ribuan titik → kotak hitam).
  Nada latar .16–.25; bayangan benda ≤ .45.
- Garis kecepatan memusat = 170–300 baji hitam dari luar ke elips kosong (sudut acak berbenih, lebar 3–19 px).
- Efek bunyi: `strokeText` tinta selebar 26 % ukuran → `strokeText` putih 18 % → `fillText` tinta; muncul membesar
  1,35 → 1 dalam 0,12 dtk, getar ±1,5 px 12 fps, miring −0,16…0,1 rad.
- Ganti halaman 0,4 dtk: halaman berikut (keadaan awalnya) di bawah, halaman sekarang digeser `−ease(u)·(W+160)` dengan
  gradasi lengkung selebar 200 px (putih kotak α .95 → abu benda α .75) + bayangan tinta α .22 selebar 160 px di
  tepinya. Halaman terakhir = halaman kosong yang sama
  dengan awal → berulang mulus.

```js
function raster(c,bb,nada,{jarak=7,sudut=Math.PI/4,maks=.62}={}){const cs=Math.cos(sudut),sn=Math.sin(sudut),cx=(bb[0]+bb[2])/2,cy=(bb[1]+bb[3])/2,
  R=Math.hypot(bb[2]-bb[0],bb[3]-bb[1])/2+jarak,P=new Path2D();
  for(let i=-R;i<=R;i+=jarak)for(let j=-R;j<=R;j+=jarak){const x=cx+i*cs-j*sn,y=cy+i*sn+j*cs;
    if(x<bb[0]-jarak||x>bb[2]+jarak||y<bb[1]-jarak||y>bb[3]+jarak)continue;const v=typeof nada==='number'?nada:nada(x,y);if(v<=.02)continue;
    const r=Math.sqrt(Math.min(1,v))*jarak*maks;P.moveTo(x+r,y);P.arc(x,y,r,0,2*Math.PI);}c.fillStyle='#0D0A05';c.fill(P);}
function bunyi(c,t,teks,x,y,{t0,ukuran=110,miring=-.12}={}){if(t<t0)return;const u=Math.min(1,(t-t0)/.12),k=Math.floor(t*12);
  c.save();c.translate(x+(hash(k)-.5)*3,y+(hash(k+5)-.5)*3);c.rotate(miring);const s=1.35-.35*(1-Math.pow(1-u,3));c.scale(s,s);
  c.font=`${ukuran}px "Reggae One"`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
  c.strokeStyle='#0D0A05';c.lineWidth=ukuran*.26;c.strokeText(teks,0,0);c.strokeStyle='#FFFDF8';c.lineWidth=ukuran*.18;c.strokeText(teks,0,0);
  c.fillStyle='#0D0A05';c.fillText(teks,0,0);c.restore();}
```

**Gerak khas**: panel masuk satu per satu tiap ±1,2–1,4 dtk dengan hentakan 0,2 dtk; isi panel bergerak dalam irama
pendek (kartu melesat 0,25 dtk, panah tergambar 0,3 dtk, centang 0,3 dtk, jarum berputar 0,2 dtk, gelembung meletup
0,14 dtk); efek bunyi muncul tepat di tiap aksi; kamera diam; halaman digeser ke kiri ±0,4 dtk.

**Jebakan**
- `stroke()` sesudah raster tanpa jalur baru menggoreskan semua titik (kotak hitam): raster harus `Path2D`.
- Nada raster > .5 di jarak 7 menjadi bidang hitam pekat; acuan latarnya terang (±20–25 % tinta).
- Label panel dan kotak narasi di pojok yang sama saling tumpuk: satu pojok satu kotak.
- Efek bunyi Latin ("BOOM") membuat halaman terasa komik barat; acuan memakai katakana.
- Reggae One dipecah per unicode-range, jadi subset katakananya baru terunduh bila hurufnya disebut:
  `document.fonts.load('90px "Reggae One"','グルグルプクプク')` dengan semua efek bunyi video, sebelum kanvas digambar.

**Jangan** menyalin desain robot acuan (kepala TV persegi, badan kubah) atau efek bunyinya (pakai onomatope lain),
memberi warna, atau memakai foto; teks layar berbahasa Indonesia, katakana hanya untuk efek bunyi.
