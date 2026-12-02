# Ukiran tembaga berwarna

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Adegan 3D penuh layar yang tampil seperti cetakan ukiran tembaga abad ke-18 yang diwarnai tangan: setiap permukaan
diarsir garis tinta yang mengikuti bentuknya (meridian pada balon dan tiang, garis datar pada dinding, lintang pada kulit),
tipis dan jarang di bagian terang, rapat dan bersilang hanya di bayangan; kontur tinta tebal di tepi benda dekat; di
atasnya sapuan cat air tipis yang sedikit meleset dari garis dan menggelap di tepinya; semua di kertas rag krem
berserat dengan margin dan bekas tekanan pelat. Berbeda dengan **Sketsa vintage** (ilustrasi ukiran sepia hasil
generate di tata letak editorial): di sini adegannya 3D dan hidup, kamera bergerak, dan warnanya cat air.

Contoh lengkap: `assets/contoh/ukiran-tembaga-berwarna.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: sejarah abad ke-17–19, biografi tokoh, penemuan dan peristiwa "pertama kali", karikatur zaman dulu,
kota dan istana lama, sains klasik. Paling kuat untuk adegan ramai dengan bangunan, tokoh berbusana zaman, dan langit.

**Starter dan setelan**
- `assets/starter-explainer-3d.html`: pakai jam GSAP, OPENER, panel debug, pola `renderFrame()`. Ganti renderer/POST:
  `antialias:false`, `setClearColor(0xffffff,0)`, PCFSoft 2048; render target `rtS` RGBA + `DepthTexture` (UnsignedInt),
  **RGB = warna sapuan, A = tinta**; satu pass layar penuh `POSTFS`. `rtFull`, `rtLow`, `getar()` tidak dipakai.
- Semua benda memakai material `EM({tone, wash, hm, k, b, kind, map})`. `tone` = nada abu yang diterangi (gelap → arsir rapat),
  `wash` = warna cat air, `hm` = arah arsir, `k/b` = kontras & geser nada arsir. `U.uSpx` = jarak garis di layar (8 px di 1080
  lebar, 7 px di 1920), `U.uHz` = jarak pudar udara (9–60 m adegan dekat; 30–200 m halaman/kota luas).
- Palet: tinta `#2A211B`, kertas `#EDE0C4`, biru `#3B5B8C`, merah `#B33A2E`, emas `#D2A548`, hijau `#6B8F5A`; sapuan selalu
  diencerkan `mixw(hex,k)` (k .2–.95). Cahaya: hemisfer putih/`#d8cfbf` .32 + matahari putih 1.5 rendah dari kiri berbayang.
- Huruf: pil JetBrains Mono 700 34 px `#F6EDDA` di `rgba(42,33,27,.62)`; takarir Rubik 800 76 px putih, kata kunci `#FFD640`,
  bayangan `0 6px 0 rgba(42,33,27,.62), 0 16px 40px rgba(42,33,27,.78)`.
- **9:16** (`TEGAK`, kelas `.tegak` di `#stage`): `U.uSpx` 8 px; pil di (70, 150); takarir rata tengah di kolom x 70–930
  (`left:70px;right:150px`), blok tumbuh ke atas dari y 1490 (`#sub{bottom:430px}`, `.pg{bottom:0}`), baris ≤ 860 px. Kamera fov
  60 → 50 (16:9: 44 → 31) dari depan panggung (x 1 → 3, z 30 → 14), sasaran naik y 9 → 11,5 mengikuti balon: balon utuh di
  y ±300–1150 saat dilepas, sangkar tetap di atas takarir saat disebut. Margin pelat 26 px dan kontur (r 2 / 3,6 px) tidak diubah.

**Resep teknis**
```js
const mixw=(hex,k)=>{const c=new THREE.Color(hex);return new THREE.Color(1-(1-c.r)*k,1-(1-c.g)*k,1-(1-c.b)*k);};
const U={uT:{value:0},uSpx:{value:8},uHz:{value:new THREE.Vector2(9,60)}};
function EM(o={}){const tn=o.tone??.75,m=new THREE.MeshPhongMaterial({color:new THREE.Color(tn,tn,tn).convertSRGBToLinear(),specular:0,shininess:1,map:o.map||null,side:o.side||THREE.FrontSide});
  m.userData.u={uWash:{value:o.wash||new THREE.Color(1,1,1)},uMapWash:{value:o.map?1:0},uKind:{value:o.kind||0},uTone:{value:new THREE.Vector2(o.k??1,o.b||0)},uHMode:{value:o.hm||0}};
  m.onBeforeCompile=function(sh){Object.assign(sh.uniforms,this.userData.u,{uT:U.uT,uSpx:U.uSpx,uHz:U.uHz});
    sh.vertexShader='varying vec3 vOP;varying vec3 vON;varying vec2 vHU;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;vON=normal;vHU=uv;');
    sh.fragmentShader=FRAG_HEAD+sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n'+FRAG_TAIL);};return m;}
```
```glsl
// garis menempel di permukaan, jarak di layar tetap ±uSpx px (LOD bersarang 2^n)
float lcov(float u,float w,float aa){float d=abs(fract(u+.5)-.5);return 1.-smoothstep(.5*w-aa,.5*w+aa,d);}
float lset(float c,float w,float jt,float spx){if(w<.004)return 0.;float fw=max(fwidth(c),1e-7),lv=log2(spx*fw),li=floor(lv),lf=lv-li,s0=exp2(li);
  c+=jt*fw;float a=fw/s0*.55;return mix(lcov(c/s0,w,a),lcov(c/(2.*s0),w,a*.5),lf);}
float hatchInk(float dk){float jt=(vn2(gl_FragCoord.xy/13.+floor(uT*12.)*7.31)-.5)*1.2;           // "boil" 12 fps
  float w1=smoothstep(.3,.95,dk)*.6,w2=smoothstep(.6,1.,dk)*.52,w3=smoothstep(.8,1.,dk)*.46;     // silang hanya di bayangan
  float sp1=uSpx*mix(1.9,1.,smoothstep(.38,.72,dk));                                          // terang = jarang
  float cA=uHMode<.5?vHU.x*6.2832:vHU.y*3.,cB=uHMode<.5?vHU.y*3.:(uHMode<1.5?vHU.x*3.:vHU.x*6.2832);
  return 1.-(1.-lset(cA,w1,jt,sp1))*(1.-lset(cB,w2,jt*.7,uSpx))*(1.-lset((cA+cB)*.7071,w3,jt*.5,uSpx));}
// FRAG_TAIL: v=pow(clamp(lum(outgoingLight)*1.3,0,1),.4545); dk=clamp((1-v)*uTone.x+uTone.y,0,1);
//   hz=smoothstep(uHz.x,uHz.y,length(vViewPosition)); dk*=1-.82*hz; ink=hatchInk(dk);
//   alb = map? pow(diffuseColor.rgb,1/2.2) : uWash; alb=mix(alb,vec3(1),hz*.78); gl_FragColor=vec4(alb,ink);
// POSTFS — kontur: lompatan kedalaman di luar kemiringan bidang (tanah miring tidak jadi tinta) + laplasian 1/z
float sil1(vec2 p,vec2 d,float wc){float wa=1./lz(p+d),wb=1./lz(p-d);return max(wc-wa-max(wb-wc,0.),wc-wb-max(wa-wc,0.));}
float silR(vec2 p,float r,float zc){float wc=1./zc,q=r*.7071;float m=max(max(sil1(p,vec2(r,0.),wc),sil1(p,vec2(0.,r),wc)),
  max(sil1(p,vec2(q,q),wc),sil1(p,vec2(q,-q),wc)));return m/max(wc-m,1e-6);}
// contour = smoothstep(.006,.02,silR(p,2,zc)) ∪ smoothstep(.009,.03,silR(p,3.6,zc))·(benda < 4,5–12 m) ∪ laplasian·.85
// sapuan: pig = 1−rata(8 sampel r 2,6) ; pig += max(pig−pig_r7,5,0)·1.15 (tepi pigmen) ; digeser (3,−2) px + noise ±3,5 px
// granulasi pig*=.8+.4·vn(p/2.6) ; col = kertas·(1−pig·.88) ; tinta #2A211B pecah di serat ; margin 26 px + bekas pelat
```
- Arah arsir: `hm:0` untuk benda putar dan tegak (balon, tiang, jas, rok: garis meridian/sepanjang tubuh), `hm:1` untuk
  dinding, atap, tanah (garis datar), `hm:2` untuk kulit, rambut palsu, bulu (garis lintang). Jangan satu arah untuk semua.
- Nada: bagian terang harus nyaris kertas polos. Dinding/batu terang `tone .85–.95, k .85, b −.05`; kain berwarna `tone .6–.7, k .9`;
  hitam (topi, sepatu) `tone .14`. Benda berpeta warna (`kind 5`, balon, panji) `tone .92–1`.
- Langit: bola shader dengan garis datar terukir `lset(elevasi·7)` yang makin rapat ke atas + awan fbm berkontur dan arsir bawah.
- Tokoh: profil putar `LatheGeometry` (jas berekor melebar, rok berpanier `scale.x 1.3`, korset), lengan bersendi bahu–siku,
  rambut palsu berikat, topi tiga sudut dari `RingGeometry` yang tepinya dinaikkan di tiga sisi. Pose dari rotasi sendi per `t`.

**Gerak khas**: kamera bergeser/mendorong pelan dengan ayun ±1 cm; benda bergerak nyata (balon naik, tali jatuh, bendera
berkibar, penonton menengadah dan mengangkat tangan, asap, burung); garis arsir "mendidih" 12 fps. Momen: peristiwa di tengah
adegan (pelepasan, ledakan debu, tokoh menyusut) + kamera mendekat ke detail.

**Jebakan**
- Kontur dari lompatan kedalaman biasa menghitamkan tanah yang dilihat miring (kamera setinggi mata): pakai `silR` sadar-bidang di atas.
- Jarak pudar `9–60 m` membuat istana/kota di 60 m+ hilang jadi putih; naikkan `U.uHz` untuk adegan luas.
- Nada gelap di kain (tone < .5) memunculkan kotak-kotak "kain kotak-kotak"; silang hanya untuk bayangan sungguhan.
- Garis di permukaan yang sangat miring menyatu jadi abu-abu halus; kurangi `k` atau matikan bayangan pada bidang itu.
- Tokoh dari bola + silinder polos tampak primitif; siluet (jas melebar, rok, topi tiga sudut, rambut berikat) yang membuatnya berkelas.
- `fwidth` butuh derivatives di material dan POST; jangan render tinta di resolusi rendah.

**Jangan** memakai satu arah garis yang sama di semua permukaan, warna jenuh tanpa diencerkan, atau ilustrasi gambar jadi (itu gaya Sketsa vintage).
