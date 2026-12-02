# 3D sinematik

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Render 3D yang meniru foto sungguhan dari kamera berlensa panjang: permukaan nyata dari dekat (regolit, pasir, batu, laut, baja) dengan tekstur prosedural dua skala, satu matahari rendah yang keras sehingga setiap butir dan batu melempar bayangan panjang hitam pekat, isi cahaya hampir nol, dan langit yang jadi bagian dunia (hitam berbintang di luar angkasa, gradasi senja di Bumi). Di atasnya butiran film halus yang berganti 24 kali per detik dan vinyet elips. Benda kecil bergerak menurut fisika nyata (debu dan butir terbang dalam parabola, jatuh, lalu diam). Kamera rendah dekat tanah lalu naik pelan, dan geraknya tidak pernah berhenti.

Contoh lengkap: `assets/contoh/3d-sinematik.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: antariksa, bencana alam, laut dan kapal, gurun, benda nyata dari dekat (jejak, batu, logam berkarat), sejarah yang butuh kesan dokumenter.

**Starter dan setelan**
- `assets/starter-explainer-3d.html`, render penuh 1080×1920 (9:16) atau 1920×1080 tanpa resolusi rendah. `antialias:true`, ACES, exposure 1,0, `PCFSoftShadowMap`.
- `POST={grain:.075,vig:.5,bawah:.32}` dengan cabang mode 0 diganti shader di bawah. Grain `.045–.08` tergantung adegan; makin gelap adegan, makin kecil.
- Luar angkasa: dua lapis render, lapis langit (`sky` + `skyCam` far 8000: bintang, planet, matahari) lalu lapis dunia (`cam` near .02, far 1500); lihat `renderFrame` di bawah. Di Bumi (contoh gurun) cukup satu lapis: bola langit shader `BackSide` yang ikut posisi kamera.
- Huruf: pil topik JetBrains Mono 700 34 px, `letter-spacing .1em`, `#EEF2F8` di atas `rgba(6,8,12,.55)` bergaris `2px rgba(235,240,250,.2)`, kiri-atas (70, 150). Takarir Rubik 800 **68 px**/1.13 putih, `text-shadow:0 5px 0 rgba(0,0,0,.45),0 14px 40px rgba(0,0,0,.8)`, satu kata kunci `#FFD640`, rata tengah di y 1292 (9:16), kata muncul satu-satu (0,16 dtk, naik 22 px, skala .88→1) pada waktu dari "Waktu per kata" di `references/suara-elevenlabs.md`.
- Palet wajib: matahari `#fff4e8` 3,3 (senja `#ffc28e`–`#ffb37c` 2,6–3,6), isi hemisfer `#33405a/#3c3a37` .5 di luar angkasa atau `#8a78b4/#9c7050` .4–.55 saat senja. Regolit `#8b8781`, batu `#7c7974`, pasir `#b99d82`–`#c9a07c`, logam emas `#c79a42` (metalness .85, roughness .42), abu logam `#8e939a`. Langit senja `skyB`: zenit `(.15,.16,.35)`, tengah `(.55,.38,.56)`, cakrawala `(.96,.57,.36)`; kabut senja `#e3a382` (gurun contoh: `#a8707c`, 35–640).
- **9:16** (`TEGAK`): kunci kamera sendiri, fov vertikal 50 → 44 (16:9: 38 → 32), kamera lebih dekat dan menghadap lurus ke subjek (x kamera ≈ x subjek). Hasilnya langit + bukit latar di y 0–500, puncak bukit ±700, subjek di tengah (x 250–870, y 700–1300), dan kaki lereng di bawah takarir. Takarir di kotak `left/right 70`, paling banyak dua baris ±780 px, selesai sebelum y 1450. Ukuran titik partikel sudah ikut fov (`uS = H/2/tan(fov/2)`), jadi tidak perlu diubah.

**Resep teknis**
- **Matahari rendah** 9–12° di atas cakrawala, menyamping 8–20° dari kamera, `DirectionalLight` satu-satunya pembuat bayangan: `mapSize 4096`, `bias -.0003`, `normalBias .0035` (permukaan bergelombang besar: `.02`). Kamera bayangan dipas ke kotak dunia di sekitar kamera dengan `fitShadow`, diganti kalau kamera pindah bagian. Bayangan di luar kotak dipanggang sekali ke atribut verteks `aSun` (pawai sinar ke arah matahari di grid medan + bola penghalang batu besar), lalu shader memakai `mix(1.,vSun,smoothstep(8.,11.,length(vWP.xz)))`.
- **Medan** = satu `BufferGeometry` grid kerucut-pandang: `x = u·w(z)` dengan spasi `axisF` rapat di subjek (1,6 mm–2 cm) dan makin jarang ke cakrawala, sehingga 250–400 ribu verteks cukup untuk subjek tajam sampai 500 m. Cakrawala dilengkungkan `y -= x²/(2·35)`. Subjek (jejak, kawah, retakan) dicetak ke verteks lewat SDF.
- **Tekstur dua skala**: peta tinggi prosedural berulang (`teksturMedan`: fbm + ribuan bongkah/kawah mikro, atau riak gergaji untuk pasir) → normal map + albedo. Di shader, keduanya dibaca dua kali, `vUv` dan `vUv*.131+vec2(.37,.71)`, supaya pola tidak terlihat berulang.
- **Debu kering (regolit, pasir halus)**: buang GGX specular dan campur Lambert dengan Lommel-Seeliger `mix(NL, NL/(NL+NV+.05), .55)`; tambahkan butir kaca berkilau (8 % sel `vWP.xz*420` dengan normal acak, `pow(NH,300)×70`, hanya < 3,6 m dari kamera) yang berkelip saat kamera bergerak.
- **Batu**: ikosahedron det 3–4 digeser `fbm3`, dipangkas 7 bidang acak (patahan), y×.9, warna verteks lebih terang di muka atas, pakai normal map yang sama ×1.1 → 4 bentuk `InstancedMesh`.
- **Partikel berfisika** dihitung tertutup dari `t`: `p = o + v·τ − ½·g·τ²` sampai menyentuh tanah (`tl = (vy+√(vy²+2g·Δy))/g`), lalu pudar 0,22 dtk. Hampa = parabola murni (g Bulan 1,62); di udara pakai g efektif lebih kecil untuk butir halus atau loncatan saltasi `y = 4h·u(1−u)`. Titik bulat `gl_PointSize = ukuran·(H/2/tan(fov/2))/(−mv.z)`, minimal 1,7 px, plus garis gerak 18 ms beralfa .42.
- **Kamera** `hermiteKF(K,t)`: kunci `[t, px,py,pz, lx,ly,lz, fov]`, garis singgung dari kunci tetangga → kamera mengalir tanpa berhenti di kunci. Mulai rendah (14–30 cm dari tanah, fov 34–40°), naik + menunduk + melebar ke 50–60°. Guncang benturan `.0028·e^(−6τ)·sin(67t)`.

```js
/* POST mode 0: butiran overlay 24 fps (1 px, petak 256 bergeser) + vinyet elips 130%×80% di (50%,45%) + gelap 38% bawah */
void main(){vec3 c=texture2D(tD,vUv).rgb;
  float g=floor(uT*24.);vec2 px=floor(vUv*uRes)+vec2(mod(g*37.,64.),mod(g*61.,64.));
  float n=h21(floor(mod(px,256.)));vec3 ov=mix(2.*c*n,1.-2.*(1.-c)*(1.-n),step(.5,c));c=mix(c,ov,uGrain);
  vec2 d=(vUv-vec2(.5,.55))/vec2(1.3,.8);c*=1.-uVig*clamp((length(d)-.58)/.42,0.,1.);
  c*=1.-uBawah*clamp((.38-vUv.y)/.38,0.,1.);gl_FragColor=vec4(c,1.);}
/* dua lapis: langit dulu, lalu dunia. depth mask WAJIB dinyalakan lagi sebelum clearDepth (lapis aditif mematikannya) */
renderer.autoClear=false;
function renderFrame(t){postU.uT.value=t;renderer.setRenderTarget(rtFull);renderer.clear();renderer.render(sky,skyCam);
  renderer.state.buffers.depth.setMask(true);renderer.clearDepth();renderer.render(scene,cam);
  postU.tD.value=rtFull.texture;renderer.setRenderTarget(null);renderer.render(postScene,postCam);}
/* kotak bayangan dipas ke dunia di sekitar kamera */
function fitShadow(L,mn,mx){const m=new THREE.Matrix4().lookAt(L.position,new THREE.Vector3(),L.shadow.camera.up);m.setPosition(L.position);
  const inv=m.clone().invert();let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;
  for(let i=0;i<8;i++){const v=new THREE.Vector3(i&1?mx[0]:mn[0],i&2?mx[1]:mn[1],i&4?mx[2]:mn[2]).applyMatrix4(inv);
    x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y);z0=Math.min(z0,v.z);z1=Math.max(z1,v.z);}
  const c=L.shadow.camera;c.left=x0;c.right=x1;c.bottom=y0;c.top=y1;c.near=Math.max(.05,-z1-8);c.far=-z0+2;c.updateProjectionMatrix();}
/* material medan: albedo + normal dua skala, debu kering (Lommel-Seeliger), butir berkilau, bayangan jauh dipanggang */
mat.onBeforeCompile=sh=>{sh.uniforms.uLS={value:.55};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float aSun;varying float vSun;varying vec3 vWP;')
    .replace('#include <begin_vertex>','#include <begin_vertex>\nvSun=aSun;vWP=(modelMatrix*vec4(transformed,1.)).xyz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uLS;varying float vSun;varying vec3 vWP;\nfloat h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}')
    .replace('#include <map_fragment>','vec4 texelColor=texture2D(map,vUv);vec4 tc2=texture2D(map,vUv*.131+vec2(.37,.71));diffuseColor.rgb*=texelColor.rgb*(.7+.3*tc2.rgb)*1.2;')
    .replace('#include <normal_fragment_maps>','vec3 mapN=texture2D(normalMap,vUv).xyz*2.-1.;vec3 mapN2=texture2D(normalMap,vUv*.131+vec2(.37,.71)).xyz*2.-1.;'+
      'mapN=normalize(vec3((mapN.xy+mapN2.xy*.38)*normalScale,mapN.z));normal=perturbNormal2Arb(-vViewPosition,normal,mapN,faceDirection);')
    .replace('#include <lights_physical_pars_fragment>',THREE.ShaderChunk.lights_physical_pars_fragment
      .replace('reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);','')
      .replace('reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );',
        'float bsun=mix(1.,vSun,smoothstep(8.,11.,length(vWP.xz)));float dNV=saturate(dot(geometry.normal,geometry.viewDir));'+
        'float dif=mix(dotNL,dotNL/(dotNL+dNV+.05),uLS)*bsun;reflectedLight.directDiffuse+=dif*directLight.color*PI*BRDF_Diffuse_Lambert(material.diffuseColor);'+
        'vec2 gq=vWP.xz*420.;vec2 gc=floor(gq);if(h21(gc)>.92){float a1=h21(gc+7.13)*6.2832,t1=.2+h21(gc+3.71)*1.25;'+
        'vec3 gn=normalize((viewMatrix*vec4(sin(t1)*cos(a1),cos(t1),sin(t1)*sin(a1),0.)).xyz);vec3 hv=normalize(directLight.direction+geometry.viewDir);'+
        'reflectedLight.directSpecular+=directLight.color*pow(saturate(dot(gn,hv)),300.)*smoothstep(.5,.1,length(fract(gq)-.5))*smoothstep(3.6,1.,distance(vWP,cameraPosition))*70.*bsun;}'));};
```

**Gerak khas**: kamera merayap rendah di atas permukaan lalu naik memperlihatkan bentang (crane + menunduk + fov melebar); benturan kecil yang memercikkan debu dalam lengkung parabola lalu jatuh tanpa mengepul; butir berkilau berkelip saat kamera bergeser; awan planet berputar; waktu dipercepat dengan matahari melintas dan bayangan berputar sebagai momen besar.

**Jebakan**
- Shadow map 4096 yang meliputi seluruh dunia membuat bayangan dekat kabur dan bergerigi; pas kotaknya ke sekitar kamera dan panggang bayangan jauh.
- Bintang/lapis aditif mematikan `depthWrite`; tanpa `state.buffers.depth.setMask(true)` sebelum `clearDepth()`, dunia tergambar di belakang langit.
- Normal map satu skala terlihat berulang seperti ubin dari kamera rendah; selalu dua skala.
- Lambert murni membuat regolit/pasir gelap di sudut rendah dan GGX membuatnya tampak plastik.
- Ukuran takarir efektif acuan 68 px (bukan 76): 76 px terasa terlalu besar di atas adegan sehalus ini.
- Grid medan seragam menghabiskan jutaan verteks; kerucut-pandang `axisF` menjaga render di bawah 1 dtk/frame.
- Muat halaman ±20 dtk (membangun tekstur 1024², medan ±300 ribu verteks, dan bake); itu normal, bukan macet.
- Tekstur riak yang sama di skala kedua membuat garis raksasa di lereng; untuk pasir, skala kedua memakai tekstur gelombang lembut tanpa arah, dan riak diredam di lereng curam (`smoothstep(.88,.97,normalW.y)`).
- Ribuan butir kecil yang tersebar merata terbaca seperti salju; semburan partikel dikumpulkan di beberapa titik saja.

**Jangan** memakai warna jenuh, lampu isi yang kuat, outline, bloom besar, atau tekstur gambar dari luar; jangan menghentikan kamera di kunci; jangan memakai logo atau desain wahana bermerek.
