# Sketsa pensil

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Ilustrasi grafit monokrom di kertas abu hangat, seperti halaman buku sketsa cerita misteri. Dinding dan benda dibangun
dari ribuan goresan pensil lurus panjang yang saling silang, jadi ruangan tampak gelap dan bertekstur, sementara tokoh
bergaya komik (kepala besar, mata besar) dan bidang terang dibiarkan berwarna kertas dengan bayangan digosok. Teks
muncul di gelembung putih berpendar dengan tulisan tangan, efek bunyi ditulis tangan di dekat sumbernya, dan adegan
berganti lewat larut yang memucat. Bedanya dengan Sketsa vintage (ukiran sepia, tata letak editorial, huruf serif) dan
Ukiran tembaga berwarna (adegan 3D + cat air): di sini tanpa warna sama sekali, tanpa tata letak majalah, dan arsirnya
goresan pensil acak, bukan garis ukiran yang rapi.

Contoh lengkap: `assets/contoh/sketsa-pensil.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin
sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: cerita bernarasi orang pertama, misteri ringan dan kisah seram yang sopan, pengalaman sehari-hari
("pernah nggak…?"), psikologi dan tubuh manusia, dan konten yang ingin terasa personal seperti buku harian.

**Starter dan setelan**
- Rig dari `assets/starter-explainer-piksel.html` (jam `tl`, `render(t)`, pemutar, MODUL SUARA, FOOTAGE); lapis piksel
  dibuang, diganti satu kanvas penuh W×H. Tanpa WebGL.
- Huruf: **Nanum Pen Script** saja: gelembung ±80 px (1080 lebar), efek bunyi 84–150 px. `teksTangan()` menulis
  `fillText` + `strokeText` setebal 5 % ukuran supaya setebal spidol, dan memberi tiap "1" bendera miring, karena "1"
  Nanum Pen Script hanya garis tegak dan terbaca "l".
- Palet wajib: grafit `#2B2724` (nada = alfa goresan), kertas `#EFEBE5` lalu tekstur `multiply` (hasil ±`#E8E3DB`),
  kulit `#DEDAD3`, kain terang `#E7E3DD`, rambut `#77716B` + arsir, sisi benda gelap `#A8A29B`, tulisan `#231E19`,
  gelembung `rgba(250,248,245,.95)`.
- **9:16** (angka contoh): gelembung di atas (pusat y 250–260, teks 78–84 px, baris pertama ≥ y 175), subjek di x 70–930
  dan di atas y 1500. Tokoh berbaring dilihat dari depan, bukan dari samping: kepala di bantal di tengah (540, 1000, skala
  .6), sandaran + bantal digeser utuh, selimut selebar ranjang (x 120–960) mulai y ±1110 lalu melebar lurus sampai keluar
  bawah layar; jendela di kanan atas (610–910, 400–740), "DEG!" 150 px di kiri (330, 760). Tokoh duduk skala .88 di
  (560, 780), meja di y 1428, jendela kiri atas (80–360, 420–780), "deg..." di kiri tokoh (190, 960) dan (220, 1060).
  Pusat cahaya dinding (720, 540) dan (290, 520). Kalimat gelembung paling banyak ±18 huruf per baris, dua baris.
  Kamera 9:16 paling dekat zoom 1,07 dengan pusat y ±900 (A) dan 1,04 di y ±915 (B), supaya teks gelembung tetap di
  y ≥ 150 (terukur 165–188) dan "deg..." di x ≥ 70.

**Resep teknis**
- Goresan = jajaran genjang tipis yang meruncing di kedua ujung (tekanan pensil), satu warna, alfa .3–.9. Semua acak
  dibuat SEKALI saat siap dengan PRNG berbenih `acak(seed)` (mulberry32, di contoh), lalu dipanggang ke kanvas adegan:
  frame tetap fungsi t.
- `arsir(ctx, bb, {sudut, n, pj, nada})`: n goresan per arah, pusat acak, panjang 80–330 px, sudut ±0,07 rad; goresan
  dilewati bila `acak() > nada(x,y)` dan alfanya ikut nada. Dinding: 6 arah `[.42,-.55,1.22,-1.3,.05,2.6]`,
  `n = W·H/820` per arah, di atas serbuk abu radial (alfa .2 di pusat cahaya → .72 di tepi). Pusat cahaya
  `dinding({cx,cy,rx,ry})` = sumber cahaya adegan, di contoh sedikit di atas atau di samping jendela (16:9: (1480, 360)
  dan (520, 440), rx×ry ±520×450); arsir makin rapat di luar elips itu.
- Bidang terang menutup arsir di belakangnya: isi bentuk dengan warna kertas/kulit (buram) di lapis yang sama, lalu
  arsir di dalam klip. Bayangan lembut = gradasi radial abu ("noda", digosok jari). Kontur = garis digambar dua kali
  dengan geser ±1,2 px. `arsir`, `arsirSejajar`, dan `kontur` mengalikan alfanya dengan `globalAlpha` yang berlaku lalu
  mengembalikannya, jadi benda yang digambar per frame ikut memudar saat adegannya larut.
- Kamera per adegan: `kamera: [[t, zoom, pusat x, pusat y], …]` dihaluskan Hermite monoton (`alir()`: mengalir melewati
  kunci tengah, pelan hanya di kunci pertama dan terakhir), hanyut ±4 px, pusat dijepit supaya tepi kanvas tidak
  terbuka; `guncang: [[t0, amp]]` = getar ±amp px + sentak 1,6·amp, 0,4 dtk, diperbesar 3 %. Mimik, gelembung, dan efek
  bunyi ikut kamera adegannya. Adegan dipanggang `R_ADEGAN` 1,15 × layar (≥ zoom terbesar × 1,03) supaya goresan tetap
  tajam saat didekati. Kunci yang membalik arah (mundur lalu maju) melambat di kunci itu. Contoh 16:9: A didorong
  1 → 1,07 lalu menyentak ke 1,11 di "DEG!" (guncang 11 px); B mundur 1,08 → 1 sampai 6,85 dtk (potret katalog, bingkai
  penuh), lalu maju pelan ke 1,015 sampai larut kembali ke A.
- Lapis grafit dilubangi topeng gigi kertas (`destination-out`, alfa ≤ 170 di 30 % piksel) sebelum ditempel.
- Tokoh: badan, rambut, dan wajah kosong dipanggang; mata, alis, hidung, mulut digambar per frame (`kaget`, `buka`,
  `lirik`) sehingga kedip, melirik, dan mulut "o" tidak memanggang ulang. Tangan dipanggang sesudah meja.
- Gelembung: elips putih `blur(30px)` + inti `blur(10px)` dipanggang sekali; muncul membesar .6 → 1 dalam .22 dtk,
  teks diketik ±34 huruf/dtk, semuanya pudar .35 dtk di akhir.

```js
function gores(c,x0,y0,x1,y1,w=1.7){const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,nx=-dy/l*w/2,ny=dx/l*w/2,mx=(x0+x1)/2,my=(y0+y1)/2;
  c.beginPath();c.moveTo(x0,y0);c.lineTo(lerp(x0,mx,.3)+nx,lerp(y0,my,.3)+ny);c.lineTo(lerp(x1,mx,.3)+nx,lerp(y1,my,.3)+ny);
  c.lineTo(x1,y1);c.lineTo(lerp(x1,mx,.3)-nx,lerp(y1,my,.3)-ny);c.lineTo(lerp(x0,mx,.3)-nx,lerp(y0,my,.3)-ny);c.closePath();c.fill();}
function arsir(c,bb,{sudut=[.42,-.55,1.22,-1.3],n=900,pj=[140,460],w=1.7,a=[.3,.85],nada=null,seed=1}={}){const r=acak(seed);c.fillStyle='#2B2724';
  for(const s of sudut)for(let i=0;i<n;i++){const cx=bb[0]+r()*(bb[2]-bb[0]),cy=bb[1]+r()*(bb[3]-bb[1]),v=nada?nada(cx,cy):1;
    if(r()>v){r();r();r();r();continue;}                       // jumlah panggilan acak tetap → pola sama di tiap benih
    const L=pj[0]+r()*(pj[1]-pj[0]),aa=s+(r()-.5)*.14,hx=Math.cos(aa)*L/2,hy=Math.sin(aa)*L/2;
    c.globalAlpha=(a[0]+r()*(a[1]-a[0]))*(.55+.45*v);gores(c,cx-hx,cy-hy,cx+hx,cy+hy,w*(.75+r()*.5));}c.globalAlpha=1;}
/* larut lewat kertas: adegan lama memudar sementara adegan baru muncul (tengahnya pucat, seperti acuan) */
for(const a of ADEGAN){const alfa=cl((t-a.t0)/.45+1)*(a.t1>DUR+.5?1:cl((a.t1-t)/.45));if(alfa<=0)continue;
  const k=kamera(a,t);g.save();g.translate(W/2,H/2);g.scale(k.z,k.z);g.translate(-k.x,-k.y);   // kamera adegan
  g.globalAlpha=alfa;g.drawImage(a.cv,0,0,W,H);g.globalAlpha=1;a.hidup(t,alfa);g.restore();}  // a.cv = W·1,15 × H·1,15
g.globalCompositeOperation='multiply';g.drawImage(TEX,0,0);g.globalCompositeOperation='source-over';   // TEX = tekstur kertas
```

**Gerak khas**: kamera tiap adegan terus bergerak pelan (dorong, mundur, atau geser, zoom 1–1,11), dan di dalamnya
yang hidup mimik (mata terbuka/terpejam, melirik, mulut "o"), gelembung yang membesar lalu diketik cepat, efek bunyi
yang muncul bertumpuk dengan getar halus 12 fps, dan larut pucat ±0,45 dtk antaradegan. Kejutan boleh berupa sentakan
kamera ke dalam + guncangan pendek (±11 px, 0,4 dtk, diperbesar 3 %).

**Jebakan**
- Goresan sedikit dan panjang tampak seperti jerami; acuan rapat dan pendek-panjang bercampur ke 4–6 arah.
- Arsir sejajar di dalam klip persegi menghasilkan tepi lurus yang kaku: beri batas bergelombang.
- Tangan dipanggang sebelum meja tertutup meja; jari harus menjuntai menutupi tepinya.
- `Math.random` di arsir membuat pola berubah tiap dibuka dan tiap render: selalu PRNG berbenih.
- Larut silang yang "benar" (adegan lama tetap penuh) justru beda dengan acuan yang memucat.
- Halaman siap ±4–8 dtk sesudah dibuka (puluhan ribu goresan dipanggang ±1,5–3,5 dtk, adegan 1,15 × layar); render
  sesudahnya cepat.

**Jangan** memberi warna, garis ukiran rapi, bingkai editorial, atau huruf serif (itu wilayah Sketsa vintage dan
Ukiran tembaga); jangan meniru tokoh acuan (rambut panjang, gaun berlengan gembung) atau kalimat ceritanya; jangan
memakai darah atau hantu yang terlihat jelas.
