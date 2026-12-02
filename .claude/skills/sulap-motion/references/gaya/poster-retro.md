# Poster retro

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Adegan 3D yang dicetak ulang sebagai poster sablon 1950–70-an: seluruh gambar hanya memakai 5–6 tinta, gradasi
berubah menjadi raster titik yang sudutnya berbeda per tinta, tiap pelat warna sedikit meleset 1–2 piksel, dan
semuanya duduk di atas kertas krem berbutir dan berserat. Adegannya tetap 3D penuh (cahaya rendah, bayangan
panjang, kabut), jadi yang terasa "poster" adalah cetakannya, bukan bentuknya. Langit senja dengan halo dan sinar
retro, subjek besar berbayang tegas, dan takarir tebal di atas raster.

Contoh lengkap: `assets/contoh/poster-retro.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: fakta sains dan antariksa, poster wisata (tempat, alam, kota), sejarah abad ke-20, iklan bernuansa
nostalgia. Paling kuat bila ada satu sumber cahaya dramatis (Matahari terbenam/terbit, lampu, api) dan langit luas.

**Starter dan setelan**
- `assets/starter-explainer-3d.html`. Ganti seluruh shader `POST` dengan shader cetak di bawah; pakai `rtFull`
  (render target bermultisampel, sudah ada) sebagai sumbernya. `rtLow`, `getar()`, dan cabang retro/VHS tidak dipakai.
- Renderer: `antialias:false`, `renderer.toneMapping = THREE.NoToneMapping` (ACES membuat tinta kusam),
  `outputEncoding = sRGBEncoding`, bayangan PCFSoft 2048. Resolusi internal = resolusi layar (raster dibuat di shader).
- Warna: `C(hex)` untuk material berlampu; untuk langit/shader sendiri dan kabut pakai `S=h=>new THREE.Color(h)` (sRGB).
  Kabut `FogExp2(S(hex), .00055)` untuk dunia selebar ±1,5 km (contoh); dunia lebih kecil, kabut lebih rapat.
- Palet = 6 tinta urut **terang → gelap**, tinta 0 selalu kertas. Contoh palet yang terbukti:
  senja antariksa `#F3E7CF #86CBEB #E39B3F #A0432D #5B3A80 #22123A`; wisata hijau
  `#F3E7CF #6FA3C7 #D9A441 #7BAE7F #B5523B #2F5D50`; sejarah `#F1E6CF #D8A23A #C8322B #5B7A99 #3D5A40 #1E1B18`;
  fajar gunung `#F3E7CF #9DCFD0 #E8A84A #C4573C #4E4A78 #1E1B33`. Warna adegan bebas, tetapi pilih yang dekat ke ruas antartinta.
- Huruf: pil topik JetBrains Mono 700 34 px (`letter-spacing:.1em`, krem `#F3E7CF`, latar gelap 55 %, garis 2 px krem 30 %),
  kiri-atas (72, 70) di 16:9 dan (72, 150) di 9:16. Takarir Rubik 800 78 px putih, kata kunci `#FFD640`, bayangan
  `0 6px 0 rgba(gelap,.6), 0 18px 44px rgba(gelap,.8)`, kata muncul 0,16 dtk (naik 22 px, skala .86 → 1; waktu tiap kata dari
  "Waktu per kata" di `references/suara-elevenlabs.md`). Teks di HTML, tidak ikut raster.
- **9:16** (`TEGAK`, `SHOTS` sendiri): fov vertikal 68 → 66 (lebar pandang ±21°; 16:9 fov 34 → 33 = ±28°), pitch −8° (16:9 −6°),
  mata 6 m lebih tinggi. Pilih yaw supaya Matahari (az −22°) dan subjek terjauh (+6°) sama-sama masuk: Matahari boleh di tepi
  (x ±110, latar), subjek di x 230–860. Hasilnya langit + halo + sinar di y 0–900, kerucut, kawah, dan gunung di y ±650–1110,
  lautan pasir di bawahnya, dan punggung bukit gelap di bawah ±1650 (tertutup UI). Takarir top 1200, tiga baris pendek
  ≤ 780 px berpusat di x 540, selesai ±1460; kalimat dipecah per frasa, bukan dikecilkan. Vinyet shader sudah membaca rasio.

**Resep teknis**
```js
const POST={ink:['#F3E7CF','#86CBEB','#E39B3F','#A0432D','#5B3A80','#22123A'],
  off:[[0,0],[-1.8,1.3],[1.4,1],[0,0],[-1,-1.3],[1.9,-1.6]],cell:11,slip:1,vig:.2};   // geser pelat px, sel raster px
function okLab(hex){/* sRGB → OKLab, sama dengan toLab() di GLSL */}
const postU={tD:{value:rtFull.texture},uRes:{value:new THREE.Vector2(W,H)},uLab:{value:POST.ink.map(okLab)},
  uInk:{value:POST.ink.map(h=>{const c=S(h);return new THREE.Vector3(c.r,c.g,c.b);})},
  uOff:{value:POST.off.map(([x,y])=>new THREE.Vector2(x,y))},uCell:{value:11},uSlip:{value:1},uVig:{value:.2}};
// ShaderMaterial({uniforms:postU, extensions:{derivatives:true}, ...}); renderFrame: rtFull → postScene
```
```glsl
void pairAt(vec2 p,out float lo,out float hi,out float cov){      // ruas palet terdekat di OKLab (L dibobot 1,3)
  const vec3 WL=vec3(1.3,1.,1.);vec3 L=toLab(texture2D(tD,p/uRes).rgb)*WL;float best=1e9;
  for(int i=0;i<6;i++){vec3 A=uLab[i]*WL;for(int j=0;j<6;j++){if(j<=i||(j==5&&i<2))continue;
    vec3 ab=uLab[j]*WL-A;float t=clamp(dot(L-A,ab)/dot(ab,ab),0.,1.);
    float d=length(L-A-ab*t)+.06*length(ab);if(d<best){best=d;lo=float(i);hi=float(j);cov=t;}}}
  cov=clamp((cov-.12)/.76,0.,1.);}
float scr(vec2 p,float a,float c){                                  // titik bulat → papan catur → lubang
  vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*p/uCell;
  float s=.5+.25*(cos(6.2832*q.x)+cos(6.2832*q.y))+(vn(p*.6)-.5)*.05,w=fwidth(s)*.75+1e-4;
  return c<.003?0.:(c>.997?1.:smoothstep(1.-c-w,1.-c+w,s));}
vec3 shade(vec2 p){float pt=paperT(p);vec3 col=uInk[0]*(1.+pt);    // paperT: butir 1 px + noda + serat tegak/diagonal
  for(int k=1;k<6;k++){vec2 q=p+uOff[k]*uSlip;float lo,hi,cov;pairAt(q,lo,hi,cov);float fk=float(k);
    float c=abs(hi-fk)<.5?scr(q,.2618+hi*.6545,cov):(abs(lo-fk)<.5?1.:0.);
    float dens=1.-.07*smoothstep(.55,.9,vn(p/57.+fk*7.13))-.5*step(.997,h12(floor(p/2.)+fk*31.));
    col=mix(col,uInk[k]*(1.+pt*.55),c*dens);}return col;}
void main(){vec2 p=gl_FragCoord.xy;vec3 c=.5*(shade(p+vec2(-.25,.25))+shade(p+vec2(.25,-.25)));
  vec2 v=(vUv-.5)*(uRes.x<uRes.y?vec2(1.,.62):vec2(.62,1.));c*=1.-uVig*pow(length(v)*1.6,2.5);gl_FragColor=vec4(c,1.);}
```
- `paperT(p)` = `(h12(floor(p))-.5)*.045 + ((vn(p/150)-.5)*.6+(vn(p/41)-.5)*.4)*.07 − .045·serat(x/2.2, y/46) + .03·serat diagonal`.
- Langit = bola shader sRGB: gradasi 4 nada menurut elevasi, `cWarm` di cakrawala dekat Matahari, halo
  `exp(-pow(a/uHR,1.5))`, sinar retro `cos(atan(pl.y,pl.x)*16..18)` di luar halo, inti Matahari `cCore`. Gunung jauh
  ikut kabut sehingga memudar ke warna langit.
- Cahaya: hemisfer (langit, tanah gelap) ±.6 + satu `DirectionalLight` rendah hangat berbayang. Sorot tepi fresnel di
  subjek (`onBeforeCompile`, tambah ke `totalEmissiveRadiance`) membuat siluetnya tercetak tinta kertas.
- Medan = grid (lautan pasir) atau mesh kutub `polar(cx,cz,R0,R1,NR,NA,A0,A1,h,col)` (kerucut, kawah, dinding, gunung) dengan
  warna verteks 2 nada + noise; asap dan abu = billboard `gumpal()`; benda kecil (debu, burung) cukup `Points`/segitiga.

**Gerak khas**: kamera setinggi mata atau udara mendorong 2–3 m sambil bergeser, Matahari turun/naik dan halo
bernapas, sinar retro berputar pelan, awan/debu/kabut hanyut, subjek bergerak kecil terus (roda, bendera, burung).
Momen: halo mekar + cincin cahaya, atau satu warna berganti dari satu titik (muka gelombang terang).
`POST.slip` boleh dinaikkan 3–5 sesaat untuk transisi "pelat tergelincir".

**Jebakan**
- ACES atau warna material yang terlalu jenuh membuat satu tinta mendominasi; cek mode tanpa POST dulu.
- Gradasi yang jatuh tepat di tengah dua tinta jauh menjadi papan catur kasar; tambahkan nada antara di adegan.
- Kertas & tinta terang yang dipasangkan dengan tinta tergelap memunculkan titik hitam di sorotan (larangan `j==5&&i<2`).
- Sel raster < 9 px berubah jadi derau di MP4; 11 px untuk 1080 lebar/tinggi.
- `fwidth` butuh `extensions:{derivatives:true}`; komentar `//` di dalam string GLSL satu baris memutus kode.
- Shader 2 sampel × 5 pelat itu berat (±0,7–0,8 dtk/frame di 1080×1920 maupun 1920×1080): jangan menambah sampel.
- Pasir/tanah yang diterangi cahaya terlalu miring jatuh di tengah oker-ungu dan jadi papan catur belang; naikkan elevasi
  cahaya kunci (±20–25°) walau Matahari di langit rendah.
- Kabut tipis berupa bidang putih di tanah tercetak seperti genangan air; pakai kabut adegan saja.

**Jangan** memakai foto, gradien halus tanpa raster, atau lebih dari 6 tinta; jangan meniru poster wisata/film bermerek atau logonya.
