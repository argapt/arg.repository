# Denah 3D

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Tur listing properti yang hidup, satu alur ±19 dtk: pena bertitik karat menggambar denah garis 2D di kertas putih
bergrid (dinding arang tebal, busur pintu, nama ruang kapital berjarak, luas berwarna karat, garis ukur, batas lahan
putus-putus, blok judul), lalu kamera memiring dan berputar sementara dindingnya naik 2,6 m menjadi rumah 3D putih
minimalis tanpa atap: tutup dinding gelap, celah putih di pintu dan jendela, lantai kayu oak pucat, perabot membulat
pastel (sofa sage, kasur, meja dengan aksen jingga), pohon bulat hijau pucat, mobil kapsul putih. Label ruang berupa
pil putih bertitik karat dengan tangkai ke cincin jangkar di lantai. Kamera lalu menukik ke pintu depan yang membuka,
masuk, dan mengalir setinggi mata ruang demi ruang lewat pintu-pintunya, dengan kartu ruang di kiri bawah (nomor,
nama, ukuran), naik keluar, dan berhenti di tampak depan:
dinding penuh, atap pelana abu gelap, pintu kayu karat berambang, langit biru pucat, rumah tetangga samar, ditutup
kartu listing putih. Cahayanya terang merata seperti render arsitektur, bayangan lunak dan pucat; kartu judul putih
di atas mengganti kalimat tiap adegan dan dibaca VO pria pendek, dengan musik latar tenang. Bedanya dengan 3D
Cutaway: tidak ada tanah terpotong maupun lapisan bawah tanah; subjeknya tata ruang dan tur rumah. Bedanya dengan
Low-Poly 3D: putih bersih, terang, dan grafis informatif, bukan suasana ruang yang redup.

Contoh lengkap: `assets/contoh/denah-3d.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`): tur rumah tipe 45/90 selama 19 dtk mengikuti alur di bawah; semua waktunya ada di satu tabel `ALUR`, dan denahnya di `RUANG` + `DINDING`. Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: agen properti, developer perumahan, dan pemilik kontrakan atau kos (listing rumah, unit, dan
kamar), lalu tata letak toko, kafe, kantor, sekolah, alur ruang ("dari pintu ke mana"), perbandingan luas, renovasi,
dan apa pun yang berangkat dari denah. Untuk tata letak non-rumah, adegan tur dan tampak depan boleh dilewati.

**Starter dan setelan**
- `starter-explainer-3d.html`, `renderer.toneMapping = THREE.NoToneMapping`, render ke `rtFull` lalu pass blur kedalaman
  tipis: `POST={grain:0, vig:0, dofKuat:.16, dofR:14, kabut:.03}` (kabut abu netral `vec3(.93,.93,.92)`).
  `POST.fokus` = jarak kamera. Kode blur di contoh: `_dt = new THREE.DepthTexture(W,H)` (UnsignedIntType) di `rtFull`
  (WebGL2: `WebGLMultisampleRenderTarget`); `renderFrame(t)` menyalin `POST.fokus/dofKuat/dofR/kabut` dan `cam.near/far`
  ke uniform `uFokus/uDof/uMaxR/uKabut/uNear/uFar`; shader pasca = 24 sampel spiral emas dengan `coc()` yang sama seperti
  Mainan kayu 3D, lalu `c=mix(c,vec3(.93,.93,.92),uKabut)`, tanpa cahaya jendela.
- Satuan meter: dinding tebal .18, tinggi 2,6 (setinggi rumah sungguhan, untuk tur setinggi mata dan tampak depan);
  ambang bawah jendela .85, ambang atas pintu dan jendela 2,1, daun pintu 2,05. Supaya ruang tetap terlihat dari udara,
  kamera udara menunduk ±60–65° (`el` 1,02–1,13).
- Huruf: **Manrope** 700 untuk judul kartu, label kecil kartu (kapital `letter-spacing:.26em`), pil ruang, dan tombol;
  800 kapital berjarak untuk nama ruang di kertas denah. **Instrument Serif** untuk blok judul di kertas denah, nama
  ruang di kartu ruang, serta judul dan nilai (harga atau status) di kartu listing.
- Palet wajib: latar `#ebebe8`, tanah `#e6e4e0`, kertas `#f5f3ed` grid `#e7e3da`, dinding `#f2f1ee` bertutup `#3c393d`,
  lantai kayu `#ead9c0`, ubin `#f4f4f2`, beton carport `#dcd8d2`, sage `#c9d5c4`, daun `#d0dab9`, kayu kaki `#b68664`,
  aksen `#f0a572`, bingkai jendela `#43484c` kaca `#dfe6ec`, karat `#c45e3f` (label `#c4775f`), teks `#26272b`,
  abu `#9a999b`, batas lahan `#e0a093`; tampak depan: langit atas `#d4e2ed` → cakrawala `#e6eaee` (juga warna kabut
  saat itu), atap `#55575c`, daun pintu depan `#c47c4c`, daun pintu dalam `#eee8de`, rumah tetangga `#e2e0dc` beratap
  `#a9aaae`. Hasil di layar acuan: latar `#ededea`, dinding `#ebebe8`/`#dfdee1`, lantai `#e7d7c0`, langit
  `#d4e2ed`/`#e3e7ed`, pintu ±`#c07a45`.

**Resep teknis**
- Cahaya: `HemisphereLight('#ffffff','#d6d2cc',.44)` + `DirectionalLight('#ffffff',.36)` dari kanan-depan (+9,+14,+10
  dari titik tengah lahan), kamera bayangan ±11 m, bayangan PCFSoft 2048 `radius 6`, lingkungan PMREM gradasi putih →
  abu. `Fog('#ebebe8',34,90)` menyatukan tanah dengan latar. Latar = bola langit r 140 (BackSide, `depthWrite:false`,
  `renderOrder −1`, ikut posisi kamera) dengan uniform `uL`: 0 = abu `#ebebe8`, 1 = gradasi langit menurut arah
  (cakrawala → atas, `smoothstep(0,.45,y)`); warna kabut ikut berpindah ke `#e6eaee` bersama `uL`.
- Data denah: `RUANG=[{nama,ukuran,luas,kotak:[x0,z0,x1,z1],lantai,lbl:[x,z],grup,teks?,singkat?}]` (nama kosong =
  lantai saja, mis. lorong dan jalan setapak; `grup` 'isi' | 'halaman' menentukan kapan pilnya muncul; luas boleh
  kosong), `DINDING=[[x0,z0,x1,z1,[[dari,sampai,'p'|'j',engsel 'a'|'b',sisi ±1,'depan']]]]`. `dindingDari()` memecah
  tiap garis dinding di bukaan: ruas utuh bertutup gelap; jendela = ambang bawah 0–.85 + kaca berbingkai `#43484c`
  (tiang di kedua ujung dan tengah, palang di .85, tengah, 2,1) + ambang atas 2,1–2,6; pintu = ambang atas 2,1–2,6 +
  daun pintu 2,05 × .04 berengsel di ujung `engsel`, terbuka 90° ke sisi kiri garis (`sisi` 1, normal (−uz,ux)) atau
  kanan (−1). Ambang dan daun bertutup **putih**, sehingga dari atas pintu dan jendela terbaca sebagai celah putih
  dengan garis tipis (bingkai, daun) di dalam garis dinding gelap. Tiap ruas `BoxGeometry` digeser ke alas, material
  per sisi `[putih,putih,TUTUP_GELAP,putih,putih,putih]`. Busur pintu di kertas dihitung dari data daun yang sama
  (pusat engsel, jari-jari lebar bukaan, dari arah tutup ke arah buka), jadi tidak ditulis tangan. Pintu yang dilewati
  kamera tur (jarak ≤ .35 m dari tengah bukaan, kamera di bawah 2,3 m) dicari sekali dari lintasan kamera (`p.lewat`,
  sampel 1/60 dtk): daunnya terbuka di denah, menutup bersama dinding naik (+.3, .8 dtk), lalu membuka sendiri mulai
  1 dtk sebelum kamera lewat (.65 dtk ease); pintu lain tetap terbuka seperti simbol denah. Pintu depan menutup lagi
  sebelum tampak depan.
- Denah 2D = **dinding yang sama** dengan `scale.y=.016` dilihat tegak lurus (tutup di y .042) + dua bidang transparan
  `depthWrite:false`: kertas 40 × 40 m di `y=.02` (petak grid 1 m 100 px berulang, garis tiap .5 m, `renderOrder 1`)
  dan catatan 15 × 15 m di `y=.021` (`renderOrder 2`; kanvas 100 px/m, koordinat dunia) berisi batas lahan, busur
  pintu, nama ruang 800 22 px + luas karat 22 px, garis ukur, dan blok judul (Instrument Serif 46 px + skala 16 px).
  Lantai `renderOrder 0`, sehingga lapis transparan selalu tergambar lantai → kertas → catatan.
- Pena: `renderer.localClippingEnabled=true`; tiap dinding punya bahannya sendiri dengan satu bidang potong
  `Plane((−ux,0,−uz), ux·x0+uz·z0+s)`, s = jarak ujung pena dari −.09 sampai L+.09 (selesai: 1e4). Dinding digambar
  berurutan menurut `DINDING`, 34 m/dtk, jeda angkat .03 dtk, mulai −.2 dtk (frame pertama sudah bergaris); titik
  karat 22 px bercincin `0 0 0 7px rgba(196,94,63,.22)` diproyeksikan ke ujung pena, pudar .25 dtk setelah dinding
  terakhir. Catatan muncul selama .5 dtk, mulai .25 dtk sebelum pena selesai.
- Naik (dari awal baris `naik`): catatan pudar .4 dtk, kertas pudar +.1 → +.9, lantai +.3 → +1,1, dinding naik
  `scale.y` → 1 mulai +.3, 1,1 dtk ease, berjenjang .05 dtk per dinding; perabot dalam meletup +1,4 (berjenjang .04).
- Perabot dari `kotakBulat()` kecil: sofa (alas + sandaran + lengan + bantal jingga), meja oak berkaki tipis, kasur
  160 × 200 bertumpuk dengan selimut sage, lemari krem 2 m, nakas berlampu jingga, set dapur (kompor gelap + panci
  jingga), kulkas, kloset + wastafel, tanaman = tiga bola bertumpuk di pot, pohon = empat bola + batang, mobil kapsul
  putih. Perabot dalam meletup (`keluar()`) setelah dinding berdiri; mobil, pohon, dan tanaman luar meletup di adegan
  halaman (+.2, berjenjang .12 dtk). Letakkan perabot di luar jalur kamera tur dan ayunan daun pintu.
- Atap pelana 30° (bubungan searah kedalaman, tritisan .45 m, papan .09 `#55575c`) + segitiga dinding depan dan
  belakang + tiga kisi ventilasi gelap, dalam satu grup berporos di puncak dinding (y 2,6); muncul dengan `scale.y`
  0 → 1 (`keluar()`, .6 dtk) saat kamera naik keluar. Rumah tetangga polos (badan + atap pelana abu) di kiri dan kanan
  lahan tumbuh .1 dtk sesudahnya, hanya untuk tampak depan.
- Kamera `SHOTS` dibangun dari `ALUR` dan `JALUR`; tiap kunci berupa bola `{az,el,d,look}` (az 0 = dari depan) atau
  titik `{pos,look}`. Dua kunci bola diinterpolasi smoothstep di koordinat bola (memutar). Ruas lain memakai Hermite
  kubik untuk posisi dan titik lihat, dengan kecepatan tiap kunci dari tetangganya (Steffen per sumbu:
  `m = 2·sign·min(|d0|,|d1|,|p|/2)`, 0 bila d0·d1 ≤ 0; monoton, tidak lewat sasaran), sehingga kamera tur mengalir
  melewati kunci tanpa berhenti. Kecepatannya 0 hanya di kunci bola, kunci pertama/terakhir, dan sumbu yang berbalik
  arah (di situ kamera memang ditahan). `cam.up` = arah belakang saat menunduk hampir tegak lurus, berbaur ke (0,1,0)
  di bawah `el` 1,31. `near` .15, `POST.fokus` = jarak kamera ke titik lihat; `dofKuat` .16 turun ke .05 selama tur.
  16:9 (fov 40): denah `el 1,5605`, `d 17`, lihat (3,75; 0; 2,23) → udara `az −.5 → −.42`, `el 1,12 → 1,1`, `d 16,5`,
  lihat (3,75; 0; 3,2) → halaman `az −.34`, `el 1,02`, `d 18,5`, lihat z 4,4.
  Tur setinggi mata (16:9 fov 48; 9:16 fov 66, lebar pandangnya hanya ±20°): `JALUR[nama]={tiba,titik:[[dt,pos,lihat]]}`,
  dt dari awal baris tur, y 1,5–1,6, titik lihat .5–1 m ke perabot utama. Kamera berdiri di pojok dekat pintu, 2,2–3 m
  dari perabot utama, dan lintasannya lewat di samping perabot (≥ .8 m; perabot yang lebih dekat menjadi gumpalan
  blur). Contoh: menukik dari udara ke depan pintu depan (3,85; 1,6; 8,4) dalam .8 dtk, masuk lewat pintu (lewat ±9,47
  dtk) ke pojok ruang tamu (3,82; 1,5; 5,55) melihat sofa ±3 m; lewat kiri meja tamu ke bukaan dapur (4,75; 1,5; 3,75)
  → (5,4; 1,5; 3,4) melihat kompor ±2,8 m; keluar dapur di z ≥ 3,25 (ujung dinding z 3,09), lorong (3,95; 1,5; 2,5),
  pintu kamar (lewat ±13,03 dtk), pojok kamar (3,2; 1,6; 2,62) melihat kasur ±2,2 m, lalu bergeser pelan sampai baris
  keluar. Laju terukur (16:9): menukik puncak ±28 m/dtk, lewat pintu ±5 m/dtk, di dalam ruang .2–2,7 m/dtk; kamera baru diam
  tepat sebelum naik keluar. Cek tiap ruas: garis antar dua titik tidak memotong dinding (tambah titik di bukaan).
  Keluar: naik ke atas halaman depan (3,75; 9; 9,5) melihat (3,75; .5; 3,5) dalam .9 dtk (tinggi smoothstep selesai di
  80 % ruas, geser Hermite pada x² dengan kecepatan akhir = kecepatan kunci atas, sehingga tidak menembus dinding dan
  lajunya bersambung), lalu turun ke tampak depan setinggi ±2 m dalam .8 dtk dan mendorong pelan sampai akhir. 16:9:
  posisi (3,6; 2,1; 23,2) melihat (8,3; 2,7; 6), rumah di x ±143–940, bubungan y ±350, dasar y ±790, mobil di kanan
  pintu; kartu listing di kanan.
- **9:16** (`?r=916`, tata letak acuan tegak): kartu judul `top:300px` berpusat di x 500, `width:max-content`
  `max-width:860px`, label kecil 26 px, judul 56 px satu baris (judul ≤ 24 huruf; tepi bawah y ±445); pil 28 px; kartu
  ruang `left:70px; top:1300px`; kartu listing x 70–930, `top:930px` (bawah ±1460). Kamera fov 50: denah `d 22,7`,
  lihat (4,19; 0; 3,9) (rumah 7,5 m = 680 px berpusat di x 500, blok judul denah di halaman depan ≤ y 1500), udara
  `az −.42 → −.34`, `el 1,13 → 1,1`, `d 24`, lihat (4,1; 0; 3,7), halaman `az −.26`, `el 1,04`, `d 27,5`, lihat
  (4,2; 0; 5,4); tampak depan posisi (3,7; 2,4; 26,9) melihat (4,15; −.2; 6): rumah x ±73–924, bubungan y ±463, dasar
  y ±943, sehingga kartu listing menutup kaki rumah seperti acuan.
- Label = HTML yang diproyeksikan dari jangkar lantai tiap ruang: cincin 11 px, tangkai 2 px setinggi 40 px, pil
  `padding 11px 24px`, titik 14 px `#c45e3f`, bayangan `0 6px 18px rgba(60,50,40,.13)`, nama 34 px + luas abu (9:16:
  28 px, titik 12 px). Luas boleh kosong (pil hanya berisi nama). Pil grup `isi` muncul +.15 setelah baris `isi`
  (berjenjang .22 dtk), grup `halaman` +.5 setelah baris `halaman` (.25 dtk), semuanya pudar .1 dtk sebelum tur.
  Jangkar diletakkan di lantai kosong, berselisih ≥ 1,5 m dari tetangganya (cek di sudut udara yang paling jauh).
  Pil dijepit ke batas `ZX` (16:9 tepi bingkai `[0,W]`, 9:16 zona aman `[70,930]`): `marginLeft = clamp(X,
  ZX[0]+hw, ZX[1]−hw) − X`, hw = setengah lebar pil + 28 px, sementara tangkai dan cincin tetap di jangkar, sehingga
  label di tepi tidak pernah terpotong.
- Kartu judul: putih, radius 30, `box-shadow 0 14px 34px rgba(60,50,40,.10)`, baris kecil kapital karat 34 px + judul
  58 px (9:16: 26 + 56 px); isinya berganti tiap baris `ALUR` dengan pudar + turun 10 px (.3 dtk), lalu pudar .25 dtk
  saat kartu listing masuk.
- Kartu ruang (tur): putih radius 22, kiri bawah (16:9 `left:80px; bottom:80px`), lencana 62 px karat radius 14 berisi
  nomor urut "01" 26 px, nama Instrument Serif 62 px, baris kecil 24 px abu `ukuran · luas` (mis. "4,5 × 3 m · 13,5 m²");
  muncul saat kamera tiba di pojok ruang (`JALUR[nama].tiba`, contoh +1,5 / +.7 / +.75 dtk; .3 dtk naik 14 px), pudar
  .25 dtk saat baris berikutnya mulai.
- Kartu listing penutup: putih radius 30, `padding 44px 48px`, bayangan `0 24px 60px rgba(60,50,40,.16)`; 16:9
  `left:1060px; top:236px; width:780px`. Isi: label kapital karat 24 px (mis. "DIJUAL · SHM"), judul Instrument Serif
  92 px, cip fitur `#f4f3f0` radius 14 berikon garis 30 px (angka 800 + kata 500, 26 px: kamar tidur, kamar mandi, luas
  tanah, luas bangunan, carport), lalu label 24 px abu + nilai Instrument Serif 96 px karat (harga dari user; tanpa
  harga, status seperti "Siap huni") dan tombol pil `#26272b` 26 px. Masuk +.1 setelah baris `listing` (.5 dtk naik
  70 px), cip berjenjang .08 dtk mulai +.45, baris bawah +.95. Harga, nomor, dan nama pemasar hanya dari user.

**Gerak khas (alur acuan, ±2 dtk per kalimat)** — satu tabel `ALUR=[{t,adegan,ruang?,kecil,judul}]` dipakai kamera,
kartu, label, dan suara. Contoh 19 dtk: 0 denah (pena menggambar ±1,4 dtk, catatan muncul) → 2,1 naik (kertas pudar,
kamera memiring dan berputar ±30°, dinding naik, perabot meletup) → 4,2 isi (pil ruang dalam) → 6,3 halaman (mobil,
pohon, pil carport dan taman; kamera mundur sedikit) → 8,2 menukik ke pintu depan yang membuka, lalu tur mengalir
setinggi mata lewat ruang tamu, 10,4 dapur, dan 12,5 kamar (pintu kamar membuka saat kamera datang) dengan kartu
ruang → 14,6 keluar (naik, atap turun, langit, tampak depan) → 16,3 listing sampai 19. Satu adegan per kalimat
kartu; kalimat ≤ 24 huruf.

**Suara (pola acuan)**: VO pria pendek, satu klip per baris `ALUR` mulai `t+.15`, membaca persis judul kartu
(3–5 kata ±1,5–2 dtk, muat di jarak ±2 dtk antar baris); musik latar `{src:'assets/audio/music.mp3',vol:.2}` ±12–14 dB
di bawah VO (ElevenLabs Music instrumental tenang piano + pad ±90 BPM, atau tanpa ElevenLabs
`python scripts/musik_main.py assets/audio/music.mp3 --gaya properti --detik <durasi>`); efek halus: goresan pena di 0
(vol .4), desir dinding naik di awal naik +.3 (.4), "ding" lembut tiap kartu berganti (.35). Templat `AUDIO_PLAN` ada
di komentar contoh, dibangun dari `ALUR`.

**Jebakan**
- Dinding yang diratakan ke nol tertutup bidang kertas: sisakan tinggi .03 di atas kertas (2,6 × .016 = .042).
- Kamera tepat tegak lurus dengan `up=(0,1,0)` berputar tak menentu; pakai `el` 1,56 dan `up` = arah belakang denah.
- Label yang jangkarnya berdekatan saling menimpa setelah diproyeksikan; geser jangkarnya.
- Huruf kanvas denah harus digambar ulang setelah `document.fonts.load` Manrope dan Instrument Serif.

**Jangan** memakai logo pengembang, nama perumahan, atau harga dari acuan; buat denah, nama ruang, dan teks sendiri.
