# Kartun berkarakter

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Ilustrasi kartun yang kaya cahaya, seperti satu adegan film animasi. Tokohnya orisinal dan ekspresif: badan membulat dengan
gradien hangat, garis luar berwarna (bukan hitam), rim light di tepi yang menghadap matahari, mata besar berkilau yang
berkedip, pipi merona, dan mulut yang berganti ekspresi. Ia bergerak lewat rig manual dengan squash & stretch. Dunianya
berlapis: latar jauh di-blur kuat, lapisan tengah sedikit kabur, bidang subjek tajam, dan latar depan gelap yang sangat kabur.
Cahaya matahari masuk sebagai berkas sinar miring, dengan bokeh, debu bercahaya, dan kilau bintang di benda basah.

Contoh lengkap: `assets/contoh/kartun-berkarakter.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: sains hewan dan tubuh (serangga, mikroba, kebiasaan tubuh), cerita "kenapa…?" sehari-hari, konten anak dan
keluarga, serta penjelasan perilaku. Satu tokoh utama boleh ditemani 1–2 tokoh pendukung yang bereaksi.

**Starter dan setelan**
- `assets/starter-explainer-kanvas.html`, `POST={mode:0, cahaya:false, butir:.08, vig:.3–.5}`, **tanpa WebGL**. Semua cahaya
  digambar langsung di BENDA dengan `g.globalCompositeOperation='lighter'` (pendar, kilau, debu) atau `'screen'` (berkas sinar).
- Kamera `SHOTS` + `lapis(g,k)`: k = .25–.35 latar, .5–.6 tengah, 1 subjek, 1,15–1,2 debu, 1,5 depan. Bila perlu roll, pakai kurva
  Hermite per sumbu (zoom, x, y, roll) supaya kamera tidak berhenti di tiap kunci.
- Teks: pil JetBrains Mono 700 `#FFF3DA` di atas `rgba(8,24,22,.5)` (sesuaikan nadanya dengan dunia) dengan garis `rgba(255,243,218,.22)`.
  Takarir Rubik 800 putih dengan bayangan berlapis `0 0 4px rgba(6,22,18,.9), 0 0 14px rgba(6,22,18,.5), 0 6px 0 rgba(6,22,18,.55),
  0 18px 44px rgba(6,22,18,.75)` dan kata kunci `#FFD640`; waktu tiap kata dari "Waktu per kata" di `references/suara-elevenlabs.md`.
- **9:16** (`TEGAK`): semua posisi dunia ditulis per rasio (`TEGAK?a:b`). Tokoh utama yang bergerak lebar menentukan zoom: tarian
  contoh (lintasan ±330 px + badan ±180 px pada skala 1,42) baru muat di x 70–930 bila z ≤ .82 (16:9: 1 → 1,16), dengan pusat
  gerak di x 500 layar. Susunan tegak: tokoh utama di y ±245–920, dua tokoh pendukung di bawahnya (x 280 dan 730, kaki ±1225,
  skala 1,1 supaya kepala tetap ≥ 90 px), sumber cahaya di pojok kanan atas. Pil (72, 150); takarir 76 px di kotak
  `left:70px;right:150px` (≤ 860 px per baris) mulai y 1250, dua baris selesai ±1420. Sprite latar dibuat seukuran bidang
  pandang pada z terkecil (contoh 1900×3100); gradien cahaya `sisir()` ikut ukuran sprite, jadi 9:16 memberi lingkarannya
  sendiri (argumen `G`). Sebaran debu dan bokeh ikut tinggi bingkai.
- Palet acuan (dunia hijau): langit `#f3ecb4 #cfe394 #83bb68 #3f8259 #1d4f43 #0b2827`; daun `#1d4d30 #4d9340 #8ac553 #d2ee8a`;
  tokoh `#fff3e2 #ffd9b9 #f3ab8c #c4706a`, garis `#7a3444`, mata `#2D1954` + iris `#5a3aa0`, mulut `#5a1f33`, lidah `#ff8d9c`.
  Dunia malam: krem `#FFE9C7`, lampu `#F4A259`, biru malam `#2B3A67`, toska `#3C8D93`. Dunia sore: `#FFD27A #4A6FA5 #E5554F #FFF1DC`.
  Pilih satu dunia dan satu sumber cahaya hangat per video.

**Resep teknis**
- **Lapisan pra-render dengan blur** (`sprite(x0,y0,w,h,blur,fn)` dari starter). Latar 10–14 px, tengah 3–5 px, subjek 0–1 px,
  depan 9–12 px. Tunas atau daun bergoyang dengan memutar sprite ±.012 rad di pangkalnya.
- **Rim light tokoh**: isi bentuk dengan krem terang, lalu isi lagi dengan gradien badan yang digeser ke arah bayangan. Tepi yang
  menghadap cahaya tetap terang tanpa menggambar garis tambahan:
```js
function isi(path,grad,dx=-9,dy=11){g.save();path();g.lineWidth=7;g.strokeStyle='#7a3444';g.stroke();   // garis luar berwarna
  path();g.clip();g.fillStyle='#fff6e6';g.fillRect(-400,-400,800,800);g.translate(dx,dy);path();g.fillStyle=grad;g.fill();g.restore();}
const GB=g.createRadialGradient(70,-95,10,0,10,300);GB.addColorStop(0,'#fff3e2');GB.addColorStop(.3,'#ffd9b9');GB.addColorStop(.7,'#f3ab8c');GB.addColorStop(1,'#c4706a');
```
- **Mata ekspresif**: elips gelap, iris lebih terang di bawah, dua kilau putih yang ikut melirik (`lx,ly`), dan `scale(1,buka)` untuk kedip:
```js
function mata(x,y,rx,ry,buka,lx,ly){if(buka<.2){g.beginPath();g.moveTo(x-rx*.95,y);g.quadraticCurveTo(x,y+ry*.62,x+rx*.95,y);g.lineWidth=6;g.strokeStyle='#3a1f3f';g.stroke();return;}
  g.save();g.translate(x,y);g.scale(1,buka);g.fillStyle='#2D1954';g.beginPath();g.ellipse(0,0,rx,ry,0,0,TAU);g.fill();
  g.fillStyle='#5a3aa0';g.beginPath();g.ellipse(lx*.4,ry*.42+ly*.3,rx*.62,ry*.36,0,0,TAU);g.fill();
  g.fillStyle='#fff';g.beginPath();g.ellipse(rx*.28+lx,-ry*.34+ly,rx*.38,ry*.3,-.4,0,TAU);g.fill();g.beginPath();g.arc(-rx*.3+lx*.6,ry*.3+ly*.6,rx*.15,0,TAU);g.fill();g.restore();}
// kedip 0,13 dtk: buka = min(|t−tk|/.065) untuk tiap tk di daftar KEDIP
```
- **Rig**: badan dari beberapa elips di sepanjang tulang punggung (bisa melengkung atau meringkuk), anggota badan bersendi di pangkal
  (`translate` + `rotate` per sendi), dan wajah sebagai sub-transformasi kepala. Ekspresi = keadaan per waktu (`senyum`, `o`, `buka`,
  mata senang `^ ^`, alis), bukan animasi bebas.
- **Squash & stretch**: `sx=1+a·sin(ph)`, `sy=1−a·sin(ph)` saat bergerak; benturan `a·e^(−8d)·cos(22d)`.
- **Cahaya**: berkas sinar = segitiga panjang dengan gradien linear `rgba(255,240,190,0→.5→.16→0)` yang di-`screen` dari titik matahari dan
  berayun ±.025 rad. Matahari, pendar, dan debu memakai sprite radial `lighter`. Kilau bintang 4 sudut berputar di benda basah.
- **Grade**: butiran overlay α.08 (bawaan mode 0), vinyet. Untuk dunia mikro tambahkan cincin mikroskop tipis `rgba(160,255,236,.25)`.

**Gerak khas**: tokoh tidak pernah diam (mengayuh, bernapas, antena atau telinga memantul dengan pegas), kedip tiap 2–3 dtk, ekspresi
berganti di tiap ketukan narasi, tokoh pendukung melirik ke tokoh utama, kamera dorong pelan dengan sedikit roll, debu dan bokeh
hanyut, serta berkas sinar bernapas.

**Jebakan**
- Garis luar hitam dan warna rata menjadikannya Stickman atau kartun panggung. Pakai garis berwarna gelap senada dan gradien bercahaya.
- Latar yang setajam subjek membuat bingkai ramai dan tokoh tenggelam. Blur latar, lalu beri "kolam cahaya" (radial `multiply` gelap
  di tepi) di sekitar tokoh.
- Tokoh yang berputar penuh mengikuti lintasan membuat wajahnya terbalik. Cukup miringkan ±25° dan cerminkan arah hadap.
- `filter: blur()` per frame itu mahal. Blur hanya saat pra-render sprite.
- Tokoh yang terlalu kecil kehilangan ekspresi. Tinggi kepala minimal ±90 px di layar.

**Jangan** memakai tokoh berkepala bulat putih, warna datar tanpa cahaya, atau satu panggung statis per adegan. Jangan pula meniru
desain tokoh dari film atau gim mana pun: bentuk, wajah, dan warnanya harus milik sendiri.
