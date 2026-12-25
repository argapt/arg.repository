# Kartun 1930-an

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 40. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-kanvas.html` ditambah contoh terdekat `assets/contoh/kartun-berkarakter.html`.

Film kartun hitam-putih zaman piringan hitam. Tokoh benda atau hewan orisinal berbadan bulat hitam punya tangan dan kaki "selang karet" tanpa siku, sarung tangan putih, mata elips berpupil terpotong baji, dan sepatu besar. Seisi dunia (pohon, rumah, awan, lampu) memantul serentak mengikuti ketukan musik. Gambarnya bergerak 12 fps, sedangkan film di atasnya hidup 24 fps: butiran, kedip terang, goresan, debu, gerbang film bergoyang, dan vinyet bulat. Adegan dibuka dan ditutup dengan iris lingkaran, dan judul muncul di kartu berbingkai art deco.

**Cocok untuk**: sejarah ringan dan "dulu vs sekarang", asal-usul benda sehari-hari, fakta lucu, iklan bernuansa nostalgia, intro kanal.

**Starter dan setelan**
- `assets/starter-explainer-kanvas.html`, `POST={mode:0, cahaya:false, butir:.16, vig:.65}`, tanpa WebGL. Dari `kartun-berkarakter.html` diambil `SHOTS`, `kamera()`, `lapis()`, rig sendi (`translate` + `rotate` per sendi), squash & stretch, dan `sprite()` untuk latar yang dipanggang. `mata()` diganti mata baji; `sinar()`, `bokeh()`, `debu()` berwarna, dan rim light tidak dipakai.
- Dua jam: tokoh dan benda memakai `tq=Math.floor(t*12)/12` (on twos), sedangkan butiran, kedip, dan goyang gerbang memakai `Math.floor(t*24)`.
- **9:16**: tokoh utama skala 1,35 berkaki di (520, 1280); pohon dan rumah di x 70–1010 di atas garis tanah y 1290; iris berpusat (540, 900); kartu judul 860×520 di y 260–780; takarir pusat y 1420.
- **Huruf**: kartu judul dan angka **Bevan** 110–150 px; takarir **Bevan** 58 px (9:16: 66 px), putih tulang bergaris hitam 8 px, digambar per kata dengan jarak .42 em (spasi Bevan sempit dan tertelan garis tepi).
- **Palet wajib** (abu saja): hitam `#111111`, arang `#2E2E2E`, abu tua `#5C5C5C`, abu `#8E8E8E`, abu terang `#C4C4C4`, putih tulang `#ECEAE4`, sepia pass akhir `rgba(120,96,60,.08)` multiply.

**Resep teknis**
- Selang karet: lengan dan kaki = satu kurva kuadratik dari pangkal ke ujung, titik kendalinya digeser tegak lurus sebanding (panjang − jarak)/2 sehingga melengkung saat memendek; stroke hitam 22 px `lineCap round`, tanpa siku.
- Sarung tangan putih empat jari bergaris hitam dengan tiga garis jahit, sepatu oval besar, mulut lebar hitam berlidah abu, dan reaksi kaget (mata melotot 1,6×, badan meregang 1,3×).
- Pantul dunia: tiap sprite latar diberi `sy=1+.06*Math.sin(2π·ketukan)` dan `sx=1/sy` berpangkal di kakinya. Ketukan dari BPM musik (120 BPM = 2 Hz), fasenya berselang ±.2 antarbenda.
- Film (24 fps, semua dari `hash(k)`): gerbang bergeser ±1,5 px, lapis putih atau hitam berkedip ±.05, 0–2 goresan tegak tipis berumur 2–4 frame, 6–12 bintik dan rambut hitam, lalu vinyet oval kuat.
- Iris: topeng hitam dengan lubang lingkaran (`evenodd`) mengecil ke 0 dalam 0,5 dtk ke wajah tokoh, lalu membuka di adegan berikut.
- Kartu judul: garis ganda dan kipas di sudut, latar abu bertekstur, teks Bevan yang ikut memantul.

**Gerak khas**
- Seluruh dunia memantul di tiap ketukan.
- Tokoh berjalan memantul dua kali per langkah dengan antisipasi besar.
- Gerak on twos 12 fps, film berkedip terus.
- Pindah adegan selalu lewat iris.

**Jebakan**
- Tokoh 30 fps penuh terasa digital.
- Butiran dan goresan dari `Math.random` membuat render tidak deterministik.
- Abu tengah saja membuat bingkai buram; butuh hitam pekat dan putih tulang yang berkontras besar.
- Sendi siku membuat tokoh tampak seperti Stickman.

**Jangan**
- Menyalin tokoh tikus, kucing, atau pelaut terkenal dari era itu, termasuk telinga bundar hitamnya.
- Memberi warna selain sepia tipis.
- Memakai karikatur ras atau stereotip yang lazim di film zaman itu.
