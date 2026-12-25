# 3D explainer

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Explainer "bongkar isi benda" dengan dunia 3D kartun lembut: bengkel hangat (dinding krem, panel kayu bawah, lantai
krem-tan, rak kaleng warna-warni, drum dan ban biru, lampu gantung), tokoh balok membulat bertopi pet, dan satu benda
yang bodinya berubah jadi **abu tembus pandang** sehingga isinya terlihat pejal berwarna (piston kuning, kumparan
tembaga, poros logam). Di atasnya ada grafis berita yang rapi: label mono "// …", judul gelap dengan kata kunci miring
di kotak kuning, takarir di bar gelap membulat yang menyorot kata aktif dengan kotak kuning, pil "ILUSTRASI", dan kartu
data putih bermeteran busur kuning. Bedanya dengan Low-Poly 3D: tidak ada senja redup atau bidang bersegi; bahannya
matte rata kartun, cahayanya siang hangat, dan inti gayanya adalah tembus pandang + kartu data.

Contoh lengkap: `assets/contoh/3d-explainer.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: cara kerja mesin dan alat (motor, kipas, kulkas, pompa), meluruskan mitos teknis, "apa isi di dalam…",
otomotif, elektronik, servis, dan perbandingan angka spesifikasi.

**Starter dan setelan**
- `starter-explainer-3d.html`, `renderer.toneMapping = THREE.NoToneMapping`, render ke `rtFull` lalu pass layar penuh
  dengan blur kedalaman tipis dan **vinyet hangat** (bukan vinyet gelap):
  `POST={grain:0, vig:0→.3 saat x-ray, dofKuat:.05→.15, dofR:18}`.
- Huruf: **Noto Sans** 800 (judul, takarir), 800 miring (kata kunci judul), **Noto Sans Mono** 700 (label "// …",
  pil ILUSTRASI, label kartu). 16:9: label 34 px, judul 76 px, takarir 54 px, angka kartu 56 px.
- **9:16** (`TEGAK`): label (70, 150) 34 px; judul 100 px dari y 194, lebar 860, paling banyak dua baris dengan kata kunci
  tidak dipecah (`.sorot{white-space:nowrap}`): `pasJudul()` mengukur judul sesudah font siap dan mengecilkannya 4 px per
  langkah sampai 88 px (batas judul "Panggung 9:16" di `explainer.md`); judul yang masih lebih dari dua baris dipendekkan.
  Takarir 58 px selebar 860 dengan `bottom:420px` dan `word-spacing:.15em`, potongan ≤ 36 huruf (paling banyak dua baris,
  dasar di y 1500); kartu selebar 860 dengan `bottom:620px` tepat di atasnya (label 34, angka 60, isi 44, sumber 30 px;
  meteran 220×176 dengan `viewBox 0 0 200 160` dan angka skala 28); pil ILUSTRASI 34 px 16 px di atas kartu (`letakPil()`,
  berapa pun tinggi kartunya). Kamera lebar fov 42 dari z 6,2, lalu dorong ke fov 48 di (1,5, 1,88, 1,6) dengan titik lihat
  y 1,15, sehingga benda yang dibongkar mengisi pita y ±430–950 di antara judul dan pil. Benda yang tergantung tinggi
  (lampu) digeser ke tepi supaya tidak berada di belakang judul.
- Palet wajib: dinding `#d8c39a`, panel kayu `#a2723f` (garis `#9a6b3b`), lis `#6e4c2e`, lantai `#e7c792`, rak/meja
  `#6a4528`/`#8a5d36`, kaleng `#d9a11c #c63a28 #2f62a0 #3a8048`, drum `#2a4a78`, ban `#2f5a85`, kulit `#c48656`,
  topi `#d0352a`, kaus `#3a8a4a`, celana `#34466f`, motor `#262426`, krom `#cfcfca`, piston `#e6be3e`,
  hantu `#8a857e`, bar `#2b221c`, kata nanti `#93897f`, sorot `#f2c744`, kartu `#fefefb`, teks `#2b2620`.
  Hasil di layar acuan: dinding `#b3a07d`, panel `#946a40`, lantai `#debe8b`, bar `#2b221c`.

**Resep teknis**
- Cahaya: `HemisphereLight('#fff1dc','#9a7650',.5)` + `DirectionalLight('#ffe9cc',.62)` berbayang PCFSoft 2048
  `radius 4` + `PointLight('#ffd9a0',.55,7)` di lampu gantung (bohlam `MeshBasicMaterial`), lingkungan PMREM gradasi hangat:
  `pmrem.fromEquirectangular()` dari tekstur kanvas 256×128 bergradasi `#fff6e6 → #e8d4b0 → #8a6a48`
  (`mapping = EquirectangularReflectionMapping`). `fromScene` di r128 memotret dengan kamera kubus `far` 100 dan tidak
  ikut memotret tekstur `scene.background`: bola lingkungannya harus berjari-jari < 100, kalau tidak hasilnya hitam tanpa galat.
- Semua bentuk dari `kotak()` (`kotakBulat()` bersudut membulat), `tabung()`, bola, dan `batang(a,b,r,mat)` (silinder dari
  titik ke titik); bahan `mm()` = `MeshStandardMaterial` roughness .85, `envMapIntensity` .35. Tanpa tekstur kecuali panel
  kayu bergaris. Semua fungsi ini, termasuk pass blur kedalaman (`DepthTexture` + 24 sampel spiral, `POST.dofKuat/dofR/fokus`),
  ada di contoh.
- **X-ray**: bahan bodi dibuat lewat `mb()` (transparan sejak awal) dan dikumpulkan; isi memakai bahan biasa.
```js
const BODI=[],HANTU=C('#8a857e');
function mb(w,o={}){const m=mm(w,o);m.transparent=true;m.userData={asli:new THREE.Color(C(w))};BODI.push(m);return m;}
function xray(k){RIM.value=k;BODI.forEach(m=>{m.opacity=lerp(1,m.userData.hantu||.3,k);   // sirip silinder .42, tutup .2
  m.color.copy(m.userData.asli).lerp(HANTU,k*.7);m.depthWrite=k<.35;});}            // tanpa tulis kedalaman → isi tampak
// pass layar penuh: vinyet menghangat, bukan menggelap
c=mix(c,c*vec3(1.1,.78,.5),uVig*smoothstep(.06,.42,dot(v,v)));
```
- Bodi hantu yang menyatu dengan dinding krem diberi tepi Fresnel tipis di `mb()` lewat `onBeforeCompile`:
  `alpha += k·(1−|n·v|)²·.55` dan warna tepi dicampur krem `#f7f2e6` sebanyak `k·(1−|n·v|)²·.35`, dengan `k` = nilai
  x-ray (uniform bersama `RIM`, diisi `xray(k)`).
- Isi bergerak dari satu sudut: kruk berputar, piston = `cx+√(L²−(ay−cy)²)` di sumbu silinder, stang piston = `batang`
  antara pena kruk dan piston (fungsi murni dari `t`). Kipas: rotor + baling-baling berputar, kumparan = 8 torus tembaga.
- Tokoh: kaki tabung, celana dan badan `kotakBulat` membulat, garis putih di bahu, kepala balok membulat, mata titik,
  jenggot balok, topi setengah bola + pet; lengan bahu–siku–tangan; mulut membuka saat bicara. Sumbu tokoh: menghadap
  +x, lengan s=−1 di z− dan s=+1 di z+. Lengan digerakkan lewat `pose(s,[depan,buka,tekuk,dalam])` (radian, tandanya
  sama untuk kedua lengan karena cermin diurus fungsi itu): depan + = terayun ke depan, buka + = menjauh dari badan,
  tekuk + = lengan bawah menekuk ke depan, dalam + = lengan bawah ke arah badan. Berkacak pinggang `[0,.55,.25,1.5]`.
- Takarir (HTML): `kataScribe()` lalu `potongTakarir()` dari "Waktu per kata" di `references/suara-elevenlabs.md`
  (maks 16:9 60 huruf, 9:16 36); bar menampilkan satu potongan, satu `span` per kata; kata yang sudah lewat putih, kata
  aktif `background:#f2c744;color:#2b221c`, kata berikutnya `#93897f`; bar `border-radius:30px`, `word-spacing:.3em`.
- Kartu data: SVG busur `pathLength=100` dengan skala `mn..maks` (`mn` bawaan 0): busur dari titik nol ke nilai
  (`stroke-dasharray` + `stroke-dashoffset`), jarum dari sudut, angka naik dengan ease. Nilai bertanda (`mn < 0`, mis.
  −150..+120 °C): angka dan skala memakai "+" dan "−" (U+2212), busur negatif biru `#2f62a0`. "Lebih dari" (`lebih:true`):
  setelah naik, angka berawalan ">" dan jarum menekan sedikit lewat ujung skala sambil bergetar kecil;
  pil ILUSTRASI tampil ± .3 dtk sebelum kartu, hanya bila angka kartu bukan data nyata (sumber "Angka ilustrasi"); dengan
  data nyata pil dibuang dan baris sumber menyebut sumbernya; kartu masuk naik 30 px + skala .9 → 1 (back-out).

**Gerak khas**: lebar bengkel (tokoh + benda) → dorong kamera ke bagian yang dibongkar sambil bodi memudar jadi hantu
(± .7 dtk) dan tepi layar menghangat → isi bergerak → pil + kartu data → kata takarir menyala satu per satu.

**Jebakan**
- Bodi transparan yang masih menulis kedalaman menutupi isinya; matikan `depthWrite` setelah separuh transisi.
- Ban dan stang ikut menjadi hantu bila memakai `mb()`; hanya bodi yang menutupi isi yang boleh tembus.
- Komentar `//` di tengah baris yang masih berlanjut membuat `scene.add()` sesudahnya ikut terkomentari.
- Kamera dekat yang melihat dari sisi yang tidak berdinding menampilkan latar kosong; arahkan ke dinding belakang.

**Jangan** menyalin watermark atau nama kanal acuan, merek dan tipe kendaraan, angka spesifikasi, maupun tokoh montir
acuan; buat tokoh, benda, dan angka sendiri, beri label "Angka ilustrasi" bila bukan data nyata.
