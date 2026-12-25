# Cerita kartun sejarah

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Kisah nyata yang diceritakan seperti kartun 3D bergaya lukisan: tokoh berkepala bola putih besar dengan garis tepi cokelat
tua, berbadan kacang berjas abu atau biru tua berdasi merah, berkaki dan berlengan lidi hitam, bertopi bowler atau fedora.
Wajahnya ekspresif: mata titik, alis tebal, pipi merah, kumis, kacamata, mulut yang membuka saat bicara, tawa lebar, mata bulat
saat kaget, dan tetes keringat biru saat cemas. Mereka bermain di set yang hangat dan kaya tekstur, seperti ruangan berkertas
dinding motif emas dengan tirai merah dan karpet bundar, pantai berpasir, dermaga kayu, atau kafe bertenda bergaris, semuanya
dengan butiran halus dan warna seperti pernis. Ceritanya dibawa properti: papan nama tempat, koran berjudul besar, balon pikiran,
cap, kunci, dan karung. Potongannya cepat (±1,7 dtk), lokasinya sering pindah, kamera selalu mendorong atau menggeser, dan
takarirnya satu kata kapital putih bergaris hitam di tengah bawah. Bedanya dari Kartun berkarakter (2D kanvas, rim light, bokeh)
dan Stickman (2D datar satu tokoh): di sini banyak tokoh di set 3D sungguhan yang dipotong per bidikan seperti video cerita.

Contoh lengkap: `assets/contoh/cerita-kartun-sejarah.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya (Pulau Run ditukar Manhattan sudah dipakai video Sulap Motion; mis. empat bibit sawit Bogor 1848 atau kenapa kopi dijuluki "java");
adegan contoh tidak boleh tersisa, termasuk `KS`, `FX`, `PULAU_Y`, `tarikTambang()`, properti, dan tekstur set (yang tetap: `tLangit`, `tKayu`, `tAnyaman`, `tBatik`).

**Cocok untuk**: kisah nyata sejarah yang lucu atau ironis (penipuan terkenal, perjanjian, penemuan tak disengaja, asal-usul
nama dan benda), biografi singkat tokoh yang sudah wafat (tokoh Nusantara berpeci atau berblangkon), "kenapa dulu…?", dan cerita banyak tokoh yang berpindah tempat.

**Starter dan setelan**
- `assets/starter-explainer-3d.html`. Alasan memilih Three.js, bukan kanvas 2D berlapis: acuannya render 3D bergaya kartun
  (bayangan jatuh, bola yang bershading lembut, kamera yang benar-benar masuk ke ruangan), jadi set dan tokoh 3D jauh lebih mirip
  dan satu tokoh bisa dipakai di semua bidikan dari sudut mana pun. Rig `SHOTS` diganti tabel `BIDIKAN` seperti contoh Roblox:
  tiap potongan punya set, kamera 16:9 dan 9:16 `[posisi awal, posisi akhir, bidik awal, bidik akhir, fov]` dalam koordinat
  lokal set, pusat bayangan, dan `f(t)` isi adegan.
- Render ke `rtFull` bermultisampel, lalu satu pass layar penuh: `c*=vec3(1.035,1,.9)` (pernis hangat), kejenuhan 1,12, kurva S
  22 %, butiran `.055` yang berganti tiap frame, vinyet `.5`. ACES, `toneMappingExposure=1.12`, `PCFSoftShadowMap` 2048, satu
  matahari hangat `#fff0d4` dari kiri-depan-atas yang ikut pusat bidikan (frustum ±6–15), `HemisphereLight(#fff4dc, #7a5a3e, .78)`.
- Empat set dalam satu dunia, tiap set satu grup bergeser 400 satuan (pantai, ruang perundingan, kota pelabuhan, kafe). Langit =
  bola kanvas bergradasi biru → krem dengan awan lunak yang mengikuti kamera (`toneMapped:false`, `fog:false`).
- Skala: tokoh 3,6 (topi sampai ±4,1), kaki 1,25, meja 1,5, pintu ±1,9 di rumah 5 satuan, papan nama 1,3–1,5 tinggi di tiang 2,2–4,6.
- **9:16**: tokoh yang berhadapan dirapatkan: ±2,5 → ±1,45 (tarik tambang), ±2,55 → ±1,85 (ruangan, meja `scale.x=.6`),
  ±1,35 → ±1,08 (serah kunci, `KS=.8`). Kamera per bidikan (16:9 → 9:16, jarak ke titik bidik): pembuka pantai fov 40 jarak ±13 →
  fov 52 jarak ±16, bidik x −0,3 supaya papan nama dan petani sama-sama di x 70–930; tarik tambang fov 36 jarak ±9 → fov 56 jarak
  ±11,2 (tinggi 3,2, bidik y 2,8); dua tokoh di ruangan fov 38 jarak ±10 → fov 56 jarak ±9,6 (tinggi 3,45, bidik y 2,7); dekat
  wajah fov 34 jarak ±5,4 → fov 48 jarak ±5,5; papan peta fov 40 jarak ±6,5 → fov 52 jarak ±8,1 (papan 2,9 lebar ≈ 75 % layar);
  serah kunci fov 40 jarak ±10,6 → fov 56 jarak ±9,8; tokoh + balon pikiran fov 36 jarak ±7,4 → fov 52 jarak ±7,6, bidik y 3,7 dan
  balon di atas kepala (y 5,65); kafe/koran fov 36 jarak ±6,5 → fov 50 jarak ±6,4, bidik y 2,4 (lebih rendah dari 16:9) supaya judul
  koran berada di atas takarir. Tokoh mengisi ±30–45 % tinggi layar; takarir di y 1306 (68 %) boleh menimpa badan, tidak wajah.
  Judul pembuka dipecah tiga baris mulai y 200.
- Huruf: takarir dan judul **Bangers** (96 px di 9:16, 84 px di 16:9; judul 104 / 88 px) putih bergaris hitam 5 px (16 bayangan
  teks) + bayangan jatuh; baris kedua judul kuning `#ffd23f`, judul miring −2°. Di dalam dunia: papan nama Bangers krem bergaris
  gelap di atas papan kayu, koran **Old Standard TT 700** (nama koran) + **Oswald 700** (judul hitam + sub-judul merah).
- Palet wajib: kepala `#fbf8f2`, garis tepi & lidi `#24150f`/`#2a1912`, jas abu `#8e939c`, jas biru tua `#1f2a4c`, kemeja tani
  `#3f8f86`, dasi `#c8202a`, topi & peci `#16151c`/`#2e2724`, blangkon `#5a2a1c` + kawung `#c4903f`, kumis `#6b4026`, pipi `rgba(238,112,124,.5)`, keringat `#8fd3f4`, mulut dalam
  `#6e1717` + lidah `#e0525a`; dinding motif `#edd08e` + `#c4903f`, parket `#a0602f #8c5127 #b06d3a #7f4621`, tirai `#b9161e`,
  karpet `#b8262b #284a95 #f0c34a`, kayu `#8a5530`, pasir `#e7cb90`, laut `#2f86b0`, daun `#3f7a34 #4f8a3c`, bata `#a8462f`,
  krem `#f3e6c6`, hijau kafe `#2f5b48`, tenda `#c8262c`/`#f3e6c8`, langit `#4f9ed8 → #8cc4e8 → #f4e4c4`, kuning judul `#ffd23f`.

**Resep teknis**
- **Tokoh** (`tokoh(o)`): akar `T` di telapak (`rotation.order='YXZ'` supaya condong ke belakang tetap lokal), grup badan `B`
  berporos di pinggul (y 1,2), kepala `K` di y 2,95 dunia. Badan = bola yang dilebarkan ke bawah (`f=1-.11y`, skala .56/.72/.46),
  peta kanvas jas dengan depan di u .25 (kanvas x 128): segitiga kemeja, dasi, garis kerah, dua kancing; kemeja tani + sarung kotak.
  Kepala = bola r .62 (z .92) dengan emisif putih .5; tanpa itu kepala jadi abu-krem di bawah ACES dan pernis hangat. Lengan = dua silinder lidi .55 + .5
  dengan siku, telapak bola kecil; kaki lidi 1,25 dengan sepatu elips gelap.
- **Garis tepi** = cangkang terbalik: anak mesh dengan geometri sama, `MeshBasicMaterial({color:#24150f, side:BackSide})`, skala
  1,04–1,05 (kepala, badan, topi, properti penting). Lingkungan tanpa garis tepi, kecuali papan, meja, dan rumah (1,01–1,03).
- **Wajah** = topeng: `SphereGeometry(.626, 36, 24, π/2−.95, 1.9, .55, 1.5)` di depan kepala, peta kanvas 420×350 transparan
  `polygonOffset`. Ekspresi = `[mata, alis, mulut]` (senyum, bicara, kaget, tawa, cemas, marah, licik + varian bicara), tiap
  kombinasi + kedip dibuat sekali dan disimpan di `WAJAH`. Kedip 0,12 dtk tiap 3,3 dtk (fase per tokoh); `bicara()` membuka mulut
  ±8 kali per detik dari `hash(floor(t*8))`. Kumis dan kacamata bagian dari kanvas wajah.
- Topi: bowler = kubah setengah bola r .5 + pita silinder + tepi silinder r .72 dengan torus melengkung, `roughness .28` supaya
  ada kilau; fedora = silinder meruncing + tepi lebar r .86 + pita cokelat; caping = kerucut terbuka anyaman r 1,02; peci = silinder
  r .49 → .55 × .33 di atas alis; blangkon = kubah bola r .645 (θ 0–1,2) batik kawung, condong −.14, + mondolan di belakang (z −.64).
- Keringat = tetes `LatheGeometry` biru bergaris tepi di sisi kepala yang turun berulang tiap 0,7 dtk.
- Set: semua tekstur kanvas dengan `bercak()` (noda lunak terang-gelap yang berulang mulus) + bintik halus, sehingga permukaan
  terasa dicat. Kertas dinding = motif ogee emas di petak 256; parket = anyaman papan; karpet = cincin merah-biru-kuning bertitik;
  tirai = bidang 32 segmen bergelombang `z=.12·sin(13x)` + tekstur lipatan; rumah tua = bentuk gable tangga diekstrusi bertekstur bata.
- Properti dipegang lewat posisi dunia telapak (`posTangan`) sesudah pose diatur: tali tambang direntang di antara dua pasang
  tangan (`rentang()`), karung bergantung di tengahnya, kunci berpindah tangan dengan lengkung, koran di depan dada.

```js
const HULL=new THREE.MeshBasicMaterial({color:C('#24150f'),side:THREE.BackSide});
function garis(m,k=1.05){const h=new THREE.Mesh(m.geometry,HULL);h.scale.setScalar(k);m.add(h);return m;}
const GMUKA=new THREE.SphereGeometry(.626,36,24,Math.PI/2-.95,1.9,.55,1.5);   // topeng wajah di depan kepala r .62
function eks(tk,nama,t){const kd=((t+tk.id*1.13)%3.3)<.12,key=tk.id+nama+(kd?'k':'');
  if(tk.ek!==key){tk.ek=key;const m=tk.muka.material,baru=!m.map;m.map=WAJAH[key]||(WAJAH[key]=texWajah(tk.o,nama,kd));if(baru)m.needsUpdate=true;}}
const bicara=(tk,t,dasar='senyum')=>eks(tk,hash(Math.floor(t*8)*1.7+tk.id*13.1)>.38?BUKA[dasar]:dasar,t);
```

**Gerak khas**: potongan keras tiap ±1,7 dtk dengan kamera yang selalu mendorong 15–25 % atau menggeser (`lerp(u, keluar(u), .45)`);
lokasi berganti minimal tiap dua potongan. Tokoh bernapas (badan naik-turun, kepala miring), bicara bergantian, berkedip; aksi
besar dilebih-lebihkan: tarik tambang (badan condong −0,2, tali bergoyang), gebrak meja (lengan turun + kamera bergetar), tertawa
(kepala menengadah, badan berguncang `sin(20t)`), kaget (mata bulat, topi terlonjak 0,32, keringat). Properti pop berpegas: cap di
papan (skala 2,2 → 1), balon pikiran (0 → 1), buah yang diangkat membesar sesaat. Latar ikut hidup: ombak tekstur bergeser, kapal
mengayun, burung mengepak, baling kincir berputar, uap kopi naik. Takarir berganti per kata dengan pop 14 %; judul pembuka dua warna
3,5 dtk pertama. Dengan VO, waktu tiap kata diambil dari "Waktu per kata" di `references/suara-elevenlabs.md`.

**Jebakan**
- Tokoh menghadap ke samping (ry ±π/2) kehilangan wajah karena topeng hanya ±54°: tokoh yang berhadapan diputar ±(π/2−.45)
  sampai ±.95 supaya tetap tiga perempat ke kamera.
- Badan dan meja atau karung saling tembus: badan tebal ±.46 dari pusat; taruh tokoh di belakang tepi meja, karung ≥ .7 di depan.
- `material.needsUpdate=true` di tiap ganti ekspresi menyusun ulang shader: cukup sekali saat peta pertama dipasang.
- Dinding ruangan setinggi 8 terlihat ujungnya di kamera 9:16 (fov 56): dinding 12, dan tirai/valance menutup pojok atas.
- Topi yang terlalu sempit ditembus kepala di pita: jari-jari pita ≥ .52 untuk kepala r .62.
- Benda yang dilempar atau diserahkan berangkat dari tangan di sisi sasaran (ke kanan layar `tangan[1]`, ke kiri `tangan[0]`,
  seperti kunci dari `posTangan(BELANDA,1)` ke `posTangan(INGGRIS,0)`); dari tangan seberang lintasannya memotong wajah.
- Tekstur papan dan koran digambar sebelum font termuat: semua kanvas digambar ulang sesudah `document.fonts.load`.

**Jangan** meniru watermark, tokoh, atau topik acuan (penipu Menara Eiffel); memakai tokoh yang masih hidup; menulis angka atau
klaim sejarah tanpa memastikan faktanya; menghilangkan garis tepi atau butiran (tanpa keduanya hasilnya jadi 3D plastik biasa);
memakai lebih dari satu kata takarir sekaligus kecuali dua kata pendek yang satu frasa; atau menahan satu bidikan lebih dari 3 dtk.
