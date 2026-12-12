# Papercraft

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Foto meja prakarya yang hidup: alas potong hijau bergaris kisi putih tipis di atas meja kayu, difoto miring dari atas
dengan blur kedalaman (latar kayu dan ujung alas kabur). Di atasnya berdiri **model kertas kotak hasil lipatan**
berwajah cetak, misalnya hewan, gedung, atau alat, yang tepinya terang di garis lipat dan kertasnya agak bertekstur.
Semua teks ditulis di **kartu tenda** putih yang berdiri sendiri: strip biru, hijau, kuning, atau oranye di atas, teks
hitam tebal membulat, dan kata kunci oranye atau biru. Di sekitarnya ada perkakas prakarya seperti lem stik ungu,
penggaris logam, pensil, selotip oranye, pita kertas kuning, dan potongan kertas warna. Angka tumbuh sebagai grafik
balok kertas warna-warni, dan momen puncaknya ditandai bintang kertas emas. Kamera bergerak pelan dan menyorot meja
bergantian. Kartu tergeletak datar lalu berdiri terlipat, model dilipat dari jaringnya atau melompat masuk.
Berbeda dari Kertas pop-up (diorama kertas berlapis berengsel di halaman buku, langit kertas, malam bertepi sobek):
di sini benda adalah **model 3D kotak tertutup** yang dipotret di meja kerja sungguhan, tanpa takarir lapisan.

Contoh lengkap: `assets/contoh/papercraft.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai
titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: "bagaimana… bisa…?" yang punya pelaku dan alur (uang, tabungan, rantai makanan, cara kerja aplikasi),
proses sebab-akibat, angka yang tumbuh dari waktu ke waktu, materi sekolah dan edukasi anak, explainer produk yang
ramah. Satu sorotan kamera = satu langkah (pelaku → aliran → hasil angka → kesimpulan).

**Starter dan setelan**
- `assets/starter-explainer-3d.html`. `NoToneMapping`, `rtFull` multisampel + `DepthTexture` → satu pass blur
  kedalaman 24 ketukan (`POST={dofKuat:.62,dofR:22,vig:.34,expo:1.05}`, 9:16 `dofKuat:.48` supaya label depan terbaca), fokus = jarak kamera → titik lihat tiap frame.
  `antialias:false` (multisampel dari render target). `PCFSoftShadowMap`, satu lampu meja berbayangan 2048 (frustum ±11,
  ikut fokus dan dipatok ke texel lewat `aimKey()`) + `HemisphereLight('#ffffff','#8a6a50',.5)`, lampu `.72` dari `(-7,14,9)`.
- Kamera: `SHOTS` + `jalur()`, satu wilayah meja per langkah, pindah 0,8–1,2 dtk, selebihnya geser pelan.
  16:9: fov 30, jarak ke titik lihat 10–12,2 (akhir 14,2–14,9), elevasi 30–33°; kartu judul 6 × 2 di jarak 11,7 → 10,1.
- **9:16** (`TEGAK`): fov 46, jarak 12,9–14,7 (akhir 15,2–15,8), elevasi 35–38°. Lebar pandang di fokus = 2·d·tan23°·0,5625
  (d 13 → 6,2 unit); kartu dan model harus di dalam 860/1080 lebar itu (x 70–930). Titik lihat diletakkan ±.5 di belakang
  pusat benda supaya isi turun ke tengah layar (kayu meja mengisi ±30 % atas). Tata letak **ditumpuk ke belakang**,
  bukan ke samping: pelaku depan di z +2,3, tujuan di belakang z −1,3, kartu angka di belakang-kiri; grafik dengan kartu
  skor di depan balok; kartu judul 3 baris (lebar 4,6, panel 2,6) alih-alih 2 baris (6 × 2). Jarak kamera di judul
  tidak kurang dari 12,5 supaya kartu tetap ≤ 860 px; teks strip yang terlalu panjang dimampatkan mendatar (`scale(k,1)`).
- Huruf: **Fredoka 700** untuk semua isi kartu (judul 118 px kanvas = ±100 px layar, angka 118, label 76),
  **Fredoka 600** untuk teks strip (huruf kapital berspasi) dan baris kecil. Kanvas kartu 200 px per unit dunia.
  Teks strip dan baris kecil tetap ≥ 34 px di layar; baris yang terlalu kecil dibuang, bukan dikecilkan.
- Palet wajib: alas potong `#2d6a47` (sisi `#2a6243`, kisi putih alfa .2, tiap 5 kotak .38, garis 45° .07), meja kayu
  `#b8723a` + serat `rgba(120,62,24)` dan `rgba(232,170,110)`, latar/kabut `#5a3720 #6b4428`; kertas kartu `#FBF8F1`,
  teks `#24232B`, kata kunci `#F06A22` (oranye) dan `#2F66B8` (biru); strip `#2F66B8 #2E9B5A #F2B632 #F06A22`; balok grafik
  `#E8692E #F2B632 #2F66B8 #1F9A8A #3FA34D`; emas `#E9B33C`, bintang `#F4BC3C`; lem stik ungu `#7B54B8`, pensil `#3E7BD0`,
  selotip `#F07A2A`; merah bendera `#E2453A`. Model mengambil 1–2 warna dari palet ini (contoh: pink `#F4A3B5/#E3849C`,
  bank putih `#F5F1E8` + biru).

**Resep teknis**
- **Kertas** = kanvas berwarna dasar + bintik serat `hash` (`kertas()`), lalu `lipatan()`: tepi lipat terang (warna di-lerp
  60 % ke putih, tebal 3 % sisi pendek) dan garis cetak tipis di dalam. Semua material `matK(tex)` =
  `MeshStandardMaterial({map, bumpMap:SERAT, bumpScale:.006, roughness:.9})`; muka polos memakai `polos(hex)` (tersimpan).
- **Model kotak** `kotak(w,h,d,warna,{pz,py,…})` = `BoxGeometry` bertekstur per muka (urutan +x −x +y −y +z −z), alas di
  y 0. Wajah: muka depan digambar di kanvas (pipi, mulut, jendela), **mata berupa mesh** (oval gelap + kilau) supaya bisa
  berkedip dan melirik; moncong, telinga, kaki, ekor = kotak kecil tambahan. Tokoh selalu berwajah lengkap.
- **Model dilipat dari jaring**: dasar + 4 dinding (grup berengsel di tepi bawah, `rotation.x/z = ±π/2·(1−f)`) + tutup
  (anak dinding belakang, `rotation.x = −π/2·(1−f)`), `f = spring((t−t0−i·.11)/.6)`; atap prisma
  (`CylinderGeometry(r,r,l,3)` → `rotateZ(π/2)`, `rotateX(−π/2)`, `scale(1,.55,1)`) dan bendera meletup sesudahnya.
- **Kartu tenda** `tenda(w,L,o)`: dua panel `BoxGeometry(w,L,.016)` berengsel di bubungan, depan bertekstur, belakang
  polos. `lipat(f)`: `p=72°·f`, depan `z=cos(p)·L`, `rotation.x=p−π/2`; belakang `z=−cos(p)·L`, `rotation.x=π/2−p`.
  f 0 = lembar datar dengan muka menghadap atas (terbaca dari kamera), 1 = berdiri. `gambarKartu()` menulis strip, garis
  bawah, dan baris berwarna campur (`teksBaris()` mengecilkan semua baris bersama bila terlalu lebar).
- Kartu angka digambar ulang hanya bila nilainya berubah (`gambarUlang(tex,kunci)`), jadi tetap fungsi dari t.
- **Alas potong** = satu tekstur kanvas 2048 × 1058 di muka atas `BoxGeometry(30,.06,15.5)`; meja = bidang 140 × 90
  bertekstur kayu berulang 5 × 4. Potongan kertas = satu `InstancedMesh` (±50) dengan `setColorAt`, menjauhi benda utama.
- **Pita kuning berpanah** = ribbon dari `CatmullRomCurve3` (lebar .3, sedikit berombak) yang tumbuh lewat
  `setDrawRange`, mata panah segitiga meletup di ujung. Koin kertas emas melompat di atasnya (`getPointAt(u)`).
- **Grafik** = balok kotak (alas y 0, `scale.y = spring`), satu per .55 dtk, di belakang kartu dasar yang menutup kakinya;
  kartu skor menghitung ke nilai balok terakhir; bintang `ExtrudeGeometry` 5 sudut ber-bevel meletup di atasnya.

```js
function tenda(w,L,o,PX=200){const g=new THREE.Group(),th=.016,tex=kanvasTeks(Math.round(w*PX),Math.round(L*PX),gambarKartu(o));
  const geo=new THREE.BoxGeometry(w,L,th);geo.translate(0,L/2,0);const blk=matP('#f6f3ec');
  const depan=new THREE.Mesh(geo,[TEPI_PUTIH,TEPI_PUTIH,TEPI_PUTIH,TEPI_PUTIH,matK(tex,{roughness:.82}),blk]);
  const belakang=new THREE.Mesh(geo,[TEPI_PUTIH,TEPI_PUTIH,TEPI_PUTIH,TEPI_PUTIH,blk,blk]);g.add(depan,belakang);bayang(g);const S=72*Math.PI/180;
  return {g,tex,lipat(f){const p=S*f,c=Math.cos(p)*L;depan.position.set(0,0,c);depan.rotation.x=p-Math.PI/2;belakang.position.set(0,0,-c);belakang.rotation.x=Math.PI/2-p;}};}
function tendaJalan(T,t,t0){const u=t-t0;T.g.visible=u>=0;if(u<0)return;T.g.scale.setScalar(Math.min(1,.25+u/.12*.75));T.lipat(spring((u-.12)/.75));}
const spring=x=>x<=0?0:1-Math.exp(-5.5*x)*Math.cos(10*x);
```

**Gerak khas**: kartu judul tergeletak lalu berdiri dengan engsel berpegas sementara kamera mendorong pelan; kamera
berpindah ke wilayah meja berikutnya (0,8–1,2 dtk) lalu terus bergeser pelan; model melompat masuk tiga kali dengan
mampat saat mendarat atau dilipat dari jaringnya dinding demi dinding; label tenda kecil berdiri di depan tiap pelaku;
benda kecil (koin, kertas) melompat di pita kuning, pelaku memampat saat melepas dan bergoyang saat menerima;
balok grafik tumbuh satu per satu sambil angka kartu skor menghitung; bintang emas meletup dan berputar pelan;
penutup = kamera mundur lebar dan kartu kesimpulan panjang berdiri di depan. Selalu ada kedip, napas, dan lirikan mata.

**Jebakan**
- Kartu yang muncul datar di atas benda lain (jaring yang belum terlipat, balok) saling tembus: jadwalkan kartu sesudah
  benda di bawahnya berdiri, atau letakkan di luar jejak datarnya (panjang panel L ke depan dan ke belakang).
- Kartu dasar grafik terlalu jauh di depan tidak menutup kaki balok: jarak z ke balok ≤ tinggi kartu × cos(elevasi) / sin(elevasi).
- Teks kecil (strip, baris kedua) di kartu sempit jatuh di bawah 34 px di 9:16: buang barisnya atau lebarkan kartu.
- Tanpa `lipatan()` model tampak seperti plastik; tanpa blur kedalaman tampak seperti render CAD, bukan foto meja.
- ACES menggelapkan hijau alas dan membuat kertas putih kusam: tetap `NoToneMapping`, atur terang lewat lampu (putih ±.9).
- Meja yang berhenti di belakang alas memperlihatkan latar: bidang meja harus jauh lebih besar + kabut cokelat.

**Jangan** memakai takarir lapisan, pil topik HTML, garis kontur hitam, warna neon, butiran film, atau bahan mengilap
selain penggaris dan bintang; semua benda adalah kertas atau perkakas prakarya nyata, dan tidak menyalin tokoh, kartu,
atau angka dari contoh: model, kalimat, dan angkanya tumbuh dari topik sendiri.
