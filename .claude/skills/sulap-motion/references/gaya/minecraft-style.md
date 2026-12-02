# Minecraft Style

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Dunia gim kotak-kotak dalam render 3D yang terang dan bersih: ruang dalam dengan dinding plester krem, lambri papan
cokelat tua, dan lantai papan kayu, berisi tokoh berkepala kubus dan properti balok. **Semua permukaan bertekstur piksel
kasar** (wajah 8×8 texel, baju, lantai, meja, kain), diperbesar tanpa penghalusan, dengan bayangan lunak dari cahaya siang
di kanan depan. Kamera setinggi dada mendorong pelan dari depan. Di atasnya ada overlay berita yang tajam: label pojok
mono "// DI …", judul huruf piksel bergaris terang dengan satu kata di kotak kuning, tag merah "ILUSTRASI", dan takarir bar
gelap yang menyorot kata aktif dengan kotak kuning. Pembedanya dari gaya Roblox: kepala KUBUS (bukan silinder), tekstur
piksel di semua permukaan (bukan bahan polos), dan ruang dalam berhuruf piksel (bukan kota dengan angka HUD).

Contoh lengkap: `assets/contoh/minecraft-style.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: rekonstruksi kejadian ("ilustrasi"), berita ringan dan cerita sekolah atau kantor, explainer untuk
penonton muda dan penggemar gim, serta adegan dengan beberapa tokoh dalam satu ruangan.

**Starter dan setelan**
- `assets/starter-explainer-3d.html`: render langsung ke kanvas (`antialias:true`) tanpa `POST`, dengan
  `toneMapping=NoToneMapping` supaya warna tekstur tidak pudar. Caranya: `render(t)` memanggil
  `renderer.render(scene,cam)` sebagai ganti `renderFrame(t)` starter, lalu `rtFull`, `postScene`, dan `POST` dibuang. Rig
  `SHOTS`/`kamera()`, jam `tl`, kontrol, dan MODUL SUARA dipakai apa adanya; contoh abu-abu bawaan diganti seluruhnya.
- Huruf overlay (HTML, bukan di dunia 3D): **Pixelify Sans 700** untuk judul 88 px (`-webkit-text-stroke:11px #f1e9dc;
  paint-order:stroke fill`), kotak kuning 82 px, dan takarir 58 px; **JetBrains Mono 800** untuk label 42 px (garis 9 px
  #f1e9dc) dan "ILUSTRASI" 36 px. Angka 0–9 di judul, kotak, dan takarir memakai **Jersey 25**
  (`font-family:'Jersey 25','Pixelify Sans'`, dimuat hanya angkanya lewat `&text=0123456789`), karena 5 Pixelify Sans sama
  dengan S.
- Palet wajib (sampel acuan, warna di layar): plester #d5cdbc/#d8cfbe (albedo ±3 % lebih terang), lambri #6a371b/#653215/#612d12/#54270f, lantai
  #ba8754/#c3925c/#c18d5a dengan nat #8f6238, meja #7a4219/#6e3a16 (nat #4f260c), kain kursi #333f39/#2e3933, bingkai #8a5028, langit
  jendela #afd9f5 + awan #fefefd, kulit #ca925c/#ce9762/#c78c57, rambut #120905, kemeja #dcd6ce, jas gelap #100e0f,
  celana #0e0a05/#201914, ponsel #a8c4dc. Overlay: teks #292115, garis #f1e9dc, kuning #fdd839, merah #d94d3b, bar
  takarir #2c241c α .95, kata belum #9b826a.
- Cahaya: `HemisphereLight(#ffffff, #f2ede4, .66)` + satu `DirectionalLight(#ffffff, .6)` dari (9,7,6) dengan
  `PCFSoftShadowMap` 2048, sehingga bayangan lunak jatuh ke kiri-belakang. Lantai dan dinding keluar sama terang dengan
  palet, sedangkan sisi kiri balok lebih gelap.

**Resep teknis**
- **Tekstur piksel** = kanvas kecil diisi per texel dari fungsi `f(x,y)` dengan `hash`. Pakai `magFilter=NearestFilter`
  dan **`anisotropy=1`**: di Chrome Windows (ANGLE/D3D) anisotropi > 1 mengaburkan perbesaran walaupun Nearest.
```js
function piksel(w,h,f,ulang){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){g.fillStyle=f(x,y);g.fillRect(x,y,1,1);}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.magFilter=THREE.NearestFilter;
  t.minFilter=GL2?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.generateMipmaps=GL2;t.anisotropy=1;
  if(ulang){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...ulang);}return t;}
const ac=(s,x,y)=>hash(s*131.7+x*17.31+y*7.13), pil=(L,r)=>L[Math.min(L.length-1,Math.floor(r*L.length))];
// papan mendatar 32×16: lajur 4 texel, nat 1 texel, satu sambungan acak per lajur (jangan tiap 16 → jadi pola bata)
const papanDatar=(pal,alur,s,tinggi=4)=>(x,y)=>{const b=Math.floor(y/tinggi),off=Math.floor(ac(s+9,b,0)*32);
  if(y%tinggi===tinggi-1||(x+off)%32===0)return alur;return pil(pal,ac(s+b,Math.floor((x+off)/32),0)*.6+ac(s,x,y)*.4);};
```
- **Kerapatan texel tetap**: tokoh 1/8 satuan (kepala 1×1×1 = 8×8 texel); lantai, lambri, meja 1/16. Muka balok berulang
  memakai `repeat = sisi / (lebarTekstur × texel)` per muka (`kotakUlang()` di contoh). Bahan bertekstur `Mt(t)` tanpa
  `color` (putih): warnanya sudah ada di tekstur, dan `color` yang sama menggelapkannya dua kali.
- **Tokoh** (proporsi sendiri, tinggi 3,5): kaki 0,5×1,25×0,5 bersendi di pinggul, badan 1×1,25×0,5, lengan 0,5×1,25×0,5
  bersendi di bahu (mesh digeser −0,625 di dalam grup sendi), kepala kubus 1. Enam bahan per balok
  `[+x,−x,+y,−y,+z depan,−z]`. Wajah 8×8: rambut dua baris atas, mata 2 texel (putih + gelap), hidung dan mulut 2 texel,
  kulit berderau tiga nada. Kacamata dan jilbab cukup texel di tekstur kepala (jilbab + selempang balok tipis di bahu).
- Pakaian = fungsi texel per muka: jas (kerah + dasi), seragam (kancing, saku, ikat pinggang), batik (motif belah ketupat).
  Lengan: baris bawah kulit (2 texel untuk lengan panjang, 6 untuk lengan pendek).
- **Properti**: meja panjang bertumpuk buku, jendela berkaca langit piksel (`MeshBasicMaterial`, tidak terkena cahaya),
  rak buku dengan punggung buku piksel berwarna.
- **Komposisi** (16:9, fov 35, kamera (−0,5, 2,5, 12,9) → (0,35, 2,45, 11,3), lihat (−0,2, 2,3, 0) → (0,15, 2,35, 0)):
  tokoh samping di x −3,1 (z −0,3) dan 3,5 → 2,86 (berjalan, z 0,1), tokoh tengah z −1,8, meja z −3,2, rak x ±4,3,
  dinding z −5,2, garis lantai-dinding di ±70 % tinggi layar.
- **9:16** (`TEGAK`): fov 50, kamera (0, 2,75, 16,6) → (0,25, 2,7, 15,2), lihat (0, 2,05, 0) → (0,1, 2,1, 0). Tokoh samping
  dirapatkan ke x −1,85 (z 0,1) dan 2,1 → 1,62 (z 0,4), rak ke x ±3,1, sehingga ketiga tokoh dan lengannya ada di x 130–930,
  benda di atas kepala di y ±560, dan kaki di y ±1230. Overlay: label (70, 150), judul (66, 222), kotak (70, 330),
  ILUSTRASI (70, 1236), takarir di bar selebar 860 px (x 70, `bottom:440px`) yang dibungkus `display:flex;flex-wrap:wrap`
  menjadi dua baris. Ukuran huruf sama dengan 16:9 karena huruf piksel tebal 58–88 px tetap terbaca.

**Gerak khas**: dorong kamera ±10 % dalam 8 dtk (35 % kubik + 65 % linear). Tokoh tengah mengangkat benda lurus di atas
kepala (lengan ∓172°) sambil memantul pelan; tokoh kiri menjangkau rak (lengan −150°, bergoyang ±0,12); tokoh kanan
berjalan membawa tumpukan buku di depan dada (kedua lengan −48° ke depan, kaki berayun ±0,25); kepala menoleh. Kotak
kuning judul pop di ±1,8 dtk; takarir berganti kata tiap 0,5 dtk (sudah = putih, aktif = kotak kuning, belum = abu), lalu
kalimat kedua di ±4 dtk. Dengan VO, waktu tiap kata diambil dari "Waktu per kata" di `references/suara-elevenlabs.md`.

**Gestur rig tanpa siku**: yang terbaca hanya gerak lurus dari bahu, yaitu mengangkat benda di atas kepala, menjangkau
ke atas-samping, membawa di depan dada, dan melambai. Untuk menunjuk benda jauh, putar badan ke arah sasaran lalu arahkan
lengan dengan `quaternion.setFromUnitVectors((0,−1,0), arah)`, dengan arah dihitung dari posisi layar bahu ke sasaran.
Menyentuh wajah terbaca sebagai "angkat tangan", jadi ganti dengan kepala menunduk atau menoleh. Di 9:16, periksa ujung
lengan dengan `snap.mjs --nilai` (proyeksi `lengan.localToWorld(new THREE.Vector3(0,-1.25,0))`) supaya tidak menembus
tokoh lain.

**Jebakan**
- Tekstur kabur walaupun `NearestFilter`: anisotropi > 1 (lihat atas).
- Nat papan tiap 16 texel berselang dua lajur terbaca sebagai dinding bata; sambungan harus jarang dan acak.
- Langit ACES dan sinar hangat menguningkan plester; pakai `NoToneMapping` dan cahaya putih.
- `Object.assign(mesh,{position:…})` melempar galat (`position` hanya-baca) dan halaman tidak pernah `ready`.

**Jangan** memakai logo, nama, UI, blok khas (tanah berumput, peti, batu bijih), tekstur asli, atau tokoh bawaan gim mana
pun; jangan meniru tokoh nyata, ruang sidang, atau topik acuan, dan tulis "ILUSTRASI" bila adegan merekonstruksi kejadian.
