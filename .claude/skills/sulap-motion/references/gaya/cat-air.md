# Cat air

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Lukisan cat air yang bergerak. Setiap bentuk adalah sapuan pigmen transparan di atas kertas cold-press putih, dan
bagian paling terang (matahari, kilau air, buih, kristal) adalah kertas yang sengaja dibiarkan kosong. Tepi sapuan
sedikit luber dan bergoyang 8 kali per detik seperti animasi lukis tangan, pigmen menggelap di tepinya, mengendap di
lembah kertas (granulasi), dan serat kertas terlihat di seluruh bingkai. Paletnya kalem dan hangat: toska, ungu
kabut, jingga senja. Tokohnya orisinal, dilukis dengan sapuan berlapis dan bayang bertepi tegas.

Contoh lengkap: `assets/contoh/cat-air.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: geografi dan alam (laut, sawah, gunung, cuaca, musim), fenomena langit (senja, hujan, pelangi),
cerita perjalanan, sejarah yang tenang, serta konten anak dan pendidikan yang lembut.

**Starter dan setelan**
- `assets/starter-explainer-kanvas.html`, `POST.mode=1`, `POST.cahaya=false` (bawaan `luber .55`, `gelapTepi 4.2`,
  `granul .62`). Kanvas BENDA beresolusi penuh, tiap frame dimulai `mulai('#fff')`.
- Kamera: lanskap berlapis cukup `SHOTS` + `lapis(g,f)`. Permukaan yang menjauh (laut, sawah) memakai lensa 2,5D di
  bawah. Isi `CAM.x/CAM.y` dari lensa itu supaya noise pigmen ikut bergerak bersama dunia, sedangkan kertas tetap diam di bingkai.
- Teks: pil JetBrains Mono 700 34 px (bawaan starter; acuan 30 px) `#FFF3DA` di atas `rgba(16,38,50,.5)` dengan garis `rgba(255,243,218,.25)`.
  Takarir Rubik 800 putih (76 px tegak, 64 px 16:9) dengan bayangan `0 5px 0 rgba(14,40,52,.55), 0 16px 42px rgba(14,40,52,.8)`,
  dan kata kunci `--kunci:#FFD640`; waktu tiap kata dari "Waktu per kata" di `references/suara-elevenlabs.md`.
- **9:16** (`TEGAK`): posisi dunia ditulis per rasio (`TEGAK?a:b`). Contoh: langit 0–1000 (sprite langit 16:9 dipakai ulang
  dengan `scale(.55,1.25)`), pelangi `RB0` 350 berpusat (570, 1060) sehingga busurnya di x 212–930 dan puncaknya y 710
  (16:9: 560), bukit jauh y 1000, bukit tengah 1075, tepi rumput ±1165, tokoh di kiri (kaki 215, 1195; skala 1,1, tinggi
  ±365 px), genangan (740, 1590) di bawah takarir. Kamera z 1 → 1,06 dengan geser ≤ 20 px supaya tokoh tidak keluar
  x 70. Pil (72, 150); takarir 76 px di kotak `left:70px;right:150px` (≤ 860 px per baris) mulai y 1230, sampai tiga
  baris selesai ±1485. Shader sudah ikut rasio (`uVq`, skala noise `uRes/1540`).
- Palet wajib (dari acuan):
  - langit `#86BAC8 #A3CDCC #CFD7C2 #EED3AE #F7CB9C #FAD9A2 #FBE8C0`, dengan bercak multiply `rgba(238,170,168,.5)`
    `rgba(200,186,224,.45)` `rgba(160,200,214,.4)` dan `rgba(252,182,104,.6)` di sekitar matahari;
  - awan multiply `rgba(190,172,212,.6)→rgba(226,166,176,.5)→rgba(248,178,128,.55)`;
  - bukit kabut `rgb(214,202,226) rgb(190,176,214) rgb(166,153,200)`;
  - air dari cakrawala ke dekat `#F3DEC4 #DDE5D1 #B4DBD2 #8CCAC5 #6BB7B7 #57A9AE #4C9FA7`, riak `rgba(62,130,144,a)`, kilau `#fffdf4`;
  - tokoh: kulit `#F2B892/#E2A486`, bayang `rgba(170,120,170,.35)`, bayang bentuk `rgba(206,120,132,.5)`, merah `#E2584E`,
    krem `#F7EAD3`, kuning `#EEC873`, toska `#3B8D96`, gelap `#2B2440`, burung `rgba(70,56,92,.85)`;
  - daratan: daun `#7FB069`, kemarau `#E8C468`, tanah `#C8734A`.

**Resep teknis**
- **Satu sapuan = `paint()`**: cadangkan kertas putih → warna dasar `multiply` → gradasi bayang vertikal → bayang
  bentuk bertepi tegas (jalur yang sama digeser lalu `evenodd`). Bentuk organik dibuat dengan `sp()`, `lumpy()`, dan `limb()` dari starter.
```js
function paint(ctx,pts,base,o={}){const path=k=>o.poly?poly(ctx,pts,k):sp(ctx,pts,k);
  ctx.save();path();ctx.globalCompositeOperation='source-over';ctx.fillStyle='#fff';ctx.fill();if(o.gap){ctx.lineWidth=o.gap;ctx.strokeStyle='#fff';ctx.stroke();}
  ctx.clip();ctx.globalCompositeOperation='multiply';ctx.fillStyle=base;ctx.fillRect(-4000,-4000,8000,8000);
  if(o.sh){const gr=ctx.createLinearGradient(0,o.yt,0,o.yb);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,o.sh);ctx.fillStyle=gr;ctx.fillRect(-4000,-4000,8000,8000);}
  if(o.fs){ctx.beginPath();ctx.rect(-4000,-4000,8000,8000);ctx.save();ctx.translate(o.fd[0],o.fd[1]);path(true);ctx.restore();ctx.fillStyle=o.fs;ctx.fill('evenodd');}
  ctx.restore();}
// pakai: paint(g,limb([[0,0],[40,14],[80,4]],[9,6,4],5),'#F2B892',{sh:'rgba(170,120,170,.35)',yt:-10,yb:20,fs:'rgba(206,120,132,.5)',fd:[2,3]});
```
- Semua lapisan berwarna lain juga `multiply` (awan, bukit, sapuan air, riak gelap, burung). Yang terang tidak dicat
  putih, melainkan kertas yang "diangkat": `source-over` krem `#fffdf4` atau pola kuas kering yang putih hanya di lembah kertas.
```js
const PH=kertas(),DRY=mk(W,H);{const c=DRY.getContext('2d'),a=c.createImageData(W,H);
  for(let i=0;i<W*H;i++){a.data[i*4]=255;a.data[i*4+1]=252;a.data[i*4+2]=244;a.data[i*4+3]=255*sm(.62,.34,PH[i]);}c.putImageData(a,0,0);}
const PATW=g.createPattern(DRY,'no-repeat');   // g.fillStyle=PATW → kilau/buih yang pecah mengikuti serat kertas
```
- Langit, awan, dan bukit dipra-render sekali sebagai sprite. Makin jauh, makin pucat dan keunguan. Bukit diberi
  guratan vertikal multiply dan tepi hangat. Matahari adalah lingkaran kertas `#fffdf7` dengan halo.
- Air memakai gradien menurut jarak z. Pantulan = potongan kanvas yang dibalik dalam 12 pita, tiap pita digeser
  `sin(i·1.9+t·2.6)·(1.5+1.4i)` px dengan alfa menurun. Riak adalah busur pendek yang hidup-mati bersiklus 2–5 dtk.
```js
const LS={x:0,h:1.35,f:2000,hor:H/2};                         // lensa 2,5D: x (m), tinggi mata (m), fokal (px), cakrawala (px)
const PX=(x,z)=>W/2+LS.f*(x-LS.x)/z, PY=(y,z)=>LS.hor+LS.f*(LS.h-y)/z;
function lensa(t){/* isi LS dari kunci waktu */ CAM.x=W/2+LS.x*LS.f/6; CAM.y=H-LS.hor; CAM.z=1;}
```
- Shader (bawaan starter): uv digoyang noise + relief kertas (11 + 3 px), bercak basah mencampur mip 2 dan mip 4,
  penggelapan tepi `1+e·4.2` dari selisih blur dan tajam, turbulensi pigmen, granulasi `(.5−kertas)·.62`, serta relief dan serat.
  Kertas dan noise dibuat sekali, dan `uBoil` berganti tiap `floor(t·8)`.

**Gerak khas**: tepi "mendidih" 8 fps, riak hidup-mati, kilau sin² di jalur matahari, awan dan kabut hanyut 5–11 px/dtk,
burung mengepak, tokoh naik-turun pelan, kain atau kertas berkibar, cipratan titik cat, kamera geser dan dorong pelan.

**Jebakan**
- Latar yang diisi warna, bukan `#fff`, menghilangkan kesan kertas. Warna harus dibangun dengan `multiply`.
- Bentuk yang dicat `source-over` berwarna penuh tampak seperti stiker digital. Selalu pakai `paint()`.
- Hitam pekat menjadi noda kotor setelah penggelapan tepi. Warna tergelap ±`#2B2440`, dan hanya untuk bidang kecil.
- Garis di bawah 4 px patah oleh goyang tepi. Garis bantu (panah, putus-putus) dibuat 4–6 px.
- Ganti `POST.mode` hanya sebelum render pertama, karena tekstur adegan harus bermipmap sejak awal.
- `kertas()` butuh ±0,5–1 dtk saat dimuat. Jangan memanggilnya per frame.

**Jangan** memakai hitam pekat, garis tepi tinta yang tegas, atau warna neon. Jangan pula memasang teks di dalam shader:
takarir dan pil tetap HTML yang tajam di atas lukisan.
