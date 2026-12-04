# Kertas pop-up

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Buku pop-up dari kertas berwarna yang benar-benar 3D: setiap benda adalah potongan kertas tebal bertekstur serat dengan tepi potongan yang lebih terang, berlapis-lapis di atas alas krem, dan menjatuhkan bayangan lembut ke lapisan di bawahnya. Peta, ladang, atau lantai dipotong jadi pita-pita bercelah sehingga garis krem terlihat di antaranya. Momen utamanya adalah **pop-up**: pohon, rumah, jam, atau tokoh yang tadinya berbaring di halaman berdiri serentak dengan engsel berpegas, bergelombang dari kiri ke kanan, disertai semburan konfeti kertas. Benda penting diberi wajah (mata oval berkilau, pipi merah muda, senyum) dan berkedip. Malam datang sebagai bayangan kertas gelap **bertepi sobek** yang menyapu dunia. Berbeda dari Kartun kolase (ilustrasi flat 2D di kertas krem): di sini kamera bergerak di antara lapisan kertas 3D yang punya tebal, sisi, dan bayangan nyata.

Contoh lengkap: `assets/contoh/kertas-pop-up.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: geografi dan peta (zona, rute, wilayah), cerita tempat dan benda (kebun, kota, dapur, sarang lebah, toples), sejarah ringan, sains anak, dan proses berurutan yang "muncul satu per satu".

**Starter dan setelan**
- `assets/starter-explainer-3d.html`. Setel `POST={mode:0,low:[384,216],grain:0,vig:0}` (tanpa butiran), `renderer.toneMappingExposure=.9`, resolusi penuh. Tone mapping ACES, `PCFSoftShadowMap`, satu lampu berbayangan 2048 dengan frustum ±19 (bayangan sengaja agak lembut).
- Vinyet = lapisan CSS `#vig` di atas kanvas (ungu tua, bukan hitam), di bawah `#hud`.
- Huruf: pil topik **JetBrains Mono 700** 36 px, takarir **Rubik 800** (76 px di 9:16, 72 px di 16:9) putih, kata kunci **#FFD640**, muncul kata demi kata.
- Kamera `orbit(yaw, pitch, jarak, sasaran, fov)`, selalu serong dari kiri-depan. 16:9: fov 32, yaw 18 → 27°, pitch 34 → 20°, jarak 12,5 → 7,4.
  9:16: fov 50, yaw 28 → 31°, pitch 50 → 41°, jarak 21 → 16,4 (lebih jauh dan tinggi supaya sarang dan toples sama-sama di x 70–930,
  y ±700–1190, di atas takarir); yaw ≥ 45° sudah memperlihatkan ujung halaman langit (lebar 40) dan latar hitam di pojok atas. Benda berdiri
  diputar `rotation.y≈−.3…−.62` agar sisi potongan terang terlihat.
- **9:16** (`TEGAK`, kelas `.tegak` di `#stage`, CSS di bawah): pil di (70, 150); takarir rata tengah di kolom x 70–930, blok tumbuh
  ke atas dari y 1490, tiap baris ≤ 860 px (kalimat dua baris 16:9 jadi tiga).
- Palet wajib: pita berwarna `#F7E9A8 #F7DA7A #F4C85C #F2B44E #F0A05A #EE8C60 #E97A6A #DC6C7E #C3669A #9C5FA8 #7458A6`; alas `#FFF4DF`; rumput/daratan `#7F9A72 #759468 #68875F #5A7856`; pohon `#2F6E58 #3F8460 #285E55`; air `#4A8BC5 #6AA4D6 #7FB3DF #4D93CF`; tanah/kayu `#9A6A4A`; salju `#FFFDF7`; gelap & wajah `#2D1954`; aksen `#FCD542 #FB5F76 #4C9A88 #F2E2C0`; langit berlapis `#4F90D2 #6FA8DE #A3CDEE #F6D3A6 #FCE6C6`, matahari `#FCD542` + sinar `#F6B93B`.

```css
#vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(110% 95% at 50% 45%,transparent 58%,rgba(34,16,52,.5) 100%),linear-gradient(180deg,transparent 68%,rgba(30,16,50,.35))}
#tag{position:absolute;left:64px;top:56px;padding:14px 26px 15px;border-radius:999px;background:rgba(28,14,52,.55);border:2px solid rgba(255,243,218,.25);font:700 36px/1 "JetBrains Mono",monospace;letter-spacing:.1em;color:#FFF3DA}
.ln{display:block;font:800 72px/1.12 Rubik,sans-serif;color:#fff;white-space:nowrap;text-shadow:0 6px 0 rgba(24,10,44,.55),0 18px 44px rgba(24,10,44,.75)} .k{color:#FFD640}
.tegak #tag{left:70px;top:150px} .tegak #sub{top:auto;bottom:430px;left:70px;right:150px} .tegak .pg{top:auto;bottom:0} .tegak .ln{font-size:76px}
```

**Resep teknis**
- **Kertas** = satu tekstur serat (abu 234 + gelombang sinus + derau `hash` + 1500 serat pendek) dipakai sebagai `map` dan `bumpMap`. Material selalu berpasangan: muka bertekstur + tepi terang (warna di-lerp 55 % ke `#fffaf0`). `ExtrudeGeometry` tanpa bevel memberi dua grup: 0 = muka, 1 = sisi, jadi `new THREE.Mesh(g, duo(hex))`.
- Tebal: alas .075, pita/lantai .04 (pita ganjil diangkat .022), benda berdiri .03, hiasan .012. `flat()` = berbaring, `stand()` = berdiri menghadap kamera.
- **Pita bercelah**: poligon dipotong garis miring (`potong(P,nx,nz,c)` = setengah bidang), tiap pita disisakan .045 di kedua sisi supaya alas krem tampak sebagai garis. Sungai/jalan = pita `ribbonGeo` di atas pita, terputus di tiap celah.
- **Tepi sobek**: tepi lembar = gelombang sinus + gerigi `hash` tiap .05 unit (`sobek()`); garis malam memakai rumus yang sama di shader.
- Langit = 4–5 lembar berdiri bertepi bergelombang (`wavy`) bertumpuk .07 ke depan, matahari kertas bersinar 16 + pendar sprite aditif.
- Uap/asap = awan kertas kecil (`cloudShape`) yang naik, membesar, memudar; konfeti = `InstancedMesh` 120–150 bidang .2×.13, lintasan balistik dari umur semburan.

```js
const mat=(hex,o={})=>nightify(new THREE.MeshStandardMaterial(Object.assign({color:C(hex),map:PAPER,bumpMap:PAPER,bumpScale:.012,roughness:.93,metalness:0},o)));
const edge=hex=>nightify(new THREE.MeshStandardMaterial({color:new THREE.Color(hex).lerp(new THREE.Color('#fffaf0'),.55).convertSRGBToLinear(),roughness:.95}));
const duo=hex=>[mat(hex),edge(hex)];
function flat(shapes,d,m,y=0){const o=new THREE.Mesh(new THREE.ExtrudeGeometry(shapes,{depth:d,bevelEnabled:false,curveSegments:8}),m);o.rotation.x=-Math.PI/2;o.position.y=y;o.castShadow=o.receiveShadow=true;return o;}
function stand(shape,d,m){const g=new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false,curveSegments:10});g.translate(0,0,-d/2);const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;return o;}
function paperTex(){const N=512,cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d'),im=g.createImageData(N,N),d=im.data,T=Math.PI*2/N;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4,m=4*Math.sin(x*T*3+2*Math.sin(y*T*2))+3*Math.sin(y*T*5+x*T*2)+2*Math.sin((x+y)*T*9);d[i]=d[i+1]=d[i+2]=234+m+(hash(x*1.37+y*517.3)-.5)*15;d[i+3]=255;}
  g.putImageData(im,0,0);for(let k=0;k<1500;k++){const x=hash(k*3.1)*N,y=hash(k*5.7)*N,a=hash(k*7.3)*6.283,l=6+hash(k*9.1)*28,c=hash(k*11.3)>.45?255:140;
    g.strokeStyle=`rgba(${c},${c},${c},${(.05+hash(k*13.7)*.1).toFixed(3)})`;g.lineWidth=.5+hash(k*17.9)*.9;
    for(const ox of [-N,0,N])for(const oy of [-N,0,N]){g.beginPath();g.moveTo(x+ox,y+oy);g.quadraticCurveTo(x+ox+Math.cos(a+.7)*l*.5,y+oy+Math.sin(a+.7)*l*.5,x+ox+Math.cos(a)*l,y+oy+Math.sin(a)*l);g.stroke();}}
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.3,.3);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t;}
```

```js
/* cahaya: langit pucat + matahari hangat kiri-depan-atas (satu-satunya bayangan) + pinggir biru dari belakang */
scene.add(new THREE.HemisphereLight(C('#e6edff'),C('#6a5878'),.72));
const key=new THREE.DirectionalLight(C('#fff0da'),1.5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0006;
Object.assign(key.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:80});scene.add(key,key.target);
const rim=new THREE.DirectionalLight(C('#c2ccff'),.35);rim.position.set(9,7,-12);scene.add(rim);
const LO=new THREE.Vector3(-9,15,11),LW=LO.clone().normalize(),LU=new THREE.Vector3(0,1,0).cross(LW).normalize(),LV=LW.clone().cross(LU);
function aimKey(f,h=19){const s=2*h/2048,a=Math.round(f.dot(LU)/s)*s,b=Math.round(f.dot(LV)/s)*s;   // ikut fokus, dipatok ke texel
  key.target.position.copy(LU).multiplyScalar(a).addScaledVector(LV,b).addScaledVector(LW,f.dot(LW));key.position.copy(key.target.position).add(LO);}
/* malam bertepi sobek, disuntik ke semua material lewat nightify(); NU.value = posisi tepi di arah NDIR (99 = siang) */
const NU={value:99},NDIR={value:new THREE.Vector2(1,0)},NIGHT=`float sx=dot(vNW.xz,uND),sz=dot(vNW.xz,vec2(-uND.y,uND.x));
float ne=uNX-.32*vNW.y+.30*sin(sz*1.25+.7)+.10*sin(sz*4.1+2.)+.22*sin(vNW.y*.75+1.)+.035*sin(sz*19.+vNW.y*13.)+.02*sin(sz*41.);
float nm=smoothstep(ne-.06,ne+.06,sx),rr=(sx-ne+.22)/.34;vec3 nc=mix(gl_FragColor.rgb*vec3(.14,.16,.32)+vec3(.012,.019,.07),uNC,uNK);
gl_FragColor.rgb=mix(gl_FragColor.rgb,nc,nm)+vec3(.55,.17,.04)*.15*exp(-rr*rr)*(1.-nm);`;
function nightify(m,nh){const nc={value:nh?C(nh):new THREE.Color(0)},nk={value:nh?.82:0};m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uNX:NU,uND:NDIR,uNC:nc,uNK:nk});
  s.vertexShader='varying vec3 vNW;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvNW=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='uniform float uNX,uNK;uniform vec2 uND;uniform vec3 uNC;varying vec3 vNW;\n'+s.fragmentShader.replace('#include <tonemapping_fragment>',NIGHT+'\n#include <tonemapping_fragment>');};return m;}
```

```js
/* pop-up: benda dibuat berbaring, engsel berpegas membuatnya berdiri; gelombang mengikuti x */
const spring=x=>x<=0?0:1-Math.exp(-5.5*x)*Math.cos(10*x);
function popAt(par,o,x,z,d=0,y=0){o.position.set(x,y,z);o.rotation.order='YXZ';o.rotation.y=-.3;o.rotation.x=-Math.PI/2;par.add(o);POP.push({o,d,x});}
// render(t): POP.forEach(p=>{const u=(t-T_POP-.09*(p.x-X0)-p.d)/.6;p.o.rotation.x=-Math.PI/2*(1-spring(u));});   benda kecil: scale = .001+min(1.12,spring(u*1.25))
// pita jatuh: y = y0 + 3.2*(1-ocub(u))^1.4, rotasi z/x = .2*(1-u)^2*sin(8u+k), u = (t-t0)/.62, t0 bertahap .09–.14 dtk
/* wajah: mata oval #2D1954 + kilau putih, pipi #FB5F76 alfa .5, senyum; kedip 3,9 dtk */
const FDK=new THREE.MeshBasicMaterial({color:C('#2D1954')}),FWH=new THREE.MeshBasicMaterial({color:C('#FFFFFF')}),FCH=new THREE.MeshBasicMaterial({color:C('#FB5F76'),transparent:true,opacity:.5,depthWrite:false}),CIRC=new THREE.CircleGeometry(1,20);
const MOUTH=(()=>{const s=new THREE.Shape();s.absarc(0,0,1,Math.PI*1.12,Math.PI*1.88,false);s.absarc(0,.42,.86,Math.PI*1.84,Math.PI*1.16,true);return new THREE.ShapeGeometry(s,12);})();
function mkFace(r,ex=.36,ey=.16,es=.15){const g=new THREE.Group(),eyes=[],M=(geo,m,sx,sy,x,y)=>{const o=new THREE.Mesh(geo,m);o.scale.set(sx,sy,1);o.position.set(x,y,.002);return o;};
  for(const sx of [-1,1]){const e=new THREE.Group();e.position.set(sx*ex*r,ey*r,.002);e.add(M(CIRC,FDK,es*r*.78,es*r,0,0),M(CIRC,FWH,es*r*.28,es*r*.28,es*r*.25,es*r*.38));
    g.add(e);eyes.push(e);g.add(M(CIRC,FCH,r*.12,r*.08,sx*(ex+.12)*r,(ey-.24)*r));}
  g.add(M(MOUTH,FDK,r*.15,r*.15,0,(ey-.26)*r));return {g,set(o){eyes.forEach(e=>e.scale.y=Math.max(.1,o));}};}
```

**Gerak khas**: pita jatuh satu per satu lalu diam; gelombang pop-up kiri → kanan dengan lewatan pegas; konfeti saat pop-up; benda melonjak (`bump`) atau berdering saat disebut narasi (kepala bergetar `sin(38t)` + bintang kuning membesar dan memudar); subjek bergerak di jalur kertas sementara kamera mengikutinya (sasaran = subjek + arah gerak × .35); garis malam bertepi sobek menyapu, bulan dan bintang kertas muncul; awan dan ombak kertas bergeser pelan.

**Jebakan**
- Menamai variabel `_v`, `NX`, `rect` dsb. bisa bentrok dengan starter (galat sintaks membuat seluruh skrip tidak jalan tanpa pesan): beri nama sendiri.
- Lembar besar yang "jatuh" dari ketinggian 3,2 menutupi kamera; lembar selebar layar cukup turun .6–.8.
- Halaman langit yang berdiri di luar alas memperlihatkan latar gelap di celahnya: alas harus memanjang sampai di bawah langit.
- Tanpa `edge()` terang potongan tampak seperti plastik; tanpa `bumpMap` tampak seperti cat datar.
- Bayangan ditajamkan (frustum kecil) membuat diorama terasa seperti mainan plastik; frustum ±19 dengan 2048 justru memberi kelembutan kertas.
- Lintasan benda terbang yang keluar dari lubang di badan benda pipih harus dulu maju ke arah kamera, kalau tidak menembus lembar kertas.

**Jangan** memakai garis kontur hitam, warna jenuh neon, butiran film, atau tekstur kayu/plastik mengilap; semua benda adalah kertas (termasuk air, asap, dan cahaya), dan tidak menyalin peta, rute, atau tokoh dari contoh: dunia, benda, dan wajahnya tumbuh dari topik sendiri.
