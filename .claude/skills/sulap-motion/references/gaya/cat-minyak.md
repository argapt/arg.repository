# Cat minyak

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Adegan 3D yang dilukis ulang dengan cat minyak di atas kanvas: bidang warna dipadatkan filter Kuwahara anisotropik
(radius ±5 px) sehingga detail kecil lebur menjadi sapuan rata, lalu tiap sapuan diberi arah yang mengikuti tepi
bentuk, tebal cat (impasto) yang menangkap cahaya, tekstur anyaman kanvas, dan pernis hangat kekuningan dengan
vinyet gelap. Langit berawan bergaris kuas dan cahaya Matahari rendah membuat suasana lukisan museum abad ke-19.
Bentuk 3D boleh sederhana; lukisanlah yang membuatnya berkelas.

Contoh lengkap: `assets/contoh/cat-minyak.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: sejarah (pertempuran, kerajaan, pelabuhan), legenda, cerita tempat dan bangunan tua, pemandangan
alam dramatis, apa pun yang ingin terasa "lukisan klasik". Paling kuat dengan langit luas, air, asap, dan satu cahaya rendah.

**Starter dan setelan**
- `assets/starter-explainer-3d.html`. Pakai kerangka renderer, jam GSAP, OPENER, dan panel debug; ganti blok `POST`
  dengan rantai 5 pass di bawah. `rtLow`, `getar()`, dan mode retro/VHS tidak dipakai.
- Renderer `antialias:false`, `outputEncoding=sRGBEncoding`, tone mapping bawaan (NoToneMapping), **tanpa shadow map**
  (kedalaman dari kabut `Fog(#b88d6c,150,720)` dan lukisan). Render target adegan tanpa MSAA (Kuwahara menghaluskan tepi).
- Warna: `C(hex)` untuk material berlampu, `K(hex)` (sRGB) untuk shader sendiri dan partikel.
- Palet lukisan: langit horizon `rgb(.82,.57,.38)` → `(.68,.46,.33)` → `(.47,.37,.33)` → atas `(.24,.22,.25)`; awan gelap
  `(.27,.23,.23)` → sisi terang `(.98,.72,.46)`; laut `(.02,.085,.065)` → `(.05,.19,.14)` → `(.14,.33,.25)`, buih `(.87,.84,.75)`;
  bangunan putih `#e3d9c4/#cbbd9f`, kayu `#6e5d47`, daun `#2f4a2a`. Cahaya: hemisfer `#d2b99c/#2a3a31` .95, Matahari `#ffd9aa` 1.45
  dari kiri atas, isi dingin `#9aa7be` .32.
- Huruf: pil JetBrains Mono 700 34 px krem `#FFF3DA` di `rgba(24,15,8,.55)`; takarir Rubik 800 76 px
  putih, kata kunci `#FFD640`, bayangan `0 6px 0 rgba(22,12,4,.6), 0 0 20px rgba(22,12,4,.6), 0 18px 44px rgba(22,12,4,.8)`.
- **9:16** (`TEGAK`, kelas `.tegak` di `#stage`): pil di (70, 150); takarir rata tengah di kolom x 70–930 (`left:70px;right:150px`),
  blok tumbuh ke atas dari y 1490 (`#sub{bottom:430px}`, `.pg{bottom:0}`), tiap baris ≤ 860 px, jadi kalimat dua baris 16:9
  dipecah jadi tiga. Kamera fov 62 → 60 (16:9: 40 → 39) dari tepi kanal, menoleh 8–9° ke kiri dan menengadah 7°: kincir di
  y ±300–1100, cakrawala ±y 1080, Matahari di kanan kincir, takarir di atas air kanal. `uR` tetap 5 px (sisi pendek sama-sama 1080).

**Resep teknis**
```js
const RT=(w,h,o={})=>new THREE.WebGLRenderTarget(w,h,Object.assign({minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false},o));
const rtScene=RT(W,H,{depthBuffer:true});rtScene.texture.encoding=THREE.sRGBEncoding;
const rtA=RT(W/2,H/2,{type:THREE.HalfFloatType}),rtB=RT(W/2,H/2,{type:THREE.HalfFloatType}),rtK=RT(W,H);
// NT: DataTexture 256² tileable (R,G = fbm 5 oktaf, B = noise halus 64) · CT: anyaman kanvas 512² (sel 4 px, over/under)
function renderFrame(t){renderer.setRenderTarget(rtScene);renderer.render(scene,cam);
  pass(mST,rtA);pass(mBH,rtB);pass(mBV,rtA);pass(mAKF,rtK);pass(mPaint,null);}
```
```glsl
// mST (½ res): tensor struktur dari Sobel berjarak 2 px → (gx·gx, gy·gy, gx·gy)
// mBH/mBV: Gauss 13 tap, langkah 2 px, w=exp(-i²/8)
// mAKF: Kuwahara anisotropik 8 sektor (uR=5)
vec3 g=texture2D(tTfm,vUv).xyz;float E=g.x,G=g.y,F=g.z,ds=sqrt((E-G)*(E-G)+4.*F*F),l1=.5*(E+G+ds),l2=.5*(E+G-ds);
vec2 v=vec2(l1-E,-F),t=length(v)>1e-9?normalize(v):vec2(0.,1.);float phi=atan(t.y,t.x),A=(l1+l2>1e-9)?(l1-l2)/(l1+l2):0.;
float a=uR*clamp(1.+A,.1,2.),b=uR*clamp(1./(1.+A),.1,2.);mat2 SR=mat2(.5/a,0.,0.,.5/b)*mat2(cos(phi),-sin(phi),sin(phi),cos(phi));
// loop elips: tiap offset o → vv=SR*o (|vv|²≤.25), sampel c0=+o dan c1=−o, bobot 8 sektor polinomial (zeta .2, eta dari .58 rad)
// × exp(-3.125|vv|²); per sektor mean & varians; hasil = Σ mean·w / Σ w, w=1/(1+pow(255·Σσ²,4))
// mPaint
vec2 flowAt(vec2 fc){float an=.5*sin(fc.x*.004+fc.y*.0023)+.3*sin(fc.y*.0061-fc.x*.0032);vec2 fb=vec2(cos(an),sin(an));
  /* arah tepi dari tensor bila kuat: mix(fb,t,smoothstep(.0002,.002,l1)*smoothstep(.1,.5,A)) */ }
vec2 d0=flowAt(fc);float f=texture2D(tN,fc/170.).b,c=texture2D(tN,fc/900.).r,ws=1.;
for(int s=0;s<2;s++){vec2 q=fc,d=s==0?d0:-d0;for(int k=1;k<=7;k++){vec2 nd=flowAt(q);if(dot(nd,d)<0.)nd=-nd;d=nd;q+=d*2.3;
  float w=1.-float(k)/8.;f+=texture2D(tN,q/170.).b*w;c+=texture2D(tN,q/900.).r*w;ws+=w;}}
f/=ws;c/=ws;float hgt=f*.7+c*.5;vec3 N=normalize(vec3(-dFdx(hgt)*3.2,-dFdy(hgt)*3.2,1.)),L=normalize(vec3(-.5,.6,.65));
col*=1.+(c-.5)*.24;col*=1.+(dot(N,L)-L.z)*.85;col+=vec3(1.,.96,.88)*pow(max(dot(reflect(-L,N),vec3(0.,0.,1.)),0.),22.)*.05;   // impasto
col*=.94+.12*texture2D(tCanvas,fc/512.).r;                                                                                   // kanvas
float lum=dot(col,vec3(.299,.587,.114));col=mix(vec3(lum),col,1.04)*vec3(1.03,1.,.9);col=(col-.5)*1.14+.47;                  // pernis
col+=vec3(1.,.8,.52)*uFx*(1.-smoothstep(.15,.85,length((vUv-.5)*vec2(1.,1.4))));                                              // flash (opsional)
col*=1.-smoothstep(.26,.76,length((vUv-.5)*vec2(1.05,.85)))*.5;                                                               // vinyet
```
- `mPaint.extensions.derivatives=true`. Semua pass memakai satu quad layar penuh (`pass(material,target)`).
- Langit = bola shader: gradasi 4 nada menurut `d.y`, sorot `pow(sd,70)·.6 + pow(sd,600)·.55 + cakram`, awan = dua sampel `NT`
  pada koordinat (azimut×2,2, elevasi×5,5) → `smoothstep(.38,.64,n)`, warnanya gelap → jingga dekat Matahari.
- Air = bidang bersegmen dengan gelombang di shader verteks (5 gelombang 26/15/9,5/5,8/3,4 m), fresnel ke langit, buih dari noise.
- Asap/api/cipratan = satu `InstancedBufferGeometry` billboard yang diurutkan jauh → dekat tiap frame (asap 2 nada, sisi terang ke cahaya).
- Variasi: `·1.06` + kontras `1.12/.48` untuk lukisan lebih cerah; `vec3(1.05,1.,.86)` untuk pernis lebih tua; tambahkan retak halus untuk kesan museum.

**Gerak khas**: kamera bergeser/mendorong pelan dengan ayun ombak (`±.08 m`, gulung `±.012`), air dan asap tak pernah diam,
bendera/baling-baling/nyiur bergerak, burung melintas. Momen: flash tembakan menerangi layar (`uFx`), hembusan angin, atau
berkas sinar menembus awan. Pancaran cahaya kuat pada air (titik cahaya sementara) membuat seluruh laut menyala, jadi dosisnya kecil.

**Jebakan**
- Kuwahara r 5 px di 1080×1920 ±0,6 dtk/frame; radius 7+ melewati 1 dtk/frame. Tensor wajib ½ resolusi + HalfFloat.
- Tanpa tensor/blur, sapuan kehilangan arah dan tampak seperti cat air bergaris; tanpa tekstur kanvas, hasilnya seperti filter foto.
- Teks kecil di dalam adegan (angka jam, papan) lebur oleh Kuwahara: buat besar, kontras, dan sedikit.
- Bidang air yang memantulkan langit terlalu terang berubah menjadi "jalan emas"; jaga warna dasar air gelap dan fresnel kecil.
- Pantulan benda di air: salinan benda dengan `scale.y=-1` di bawah permukaan + air semi-transparan (tanpa render target tambahan).
- Pohon/benda dari bola polos tetap terlihat bulat-kartun setelah dilukis; beri bentuk dan warna yang bervariasi.

**Jangan** memakai shadow map, ACES, atau resolusi render rendah (sapuan butuh piksel penuh), dan jangan meniru lukisan terkenal tertentu.
