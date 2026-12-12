# Cetak biru

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 66. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/3d-explainer.html`.

Gambar teknik yang hidup di atas kertas cetak biru berkisi: mesin atau alat tergambar garis putih demi garis putih, bidang biru mudanya memudar masuk, lalu bodinya terbelah oleh bidang potong sehingga penampangnya berarsir dan isinya bekerja. Aliran (udara, air, arus, bahan bakar) berupa garis merah putus-putus yang mengalir, label bertulisan tangan bergaris penunjuk, garis ukuran berpanah, dan takarir di kotak keterangan gambar di pojok. Kamera aksonometri berputar pelan; adegan pindah dengan garis lama ditarik mundur lalu benda baru tergambar. Beda dari 3D explainer: tanpa bengkel, tanpa cahaya dan bayangan, hanya garis dan bidang biru.

**Cocok untuk**: cara kerja mesin, alat, dan bangunan; "apa isinya?"; aliran di dalam benda (pompa, AC, mesin motor, saluran air); proses rekayasa langkah demi langkah.

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh terdekat: `kotak()`, `kotakBulat()`, `tabung()`, `batang()` untuk bentuk; pola `mb()`/`xray()` untuk bodi yang memudar; `potongTakarir()` untuk takarir; `rtFull` + `DepthTexture` dan pass layar penuh dari pola blur kedalaman contoh (`POST.dofKuat` 0).
- Render: `NoToneMapping`, `shadowMap.enabled=false`; tiap frame dua pass: `rtD` (kedalaman muka depan bodi yang sudah terpotong, kode di bawah), lalu `rtFull`; pass akhir = Sobel 3 × 3 pada `min(kedalaman rtFull, kedalaman rtD)` linear (garis putih ±2 px di loncatan kedalaman, `smoothstep(.04,.09,|g|/z)`) + vinyet biru tua .45 + butiran .02. Ringan.
- **9:16**: fov 40, jarak 11–13 (benda selebar ≤ 4 satuan; lebih lebar → jarak dinaikkan sampai benda di x 70–930), elevasi 32°, azimut 35°; benda di pita y 450–1150; kotak keterangan di x 70–930, y 1250–1480; label ≤ 14 huruf di x 70–930. 16:9: fov 32, jarak 12–14, kotak keterangan di kanan bawah (x 1290–1850, y 830–1010).
- **Huruf**: Handlee 400 (label 44 px, catatan, takarir 54 px), Overpass Mono 600 (angka ukuran, nomor lembar, skala, 34 px; kolom "LBR 02/05" ≥ 220 px).
- **Palet wajib**: kertas `#0F3B73`, tepi gelap `#082650`, kisi `#2A5C99` (tiap 5 garis `#4677B5`), garis `#EAF3FF`, isi `#7FB2E5`, aliran `#E8473A`, sorot pensil `#F4D35E`. Bahan bawaan memakai `C(hex)`; `ShaderMaterial` (garis, aliran, arsir) menulis hex apa adanya karena tak melewati encoding keluaran (`#EAF3FF` = `vec3(.918,.953,1.)`).

**Resep teknis**
- Kertas = bidang 60 × 40 `MeshBasicMaterial` bertekstur `kanvasTeks()` 2048: dasar `#0F3B73`, serat derau, kisi tiap 40 px (tiap 200 px lebih tegas), noda pudar `createRadialGradient`.
- Bodi = benda tertutup bertebal dinding (`kotak()`, pipa `LatheGeometry` profil persegi `[rD,-h],[rL,-h],[rL,h],[rD,h],[rD,-h]`, tutup dan flens silinder pejal), `bodiM(.22)` + `mesh.layers.enable(1)`; isi alfa .55 tanpa bidang potong. Garis tiap mesh = `garisTebal(geo,3,[POTONG])` (isi tanpa bidang; 9:16: 2,6 px), tergambar dengan `setDrawRange(0,6*Math.ceil(L.userData.n*f))`, f naik 0,6–1 dtk per bagian, bidang biru masuk sesudahnya.
- Terbelah: bidang potong sejajar muka depan benda, `POTONG=new THREE.Plane(new THREE.Vector3(0,0,-1),c)` membuang z > c (sisi kamera), c dari setengah tebal benda + .1 ke 0. Separuh depan = salinan garis dengan `Plane((0,0,1),-c)` yang bergeser sejajar bidang potong (x untuk benda tinggi, y untuk benda panjang) sejauh ukuran benda di arah itu + .3 sambil memudar; geser searah normal tetap menutupi isi. Arsir hanya di penampang: muka belakang yang tidak tertutup muka depan bodi mana pun di `rtD`.
```js
const _db=new THREE.DepthTexture(W,H);_db.type=THREE.UnsignedIntType;const rtD=new THREE.WebGLRenderTarget(W,H,{depthTexture:_db,depthBuffer:true});
const kedalamanM=new THREE.MeshBasicMaterial({colorWrite:false,clippingPlanes:[POTONG]}),DB={tDB:{value:_db},uRes:{value:new THREE.Vector2(W,H)}};   // tDB juga ke pass akhir
// renderFrame: cam.layers.set(1);scene.overrideMaterial=kedalamanM;renderer.setRenderTarget(rtD);renderer.render(scene,cam);scene.overrideMaterial=null;cam.layers.set(0); lalu rtFull dan pass akhir
const bodiM=a=>{const m=new THREE.MeshBasicMaterial({color:C('#7FB2E5'),transparent:true,opacity:a,depthWrite:false,side:THREE.DoubleSide,clippingPlanes:[POTONG]});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,DB);s.fragmentShader='uniform sampler2D tDB;uniform vec2 uRes;\n'+s.fragmentShader.replace('#include <dithering_fragment>',`#include <dithering_fragment>
  if(!gl_FrontFacing&&gl_FragCoord.z<=texture2D(tDB,gl_FragCoord.xy/uRes).x+2e-5){float hh=step(fract((gl_FragCoord.x+gl_FragCoord.y)/14.),.18);gl_FragColor=vec4(mix(vec3(.498,.698,.898),vec3(.918,.953,1.),hh),.5+.45*hh);}`);};return m;};
// garis tebal (linewidth WebGL selalu 1 px): tiap ruas EdgesGeometry jadi persegi panjang selebar px di layar, ikut bidang potong; urutan indeks 0,2,1 menghadap kamera
function garisTebal(geo,px,clip){const e=new THREE.EdgesGeometry(geo,28).attributes.position,n=e.count/2,P=[],Q=[],S=[],I=[],g=new THREE.BufferGeometry(),F=a=>new THREE.Float32BufferAttribute(a,3);
  for(let i=0;i<n;i++){const a=[e.getX(2*i),e.getY(2*i),e.getZ(2*i)],b=[e.getX(2*i+1),e.getY(2*i+1),e.getZ(2*i+1)];for(const d of [[0,-1],[0,1],[1,-1],[1,1]]){P.push(...a);Q.push(...b);S.push(...d);}I.push(4*i,4*i+2,4*i+1,4*i+1,4*i+2,4*i+3);}
  g.setAttribute('position',F(P));g.setAttribute('ujung',F(Q));g.setAttribute('sisi',new THREE.Float32BufferAttribute(S,2));g.setIndex(I);
  const L=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{uPx:{value:px},uRes:{value:new THREE.Vector2(W,H)},uA:{value:1}},clipping:!!clip,clippingPlanes:clip||null,transparent:true,
    vertexShader:`#include <clipping_planes_pars_vertex>
    attribute vec3 ujung;attribute vec2 sisi;uniform float uPx;uniform vec2 uRes;void main(){vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(ujung,1.);
      vec2 d=normalize((b.xy/b.w-a.xy/a.w)*uRes);vec4 p=sisi.x<.5?a:b;p.xy+=(vec2(-d.y,d.x)*sisi.y+d*(sisi.x-.5))*uPx/uRes*p.w;vec4 mvPosition=modelViewMatrix*vec4(sisi.x<.5?position:ujung,1.);
      #include <clipping_planes_vertex>
      gl_Position=p;}`,
    fragmentShader:`#include <clipping_planes_pars_fragment>
    uniform float uA;void main(){
      #include <clipping_planes_fragment>
      gl_FragColor=vec4(.918,.953,1.,uA);}`}));L.userData.n=n;return L;}
```
- Aliran: `TubeGeometry` r .03 dari `CatmullRomCurve3`, shader putus-putus `step(.5,fract(vUv.x*n-t*1.6))`, kepala panah kerucut di `getPointAt(u)`; tanpa bidang potong.
- Label: SVG `#garis` selebar panggung di `#hud`; tiap label `{t,p:[x,y,z],q,a}` (q = titik 3D atau titik layar tetap `[x,y]` supaya tidak menabrak judul) diberi `path` dan `circle` r 9 bergaris 3 px `#EAF3FF` + div Handlee. Tiap frame `ke(p)` = `_v.set(...p).project(cam)` → `[(x*.5+.5)*W,(-y*.5+.5)*H]`; garis tumbuh 0,5 dtk dari lingkaran ke q (`d=M A L M h±40`), teks muncul 0,3 dtk kemudian di ujungnya (`translate(q±52, -55%)`, rata kanan bila q di kiri). Garis ukuran = `path` dua titik 3D + dua segitiga panah, angka mono diputar `atan2(dy,dx)`. Kotak keterangan = HTML bergaris 2 px berisi judul adegan, "LBR 02/05", "SKALA 1:10", dan takarir (≤ 32 huruf per potongan, kata aktif digaris bawah merah).

**Gerak khas**
- Benda tergambar garis demi garis 0,8–1,2 dtk, lalu bidang biru memudar masuk.
- Bidang potong menyapu 1–1,2 dtk, separuh depan bergeser sejajar bidang potong lalu memudar, isi tetap di tempat lalu bekerja (poros berputar, piston naik-turun, fungsi dari t).
- Aliran merah mengalir terus; label muncul dengan garis penunjuk yang tumbuh dulu.
- Kamera orbit 6–10°/dtk; pindah adegan: semua garis ditarik mundur (`setDrawRange` terbalik 0,5 dtk) dan kertas bergeser.

**Jebakan**
- Bodi menulis kedalaman hanya lewat `rtD`: dengan `depthWrite:true` di `bodiM` bodi menutupi isinya.
- Ambang sudut `EdgesGeometry` < 15° pada silinder menggambar semua segmen jadi bidang putih: pakai 25–35°, silinder 24 segmen.
- Bodi terbuka (silinder `openEnded`, dinding setebal nol) terarsir seluruh sisi dalamnya; bodi selalu pejal atau bertebal dinding.

**Jangan**
- Menyalin gambar teknik, mesin bermerek, atau logo pabrik; mesin, angka, dan label buatan sendiri, angka contoh diberi "angka ilustrasi"; memakai bayangan, tekstur logam, atau warna di luar palet; semua benda adalah garis dan bidang biru.
