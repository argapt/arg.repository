# Neon gelap

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Ilustrasi malam yang nyaris hitam. Benda-bendanya gelap dan buram (tumbuhan, batu, hewan, gedung) dan hanya terbaca
dari garis tepi neon tipis yang bercahaya: sian, hijau-toska, dan ungu. Cahaya adalah pemeran utamanya. Kanvas cahaya
dijumlahkan di atas kanvas benda lalu di-bloom, sehingga setiap garis berpendar lembut. Momen puncaknya adalah sengatan:
busur listrik prosedural bercabang menyambar, adegan menyala sekejap, gelombang kejut merambat dan mendorong partikel serta
tumbuhan, warna terbelah (aberasi), lalu semuanya meredup dan menyisakan busur kecil yang merayap serta percikan.

Contoh lengkap: `assets/contoh/neon-gelap.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: listrik dan energi, hewan bioluminesen, petir dan badai, dunia mikro di dalam tubuh (sel, bakteri,
saraf), kota malam, sains yang "menyala", serta intro dan teaser yang dramatis.

**Starter dan setelan**
- `assets/starter-explainer-kanvas.html`, `POST={mode:2, vig:.5, butir:.078, wob:1.1}`. Tiap frame: `mulai(null)` (BENDA
  kosong, latar dari shader `POST.latar`) atau `mulai('#04101f')` bila latar cukup warna rata.
- Per frame isi `POST.flash`, `POST.bloom=1.05+.45·flash`, `POST.kejut` (detik sejak sengatan, −1 = mati),
  `POST.kejutX/Y` (px layar), `POST.ca=.006·e^(−3,5d)`, dan `POST.ekspos` (turun .13 sesaat sebelum sengatan).
  Saat benturan isi juga `GOYANG.kuat=e^(−4,2d)`.
- Teks: pil JetBrains Mono 700 `#E8FBFF` di atas `rgba(3,12,26,.55)` dengan garis `rgba(140,225,255,.3)`. Takarir Rubik
  800 putih dengan bayangan `0 6px 0 rgba(2,8,20,.55), 0 18px 44px rgba(2,8,20,.8)` dan kata kunci `#FFD640`; waktu tiap kata dari
  "Waktu per kata" di `references/suara-elevenlabs.md`.
- **9:16** (`TEGAK`): posisi dunia ditulis per rasio (`TEGAK?a:b`). Contoh: menara `TX` 360 (layar x ±260–475), puncak y 595,
  tinggi ±500 px (16:9 ±350), bukit depan y 1136–1205, kota `kotaY` 1100, pohon x 820; awan asal petir (860, −170) sehingga kanal petir
  ±900 px membelah langit. Nilai y relatif di `POST.latar` (pita awan .42–.64, pendar kota .66, hujan .55–.72) disusun untuk
  cakrawala 16:9 di 68 % tinggi; cakrawala 9:16 di 57 %, jadi contoh memakai `y=P.y/uRes.y*1.19`. Titik flash awan dalam
  (piksel layar) ikut dipindah. Rumput depan 22 bilah, dasar y 2000, panjang ×1,4 (ujung ±1200–1640). Kamera z 1 → 1,085.
  Pil (72, 150); takarir 76 px di kotak `left:70px;right:150px` (≤ 860 px per baris) mulai y 1230, sampai tiga baris.
- Palet wajib (dari acuan):
  - latar `vec3(.05,.17,.27)→(.02,.08,.18)→(.006,.024,.065)` (atas ke bawah), panggung `#04101f`;
  - isi benda `rgba(2,10,22,.97)` / `#01050b`, badan tokoh `#0a1830 #11294a #1b3e66`;
  - tepi neon `rgb(70,255,205)` (rumput), `rgb(80,215,255)` (daun depan), `rgb(120,205,255)` (akar, dahan, rangka), `rgb(90,175,235)` (benda jauh);
  - tepi tokoh dalam 3 goresan `rgb(30,140,255)` 11 px α.15 · `rgb(85,212,255)` 4,4 px α.7 · `rgb(228,250,255)` 1,8 px α.95; sirip `rgb(190,165,255)`;
  - aksen hangat `rgba(245,125,50,.85)`; partikel sian, hijau, dan ungu;
  - dunia sel: dasar `#030814`, sian `#3FF3FF`, magenta `#FF3FD8`, hijau asam `#8CFF4F`, jingga `#FFB347`.

**Resep teknis**
- **Dua kanvas**: isi gelap ke `g`, garis neon ke `gc` (`lighter`). Benda di depan cahaya menutupnya dengan
  `gelap()` → isi jalurnya di `gc` → `terang()`. Tanpa langkah ini, cahaya di belakang tembus ke depan.
- **Bilah** (rumput, akar, ranting, batang): tulang 18 ruas dengan sudut `a0 + cv·s + amp·sin(t·fr+ph−1,6s)·s² + dorong·s²`
  dan lebar menurut profil. Isinya di `g`, tepi satu sisinya `pEdge` di `gc` dengan alfa `ra·(1+3,4·flash·dekat)`.
  Dorongan gelombang kejut `sk·e^(−2,2d)·sin(13d)` ditunda `jarak/1500` dtk.
- **Busur listrik** dari `hash`, dipilih ulang 20 kali per detik:
```js
function genBolt(X,Y,x0,y0,x1,y1,seed,rough,n){X[0]=x0;Y[0]=y0;X[n]=x1;Y[n]=y1;const dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy)||1,px=-dy/len,py=dx/len;
  for(let st=n;st>1;st>>=1){const h=st>>1;for(let i=h;i<n;i+=st){const o=(hash(seed+i*1.37+st*.113)-.5)*rough*len*(st/n),q=(hash(seed*1.7+i*.71+st)-.5)*.25*len*(st/n);
    X[i]=(X[i-h]+X[i+h])*.5+px*o+dx/len*q;Y[i]=(Y[i-h]+Y[i+h])*.5+py*o+dy/len*q;}}}
function strokeArc(c,I,wk){for(const [col,a,w] of [['rgb(40,100,255)',.09,10],['rgb(90,170,255)',.32,5.5],['rgb(175,226,255)',.85,2.6],['#fff',1,1.25]]){
  c.strokeStyle=col;c.globalAlpha=Math.min(1,a*I);c.lineWidth=w*wk;c.stroke();}}
// seed = i*31.7 + floor(t*20)*7.13 (kedip 20 fps); kekasaran .62, 64 titik; 3 cabang (32 titik, .7) dari titik 10–52;
// sprite putih di pangkal & ujung. Kanal petir yang menetap: seed tetap, hanya kecerahan yang berkedip.
```
- **Amplop sengatan**: `flash = clamp(d/.035)·e^(−3d) + Σ kuat·e^(−11(d−offset))` (susulan `[.17,.7, .41,.5, .78,.3, 1.3,.18]`)
  dikali kedip `.86+.14·hash(floor(t·30))`. Pengisian `sm(t0−.9, t0, t)` membuat badan menyala berurutan sebelum sengatan.
- **Latar shader** (`POST.latar`): kedalaman air atau langit, kaustik Voronoi, berkas sinar sudut, dan flash lokal di
  sekitar `uP.xy`. `gLampu` membiarkan berkas sinar ikut menyinari benda.
- **Prakomputasi pada saat sengatan** (sekali, deterministik): pusat kejut, arah kabur tiap ikan atau partikel (menjauh
  dari titik terdekat), tunda dorongan tiap bilah, dan jalur percikan.
- Paralaks 5–6 lapis `lapis(ctx,f)` f = .35–.6 (jauh), 1 (subjek), 1,2–1,45 (depan). Partikel, bokeh, dan gelembung ada di `gc`.

**Gerak khas**: tubuh berombak terus, pita cahaya merambat kepala→ekor saat mengisi, lalu SENGATAN: busur ke segala arah,
flash, gelombang kejut, aberasi, guncang 18 px, ikan berhamburan, dan tumbuhan terdorong. Sesudahnya meredup dengan busur
merayap 16 fps dan percikan jatuh. Di sela itu plankton berkelip, gelembung naik, bokeh hanyut, dan hujan menyala saat flash.

**Jebakan**
- Lupa `gelap()` untuk benda depan, sehingga garis neon di belakangnya tembus.
- Kanvas BENDA yang diisi hitam menutup `POST.latar`. Pakai `mulai(null)` bila latar dari shader.
- Busur dengan seed tetap tampak mati, sedangkan seed acak per frame berkedip kasar. Pilih ulang per 1/20 dtk, kecuali kanal petir utama.
- Bloom dari kanvas CAHAYA saja. Benda gelap yang dicat terang di BENDA tidak ikut berpendar.
- Garis neon di atas 3 px plus bloom menjadi tabung tebal. Tepi 1,2–2,6 px, pendar dari goresan lebar beralfa rendah.

**Jangan** memakai latar biru terang atau abu-abu, isi benda yang cerah, atau lebih dari tiga warna neon per adegan
(sian adalah pemeran utamanya, ungu dan hijau aksen, jingga hangat paling sedikit).
