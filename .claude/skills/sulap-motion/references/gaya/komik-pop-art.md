# Komik pop art

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Penjelasan yang dibaca sebagai komik pop art berwarna di kertas krem. Panel berbingkai hitam tebal berjajar di satu
lembar, dan kamera membacanya satu per satu: mundur sedikit, geser ke panel berikut, lalu maju lagi. Latar panel
bertitik raster Ben-Day: biru rapat, biru muda, atau kuning yang bergradasi ke jingga-merah. Isinya satu tokoh berkulit
bertitik merah muda dengan pipi bertitik merah, balon kata elips krem, kotak narasi kuning di pojok atas ("SEMENTARA
ITU...", "LANGKAH 1: ..."), ledakan bintang berisi angka yang menghitung naik, efek bunyi miring berwarna, panah kuning
tebal, dan grafik batang di panel putih. Kesannya seperti membaca komik koran tahun 60-an yang bergerak.

Contoh lengkap: `assets/contoh/komik-pop-art.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin
sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: "bagaimana cara kerja...?" sehari-hari (sinyal, listrik, tubuh, dapur), proses 2–4 langkah, angka
yang dramatis (kecepatan, jumlah, persen), perbandingan naik-turun dengan grafik, edukasi remaja, konten yang ingin
terasa ceria dan nostalgia. Satu panel = satu langkah cerita, ±2,6–3 dtk.

**Starter dan setelan**
- Rig dari `assets/starter-explainer-piksel.html` (jam `tl`, `render(t)`, pemutar, MODUL SUARA, FOOTAGE); lapis piksel
  dibuang, diganti satu kanvas penuh `W×H`. Tanpa WebGL. Perkakas ada di contoh, bukan di starter: `benday()`,
  `narasi()`, `balon()` (`\n` = baris baru, baris `↓` = panah hitam, `kata` = jumlah kata yang sudah tampil),
  `ledakan()`, `bunyi()`, `panah()`, `label()`, `tanya()`, `centangBiru()`, `kartu()`, `hp()`, `amplop()`,
  `menara()`, `gelombang()`, `tokoh()`, dan kamera `kamera(t)`.
- **16:9**: panel 1840×1000 berjajar ke kanan, parit 70 px; di zoom 1 panel aktif mengisi x 40–1880, y 40–1040.
- **9:16**: panel 1000×1350 ditumpuk ke bawah, parit 70 px; pusat kamera = pusat panel + (0, 135), jadi panel aktif
  ada di x 40–1040, y 150–1500 layar, dan di bawahnya terlihat latar kosong panel berikut. Isi panel (koordinat lokal
  panel) di x 45–875, y 30–1310 supaya tetap di zona aman sesudah dorongan 1,025. Tata letak tiap panel ditulis
  ulang di `L` (bukan 16:9 yang dipotong): tokoh di bawah, balon di atas, alur menara menurun.
  Huruf tidak dikecilkan: narasi 50 px, balon 80–84 px dipecah 3–4 baris, label 40–50 px, efek bunyi 64–110 px.
- Huruf: semua teks **Bangers** (huruf komik kapital tebal yang sudah miring): narasi 50 px, balon 80–92 px, angka
  ledakan 0,4–0,5 × jari-jari ledakan, label sumbu 40 px, efek bunyi 64–110 px.
- Palet wajib (hanya ini): kertas krem `#ECE4D1` (+ derau ±4), tinta `#17120E`, krem balon/isi panel `#FBF5E6`,
  biru Ben-Day `#2B5CB8`, kuning `#F8CB1F`, jingga `#EE7A22`, merah `#D8261C`, kulit `#F7D3BD` bertitik merah muda
  `#E8687A`. Mata, kilau rambut, dan centang memakai biru yang sama; baju dan bibir memakai merah.
- Bingkai panel 10 px tinta; kotak narasi garis 5 px, tinggi 1,4 × ukuran huruf, lebar = teks terukur + 44 px.

**Resep teknis**
- `PANEL=[{bg,isi(c,u,t),atas(c,u,t)}]`, `T0=[0,2.9,5.7,8.6,11.4]`, `u` = t − `T0[i]` (detik sejak kamera tiba),
  `t` = detik global (dipakai `bunyi()` dan kedip). Latar tiap jenis (`biru`, `biruMuda`, `kuning`) dipanggang sekali
  ke kanvas seukuran panel dan dipakai bersama. Panel yang belum tiba hanya memperlihatkan latarnya (isi digambar
  bila `u ≥ 0`), jadi saat kamera bergeser panel berikut tampak kosong seperti di acuan.
- Kamera: di panel i `z = 1 + .025·progres`; pindah di [`T0[i+1]` − .45, `T0[i+1]` + .15]: pusat di-`ease` dari
  panel i ke i+1 dan `z = lerp(z_i, z_i+1, e)·(1 − .08·sin(πe))` (mundur di tengah jalan). Per frame: kertas di
  layar, lalu `setTransform(z,0,0,z,W/2−x·z,H/2−y·z)` dan hanya panel yang terlihat yang digambar.
- Ben-Day = satu `Path2D` berisi lingkaran di grid 45°, jari-jari `√nada · jarak · .62`. Latar biru: jarak 17, nada
  .4 (biruMuda .22) + .08 ke bawah. Latar kuning: titik jingga nada `cl((x/pw − .35)/.5)·.75`, lalu titik merah
  bergeser setengah grid, nada `cl((x/pw − .72)/.4)·.55`. Kulit: titik merah muda jarak 10, nada .14 + .34 ke sisi
  kanan (bayang); pipi = lingkaran r 26 bertitik merah nada .36; bayang batang grafik = titik tinta nada .3.
- Ledakan bintang: 2n titik (n 14–16) berselang r dan r·.7, jitter berbenih; isi krem, atau merah + 18 sinar kuning
  (panjang r·(1,2 + 1,1·sinar)) saat puncak. Angka di dalamnya menghitung naik dengan `eo()` selama ±1,5 dtk dan
  ditulis dengan titik ribuan (`300.000`). Gambar ledakan sebelum panel grafik supaya sinarnya keluar dari balik grafik.
- Efek bunyi: bayang tinta bergeser 6 % ukuran → `strokeText` tinta 16 % → `fillText` kuning/merah/biru; muncul
  membesar 1,4 → 1 dalam 0,12 dtk, getar ±1,5 px 12 fps, miring −0,16…0,1 rad.
- Balon meletup dengan `back()` 0,2 dtk, lalu kata muncul satu per satu tiap 0,16–0,2 dtk (`kata`).

```js
function benday(c,bb,warna,nada,{jarak=14,sudut=Math.PI/4,maks=.62,geser=0}={}){const cs=Math.cos(sudut),sn=Math.sin(sudut),
  cx=(bb[0]+bb[2])/2+geser,cy=(bb[1]+bb[3])/2+geser,R=Math.hypot(bb[2]-bb[0],bb[3]-bb[1])/2+jarak,P=new Path2D();
  for(let i=-R;i<=R;i+=jarak)for(let j=-R;j<=R;j+=jarak){const x=cx+i*cs-j*sn,y=cy+i*sn+j*cs;
    if(x<bb[0]-jarak||x>bb[2]+jarak||y<bb[1]-jarak||y>bb[3]+jarak)continue;const v=typeof nada==='number'?nada:nada(x,y);if(v<=.02)continue;
    const r=Math.sqrt(Math.min(1,v))*jarak*maks;P.moveTo(x+r,y);P.arc(x,y,r,0,2*Math.PI);}c.fillStyle=warna;c.fill(P);}
function kamera(t){for(let i=0;i<T0.length-1;i++){const a=T0[i+1]-.45,b=T0[i+1]+.15;
    if(t>=a&&t<b){const e=ease((t-a)/(b-a)),p0=pusat(i),p1=pusat(i+1);
      return{x:lerp(p0[0],p1[0],e),y:lerp(p0[1],p1[1],e),z:lerp(zPanel(i,t),zPanel(i+1,t),e)*(1-.08*Math.sin(Math.PI*e))};}}
  let i=T0.length-1;while(i>0&&t<T0[i])i--;const p=pusat(i);return{x:p[0],y:p[1],z:zPanel(i,t)};}
```

**Gerak khas**: kamera mendorong pelan di tiap panel lalu pindah 0,6 dtk (mundur, geser, maju); kotak narasi turun
0,2 dtk sesaat kamera tiba; balon meletup lalu kata demi kata; amplop dan gelombang ")))" melesat dengan garis
kecepatan; angka di ledakan menghitung; batang grafik tumbuh satu per satu tiap 0,2 dtk; ledakan berubah merah dengan
sinar kuning di puncak; panah kuning tergambar 0,35 dtk; tokoh mengangguk pelan, berkedip, dan berganti ekspresi.

**Jebakan**
- `stroke()` sesudah raster tanpa jalur baru menggoreskan semua titik (kotak hitam): raster harus `Path2D`.
- Angka panjang ("300.000") melampaui ledakan bila ukurannya 0,5 × r; pakai ±0,4 × r atau perbesar r.
- Nada titik > .5 di jarak 17 membuat latar biru jadi bidang pekat dan teks balon sulit dibaca; acuan ±.4.
- Satu pojok satu kotak: kotak narasi di kiri atas, jangan ada label atau efek bunyi di pojok yang sama.
- Panel berikut yang sudah berisi saat kamera masih bergeser membocorkan isi; isi baru digambar bila `u ≥ 0`.
- Bangers tidak memuat panah Unicode; panah dalam balon digambar (`↓`), panah lain pakai `panah()`.

**Jangan** menyalin tokoh robot kuning acuan atau teks acuannya, memakai warna di luar palet, memberi bayangan halus
atau gradasi licin (bayang selalu titik Ben-Day), atau memakai efek bunyi berbahasa Inggris; semua teks layar
berbahasa Indonesia ("SEMENTARA ITU...", "WUSS!", "TING!", "MANTAP!").
