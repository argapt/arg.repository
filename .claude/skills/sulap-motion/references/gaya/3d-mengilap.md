# 3D mengilap

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Render produk mewah di ruang gelap biru: benda krom, emas, atau kaca yang memantulkan kotak-kotak cahaya studio dengan tajam, berdiri di atas lantai batu hitam bermarmer yang memantulkannya seperti cermin. Satu sumber cahaya di dalam atau di dekat subjek menyala putih-biru menyilaukan, lengkap dengan flare silang empat dan garis anamorfik horizontal yang melintasi layar. Lampu tepi ungu menggambar siluet, latar nebula atau studio gelap berbintang, debu bercahaya melayang, dan bokeh besar di dekat lensa. Kamera mengorbit pelan sambil turun; momennya berupa benturan yang memercikkan cahaya di lantai.

Contoh lengkap: `assets/contoh/3d-mengilap.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: fisika ekstrem, benda kecil yang istimewa, teknologi dan produk, logam mulia, sains yang terasa "premium", sejarah benda (koin, perhiasan, prasasti emas).

**Starter dan setelan**
- `assets/starter-explainer-3d.html`, render penuh 1080×1920 (9:16) atau 1920×1080, ACES exposure **1,05**, `PCFShadowMap` dengan `shadowMap.autoUpdate=false` dan `needsUpdate=true` sekali per frame (sebelum pass pantulan).
- `POST={grain:.085,vig:.6,flash:0}` dengan cabang mode 0 diganti shader di bawah (vinyet biru-hitam, butiran 12 fps, flash layar).
- Kabut `Fog(C('#05071a'), 9, 30)` (lantai luas: 22–76), latar panggung `#04050d`, kamera fov 44 di 9:16, 34 di 16:9 (`U.k` dihitung dari fov ini).
- Huruf: pil JetBrains Mono 700 34 px `#EAF2FF` di atas `rgba(6,8,24,.5)` bergaris `2px rgba(214,232,255,.22)`; takarir Rubik 800 **78 px**/1.12 (16:9: 72 px), `text-shadow:0 6px 0 rgba(3,5,18,.55),0 18px 44px rgba(3,5,18,.78)`, kata kunci `#FFD640`, kata masuk 0,18 dtk (naik 24 px, skala .86→1). Label ukur JetBrains Mono 34 px `#F4F8FF`.
- **9:16** (`TEGAK`, kelas `.tegak` di `#stage`): pil di (70, 150); takarir rata tengah di kolom x 70–930 (`left:70px;right:150px`),
  blok tumbuh ke atas dari y 1490 (`#sub{bottom:430px}`, `.pg{bottom:0}`), baris ≤ 860 px (baris 16:9 "Superkonduktor didinginkan"
  dipecah dua). `reflRT` = `W/2×H/2`. Subjek di sepertiga tengah: magnet y ±500–630, cawan y ±840–910 dan selebar ≤ 780 px (x 150–930),
  pantulannya tepat di bawah, takarir di atas lantai gelap.
- Palet wajib: krom `#e7ecf3` (metalness 1, roughness .08–.09, `envMapIntensity` 1,35–1,4); lantai marmer `(.006,.007,.011)→(.018,.02,.03)` + urat `(.10,.11,.13)`; cahaya subjek inti putih, tengah `#8ec2ff`, lebar `#4d74ff`, flare `#d2e7ff`, garis `#a9d4ff`; lampu `hemi #3a4a8a/#06070d .3`, kunci `#dfe8ff .7` dari (5,9,4) berbayang 2048, tepi `#c58bff .75` dari (−6,3,−7), titik `#a6cfff` 4 di subjek; partikel `#ffffff #a8d0ff #cfe0ff #8fa8ff`, bokeh `#c4d6ff #e2d2ff`; nebula ungu `(.075,.035,.17)`, biru `(.02,.07,.17)`, merah muda `(.16,.04,.11)`.

**Resep teknis**
- **Lingkungan = kotak cahaya studio** (`bx()`), dibakar sekali ke PMREM. Langit hampir hitam, garis cakrawala biru, lalu lima panel: putih ×8 di atas-kanan, strip belakang ×4, strip magenta ×3,2 kiri, strip sian ×3 kanan, strip depan tipis ×1,6. Kalau latar harus terlihat (studio, bukan angkasa), pakai fungsi yang sama dengan panel ×.03, tepi ×4 lebih lembut, dan garis cakrawala ×.45, supaya yang dipantulkan cocok dengan yang terlihat tanpa pita terang di latar.
- **Lantai cermin**: `MeshStandardMaterial` roughness .1 + shader marmer `stone()` di `map_fragment`, specular langsung ×.3, lalu pantulan planar ditambahkan tepat sebelum `tonemapping_fragment`: 5 sampel (`.36` + 4×`.16`) digeser normal `nW.xz*.05`, dikali `.32+.68·Fresnel⁵`. Pass pantulan setengah resolusi dengan kamera cermin + bidang potong miring; sembunyikan lantai dan bokeh, ukuran titik ×.5.
- **Benda bercahaya** = shader HDR `mix(vec3(.3,.6,2.2), vec3(4,4.4,5), pow(fresnel,.55))` (nilai > 1 jadi putih menyilaukan setelah ACES) + 5 sprite aditif: glow inti .95, glow tengah 2,4, glow lebar 7, flare silang 3,4 (berputar `t·.35`), streak anamorfik 6,5×.42. Skala sprite dikali `clamp(jarak/2.2,.16,1)` supaya tidak menelan layar saat kamera dekat.
- **Benda krom**: geometri halus (permukaan parametris, `LatheGeometry`, atau kubus bersudut bulat dengan verteks didorong ke bola sudut), `computeVertexNormals`, tanpa `flatShading`.
- **Partikel aditif ukuran dunia**: `gl_PointSize = aS·uK/−z` dengan `uK = H/2/tan(fov/2)`; orbit (kecepatan `∝ r^−1.5`), percikan benturan (`r = r0 + v(1−e^{−3.2q})/3.2`), debu ruang naik pelan, 22 bokeh dekat lensa (cakram bertepi terang, alfa .025–.06).
- **Kamera**: orbit `φ = .62 − .1·t`, jari-jari 5,6 → 4,6, tinggi 2,3 → 1,15, sasaran y .62 → .42 (16:9); di 9:16 (`ORB`) jari-jari 8,6 → 7,4, tinggi 3 → 1,5, sasaran y −.1 → −.3 (di bawah cawan, supaya subjek naik di atas takarir). Langit ikut berputar `.85·Δφ`. Guncang benturan `.05·e^(−3τ)`.
- **Momen benturan**: flash layar (screen) `.55·e^(−9τ)`, `PointLight` 5·e^(−7τ), cincin cahaya menjalar di lantai (emissive `exp(−rx²/.004)` dengan `r = 8.5τ`), panas biru di lantai, percikan, sprite flash yang membesar.

```js
/* POST mode 0: vinyet 118%×76% di (50%,47%) ke biru-hitam, flash layar (screen), butiran overlay 12 fps petak 192 */
void main(){vec3 c=texture2D(tD,vUv).rgb;
  vec2 d=(vUv-vec2(.5,.53))/vec2(1.18,.76);c=mix(c,vec3(1.,2.,9.)/255.,uVig*clamp((length(d)-.54)/.46,0.,1.));
  vec2 fd=(vUv-.5)/vec2(.75,.48);vec3 fc=mix(vec3(.86,.93,1.),vec3(.47,.67,1.)*.45,smoothstep(0.,.45,length(fd)));
  fc*=1.-smoothstep(.45,.82,length(fd));c=1.-(1.-c)*(1.-fc*uFl);
  float g=floor(uT*12.);vec2 px=floor(vUv*uRes)+vec2(mod(g*37.,48.),mod(g*61.,48.));
  float n=h21(floor(mod(px,192.)));c=mix(c,mix(2.*c*n,1.-2.*(1.-c)*(1.-n),step(.5,c)),uGrain);gl_FragColor=vec4(c,1.);}
/* kotak cahaya studio: PMREM studio(d,1.,1.,1.); latar yang terlihat studio(d,.03,4.,.45)*.75 */
float bx(vec3 d,vec3 c,vec2 hs,float sf){c=normalize(c);float k=dot(d,c);if(k<=0.)return 0.;vec3 u=normalize(cross(c,vec3(0.,1.,0.)));vec3 v=cross(u,c);vec3 p=d/k-c;
  return (1.-smoothstep(hs.x-sf,hs.x+sf,abs(dot(p,u))))*(1.-smoothstep(hs.y-sf,hs.y+sf,abs(dot(p,v))));}
vec3 studio(vec3 d,float lb,float sf,float hz){float h=d.y;vec3 c=mix(vec3(.006,.007,.016),vec3(.03,.036,.08),smoothstep(-.5,0.,h));c=mix(c,vec3(.01,.012,.03),smoothstep(0.,.6,h));
  c+=vec3(.3,.42,.8)*exp(-h*h/.0012)*.55*hz;
  c+=lb*(vec3(1.,1.,1.05)*8.*bx(d,vec3(.55,.8,.35),vec2(.6,.16),.05*sf)+vec3(.8,.88,1.)*4.*bx(d,vec3(-.55,.6,-.6),vec2(1.,.05),.025*sf)
    +vec3(1.,.38,.8)*3.2*bx(d,vec3(-.9,.2,-.15),vec2(.1,.55),.05*sf)+vec3(.35,.8,1.)*3.*bx(d,vec3(.85,.25,-.5),vec2(.07,.5),.04*sf)
    +vec3(.6,.75,1.)*1.6*bx(d,vec3(.1,.32,1.),vec2(.8,.03),.02*sf));return c;}
/* pantulan planar di lantai: tempel sebelum #include <tonemapping_fragment> (reflRT berenkode sRGB) */
{vec3 nW2=inverseTransformDirection(normal,viewMatrix);float tp=smoothstep(.5,.9,vON.y);
 vec4 rp=uTexM*vec4(vWP,1.);vec2 ruv=rp.xy/rp.w+nW2.xz*.05;vec2 px=vec2(.0021,.0012);
 vec3 rc=sRGBToLinear(texture2D(tRefl,ruv)*.36+(texture2D(tRefl,ruv+px)+texture2D(tRefl,ruv-px)+texture2D(tRefl,ruv+vec2(px.x,-px.y))+texture2D(tRefl,ruv+vec2(-px.x,px.y)))*.16).rgb;
 float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),5.);gl_FragColor.rgb+=rc*(.32+.68*fr)*tp;}
```
```js
/* kamera cermin dengan bidang potong miring (oblique near plane): panggil sebelum pass pantulan */
function mirror(){cam.updateMatrixWorld();_cw.setFromMatrixPosition(cam.matrixWorld);_vw.subVectors(_o,_cw).reflect(_n).negate().add(_o);_rot.extractRotation(cam.matrixWorld);
  _lk.set(0,0,-1).applyMatrix4(_rot).add(_cw);_tg.subVectors(_o,_lk).reflect(_n).negate().add(_o);
  mirrorCam.position.copy(_vw);mirrorCam.up.set(0,1,0).applyMatrix4(_rot).reflect(_n);mirrorCam.lookAt(_tg);mirrorCam.far=cam.far;mirrorCam.updateMatrixWorld();
  mirrorCam.projectionMatrix.copy(cam.projectionMatrix);
  FU.uTexM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mirrorCam.projectionMatrix).multiply(mirrorCam.matrixWorldInverse);
  _pl.setFromNormalAndCoplanarPoint(_n,_o).applyMatrix4(mirrorCam.matrixWorldInverse);_cp.set(_pl.normal.x,_pl.normal.y,_pl.normal.z,_pl.constant);
  const e=mirrorCam.projectionMatrix.elements;_qq.set((Math.sign(_cp.x)+e[8])/e[0],(Math.sign(_cp.y)+e[9])/e[5],-1,(1+e[10])/e[14]);
  _cp.multiplyScalar(2/_cp.dot(_qq));e[2]=_cp.x;e[6]=_cp.y;e[10]=_cp.z+1-.003;e[14]=_cp.w;}
```

**Gerak khas**: orbit pelan + crane turun ke subjek; subjek melayang bergoyang lalu diletakkan atau jatuh, benturan memercikkan cahaya dan cincin yang menjalar di lantai; flare berputar, streak berdenyut, partikel mengorbit, debu dan bokeh melayang naik, berkas cahaya (mercusuar) yang menyapu.

**Jebakan**
- Krom tanpa kotak cahaya di env map terlihat abu-abu datar; yang membuat mengilap adalah panel terang yang dipantulkan, bukan lampu biasa.
- `PMREMGenerator.fromScene` r128 memotret dengan kamera kubus `far` 100: bola lingkungan (boleh `ShaderMaterial`) harus berjari-jari < 100 (contoh: 50); bola 500 membuat env map hitam tanpa galat.
- Pantulan planar tanpa bidang potong miring memantulkan benda di bawah lantai; tanpa menyembunyikan lantai, lantai memantulkan dirinya sendiri.
- Sprite pendar berukuran tetap menutup layar saat kamera mendekat; skala dengan jarak.
- Tekstur kanvas sprite tidak di-encoding sRGB; warnanya diberi lewat `color` material.
- Uap atau asap putih jangan aditif (jadi lampu); pakai `NormalBlending` alfa rendah.

**Jangan** memakai lantai polos tanpa pantulan, latar abu-abu terang, atau `flatShading` pada benda logam; jangan memakai logo atau bentuk produk bermerek.
