# Chibi 3D nusantara

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Satu tokoh chibi 3D bergaya toon lembut menyapa penonton dari tempat-tempat sehari-hari Indonesia yang berganti cepat. Kepalanya
bulat besar berkulit sawo matang (hampir separuh tinggi badan), matanya bulat hitam besar dengan dua kilau putih, mulutnya kecil dan
selalu sedikit terbuka, badannya seperti kacang, lengan dan kakinya pendek membulat. Tiap tempat punya kostumnya sendiri: payung di
gang saat gerimis, caping di sawah, ikat kepala merah di pantai, topi merah dan celana merah di SD, peci dan sarung di teras rumah.
Tempatnya adalah set kecil yang padat benda khas: warung dengan papan nama dan rak toples, sawah berteras dengan orang-orangan dan
kerbau, SD negeri dengan papan hijau dan tiang bendera, gang sempit dengan lampu gantung, pantai dengan perahu cadik. Cahayanya hangat
dan lembut, bayangannya halus, latarnya sedikit kabur, dan selalu ada partikel (debu di cahaya atau hujan). Pindah tempat dengan
potongan keras tiap 1–1,7 dtk; takarir satu kata putih tebal kecil di bawah. Berbeda dari Low-Poly 3D (ruang kalem berblur dengan
tokoh berproporsi biasa) dan Diorama 3D (peta miniatur dari udara): di sini tokohnya chibi berkepala besar, kamera setinggi mata
tokoh, dan setnya tempat sehari-hari Indonesia yang berganti cepat.

Contoh lengkap: `assets/contoh/chibi-3d-nusantara.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik
awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: cerita tempat dan kebiasaan sehari-hari ("dari mana nasi di piringmu?", "sehari jadi anak kampung"), budaya dan
kuliner Nusantara, profesi dan lingkungan sekitar, konten anak dan sekolah, kampanye atau ucapan hari besar yang ramah keluarga.
Video ±10 dtk: 5–7 tempat, satu bidikan per tempat; Shorts ±50 dtk: ±30 bidikan dari 6–8 tempat yang boleh kembali dengan sudut, kostum, atau cuaca lain.

**Starter dan setelan**
- `assets/starter-explainer-3d.html`: `jalur()`, `kanvasTeks()` + `FONT`, pemutar, MODUL SUARA, FOOTAGE. Pasca-proses diganti satu
  pass: blur kedalaman 16 sampel dari `rtFull` ber-`DepthTexture` (`dofKuat .32`, `dofR 20`, pita fokus = jarak wajah tokoh −0,9…+1,1 m),
  butiran `.012`, vinyet `.34` dengan tepi sedikit hangat. `NoToneMapping` (warna toon jenuh apa adanya), `PCFSoftShadowMap`,
  satu matahari berbayangan 2048 dengan frustum ±7 yang ikut set aktif.
- **Toon lembut**: `MeshToonMaterial` + `gradientMap` 4 langkah `[96,160,228,255]` dengan `LinearFilter` (bertingkat tapi halus).
  Cahaya per bidikan: langit-tanah `.52–.62` + matahari `.62–.68`; total ≤ ±1,3 supaya warna terang tidak pecah.
- **Dunia**: semua set di satu dunia, set i di x = i·50 (`setBaru(i)`); `render(t)` hanya menyalakan set bidikan aktif, jadi tiap
  frame hanya menggambar satu set. Tokoh, benda pegangan, dan partikel dipindah ke set itu.
- **Kamera** (relatif ke tokoh di titik asal set): 16:9 fov 36, pos (.42, 1.32, 4.75) → (.12, 1.26, 4.3), lihat (0, 1.0, 0); tokoh
  setinggi ±55 % frame, kaki di y ±890. Warung: tokoh di z −.78 berdiri di bangku (y .3) di balik meja setinggi .93 supaya bahu
  dan lambaian terlihat, fov 38, pos y 1.8, lihat y 1.56. Gang: fov 40, lihat y 1.36 supaya lampu dan papan gang masuk.
- **9:16** (`TEGAK`, kelas `.tegak`): fov 56, pos (.2, 1.55, 4.15) → (.06, 1.48, 3.72), lihat (0, .8, 0), elevasi ±10° ke bawah;
  tokoh setinggi ±720 px, kepala y ±600, kaki y ±1320, takarir y 1385. Warung fov 58, pos (.2, 1.9, 3.55), lihat (0, 1.32, −.78).
  Lebar pandang di bidang tokoh hanya ±2,4 m: benda di kiri-kanan dirapatkan dengan `RX = .5`, papan nama dan sekolah dipersempit
  (2,5–2,9 m), pohon dan kucing diberi posisi tegak sendiri; papan nama, atap, lampu, bendera, dan pelepah kelapa mengisi bagian atas.
- Huruf: takarir **Nunito 900** huruf kecil putih, 60 px di 16:9 (y 961), 86 px di 9:16 (y 1385), bayangan cokelat tipis
  `0 3px 0 rgba(52,26,12,.55)` + bayangan lembut; masuk dengan letupan skala 1,1 → 1. Dengan VO, takarir mengikuti kata VO satu demi
  satu (waktu dari "Waktu per kata" di `references/suara-elevenlabs.md`) dan frasa angka jadi satu token (`5 juta`, `97%`); tanpa VO,
  satu kata kunci per ±0,8 dtk seperti `KATA` di contoh. Papan di dunia (nama warung, gang, sekolah) juga
  Nunito 900 lewat `papanTeks()`, yang menyusutkan teks panjang agar selalu utuh di papan.
- Palet wajib: kulit `#A8652F`, rambut `#211814`, mata `#140D0A` + putih; kostum kuning `#F2C53D`, cokelat jingga `#D6893A`, zaitun
  `#76762F`, merah bata `#C24A32`, seragam `#F4F1EA` + merah `#C42A2A`, biru `#3D6F8E`, caping `#D9B468`, merah ikat/topi `#D3322B`;
  warung `#D8C49C #7A391C #2C5A5E #B3302A`, papan `#ECC85A`; sawah `#8DC24F #7CB043 #3E8A33`, air `#A7D6D2`, kerbau `#5F5A58`;
  pantai pasir `#E4BB80`, laut `#2C8A7F #256E5C`, perahu `#2F5E48 #E0A63A`; SD dinding `#EFE1C2`, atap `#C2312B`, jendela `#24545A`,
  papan `#2F7A3A`; gang malam `#2F5B5D #B35A2E #3A3140`, lampu `#FFE1AE`; teras `#EAD08E #A8743F #2F6F8E`; langit siang
  `#8FC8EC → #EEF3E6`, pagi jingga `#F2C690 → #E6B67A`.

**Resep teknis**
- **Tokoh** `chibi()`: kepala bola r .42 (skala x 1,05) di atas badan bubut kacang setinggi .52; kaki silinder .32 + sepatu bola
  pipih; lengan satu ruas (lengan baju pendek + lengan kulit + telapak bola) yang menggantung dari bahu. Wajah lewat `letak(lon, lat)`
  di permukaan kepala: mata putih r .092 + manik hitam r .07 + dua kilau (lon ±.3), alis kapsul, hidung bola kecil, mulut elips
  gelap + lidah, telinga, rambut = tudung bola `thetaLength 1.28` dimiringkan −.35 rad (garis rambut depan ±38°).
- `tk.wajah({mata, buka, senyum, alis, sedih})`: kedip = skala y mata .08 (jadwal `((t+.43)%2.25)<.11||((t+1.25)%3)<.1`, jadi
  potret di detik bulat dan setengah detik bermata terbuka), mulut berbicara `.7+.3·sin(14t)`,
  sedih = alis ujung dalam naik. `tk.kostum({topi, baju, celana, sarung})` menukar topi dan warna material tiap potongan.
- **Benda di tangan** (payung, ikan, piring nasi): `tk.pegang(i, obj)` lalu `tk.tegakkan()` membalik putaran lengan, jadi benda tetap
  tegak walau lengan terangkat. Gerak benda sendiri (ikan menggeliat) dipasang di anak grupnya.
- Lengan: angkat ke samping = `rotation.z` (kanan −, kiri +), ke depan = `rotation.x` negatif. Melambai `2.12 + .32·sin(11t)` (tangan di samping kepala, tidak menutupi wajah),
  tangan di perut `(−.95, 0, ∓.3)`, menyodorkan piring `(−1.25, 0, .12)`. Lompat kecil + squash saat mendarat di kata kedua.
- **Potongan**: `SHOTS` berisi bidikan `{t, set, L (cahaya), o (kostum), debu (warna atau `false`), k/k9, f(t,x)}`; kamera tiap bidikan
  memakai `jalur()` dengan dua kunci (dorong pelan + geser ±.3 m). Tiap potongan dibuka dengan letupan squash tokoh
  `exp(−8x)·cos(22x)`, jadi potongan keras terasa memantul, bukan diam.
- Set: benda berulang (padi, toples) memakai `InstancedMesh` + `setColorAt`; langit = bidang gradasi `langit()` tanpa kabut + cakram
  matahari radial; bendera = bidang 12×2 yang verteksnya digelombangkan; hujan = `LineSegments` 260 garis; debu = `Points` 70 berwarna `S.debu`.

```js
const GRAD=(()=>{const v=[96,160,228,255],d=new Uint8Array(v.length*4);v.forEach((x,i)=>d.set([x,x,x,255],i*4));
  const t=new THREE.DataTexture(d,v.length,1,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t;})();
const TM=(h,o={})=>new THREE.MeshToonMaterial(Object.assign({color:C(h),gradientMap:GRAD},o));
// render(t): SET.forEach((g,i)=>g.visible=i===S.set); cahaya(S.L,ox); AN.kostum(S.o); S.f(t,x); AN.tegakkan(); kamera(S,t,ox);
```

**Gerak khas**: tokoh melambai dan memantul pelan di setiap tempat, kepala menoleh dan memiring, berkedip, mulut bergerak; letupan
squash di tiap potongan; lompat kecil di kata kedua; hewan dan benda ikut hidup (ekor kucing, kepala kerbau mengunyah, ayam mematuk,
perahu terayun, buih maju-mundur, bendera berkibar, uap nasi naik); hujan miring di set malam, debu di cahaya hangat; kamera
mendorong pelan dalam tiap potongan.

**Jebakan**
- Lengan chibi pendek: tangan tidak sampai ke dahi atau atas kepala. Gerak "hormat" atau memegang topi tidak terbaca; pakai melambai,
  mengangkat benda, atau tangan di perut.
- Memutar benda pegangan lewat `rotation` sesudah `tegakkan()` tidak berefek (quaternionnya ditimpa); putar anak grupnya.
- Tanpa `RX` benda samping (kerbau, tiang bendera, pot) keluar bingkai 9:16; tanpa latar setinggi ±5 m bagian atas 9:16 kosong.
- ACES membuat toon pucat dan kusam; gaya ini memakai `NoToneMapping` dan cahaya total ≤ ±1,3.
- Papan nama yang terlalu tinggi tidak masuk 16:9; tempatkan di tinggi ±3 m, sedikit terpotong di tepi atas boleh, teksnya tidak.
- Bayangan topi, toples, dinding samping, atau tiang yang jatuh ke wajah membelah muka jadi gelap separuh: benda di dekat kepala
  diberi `castShadow=false`, dan matahari set dalam ruang dipasang dari depan.
- Teks pada tekstur kanvas memakai Nunito: daftarkan di `FONT` supaya digambar ulang sesudah huruf termuat.

**Jangan** memakai tokoh berproporsi biasa, garis kontur hitam, atau shading realistis mengilap; jangan memakai potongan lebih panjang
dari ±2 dtk atau takarir lebih dari satu kata sekaligus; jangan menyalin tempat, nama papan, atau urutan dari contoh: tempat, kostum,
dan kata tumbuh dari topik sendiri, dan nama warung atau sekolah selalu karangan.
