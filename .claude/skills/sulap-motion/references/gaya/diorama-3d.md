# Diorama 3D

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Dunia miniatur bersegi tajam yang dilihat dari udara saat senja: pulau, gunung, kota, atau hutan dari poligon besar dengan `flatShading` dan warna per ketinggian (pasir, hijau, cokelat, puncak gelap), laut biru berfaset yang berkilau, siluet pegunungan ungu, dan langit gradasi ungu-magenta-jingga yang jenuh. Kabut jingga-merah menelan cakrawala sehingga dunia terasa seperti maket di atas meja. Cahaya datang dari pendar aditif: kawah, lava, lentera, cincin gelombang, bola api, bara. Kamera terbang di atas dunia itu (turun dari awan, meluncur rendah di atas laut, lalu naik) tanpa pernah berhenti. Berbeda dari Low-Poly 3D (ruang dalam yang kalem, bayangan halus, blur kedalaman, kotak judul kuning) dan 3D Cutaway (halaman siang mendung dengan tanah terpotong): di sini tidak ada blur, tidak ada kotak judul, warnanya jenuh, dan skalanya bentang alam.

Contoh lengkap: `assets/contoh/diorama-3d.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: gunung api dan bencana alam, pulau dan kepulauan, kota pelabuhan dan sejarah tempat, rute kapal atau perjalanan, peristiwa yang menyebar di peta (gelombang, suara, migrasi).

**Starter dan setelan**
- `assets/starter-explainer-3d.html`. Kanvas `antialias:false`; adegan dirender ke `WebGLMultisampleRenderTarget` 4 sampel lalu ke komposit. ACES exposure **1,08**, `PCFSoftShadowMap`, matahari `mapSize 2048`, `bias −.0006`, kotak bayangan diletakkan di bagian dunia yang sedang dilihat (`left/right/top/bottom` 20–150).
- `POST={vig:.34,grain:.026,flash:0}` dengan cabang mode 0 diganti komposit di bawah (vinyet lembut, flash hangat, butiran tambah 1 px). Tanpa blur kedalaman.
- Kamera fov 42 (9:16: 58), near .1, far 2500; jalur `mkPath` (Hermite dengan tangen sadar-waktu).
- Huruf: pil JetBrains Mono 700 34 px `#FFF3DA` di atas `rgba(12,6,26,.5)` bergaris `2px rgba(255,243,218,.2)`; takarir Rubik 800 **78 px**/1.12 (16:9: 72 px), `text-shadow:0 6px 0 rgba(10,4,24,.5),0 18px 44px rgba(10,4,24,.7)`, kata kunci `#FFD640`, masuk kata demi kata (waktunya dari "Waktu per kata" di `references/suara-elevenlabs.md`), naik 26 px + skala .85→1. Label tempat di dunia: pil kanvas JetBrains Mono 44 px `#FFF3DA` di `rgba(12,6,26,.62)` + garis penunjuk, tingginya `jarak·.0225`.
- **9:16** (`TEGAK`): jalur kamera sendiri yang lebih tinggi dan lebih menunduk, dari (−6, 34, 34) ke (−1, 23, 13), lihat (0, 0, −40) → (3, −2, −56). Lembah memanjang dari bawah ke atas, cakrawala di y ±400–500, dan langit + gunung menjadi latar pil (70, 150). Takarir di kotak `left/right 150` mulai y 1200. Baris paling panjang 780 px, jadi kalimat dipecah dua–tiga baris (`PAGES` sendiri) dan selesai sebelum y 1480. `PointsMaterial.size` diukur dari tinggi kanvas, bukan fov, jadi kalikan `tan(fov16:9/2)/tan(fov9:16/2)` (±.69) supaya titik air dan kunang-kunang tetap sama besar.
- Palet wajib: langit `#140a30 / #4b2a86 / #b8507a / #ee8a64` (variasi lebih hangat `#110726 / #42237a / #c8527a / #f59a5c`), kabut `C('#e8846a')` near 45–170 far 150–720, hemisfer `#9d86e0 / #2a1736` .62, matahari `#ffb27e` 1,7; laut `#1d4a70` (roughness .34, metalness .15), pantai dangkal `#2f8f9a`; tanah `#c9b27a #6f8a3e #3f7a3a #356a34 #6c5646`, puncak `#352a28`; kayu `#7a5a3c`, daun `#3f8a3a`, dinding `#c9a77a`, atap `#8a6a3c`, perahu `#7a3f2a`, layar `#f3e6c8`; siluet jauh `#3a2758`; awan `#f4c3c8`; pendar `#ff7a2e #ff6a1c #ffae42 #ffcf8a #fff1d6`; asap `#6a6070 #7b7182 #5a5263 #8a8090`.

**Resep teknis**
- **Satu fungsi material**: `M(hex) = MeshStandardMaterial({color:C(hex), flatShading:true, roughness:.9})`, dicache per warna. Semua benda (rumah, palem, perahu, batu, awan) dibangun dari primitif bersisi sedikit: kerucut 4–7 sisi, silinder 5–7 sisi, ikosahedron det 0–1, `ExtrudeGeometry` dari bentuk 4–5 titik.
- **Bentang alam = bidang bersegmen kasar** (±46×30) dengan tinggi dari fungsi (elips + gaussian + sinus) dan sedikit hash per verteks, lalu **warna verteks menurut ketinggian** (pasir < 1, rumput, hutan, tanah, batu). Gunung = `CylinderGeometry` terbuka 30 sisi 9 cincin yang jari-jarinya digoyang `sin(a·5)`, `sin(a·11)` + hash.
- **Laut berfaset**: `PlaneGeometry` 150×150 yang mengikuti kamera (dibulatkan ke grid supaya faset tidak "berenang"), tinggi = jumlah tiga sinus dari posisi dunia, `flatShading`; di shader: air dangkal turkis di sekitar pulau, cincin/gelombang sebagai `totalEmissiveRadiance`.
- **Langit** = bola `BackSide` dengan gradien 4 warna menurut `d.y` (0 → .08 → .3 → .75) + pendar matahari `pow(s,48)·.9 + pow(s,6)·.2`; tanpa tekstur.
- **Pendar aditif**: satu `glowTex` radial (1 → .55 → .12 → 0) untuk semua sprite (bola api, lentera, matahari, kilau kota), `Points` aditif untuk bara, `MeshBasicMaterial` untuk kawah dan lava (tak terkena cahaya), dan silinder terbuka aditif untuk cincin gelombang di udara.
- **Undakan dan air**: sawah/tangga/teras dibangun mengikuti kontur, bukan dengan mengkuantisasi grid (grid menghasilkan tangga bergerigi). Buat profil lereng `Hs(a,z)` yang selalu naik menurut jarak `a` dari dasar lembah, cari kontur tiap tingkat dengan bisection `aLev(L·step, z)`, lalu untuk tiap tingkat buat satu pita sepanjang lembah (segmen ±1 m → tepi melengkung yang bersegi) dengan penampang: dinding undakan → pematang setinggi .1 → turun → tapak datar sampai kontur tingkat berikutnya. Simpan `aLv` (tingkat) dan `aW` (1 hanya di tapak) per verteks. Air yang mengisi tapak = `emissive` emas jenuh linear `(1,.26,.035)→(1,.46,.1)` dicampur 20 % pantulan langit (`pow(skyc,2.2)` karena warna langit ditulis di ruang tampilan; arah pantul dipipihkan `R.y·.3`), dikali Fresnel `.4+.6·(1−cosθ)³`, untuk `aW·smoothstep(batas−.6,batas+.4,aLv)`; warna tapak di bawahnya digelapkan 85 %.
- **Gerak hidup**: asap = `InstancedMesh` ikosahedron yang umurnya `((t+hash·P)%P)/P` (naik, membesar, berputar), palem bergoyang, perahu mengikuti `waveY`, burung segitiga mengepak, awan bergeser.

```js
/* komposit (POST mode 0): vinyet lembut, flash hangat, butiran tambah 1 px yang berganti tiap frame */
void main(){vec3 a=texture2D(tD,vUv).rgb;vec2 q=(vUv-.5)*vec2(1.,1.2);a*=1.-uVig*dot(q,q);
  a=mix(a,vec3(1.,.95,.86),uFl);a+=(hh(floor(vUv*uRes)+fract(uFrame*.6180339)*97.3)-.5)*uGrain;gl_FragColor=vec4(a,1.);}
/* material bersegi bersama + warna per ketinggian */
const MC={},M=(hex,o)=>{const k=hex+(o?JSON.stringify(o):'');return MC[k]||(MC[k]=new THREE.MeshStandardMaterial(Object.assign({color:C(hex),flatShading:true,roughness:.9},o||{})));};
function bentang(w,d,sx,sz,hF,pita){const g=new THREE.PlaneGeometry(w,d,sx,sz);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[];
  for(let i=0;i<p.count;i++){const y=hF(p.getX(i),p.getZ(i))+(hash(i*3.7)-.5)*.14;p.setY(i,y);const c=C(pita.find(b=>y<b[0])[1]);col.push(c.r,c.g,c.b);}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();
  return new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95}));}
// pita pulau: [[1.05,'#c9b27a'],[1.7,'#6f8a3e'],[3,'#3f7a3a'],[4,'#356a34'],[1e9,'#6c5646']]
/* langit senja 4 warna */
'uniform vec3 top,mid,low,hor,sunD;uniform float sunK;varying vec3 vP;void main(){vec3 d=normalize(vP);float h=d.y;vec3 c=mix(hor,low,smoothstep(0.,.08,h));'+
'c=mix(c,mid,smoothstep(.08,.3,h));c=mix(c,top,smoothstep(.3,.75,h));float s=max(dot(d,sunD),0.);c+=vec3(1.,.74,.48)*(pow(s,48.)*.9+pow(s,6.)*.2)*sunK;gl_FragColor=vec4(c,1.);}'
/* laut berfaset: petak mengikuti kamera, gelombang = fungsi posisi dunia */
function updSea(t,cx,cz,Sz){const cs=Sz/SEG;cx=Math.round(cx/cs)*cs;cz=Math.round(cz/cs)*cs;
  for(let i=0;i<SP.count;i++){const x=cx+SB[i*3]*Sz,z=cz+SB[i*3+2]*Sz;SP.array[i*3]=x;SP.array[i*3+2]=z;
    SP.array[i*3+1]=.34*Math.sin(x*.17+t*1.25)+.27*Math.sin(z*.21-t*1.05)+.11*Math.sin((x+z)*.48+t*2.1);}SP.needsUpdate=true;}
/* asap low-poly: InstancedMesh(Icosahedron(1,1)), warna instans abu-ungu, umur periodik */
for(let i=0;i<NP;i++){const P=4.2+hash(i)*2.2,age=((t+hash(i+9)*P)%P)/P,sp=.75+hash(i+3)*.5;
  V.set((hash(i+5)-.5)*1.6+age*(5+hash(i+7)*4)+Math.sin(age*6+i)*.8, 7.2+age*age*22*sp+age*6, (hash(i+11)-.5)*2.2+Math.cos(age*5+i)*.7);
  const s=.45+age*2.6*(.7+.6*hash(i+13));E.set(i*.7+t*.25,i*1.3+t*.18,0);Q.setFromEuler(E);S.set(s,s*.86,s);M4.compose(V,Q,S);puff.setMatrixAt(i,M4);}
```

**Gerak khas**: kamera udara yang turun menembus awan, meluncur rendah di atas laut berkilau, lalu naik memperlihatkan dua tempat sekaligus; cincin cahaya mengembang dari satu titik ke titik lain; asap bersegi menggulung naik dengan bara; palem dan perahu ikut bergoyang saat gelombang lewat; label tempat muncul di atas pulau.

**Jebakan**
- Kabut ditulis `C('#e8846a')` (dikonversi linear) supaya cakrawala jingga-merah pekat; menulisnya apa adanya membuat cakrawala pucat dan dunia kehilangan kesan senja.
- `smoothShading` atau `roughness` rendah pada tanah langsung mengubahnya jadi gaya Low-Poly 3D yang kalem; faset harus terlihat.
- Petak laut yang tidak dibulatkan ke grid membuat faset berkedip saat kamera bergerak.
- Bayangan matahari 2048 di bentang 300 satuan bergerigi; pindahkan kotak bayangan ke bagian yang dilihat.
- Sprite pendar dengan `fog:true` hilang di kejauhan; pendar memakai `fog:false` kecuali yang memang harus tenggelam di kabut.

**Jangan** memakai blur kedalaman, kotak judul kuning bergaris hitam, huruf komik, atau ruang dalam rumah (itu ciri Low-Poly 3D); jangan memotong tanah jadi penampang (itu 3D Cutaway); jangan memakai warna kusam siang mendung.
