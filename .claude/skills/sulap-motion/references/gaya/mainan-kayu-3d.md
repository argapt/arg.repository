# Mainan kayu 3D

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Foto makro mainan balita di atas karpet main: balok kayu birch bersudut membulat dengan angka dan bingkai berwarna,
roda kayu walnut bertitik warna, bebek karet kuning mengilap berpipi merah muda, cincin susun plastik, semuanya
diterangi cahaya studio yang lembut dan hangat. Kamera menunduk dekat sekali dengan lensa lebar, sehingga blur
kedalamannya kuat: dinding papan kayu di belakang dan benda di tepi depan kabur, subjek di tengah tajam. Warnanya
pastel, kontras rendah, hitam terangkat. Di atasnya ada overlay 2D bergaya papan kayu: strip penghitung berisi
lingkaran yang terisi satu per satu, dan papan judul bertekstur serat tegak berisi lencana bulat plus kata besar
berwarna. Bedanya dengan Lego: bahannya kayu matte dan plastik lembut, bukan bata mengilap berstud, ada blur makro,
dan papan judulnya bagian dari gaya. Bedanya dengan Low-Poly 3D: bentuknya membulat mulus seperti mainan sungguhan,
terang dan pastel, bukan ruang senja yang redup.

Contoh lengkap: `assets/contoh/mainan-kayu-3d.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`): 18,5 dtk mengenal lima bentuk yang masuk kotak sortir, mengikuti ritme di bawah; semua waktunya ada di satu tabel `RITME`. Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: konten anak dan keluarga, berhitung, mengenal warna dan bentuk, urutan langkah sederhana,
kebiasaan baik, produk anak, dan apa pun yang "dihitung satu-satu".

**Alur dan durasi** (ritme video acuan; kalimat dan topik sendiri)
Video berhitung pendek untuk anak, 18–20 dtk, lima benda, satu hitungan tiap 2 dtk (1 birama 4/4 pada 120 BPM).
Lebih dari lima benda: hitungan dipercepat supaya video tetap ±20–22 dtk (8 benda: tiap 1,5 dtk = 4 ketuk pada 160 BPM,
`musik_main.py --bpm 160`). Di contoh semua detik ini berasal dari tabel `RITME`, yang juga dibaca templat `AUDIO_PLAN`.

| Detik | Gambar | Papan | VO |
|---|---|---|---|
| 0–2,3 | pembuka: tokoh pemandu berwajah lengkap dari dekat, mulutnya bergerak saat bicara; strip lingkaran kosong | baris kecil ajakan + kata besar, tanpa lencana | ajakan pendek |
| 3 · 5 · 7 · 9 · 11 | benda ke-i berangkat 1,05 dtk sebelumnya dan duduk tepat di ketukan; kamera truk mengikutinya; tokoh pindah ke benda berikut | lencana + kata meletup di ketukan, menciut 1,3 dtk kemudian; lingkaran ke-i terisi | satu kata: hitungan atau nama benda |
| 12,05–12,5 | kamera mundur ke shot lebar, semua benda terlihat | — | — |
| 12,5–14,3 | hitung ulang 13,25–14,25: lingkaran dan benda 1→5 menyala dan melompat bergantian tiap .25 dtk | pertanyaan | pertanyaan |
| 14,5–15,3 | shot lebar | baris kecil + lencana angka + kata | jawaban |
| 15,5–16,55 | tokoh melompat 3× (15,5 · 15,85 · 16,2), konfeti | seruan tokoh | seruan atau bunyi khas tokoh |
| 16,75–akhir | konfeti kedua, kamera terus bergeser pelan sampai bingkai akhir | ringkasan kecil + pujian besar | pujian |

**Suara** (bagian dari gaya; rinciannya di `references/suara-elevenlabs.md`)
- VO pendek yang ikut berhitung dan bertanya: satu klip per baris `RITME` (pembuka, lima hitungan, tanya, jawab, seruan,
  pujian), 10 klip dan ±20–30 kata. Suara ceria bernada tinggi seperti guru PAUD atau kakak yang mengajak main. Klip
  mulai di `t` + .05; klip yang diawali senyap dimajukan selama senyapnya (`silence_end` pertama dari `silencedetect`),
  jadi suku kata pertama jatuh saat papan meletup. Supaya nadanya seragam, hitungan boleh direkam satu klip ("Satu! Dua!
  Tiga! …") lalu dipotong per kata menurut onset energi (`silencedetect`, lihat "Waktu per kata"; waktu Scribe pada
  kata berderet bisa meleset sampai 0,55 dtk): `ffmpeg -y -ss <awal> -i vo-hitung.mp3 -t <akhir+0.08−awal>
  -af "afade=t=out:st=<akhir+0.05−awal>:d=0.03" vo-1.mp3`, dan seterusnya.
- Musik latar anak yang ceria seperti bermain selalu dipakai di gaya ini (xilofon, ukulele, glockenspiel, tepuk ringan),
  120 BPM, nada mayor, berlisensi; sumbernya menurut §5 `suara-elevenlabs.md`. Tanpa ElevenLabs:
  `python scripts/musik_main.py assets/audio/music.mp3 --detik 18.5 --ketukan 3 --akhir 17` (angka contoh), sehingga
  tiap hitungan jatuh di ketukan pertama birama dan akor penutup jatuh di pujian. Volume musik .25: di acuan musik
  ±9–12 dB di bawah VO dan tetap terdengar jelas di sela hitungan.
- SFX .35–.6: "tok" kayu saat benda duduk, letupan kecil saat papan meletup, nada naik per lingkaran saat hitung ulang,
  bunyi khas tokoh di tiap lompatan seruan, dan konfeti di dua semburan.

**Starter dan setelan**
- `starter-explainer-3d.html`, render ke `rtFull` lalu pass blur kedalaman (ubahan di salinan, lihat di bawah).
  `renderer.toneMapping = THREE.NoToneMapping` supaya kuning bebek dan warna angka tetap jenuh; ACES membuatnya pucat.
- `POST={grain:.008, vig:0, dofKuat:.5, dofR:22, fokus:7, kabut:.05}`. `POST.fokus` = jarak kamera ke tutup kotak
  (titik lihat dengan y 1,1), dihitung di `kamera(t)`.
- Kamera dekat dan lebar, 3/4 dari kiri-depan, truk menyamping mengalir tanpa henti. 16:9: fov 40, ±5,8 unit, menunduk
  ±9° (benda utama ±.5 unit).
- **9:16** (`?r=916`): kamera fov 50 dari ±8,4 unit, menunduk ±30°, dari kiri; truk mengikuti lubang aktif (titik lihat
  x = x lubang × .75 + .15, y 1,3), sehingga tiga lubang tampak; tutup kotak di y ±880–900, tokoh ±1050–1300, jadi aksi
  berada di bawah papan. Tokoh pemandu berdiri .8 unit di kanan-depan lubang aktif (16:9: 1,5); benda yang antre di
  z 2,6 (16:9: z 2), lebih depan dari tokoh, supaya tidak menutupinya. Shot lebar 9:16 diagonal dari kiri-depan
  (±11 unit, fov 54) supaya kotak 5,6 unit muat utuh. Overlay seukuran acuan: strip `top:310px` tinggi 1,25 × garis
  tengah lingkaran (5 lingkaran: y 310–441, tengah ±375), papan `top:444px` tepat di bawahnya (bawah papan ±675, dengan
  baris kecil ±725); keduanya berpusat di x 500 (tengah zona aman 70–930).
- Huruf: **Fredoka 700** (kata besar, angka), Fredoka 600 (baris kecil `#7b4a23`). 9:16: kata besar 160 px, lencana
  150 px (celah 26), baris kecil 46 px; 16:9: kata 114 px, lencana 128 px (celah 22), baris kecil 40 px. Di 9:16 papan
  paling lebar 850 px (miring 1,2° menambah ±10 px, jadi tetap di x 70–930): bila kata melebihi ruangnya (850 − 88 tepi
  dan padding − 150 lencana − 26 celah = 586 px; papan tanpa lencana 850 − 102 = 748 px), ukurannya
  `floor(160 × ruang ÷ lebar kata)`, paling kecil 100 px; kata yang tetap tidak muat dipendekkan. Di contoh
  "Lingkaran!" jadi 128 px, "Berapa, ya?" 145 px, "Kamu hebat!" 136 px.
- Palet wajib: dinding papan `#e6cd9a` (serat `#bd9a63`/`#f5e2b8`), dinding atas krem `#e3ddd2`, karpet mint `#d3decf`,
  alas/jalur krem `#f6efe2` bergaris putus `#d4c39c`, birch `#e9d3a6`, walnut `#6e3418`, bebek `#f4d232` paruh `#f39a24`
  pipi `#f39a9a`, warna mainan `#de483d #ef9823 #3da55e #3084d7 #8a57d0` (urutannya bebas, tidak terkunci ke angka;
  contoh: lingkaran merah, persegi biru, segitiga hijau, bintang jingga, hati ungu), cincin `#e8574a #f09a3a #f3cf45 #4cb866 #4f9bdc`.
  Hasil di layar (sampel acuan): dinding `#e2c78e`, karpet `#c9d1c2`, balok `#dac298`, roda `#73371a`, bebek `#ead54c`.
- Warna hitungan (benda, lingkaran, lencana): lima warna mainan di atas, diulang per putaran untuk hitungan > 5:
  putaran 1 rona dasar, putaran 2 gelap (campur 30 % ke cokelat tua `#2a1408`), putaran 3 terang (campur 35 % ke
  putih). Sepuluh hitungan: `#de483d #3084d7 #3da55e #ef9823 #8a57d0`, lalu `#a8382d #2e6299 #377a44 #b4701b #6d4394`.
  Di contoh: `warnaKe(i)`.
- Keterbacaan di papan kayu (`#ead0a2`): kata atau angka yang kontrasnya < 2 terhadap papan (kuning `#f3cf45` 1,0,
  jingga `#ef9823` 1,5, semua rona terang) diberi garis tepi 4–5 px plus bayangan bawah 6–7 px dari warnanya sendiri
  yang digelapkan 55 % ke `#2a1408` (kuning → `#846823`, kontras 3,5; jingga → `#834f14`, 4,5). Ikon atau angka putih di
  atas lingkaran yang kontrasnya < 2 terhadap putih (kuning, jingga terang) memakai warna lingkaran itu yang digelapkan
  60 %. Di contoh: `tepiKata()` dan `isiLingkaran()`.

**Resep teknis**
- Cahaya: `HemisphereLight('#fff6e6','#d9c9a8',.34)` + satu `DirectionalLight('#fff3e0',.6)` dari kiri-atas-depan
  berbayang PCFSoft 2048, plus `scene.environment` dari kanvas equirect terang (gradasi putih → krem → pasir dengan dua
  kotak putih sebagai softbox) lewat `PMREMGenerator`. `envMapIntensity` .3 untuk kayu, .55 untuk plastik.
- Blur kedalaman (kode lengkap di contoh): `_dt = new THREE.DepthTexture(W,H)` (UnsignedIntType) dipasang di `rtFull`;
  di WebGL2 `rtFull` = `WebGLMultisampleRenderTarget` (r128 mendukung depth texture bermultisampel, jadi tepi tetap
  halus). `renderFrame(t)` menyalin `POST.fokus/dofKuat/dofR/kabut` dan `cam.near/far` ke uniform
  `uFokus/uDof/uMaxR/uKabut/uNear/uFar`, merender adegan ke `rtFull`, lalu satu bidang layar penuh menjalankan:
```glsl
float coc(float z){return clamp(abs(z-uFokus)/max(z,.01)*uDof*2.2,0.,1.);}
for(int i=0;i<24;i++){float fi=float(i),r=sqrt((fi+.5)/24.),a=fi*2.39996;            // spiral emas 24 sampel
  vec2 su=uv+vec2(cos(a),sin(a))*r*max(c0,.02)*uMaxR/uRes;float zs=lin(texture2D(tDepth,su).x),cs=coc(zs);
  float w=zs<z?smoothstep(r*c0*.6,r*c0*.6+.05,cs)+.03:1.;acc+=texture2D(tD,su).rgb*w;ws+=w;}
c=mix(acc/ws,vec3(.97,.965,.95),uKabut);                                             // kabut terang hangat
c+=vec3(1.,.99,.97)*.05*smoothstep(.95,0.,distance(uv*vec2(.6,1.),vec2(.12,1.08)));  // cahaya jendela kiri atas
```
- `kotakBulat(w,h,d,r)`: `BoxGeometry(1,1,1,14,14,14)` yang tiap verteksnya diletakkan di kotak dalam + jari-jari
  (normal = arah dari kotak dalam). UV dihitung ulang dari posisi, sehingga tiap sisi tetap punya UV 0..1 dan bisa
  diberi material sendiri (urutan `+x −x +y −y +z −z`). Dipakai untuk balok (r .09), alas, kotak sortir, papan.
- Serat kayu = garis lurus panjang yang hanya bergelombang pelan (frekuensi .25–.95 per lebar, amplitudo kecil,
  alfa .05–.21) di atas warna dasar, ditambah sambungan papan. Gelombang besar terbaca sebagai coretan.
- Sisi balok: kanvas 512 = serat + `roundRect` inset 11 % tebal 3,5 % + angka Fredoka 62 % sewarna. Gambar ulang semua
  tekstur bertulisan setelah `document.fonts.load('700 100px Fredoka')`.
- Roda: `LatheGeometry` profil membulat (r .29, tebal .15), walnut mengilap (roughness .38), satu titik plastik besar di
  tengah + dua-tiga titik kecil sewarna angka.
- Bebek karet: badan bola (.33,.37,.31), leher silinder, kepala bola r .25, paruh dua elipsoid pipih jingga, ekor runcing,
  sayap elipsoid, syal `TorusGeometry` berwarna. Mata, kilau, dan pipi diletakkan **di permukaan kepala**
  (`kepala + arah.normalize()*r`); kalau tidak, mata tenggelam di dalam bola.
- Overlay papan kayu (HTML): latar `toDataURL` dari kanvas serat yang diputar 90° (serat **tegak**), tepi 3 px `#b38452`,
  `box-shadow: inset 0 3px 0 rgba(255,244,222,.75), 0 7px 0 #a5713f, 0 16px 26px rgba(110,70,30,.28)`, sudut 30 px,
  miring −1,2°. Lingkaran terisi: warna angka + bayangan dalam (kilap atas, gelap bawah), angka putih (gelap bila
  lingkarannya terang, lihat keterbacaan). Lingkaran kosong: krem `#f6e2c3` bergaris putus `#c9a476`, angka cokelat muda.
- Strip N lingkaran: garis tengah d, celah .24d, tepi kiri-kanan .3d, tinggi 1,25d, sehingga lebar
  N·d + (N − 1)·.24d + .6d + 6 ≤ batas (9:16: 860 = zona aman x 70–930; 16:9: 1200). d = min(100 di 9:16 | 84 di 16:9,
  floor((batas − 6) ÷ (1,24N + .36))): 5 lingkaran → 100 (lebar 662, x 169–831), 8 → 83, 10 → 66 (x 75–925).
  Di contoh: `ukurStrip()`, dipanggil lagi bila jumlah lingkaran berubah.

**Gerak khas**
- Papan judul meletup di tiap baris `RITME`: skala .25 → 1,05 → 1 dalam .32 dtk (`1+2.2(x−1)³+1.2(x−1)²`), miring
  tetap; menciut ke .2 dalam .2 dtk saat waktunya habis.
- Lingkaran ke-i terisi tepat saat benda ke-i duduk, dengan warna benda itu dan letupan skala .6 → 1 dalam .3 dtk.
- Benda melompat dalam busur (`sin(uπ)`), sedikit memanjang di udara, jatuh ke tempatnya dalam .2 dtk, lalu duduk
  memantul; bebek bergoyang pelan terus dan pindah ke lubang berikut dengan dua lompatan kecil.
- Kamera truk menyamping mengikuti aksi; akhir adegan konfeti kotak kecil warna-warni balistik.

**Jebakan**
- Lingkungan PMREM ikut menerangi bahan matte. Tanpa menurunkan `envMapIntensity`, semua jadi pucat seperti tersiram putih.
- Dinding sejajar sumbu dunia tampak miring di kamera 3/4; putar dinding menghadap kamera.
- Papan judul menutupi aksi bila titik lihat kamera terlalu rendah. Letakkan aksi di 45–80 % tinggi layar (9:16: y ±800–1500,
  di bawah papan yang berakhir di y ±675–725).
- Gambar di sisi kotak yang tepat di belakang tokoh menyembul di atas kepalanya seperti pita di shot lebar; taruh tokoh
  di ujung kotak (contoh 16:9: sudut kanan-depan, x 2,75).

**Jangan** memakai logo, maskot, atau kemasan merek mainan, dan jangan menyalin kalimat atau topik acuan (berhitung bebek 1–5).
