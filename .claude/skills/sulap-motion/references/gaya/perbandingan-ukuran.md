# Perbandingan ukuran

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 83. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/3d-explainer.html`.

Studio 3D tanpa sudut: lantai abu-biru muda yang melengkung menyatu ke dinding, dengan penggaris raksasa di lantai. Benda berjajar dari kecil ke besar (semut, kucing, manusia, bus, pohon, menara, gunung), tiap benda bulat-sudut berwarna datar dan berlabel pil "nama · tinggi". Kamera terus mundur dan naik dalam satu tarikan panjang tanpa potongan, sehingga benda sebelumnya mengecil jadi titik, dan manusia acuan berwajah setinggi 1,7 m selalu ikut di barisan sebagai pembanding. Tiap benda baru mendapat 1,6–2,5 dtk sorotan, takarir kata demi kata di pita bawah.

**Cocok untuk**: "seberapa besar…?", hewan terbesar dan terkecil, gedung dan gunung, planet dan bintang, skala sel sampai virus, ukuran produk.

**Starter dan setelan**
- `starter-explainer-3d`: `SHOTS` + `jalur()`, `kanvasTeks()`, label `tempel()`, dan `FONT`. Dari `3d-explainer.html` diambil `NoToneMapping`, `rtFull` + `DepthTexture` dengan pass blur tipis (`POST.dofKuat` ±.05), `kotakBulat()`, `bayang()`, `angka()`, dan takarir `potongTakarir()` + `overlay()`. Satu `DirectionalLight` berbayangan 2048 + `HemisphereLight` .55. Studio tanpa sudut cukup lantai luas + `scene.fog` sewarna latar (5,5–13 unit), sehingga lantai lebur ke dinding tanpa geometri lengkung.
- **9:16**: fov 46, jarak kamera 2,6 × tinggi benda sorotan, elevasi 8–12°, titik lihat y .24 × tinggi itu (kaki di y ±1160, di atas takarir), benda sorotan di x layar ±600 (yang lebih kecil di kirinya); takarir 72 px di y 1240–1480. 16:9: fov 34, jarak 3,3 × tinggi, titik lihat .45 × tinggi, benda di 62 % lebar.
- **Zona aman label**: `ZA={x0:70,x1:930,y0:150,y1:1240}` (16:9: 70, 1850, 60, 930). `tempelUpdate()` menjepit titik pil (jangkar bawah-tengah) ke sana: `x=cl(x,ZA.x0+w/2,ZA.x1-w/2)`, `y=cl(y,ZA.y0+h,ZA.y1)`, `w,h` = `el.offsetWidth/offsetHeight`.
- **Huruf**: Red Hat Display 800 (label nama, takarir, judul), DM Mono 500 (angka tinggi dan skala penggaris).
- **Palet wajib**: studio #D9E1E9, lantai #C3CEDA, kisi penggaris #7F90A6, manusia acuan #262B36, koral #E8735A, mustard #E2B23A, hijau #4FA37A, biru #4A7BD0. Label: pil putih, teks #262B36.

**Resep teknis**
- **Skala dunia, bukan jarak**: kamera tetap di jarak 3–9 unit, grup akar diskalakan `S(t)=1/exp(lerp(ln hᵢ, ln hᵢ₊₁, ease(u)))`. Presisi kedalaman, frustum bayangan, dan kabut jadi tetap, jadi gunung 8.000 m dan semut 5 mm tampil di satu adegan tanpa kedip.
- Benda yang tingginya di layar < 3 px disembunyikan (`visible=false`), supaya tidak berkedip dan tidak membebani; benda berulang (pohon, orang) memakai `InstancedMesh`. Benda dari `kotakBulat()` dan primitif dengan satu warna palet per benda + satu warna gelap turunan, tokoh hewan diberi mata; tanpa tekstur foto.
- Penggaris lantai berganti dekade: satu bidang tetap di luar `AKAR`, garis tiap 10ᵏ m memudar, tiap 10ᵏ⁺¹ m memanjang (k, f = bagian bulat dan pecahan `log10(1/S)`); angka DM Mono 30 px #4D5A6B dari 15 slot yang teksnya ditulis ulang hanya saat k berganti. Tiap frame `penggarisUpdate(S, AKAR.position.x)`:
```js
const PG={uS:{value:1},uX0:{value:0}},PZ=TEGAK?[-.4,-.12]:[.06,.3];   // z pita: 9:16 di belakang kaki (depan kaki sudah takarir)
const penggaris=new THREE.Mesh(new THREE.PlaneGeometry(80,PZ[1]-PZ[0]),new THREE.ShaderMaterial({uniforms:PG,transparent:true,depthWrite:false,extensions:{derivatives:true},
  vertexShader:'varying vec3 vW;varying vec2 vUv;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:`uniform float uS,uX0;varying vec3 vW;varying vec2 vUv;
  float tik(float m,float st,float p,float len){float d=abs(fract(m/st+.5)-.5)*st;return (1.-smoothstep(p,p*1.8,d))*step(1.-len,vUv.y);}
  void main(){float m=(vW.x-uX0)/uS,p=fwidth(m)*2.;if(m<-p)discard;float l=log(1./uS)/log(10.),k=floor(l),f=l-k,s=pow(10.,k);
    float a=max(max(tik(m,s,p,.35)*(1.-f),tik(m,s*10.,p,mix(.35,.7,f))),tik(m,s*100.,p,.7));a=max(a,step(.9,vUv.y));
    gl_FragColor=vec4(.498,.565,.651,a*(1.-smoothstep(5.5,13.,distance(vW,cameraPosition))));}`}));   // #7F90A6 apa adanya (ShaderMaterial tanpa C())
penggaris.rotation.x=-Math.PI/2;penggaris.position.set(0,.002,(PZ[0]+PZ[1])/2);scene.add(penggaris);
const satuan=m=>m>=1e3?angka(+(m/1e3).toPrecision(3))+' km':m>=1?angka(+m.toPrecision(3))+' m':m>=.01?angka(+(m*100).toPrecision(3))+' cm':angka(+(m*1e3).toPrecision(3))+' mm';
const ANGKA=[1,2,3,4,5,6,7,8,9].map(j=>({j,lv:0})).concat([1,2,3,4,5,6].map(j=>({j,lv:1})));   // tiap slot diberi A.el = div .angka di #hud
function penggarisUpdate(S,x0){PG.uS.value=S;PG.uX0.value=x0;const l=Math.log10(1/S),k=Math.floor(l),f=l-k;
  for(const A of ANGKA){const m=A.j*10**(k+A.lv);if(A.k!==k){A.el.textContent=satuan(m);A.k=k;}
    _v.set(x0+m*S,0,PZ[1]+.02).project(cam);const x=(_v.x*.5+.5)*W,y=(-_v.y*.5+.5)*H,w=A.el.offsetWidth,ok=x-w/2>=ZA.x0&&x+w/2<=ZA.x1&&y>=ZA.y0&&y+30<=ZA.y1;
    A.el.style.opacity=ok?(A.lv?1:cl(1-2*f)):0;A.el.style.transform=`translate(${x.toFixed(1)}px,${(y+6).toFixed(1)}px) translate(-50%,0)`;}}
```
- Label tinggi dari `angka()` + satuan (mm/cm/m/km) memakai `tempel()` di puncak benda; ukuran nyata bersumber, tulis di baris sumber.

**Gerak khas**
- Satu tarikan kamera mundur eksponensial yang berhenti sejenak (kunci `tahan:true`) di tiap benda baru.
- Benda baru muncul dari lantai (skala y 0 → 1 berpegas 0,5 dtk) tepat saat masuk bingkai; labelnya pop 0,2 dtk kemudian. Manusia acuan melambai kecil tiap kali benda baru berdiri; angka "×120" membandingkan dengan benda sebelumnya. Penutup: kamera mendekat kembali cepat ke manusia acuan (0,8 dtk) untuk berulang mulus.

**Jebakan**
- Kamera yang benar-benar mundur ribuan unit membuat bayangan dan kedalaman rusak; pakai skala dunia.
- Rasio antarbenda > 20× membuat benda sebelumnya lenyap sebelum terbaca: sisipkan benda perantara.
- Label banyak benda kecil saling tumpuk di kiri; tampilkan hanya label tiga benda terakhir.

**Jangan**
- Memakai model atau foto unduhan bermerek (mobil, gedung ikonik dengan logo); bentuk disederhanakan sendiri; menulis ukuran rekaan tanpa "data contoh", atau mencampur tinggi dan panjang tanpa menyebut mana yang dibandingkan.
