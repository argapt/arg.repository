# Gaya dunia — gaya explainer 5–90

Gaya explainer nomor 5–90 di tabel "Langkah nol" `explainer.md` masing-masing membangun **dunia dengan aturan
visualnya sendiri**, dari gim berpiksel, rekaman kamera video tua, dan mainan bata sampai lukisan cat minyak, papan
tulis kapur, halaman manga, dan grafik data. Resep gaya 5–12 ada di berkas ini. Resep gaya 13–90 masing-masing satu
berkas di folder `references/gaya/` (tautannya di kolom Gaya); baca hanya berkas gaya yang dipilih.
Semua hukum di `SKILL.md` tetap berlaku penuh: bukan slide, deterministik, gaya tumbuh dari tema, dan
teks yang hidup.

| # | Gaya | Nuansanya | Cocok untuk | Starter | Setelan |
|---|---|---|---|---|---|
| 5 | 8-Bit Pixel Art | gim platform 8-bit tanpa VO: grid kasar, warna datar, kota malam ungu, koin, HUD skor, kotak dialog yang diketik, efek gim di tiap aksi | fakta dan angka yang "dikumpulkan", intro kanal gim, konten anak | `starter-explainer-piksel` | `LW=160, LH=90`, tanpa POST, `vo:[]` + efek dari tabel `AKSI` |
| 6 | Liminal Horror | rekaman kamera video 90-an yang nyaris gelap, derau tebal, satu cahaya kuning, OSD REC | misteri, ruang kosong, teaser yang menegangkan | `starter-explainer-3d` | `POST.mode=2` (VHS), render 0,24 resolusi |
| 7 | Lego | foto mainan bata yang bersih dan terang: gedung primer jenuh berdinding mulus berjendela kotak, tonjolan hanya di pelat, pohon low-poly, figur bata berkepala silinder kuning berhelm, siang biru cerah → malam lavender lembut dengan jendela kuning dan bokeh, judul berkotak kuning, takarir pil gelap | cerita kota dan kehidupan sehari-hari, siang → malam atau sebelum → sesudah, profesi, konten anak | `starter-explainer-3d` | `NoToneMapping`, `rtFull` + blur kedalaman (pita per bidikan), silau layar, warna malam lavender di pass akhir |
| 8 | PS1 Game | kota 3D ala gim konsol 32-bit: depan tajam, makin jauh makin buram berkabut, tokoh berwajah; judul piksel merah bergaris hitam, subtitle piksel | kehidupan kota, "kenapa…?" sehari-hari, nostalgia gim | `starter-explainer-3d` | resolusi penuh + DepthTexture 24-bit, blur jauh `jauhMulai:22.5`, `jauhPenuh:55`, `blurMaks:20` |
| 9 | Stickman | stickman berkepala bulat putih berpeci di kamar 2D datar; cahaya berganti sinematik malam biru → letupan emas → siang krem; takarir serif miring berkata aktif emas | kebiasaan sehari-hari sebelum-sesudah, "kenapa…?", cerita motivasi, iklan satu tokoh | `starter-explainer-panggung` | malam = persegi multiply `#3A50C4`, cahaya `screen` + `radialGradient`, tanpa filter blur |
| 10 | Low-Poly 3D | ruang 3D kalem berbayang halus, atap pelana, blur kedalaman, kotak judul kuning | gaya hidup, makanan dan minuman, cerita tempat | `starter-explainer-3d` | `POST.mode=0` + pass blur kedalaman |
| 11 | Roblox | video cerita "Di kota ini...": tokoh balok berkepala silinder di kota gim siang yang rumahnya jauh lebih besar dari tokoh, potongan ±2 dtk, takarir satu kata, cincin suara; angka HUD bila ceritanya tentang angka | cerita warga sekota, kebiasaan sehari-hari, uang, kuota, skor, apa pun yang naik-turun | `starter-explainer-3d` | render langsung + ACES, tanpa grain; cahaya dan kabut per bidikan |
| 12 | 3D Cutaway | diorama halaman rumah dari atas, tanah terpotong memperlihatkan lapisan di bawahnya | air dan tanah, pipa, akar, "apa yang ada di bawah halaman rumah" | `starter-explainer-3d` | render langsung + ACES, cahaya mendung lunak |
| 13 | [3D sinematik](gaya/3d-sinematik.md) | foto 3D realistis dari dekat: permukaan nyata dua skala, matahari rendah keras, bayangan panjang, butiran film | antariksa, bencana alam, laut, gurun, benda nyata dari dekat, kesan dokumenter | `starter-explainer-3d` | render penuh + ACES; lapis langit lalu lapis dunia; mode 0 diganti shader film (butiran, vinyet) |
| 14 | [Poster retro](gaya/poster-retro.md) | adegan 3D dicetak ulang seperti poster sablon 1950–70-an: 5–6 tinta, raster titik bersudut, pelat meleset, kertas berserat | sains dan antariksa, poster wisata, sejarah abad ke-20, iklan bernuansa nostalgia | `starter-explainer-3d` | `POST` diganti shader cetak dari `rtFull` |
| 15 | [Cat minyak](gaya/cat-minyak.md) | adegan 3D dilukis ulang dengan cat minyak: sapuan Kuwahara, impasto, kanvas, pernis hangat | sejarah, legenda, bangunan tua, pemandangan alam dramatis | `starter-explainer-3d` | `POST` diganti rantai 5 pass; radius sapuan ±5 px |
| 16 | [Diorama 3D](gaya/diorama-3d.md) | dunia miniatur bersegi tajam dari udara saat senja: flatShading, warna per ketinggian, laut berfaset, kabut jingga | gunung api dan bencana, pulau, kota pelabuhan, rute, peristiwa yang menyebar di peta | `starter-explainer-3d` | multisampel 4×, ACES 1,08, komposit vinyet + butiran, tanpa blur kedalaman |
| 17 | [3D mengilap](gaya/3d-mengilap.md) | krom dan kaca memantulkan kotak cahaya studio di lantai cermin hitam, pendar biru, flare anamorfik | fisika ekstrem, teknologi dan produk, logam mulia, benda istimewa | `starter-explainer-3d` | ACES 1,05, pantulan planar (dua render per frame), shader flare |
| 18 | [Kartun berkarakter](gaya/kartun-berkarakter.md) | tokoh kartun orisinal yang berkedip dan berekspresi, rim light, dunia berlapis blur, berkas sinar, bokeh | sains hewan dan tubuh, "kenapa…?" sehari-hari, anak dan keluarga | `starter-explainer-kanvas` | `POST.mode=0`, tanpa WebGL |
| 19 | [Cat air](gaya/cat-air.md) | lukisan cat air bergerak di kertas cold-press: tepi luber bergoyang 8 fps, granulasi, palet senja | geografi dan alam, fenomena langit, perjalanan, konten anak yang lembut | `starter-explainer-kanvas` | `POST.mode=1` (shader kertas) |
| 20 | [Neon gelap](gaya/neon-gelap.md) | benda gelap bertepi neon di malam pekat, bloom, busur listrik, gelombang kejut | listrik dan energi, bioluminesensi, petir, dunia mikro, intro dan teaser | `starter-explainer-kanvas` | `POST.mode=2` (komposit + bloom) |
| 21 | [Kertas pop-up](gaya/kertas-pop-up.md) | diorama kertas 3D berlapis: tepi potongan terang, bayangan lembut, benda berwajah berdiri dengan engsel berpegas | geografi dan peta, cerita tempat dan benda, sains anak, proses berurutan | `starter-explainer-3d` | mode 0 tanpa butiran, ACES .9, vinyet CSS ungu |
| 22 | [Pixel Art 16-bit](gaya/pixel-art-16-bit.md) | pixel art senja yang halus: palet 24 warna, dither, paralaks 7 lapis, tokoh berwajah ekspresif 12 fps | fakta sehari-hari yang dibawakan satu tokoh, "level", intro kanal gim, anak | `starter-explainer-piksel` | `LW=216, LH=384` (16:9: 384×216), bloom JS + `AURA` |
| 23 | [Ukiran tembaga berwarna](gaya/ukiran-tembaga-berwarna.md) | adegan 3D jadi cetakan ukiran yang diwarnai tangan: arsir mengikuti bentuk, kontur tinta, cat air tipis, kertas rag | sejarah abad ke-17–19, biografi, penemuan, kota dan istana lama | `starter-explainer-3d` | render target RGBA + `DepthTexture`, satu pass arsir layar penuh |
| 24 | [Mainan kayu 3D](gaya/mainan-kayu-3d.md) | foto makro mainan kayu dan bebek karet di karpet pastel, cahaya studio lembut, papan judul kayu; video berhitung 18–20 dtk dengan VO pendek dan musik anak | anak dan keluarga, berhitung, warna dan bentuk, kebiasaan baik | `starter-explainer-3d` | `rtFull` + pass blur kedalaman |
| 25 | [Denah 3D](gaya/denah-3d.md) | pena menggambar denah, dinding naik jadi rumah 3D putih berlabel pil, tur setinggi mata dengan kartu ruang, tampak depan beratap + kartu listing | agen properti, developer, kontrakan/kos, tata letak toko/kantor/sekolah, renovasi | `starter-explainer-3d` | `NoToneMapping`, `rtFull` + blur kedalaman, bidang potong pena |
| 26 | [3D explainer](gaya/3d-explainer.md) | bengkel 3D kartun lembut, bodi benda tembus pandang memperlihatkan isinya, kartu data bermeteran | cara kerja mesin dan alat, meluruskan mitos teknis, "apa isinya?" | `starter-explainer-3d` | `NoToneMapping`, `rtFull` + blur tipis + vinyet hangat |
| 27 | [Chalkboard Style](gaya/chalkboard-style.md) | papan tulis hijau berbingkai kayu: tangan menulis, menggambar, lalu menghapus kapur warna-warni | "kenapa…?", rumus dan langkah, materi sekolah, edukasi anak | rig `starter-explainer-piksel` | satu kanvas penuh, tanpa WebGL |
| 28 | [Sketsa pensil](gaya/sketsa-pensil.md) | ilustrasi grafit monokrom: arsir silang rapat, tokoh komik bermata besar, gelembung tulisan tangan | cerita orang pertama, misteri ringan, pengalaman sehari-hari, psikologi | rig `starter-explainer-piksel` | satu kanvas penuh, tanpa WebGL |
| 29 | [Manga page](gaya/manga-page.md) | halaman manga hitam-putih: panel miring masuk satu per satu, raster titik, efek bunyi katakana | proses bertahap, teknologi dan sains sehari-hari, sebelum-sesudah, remaja | rig `starter-explainer-piksel` | satu kanvas penuh, tanpa WebGL |
| 30 | [Quiz Style](gaya/quiz-style.md) | panggung kuis TV: kisi lampu, kartu soal, tombol A–D, jawaban benar menyala, maskot bereaksi | kuis pemancing komentar, tebak fakta, uji pengetahuan produk | `starter-explainer-panggung` | semua digambar `render(t)`, tanpa tween; tanpa WebGL |
| 31 | [Grafik balap](gaya/grafik-balap.md) | bar berbendera saling menyalip, tahun besar transparan berganti tiap tahun, stiker SALIP!, garis waktu; tanpa VO (musik + efek suara) | perbandingan dari waktu ke waktu, "siapa menyalip siapa", berita data | `starter-explainer-data` | satu kanvas 2D, tanpa WebGL; data nyata bersumber atau ditandai "data contoh" |
| 32 | [Minecraft Style](gaya/minecraft-style.md) | ruang dalam dan tokoh balok berkepala kubus, tekstur piksel kasar di semua permukaan, overlay berita | rekonstruksi kejadian ("ilustrasi"), cerita sekolah/kantor, penonton muda | `starter-explainer-3d` | render langsung tanpa `POST`, `NoToneMapping`, tekstur `NearestFilter` + `anisotropy` 1 |
| 33 | [Komik pop art](gaya/komik-pop-art.md) | komik berwarna di kertas krem: panel bertitik Ben-Day biru dan kuning-jingga, tokoh berkulit bertitik merah muda, balon kata, ledakan bintang berangka, efek bunyi miring berwarna, kamera membaca panel demi panel | "bagaimana cara kerja…?", proses bertahap, angka dan persen yang dramatis, edukasi remaja | rig `starter-explainer-piksel` | satu kanvas penuh, tanpa WebGL; panel di satu lembar + kamera (z 1 → 1,025, pindah 0,6 dtk) |
| 34 | [Wayang siluet](gaya/wayang-siluet.md) | teater bayangan: siluet kertas berlubang hias dengan kaca hijau/merah, layar jingga yang lampunya berdenyut, papan bertali, boneka bertangkai, gunungan pembuka dan penutup | legenda, fenomena langit, sejarah, proses bertahap, anak dan budaya | rig `starter-explainer-piksel` | satu kanvas penuh, tanpa WebGL; siluet dipanggang + lubang `destination-out`, blur murah dengan perkecil-perbesar |
| 35 | [Papercraft](gaya/papercraft.md) | foto meja prakarya: model kertas kotak berwajah cetak di alas potong hijau berkisi, kartu tenda berstrip yang tergeletak lalu berdiri terlipat, koin dan grafik balok kertas, bintang emas, blur kedalaman | "bagaimana… bisa…?", proses sebab-akibat, angka yang tumbuh dari waktu ke waktu, edukasi anak dan sekolah | `starter-explainer-3d` | `NoToneMapping`, `rtFull` + DepthTexture → blur kedalaman 24 ketukan; 16:9 fov 30, 9:16 fov 46 lebih jauh dan tinggi |
| 36 | [Chibi 3D nusantara](gaya/chibi-3d-nusantara.md) | tokoh chibi 3D toon lembut berkepala besar sawo matang melambai dari warung, sawah, pantai, SD, gang; potongan keras ±1–1,7 dtk, kostum berganti, debu atau hujan, takarir satu kata | cerita tempat dan kebiasaan sehari-hari, kuliner dan budaya Nusantara, profesi, anak dan sekolah | `starter-explainer-3d` | `NoToneMapping`, `MeshToonMaterial` gradientMap 4 langkah, `rtFull` + blur kedalaman, satu set terlihat per bidikan |
| 37 | [Cerita kartun sejarah](gaya/cerita-kartun-sejarah.md) | tokoh kartun berkepala bola putih bergaris tepi cokelat tua, badan kacang berjas dan berdasi merah, kaki-lengan lidi, bowler/fedora; set 3D hangat bertekstur (kertas dinding motif, tirai merah, karpet bundar), koran, balon pikiran, takarir satu kata | kisah nyata sejarah, biografi tokoh yang sudah wafat, "kenapa dulu…?", cerita banyak tokoh yang pindah tempat | `starter-explainer-3d` | tabel `BIDIKAN` per set, `rtFull` multisampel + pass hangat (grain .055, vinyet .5), ACES 1,12, garis tepi cangkang `BackSide`, wajah topeng kanvas |
| 38 | [Doodle tinta](gaya/doodle-tinta.md) | coretan pena di kertas gading: stickman bergaris tinta yang mendidih 8 fps, isi cat poster pastel meleset 4–8 px, garis gerak, tetes keringat, spiral, lembar baru naik dari bawah | cerita lucu sehari-hari, "tipe-tipe orang saat…", tips singkat, perbandingan dua tokoh, iklan santai | `starter-explainer-panggung` | SVG tanpa filter; getar garis `floor(t*8)` + `hash`, isi 4 fps, tokoh pose ke pose 12 fps, `ik()` dari Stickman |
| 39 | [POV doodle](gaya/pov-doodle.md) | mata "aku" menunduk ke buku bergaris biru bermargin merah; tangan kanan dari bawah menulis "Hari 1", doodle kecil, coretan hitungan lima-lima, stabilo kuning, halaman dibalik | kebiasaan dan tantangan "hari ke-30", progres, jurnal, pengalaman sehari-hari orang pertama | rig `starter-explainer-piksel` | satu kanvas penuh, tanpa WebGL; jalur dan `tulis()` dari Chalkboard tanpa butir dan penghapus, tulisan 14–16 huruf/dtk, kamera goyang napas ±3 px |
| 40 | [Kartun 1930-an](gaya/kartun-1930an.md) | film kartun hitam-putih: tokoh orisinal berbadan bulat bertangan karet dan bersarung tangan putih, pohon dan rumah memantul di tiap ketukan, gerak 12 fps, grain, goresan, kedip, iris, kartu judul art deco | sejarah ringan dan "dulu vs sekarang", asal-usul benda, fakta lucu, iklan nostalgia, intro kanal | `starter-explainer-kanvas` | `POST.mode=0`, `cahaya:false`, `butir:.16`, `vig:.65`; palet abu saja, tokoh on twos 12 fps, film 24 fps dari `hash` |
| 41 | [Anime sinematik](gaya/anime-sinematik.md) | lukisan latar anime sore: langit biru tua ke cakrawala pucat, awan kumulus bertepi tegas disinari jingga, kabel listrik, rumput dan daun ditiup angin, flare, larut lewat putih hangat | cerita reflektif dan motivasi, musim dan cuaca, kota kecil dan perjalanan, sains langit, opener | `starter-explainer-kanvas` | `POST.mode=0`, `butir:.04`, `bloom:.9`; awan `lumpy()` dipanggang ke `sprite()`, `sinar()`, paralaks `lapis()`, tilt 600 px per 6 dtk |
| 42 | [Flat vector edukasi](gaya/flat-vector-edukasi.md) | infografis vektor bulat tanpa garis tepi: objek raksasa (sel, planet, kota) berwarna cerah datar dengan satu bayang sisi dan kilap kecil, ratusan tokoh mungil, angka menghitung, zoom masuk ke objek | sains dan skala, ekonomi dan angka besar, kesehatan, perbandingan ukuran, "bagaimana jika…?" | `starter-explainer-panggung` | SVG tanpa filter; `render(t)` menulis atribut tanpa tween seperti Quiz Style, tokoh dari `<symbol>` + `<use>`, zoom 1 → 25 dalam 0,8 dtk |
| 43 | [Isometrik datar](gaya/isometrik-datar.md) | pulau petak isometrik 30° di latar krem: blok tiga sisi pastel tanpa garis tepi, jendela menyala, mobil dan orang mungil di jalur grid, label pil dengan garis penunjuk, grafik batang isometrik | cara kerja sistem (logistik, rantai pasok, layanan, sekolah), alur pelanggan, tata kota, data per lokasi | `starter-explainer-data` | satu kanvas 2D, tanpa WebGL; proyeksi 2:1, urutan x + y lalu z, sisi dari `shade()` .86 dan .72 |
| 44 | [Whiteboard animation](gaya/whiteboard-animation.md) | papan putih panjang: tangan berlengan kemeja menggambar ilustrasi spidol hitam beraksen merah dan biru garis demi garis, huruf spidol tebal, tanpa dihapus, zoom keluar ke seluruh papan di akhir | explainer bisnis dan proses, presentasi jualan, langkah-langkah, ringkasan buku, edukasi dewasa | rig `starter-explainer-piksel` | satu kanvas penuh, tanpa WebGL; jalur dan tangan dari Chalkboard tanpa butir dan penghapus, papan 3–4 layar + geser `KAMERA` 0,7 dtk |
| 45 | [Gambar krayon](gaya/gambar-krayon.md) | kertas gambar putih bertekstur: krayon lilin berwarna menyala, kertas tembus di sela lilin, garis goyah melewati sudut, isi zigzag keluar garis, matahari bersinar, rumah segitiga, halaman digeser masuk | konten anak dan parenting, kenangan masa kecil, cerita lugu, fakta sederhana, iklan keluarga | rig `starter-explainer-piksel` | satu kanvas penuh, tanpa WebGL; jalur dan `arsirP` dari Chalkboard, topeng `GR` dikasarkan sebagai gigi kertas, getar 3 varian `floor(t*6)%3` |
| 46 | [Buku cerita anak](gaya/buku-cerita-anak.md) | buku cerita bergambar terbuka: gouache opak berkapur bertepi kuas kering, hewan orisinal berpipi merona, palet sage, merah bata, mustard, lipatan tengah berbayang, halaman dibalik | dongeng dan cerita anak, nilai kebaikan, cerita sebelum tidur, sains anak yang lembut, iklan keluarga | `starter-explainer-kanvas` | `POST.mode=0`, `cahaya:false`, `butir:.06`; isi `sp()` opak `source-over` + sapuan diklip, tepi kuas kering `PATW` dari Cat air |
| 47 | [Cukil kayu](gaya/cukil-kayu.md) | cetakan cukil kayu 3D: bidang hitam dicungkil jadi garis putih yang mengikuti lekuk benda, kertas gading berserat, tinta pecah, satu aksen merah dari pelat kedua, rol tinta menyapu | kisah perjuangan, buruh dan petani, sejarah pergerakan, cerita rakyat, isu sosial, poster ajakan | `starter-explainer-3d` | `rtS` RGBA + DepthTexture, `EM()` dengan logika arsir dibalik (garis putih), satu pass `POSTFS`, `U.uSpx` 13; 9:16 fov 58 → 54 |
| 48 | [Risograf](gaya/risograf.md) | cetakan risograf: bentuk datar dan huruf tebal dari 2–3 tinta neon di kertas putih hangat, tumpang tindih jadi warna baru, butir dan register bergeser, adegan dicetak tinta demi tinta | tips dan daftar, fakta gaya hidup, musik dan acara, promo produk anak muda, desain | rig `starter-explainer-piksel` | satu kanvas penuh, tanpa WebGL; tiga kanvas pelat ditumpuk `multiply` dengan geser register ±3–5 px, butir `destination-out` |
| 49 | [Ukiyo-e](gaya/ukiyo-e.md) | cetakan kayu Jepang: bidang datar bergaris kunci, bokashi di langit dan laut, ombak bergaris menggulung dengan busa cakar, serat kayu pelat, kertas washi krem, pita kabut menyapu | laut, cuaca, dan musim; cerita perjalanan dan tempat; legenda; fakta alam yang tenang namun dramatis | `starter-explainer-kanvas` | `POST.mode=0` tanpa cahaya dan bloom, butir .05; sprite isi datar + garis kunci 3–5 px, paralaks `lapis()` |
| 50 | [Art Deco](gaya/art-deco.md) | Art Deco emas dan hitam: garis ganda tumbuh dari sumbu ke dua sisi, kipas dan sinar matahari, bingkai bertingkat, huruf dekoratif bergaris dalam, kilau emas, pintu bermotif menutup-membuka | produk premium dan perhiasan, sejarah 1920–30-an, gedung dan arsitektur, undangan dan acara, angka mewah | rig `starter-explainer-piksel` | satu kanvas penuh + kanvas EMAS, tanpa WebGL; `jalur()` + `gores()` untuk garis, gradien emas `source-in`, kilau `source-atop` |
| 51 | [Poster Swiss](gaya/poster-swiss.md) | poster Swiss: kisi kolom terlihat, huruf sans tebal rata kiri raksasa, angka terpotong bingkai, lingkaran, persegi, segitiga, dan garis tebal merah-hitam di putih datar, hentakan antarsel | angka dan statistik, definisi dan istilah, langkah berurutan, pengumuman acara, teknologi dan desain | `starter-explainer-data` | satu kanvas 2D, tanpa WebGL; latar putih datar, 6 kolom di 9:16 (12 di 16:9), gerak `bk()` 0,3 dtk, `teks()` + `bagi()` |
| 52 | [Mural grafiti](gaya/mural-grafiti.md) | mural grafiti: tangan bersarung menyemprot garis luar berkabut lalu mengisi huruf graffiti gemuk, tetesan cat meleleh, bata dan adukan menembus cat, sentakan kamera antarkarya | budaya anak muda, musik dan olahraga jalanan, kota dan kampung, ajakan dan kampanye sosial, promo berani | rig `starter-explainer-piksel` | satu kanvas penuh, tanpa WebGL; dinding dipanggang sekali, semprotan sprite di sepanjang `jalur()`, isian lewat topeng `sapu()` |
| 53 | [Lukisan tinta](gaya/lukisan-tinta.md) | lukisan tinta: sapuan kuas bertekanan yang tumbuh dan pecah kering, gunung berlapis tinta encer, kabut hanyut, bambu, ruang kosong luas, cap merah ditekan, tetes tinta melebar | filosofi dan kebiasaan baik, sejarah Asia, alam dan musim, kutipan dan renungan, teh, kopi, kerajinan | `starter-explainer-kanvas` | `POST.mode=1` (shader kertas), luber .7, gelapTepi 5, granul .35; sapuan `limb()` → `paint()`, kuas kering dari relief `kertas()` |
| 54 | [Koran tua](gaya/koran-tua.md) | koran tua: kertas kuning bernoda dan berlipat, nama koran gotik, judul menghentak, foto raster titik yang bergerak 12 fps, spidol merah, kliping takarir miring, koran berputar masuk | sejarah abad ke-20, "pada hari ini", peristiwa dan penemuan besar, mitos lawas yang diluruskan | rig `starter-explainer-piksel` | satu kanvas penuh, tanpa WebGL; foto dari kanvas kecil 240 × 128 lewat `raster()` `Path2D` (`jarak` 7), kertas dipanggang sekali |
| 55 | [Poster film lukis](gaya/poster-film-lukis.md) | poster film lukis: kolase wajah tokoh orisinal dan adegan aksi, cahaya jingga dari bawah dan toska dari belakang, sapuan kuas tebal jenuh, judul tangan berekstrusi, kertas berlipat | kisah heroik dan petualangan, sejarah yang dramatis, teaser dan pembuka acara, promo sinematik, legenda | `starter-explainer-3d` | rantai 5 pass lukis dari Cat minyak, `uR` 4, jenuh 1,25 tanpa pernis kuning, `NoToneMapping`; tokoh lukisan 2D di bidang kanvas, judul di kanvas 2D; 9:16 fov 50 |
| 56 | [Lukisan kaca Cirebon](gaya/lukisan-kaca-cirebon.md) | lukisan kaca Cirebon: garis hitam muncul dulu lalu warna datar dituang dari balik kaca, mega mendung berpita biru tua ke putih, tokoh bersendi bertitik emas, kilau kaca, bingkai kayu | budaya dan kerajinan Nusantara, cerita rakyat, sejarah kota pesisir, batik dan motif, konten anak dan sekolah | rig `starter-explainer-piksel` | satu kanvas penuh, tanpa WebGL; tiap tokoh dua sprite (WARNA lalu GARIS), warna dituang lewat topeng `destination-in`, `pasang()` bersendi |
| 57 | [Plastisin](gaya/plastisin.md) | plastisin lembek bergelombang dengan sidik jari dan bekas alat, kilau lilin tipis, dua lampu studio hangat, gerak patah-patah 12 fps, gumpalan plastisin menutup layar saat pindah adegan | cerita lucu sehari-hari, "kenapa…?" ringan, konten anak, iklan satu tokoh yang ramah | `starter-explainer-3d` | `NoToneMapping`, `rtFull` + blur kedalaman, bumpMap sidik jari, waktu dunia `floor(t*12)/12`, verteks "mendidih" per ketukan |
| 58 | [Rajutan & flanel](gaya/rajutan-flanel.md) | bukit, rumah, dan awan dari flanel berlapis dengan jahitan yang tumbuh tusuk demi tusuk, boneka rajut bergoyang lunglai, serat tanpa kilap, kamera menggeser melewati sambungan kain | cerita keluarga dan anak, kebiasaan baik, dongeng pendek, kerajinan dan produk rumahan | `starter-explainer-3d` | `NoToneMapping`, `rtFull` + DepthTexture → blur kedalaman, tekstur serat dan tusuk V di kanvas sebagai map + bumpMap, jahitan satu `InstancedMesh` |
| 59 | [Balon tiup](gaya/balon-tiup.md) | huruf tiup dari peta tinggi buram, balon lateks dan foil memantulkan studio, benda jatuh pelan lalu memantul dan melayang, kamera naik mengikuti balon yang terbang | perayaan, promo dan pengumuman, angka pencapaian, intro kanal, konten anak | `starter-explainer-3d` | ACES 1,0–1,05, `ENV` PMREM studio, satu render per frame (tanpa lantai cermin), huruf tiup dibuat sekali per kata |
| 60 | [Figur vinyl](gaya/figur-vinyl.md) | rak koleksi gelap berlampu LED hangat, figur berkepala besar berganti pose patah, alas putar, kamera menggeser sepanjang rak dengan rack focus | perkenalan tim atau persona, "5 tipe…", seri koleksi, peluncuran produk, profesi | `starter-explainer-3d` | `NoToneMapping`, `rtFull` + blur kedalaman, cat doff `roughness:.72`, rim light belakang, wajah kanvas di belahan bola |
| 61 | [Dunia permen](gaya/dunia-permen.md) | permen keras licin, krim doff, cokelat setengah mengilap, kabut merah muda, krim tumbuh seperti dipiping, hujan sprinkle di momen puncak, kamera menembus awan permen kapas | kuliner manis, promo toko kue dan jajanan, konten anak, hadiah dan angka yang menyenangkan | `starter-explainer-3d` | ACES .95, `envMap` PMREM untuk clearcoat permen, sprinkle satu `InstancedMesh` (≤ 600), sungai `ribbonGeo()` bertekstur mengalir |
| 62 | [Terarium](gaya/terarium.md) | kaca bertepi berkilau dan berembun, tanaman yang menggeliat pelan, spora melayang, kamera mengorbit lalu menembus kaca ke dalam dunia mini | alam dan ekosistem, siklus air, tanaman dan berkebun, kesehatan mental yang tenang | `starter-explainer-3d` | ACES 1, blur kedalaman dengan pita per bidikan, kaca `depthWrite:false` + fresnel `onBeforeCompile`, kerikil `InstancedMesh` + `lowpoly()` |
| 63 | [Miniatur tilt-shift](gaya/miniatur-tilt-shift.md) | jalan, pasar, stasiun, atau pelabuhan realistis, blur atas-bawah, matahari keras, gerak dipercepat dan sedikit patah, rack focus pindah ke objek berikutnya | kehidupan kota, transportasi, logistik, "sehari di…", data penduduk dan mobilitas | `starter-explainer-3d` | `NoToneMapping`, satu pass blur menurut posisi layar y dari `rtFull` + saturasi 1,3–1,4, instance ≤ 1500, elevasi ≥ 35° |
| 64 | [Kamar isometrik 3D](gaya/kamar-isometrik-3d.md) | kamar mungil melayang di latar ungu, dinding naik dan barang jatuh memantul, lampu menyala satu per satu, ruangan berputar 90° saat pindah adegan | rutinitas, produktivitas, kerja dari rumah, kamar kos, tips rumah tangga | `starter-explainer-3d` | `NoToneMapping`, fov kecil dari jauh (16:9 fov 14, 9:16 fov 20), yaw 45°, elevasi 35,26°, `rtFull` + blur tipis |
| 65 | [Maket putih](gaya/maket-putih.md) | maket karton putih gading di alas balsa, lapisan kontur naik satu per satu, gedung tumbuh dari tapak, kamera melayang seperti presentasi arsitek, bayangan bergeser | rencana kota dan kawasan, properti dan pembangunan, proyek publik, tata ruang | `starter-explainer-3d` | ACES 1,0, tanah terasering `terrH()` dengan `STEP`, `rtFull` multisampel 4×, satu matahari rendah berbayangan 2048, label `tempel()` |
| 66 | [Cetak biru](gaya/cetak-biru.md) | gambar teknik hidup di kertas biru berkisi: garis putih tergambar, bidang potong membelah bodi, penampang berarsir, aliran merah putus-putus, label bergaris penunjuk, kotak keterangan di pojok | cara kerja mesin, alat, dan bangunan; aliran di dalam pompa, AC, mesin; proses rekayasa langkah demi langkah | `starter-explainer-3d` | `NoToneMapping`, tanpa bayangan, garis `EdgesGeometry` + `setDrawRange`, `clippingPlanes`, pass tepi kedalaman 2 px |
| 67 | [Peta relief merah](gaya/peta-relief-merah.md) | maket ruang komando: relief arang matte yang terbaca lewat cahaya sapu dingin, laut hitam, kisi mengikuti kontur, wilayah menyala merah dari dalam, rute merah tumbuh | sejarah wilayah dan perang, penyebaran wabah/bahasa/kerajaan, data per provinsi atau negara, bencana yang meluas | `starter-explainer-3d` | ACES 1,35, satu cahaya dingin rendah 3,4 berbayang 2048, hemisfer .8, emisif wilayah + tepi pantai lewat `onBeforeCompile`, tanpa bloom |
| 68 | [Dunia kristal](gaya/dunia-kristal.md) | pulau batu ungu bertingkat melayang di malam ungu, isometrik tetap; kristal biru es tumbuh dari celah dan menerangi batu, air terjun cahaya, partikel naik | proses bertingkat, sumber daya dan energi, batuan dan mineral, fantasi edukatif, rangkuman beberapa poin | `starter-explainer-3d` | kamera isometrik fov 13 dari jarak 95–110 (9:16 fov 22), ACES 1,1, kabut 95–170, kristal `toneMapped:false`, ≤ 3 `PointLight` 1,0 |
| 69 | [Mikroskopis 3D](gaya/mikroskopis-3d.md) | mikroskop 3D: benda setengah tembus bertepi menyala di cairan toska gelap, satu bidang tajam, partikel bokeh, gerak lambat seperti di cairan, label skala mono | tubuh dan kesehatan (imun, darah, virus), biologi sekolah, kuman dan kebersihan, bahan aktif produk (ilustrasi) | `starter-explainer-3d` | ACES .95, cahaya tembus dari belakang + hemisfer isi pucat .75, tepi Fresnel `onBeforeCompile`, blur kedalaman 24 sampel `dofKuat:.55` |
| 70 | [HUD hologram](gaya/hud-hologram.md) | antarmuka hologram biru-sian berpendar: panel bersudut potong tiga lapis paralaks, garis pindai, pita sapu turun, cincin berputar, grafik tergambar, angka odometer | data dan statistik, teknologi, AI, keamanan siber, "kenapa angkanya naik?", intro dan teaser | `starter-explainer-kanvas` | `POST.mode=2` (komposit + bloom), `wob:0`, `ca:.0018`, `bloom:.9`, dorong z 1 → 1,03; garis pindai `multiply` di kanvas CAHAYA |
| 71 | [Kaca & krom](gaya/kaca-krom.md) | bentuk lembut kaca buram dan krom di latar gradasi pastel yang berganti; kaca memburamkan angka di belakangnya, krom memantulkan gradasi, bentuk menyusun diri dan berubah wujud | fitur dan manfaat produk digital, fintech dan aplikasi (ilustrasi), branding, opener dan intro | `starter-explainer-3d` | `NoToneMapping`, PMREM gradasi terang, kaca = render target setengah resolusi + satu pass blur, layer 1 untuk benda di balik kaca |
| 72 | [Zoom bumi](gaya/zoom-bumi.md) | bumi berawan berpendar atmosfer di langit berbintang, kamera menukik eksponensial, daratan jadi peta datar, blok gedung naik dari tapaknya, koordinat terus berubah | lokasi peristiwa, cerita kota dan tempat, pembuka perjalanan atau berita, usaha lokal (ilustrasi) | `starter-explainer-3d` | tiga babak berskala sendiri disambung crossfade 0,4 dtk, jarak `d0·(d1/d0)^u`, tambalan wilayah 4096 saat rendah, kota `InstancedMesh` |
| 73 | [Relief candi](gaya/relief-candi.md) | dinding andesit tersusun blok dengan relief timbul orisinal yang bergerak 12 fps, cahaya sapu senja keemasan, lumut di sela, debu emas, teks muncul seolah dipahat | sejarah dan legenda Nusantara, cerita rakyat, kisah berurutan, budaya, asal-usul tradisi | `starter-explainer-3d` | ACES 1,05, peta tinggi kanvas → `teksturMedan()`, dinding 480 × 240 segmen, matahari 60–80° dari normal + hemisfer 1,0, `fitShadow()` |
| 74 | [VHS 80-an](gaya/vhs-80an.md) | rekaman kamera video 80-an yang terang dan ceria: ruang tamu berpesta, studio TV warna-warni, warna luntur, garis pindai, tanggal oranye, judul diketik, zoom genggam | nostalgia, "dulu vs sekarang", sejarah keluarga dan acara, tren 80–90-an, iklan kenangan | `starter-explainer-3d` | `POST.mode=2` versi `uAcak` + garis pindai, `rtFull` 0,4 resolusi, ACES 1,1, OSD di kanvas 2D atas |
| 75 | [Film bisu](gaya/film-bisu.md) | film proyektor 1910–20-an: abu hangat bergetar, butiran, goresan, vinyet, tokoh orisinal bergerak 16 fps, kartu tulisan berbingkai hias, iris | sejarah penemuan, "dulu orang…", kisah lucu sebab-akibat, kebiasaan yang dilebih-lebihkan, teaser | `starter-explainer-panggung` | SVG abu + kanvas butiran 6 ubin 16 fps, pose `Math.floor(t*16)/16`, iris `clipPath`; tanpa WebGL |
| 76 | [Terminal hijau](gaya/terminal-hijau.md) | layar komputer lawas penuh bingkai: kaca hijau gelap, garis pindai, teks hijau diketik yang menyala lalu meredup, kursor kotak, batang `█▓▒░` | internet, data, keamanan siber, "apa yang terjadi saat…", misteri, teaser | `starter-explainer-kanvas` | `POST.mode=0`, bloom 1,1; teks fosfor di `gc`, kaca di `g`, kisi karakter tetap; tanpa WebGL |
| 77 | [Synthwave](gaya/synthwave.md) | malam retro-futuristik: langit ungu-magenta, matahari bergaris separuh tenggelam, grid magenta mengalir, mobil orisinal di jalan neon, palem siluet, judul krom | teknologi dan masa depan, "dulu kita membayangkan…", intro kanal, musik, perjalanan dan kecepatan | `starter-explainer-kanvas` | `POST.mode=2` dengan `wob:0`, bloom 1,15, aberasi .002; grid dan tepi neon di `gc`, matahari dilubangi `destination-out` |
| 78 | [Arcade vektor](gaya/arcade-vektor.md) | arcade vektor 80-an: hanya garis tipis bercahaya di hitam, jejak fosfor, benda tergambar ruas demi ruas, ledakan ruas, skor huruf garis | antariksa dan fisika gerak, angka yang dihitung naik, "level", intro kanal gim, teaser teknologi | `starter-explainer-kanvas` | `POST.mode=0`, bloom 1,2, `mulai('#020406')`; semua garis di `gc` tiga lapis, jejak `t − i/60`; tanpa WebGL |
| 79 | [Gim genggam 4 warna](gaya/gim-genggam-4-warna.md) | gim genggam lawas: layar 160 × 144 hanya empat hijau zaitun, celah kisi LCD, bayangan dan jejak piksel, dialog diketik, animasi 8 fps, badan plastik krem | fakta dan angka yang "dikumpulkan", nostalgia masa kecil, "level", konten anak, intro kanal gim | `starter-explainer-piksel` | `LW=160, LH=144`, `PAL` 4 warna, skala bulat (16:9 ×6, 9:16 ×5), semua teks `teks35` skala 2, tanpa bloom |
| 80 | [Visual novel](gaya/visual-novel.md) | gim visual novel: latar ilustrasi sedikit kabur, tokoh orisinal setengah badan bernapas dan berkedip, mulut bergerak saat teks diketik, label nama, tombol pilihan | cerita orang pertama, "kenapa…?" sehari-hari, kuis pilihan, tips sekolah dan kerja, iklan satu tokoh | `starter-explainer-kanvas` | `POST.mode=0`, bloom .5; `mata()` + `KEDIP`, latar `sprite()` ber-blur + `lapis()`, kotak dialog di kanvas; tanpa WebGL |
| 81 | [Siluet senja](gaya/siluet-senja.md) | ruangan sore bersiluet: jendela bercahaya, petak cahaya jingga miring yang naik dan memerah, tirai bergoyang, debu berkilau, jam dinding terus berjalan | refleksi dan cerita pribadi, kebiasaan harian dan waktu ("ke mana perginya 3 jam?"), nostalgia, kesehatan mental | `starter-explainer-panggung` | siluet SVG + petak cahaya `screen` dan persegi multiply dari satu jam dunia, jarum jam; tanpa WebGL |
| 82 | [Peta perjalanan](gaya/peta-perjalanan.md) | peta datar laut toska berkisi dan darat krem bercincin pantai, rute merah bata tumbuh dengan kendaraan menghadap arah jalan, pin memantul, HUD jarak-waktu, kamera menyusur rute | mudik dan perjalanan, ekspedisi dan jalur dagang sejarah, rute pengiriman, "seberapa jauh…?", promo wisata | `starter-explainer-kanvas` | `POST.mode=0`, tanpa WebGL; peta dipanggang sekali di skala zoom terbesar; jarak haversine, bukan panjang piksel |
| 83 | [Perbandingan ukuran](gaya/perbandingan-ukuran.md) | studio abu-biru tanpa sudut dengan penggaris lantai yang berganti dekade, benda bulat-sudut warna datar dari semut sampai gunung, satu tarikan kamera mundur eksponensial | "seberapa besar…?", hewan terbesar-terkecil, gedung dan gunung, planet dan bintang, sel sampai virus, ukuran produk | `starter-explainer-3d` | `NoToneMapping`, `rtFull` + blur tipis; grup akar diskalakan (bukan kamera menjauh); 9:16 fov 46, jarak 2,6 × tinggi, elevasi 8–12° |
| 84 | [Timeline sejarah](gaya/timeline-sejarah.md) | ruang arsip hijau botol tua, garis waktu emas bergulir (tegak di 9:16), tahun serif krem odometer, kartu foto duotone yang jatuh menempel, gulir cepat berblur antar era | sejarah negara dan kota, riwayat penemuan, biografi tokoh yang sudah wafat, "dulu vs sekarang" lintas dekade | `starter-explainer-data` | satu kanvas 2D, tanpa WebGL; jadwal tahun Hermite `JM` dari Grafik balap; skala px/tahun bertingkat per era; foto duotone dipanggang sekali |
| 85 | [Angka besar kinetik](gaya/angka-besar-kinetik.md) | poster datar Swiss: angka Anton raksasa berdigit odometer yang menghentak, satuan dari balik garis, deret ikon pembanding, sapuan lingkaran krem/tinta/merah-oranye/kobalt | fakta berangka, statistik dan persen, intro dan opener, iklan satu angka hasil, rekap tahunan | `starter-explainer-data` | satu kanvas 2D, tanpa WebGL; odometer per kolom digit berlebar tetap; angka 9:16 ≤ 860 px; waktu mendarat dari waktu per kata VO |
| 86 | [Diagram jaringan](gaya/diagram-jaringan.md) | ruang ungu-hitam hangat, simpul gelap bertepi krem berikon garis, garis tumbuh, denyut amber berekor yang ikut bloom, rambatan berantai, garis putus koral | internet dan pembayaran, penyebaran hoaks atau penyakit, rantai pasok, struktur organisasi, hubungan antartokoh | `starter-explainer-kanvas` | `POST.mode=0` + bloom, tanpa WebGL; BENDA + CAHAYA dengan `gelap()`/`terang()`; ≤ 40 simpul, ≤ 70 garis per layar |
| 87 | [Chat HP](gaya/chat-hp.md) | ponsel grafit tanpa ciri merek di latar peach, gelembung putih dan terakota, tiga titik mengetik, kolom tulis yang mengetik sendiri, emoji meletup, zoom ke pesan kunci | iklan bergaya chat, salah paham sehari-hari, tips tanya-jawab, cerita lucu dan drama ringan | `starter-explainer-panggung` | semua digambar `render(t)` tanpa tween, tanpa WebGL; pesan dipecah ke `tspan` dengan `lebar()`; Noto Color Emoji dimuat sebelum `ready` |
| 88 | [Tier list](gaya/tier-list.md) | papan gelap lima baris S–D berwarna, ubin krem ditimbang di tengah, panah menyisir tier, lempar melengkung berblur, mendarat memantul, baris menyala | peringkat makanan, wisata, alat, kebiasaan; pemancing komentar; ulasan seri | `starter-explainer-data` | satu kanvas 2D, tanpa WebGL; slot dihitung dari daftar barang dan t; 9:16 4 ubin per baris, 16:9 6; pendapat ditandai atau kriteria bersumber |
| 89 | [Sebelum–sesudah](gaya/sebelum-sesudah.md) | adegan datar dua keadaan di balik pemisah putih berkenop: kiri abu dingin berdebu dan berkedip, kanan krem hangat hijau-kuning berkilau, sapuan bolak-balik berpegas | renovasi, bersih-bersih, kebiasaan yang mengubah keadaan, hasil jasa yang bisa dibuktikan, kota dulu dan kini | `starter-explainer-panggung` | SVG, tanpa WebGL dan filter blur; satu pembangun untuk dua keadaan; sesudah diklip `clipPath` `userSpaceOnUse` yang mengikuti pemisah |
| 90 | [Batik bergerak](gaya/batik-bergerak.md) | mori krem berserat, garis malam bertetes canting, soga dan indigo merembes, motif orisinal ala parang, kawung, mega mendung yang menjalar, sapuan pita diagonal, kain berombak | budaya dan kerajinan Nusantara, sejarah daerah, cerita rakyat, intro dan opener bernuansa lokal, promo acara budaya | rig `starter-explainer-piksel` | satu kanvas penuh, tanpa WebGL; ubin motif dipanggang ke sprite, hanya ubin utama digambar langsung; kain berombak per strip 12 px |

Contoh yang bisa dijalankan untuk gaya 5–37 ada di `assets/contoh/`, satu berkas per gaya; gaya resep 38–90
tidak punya contoh, titik awalnya starter dan contoh terdekat yang disebut resepnya. Palet, huruf, dan
setelan di tiap resep adalah bagian dari gayanya, jadi dipakai apa adanya. Yang tumbuh dari tema adalah dunia,
topik, dan teksnya. Kata **acuan** di resep berarti contoh asli yang menjadi patokan tampilan gaya itu. Acuannya
tidak ikut di paket, jadi patokan tampilannya adalah palet, setelan, dan contoh tadi.

## Aturan bersama

- **Nama gaya hanya nama gaya.** Di dalam video, jangan menampilkan logo, UI, font, atau bentuk tokoh
  khas merek yang namanya dipakai (bata bertonjolan boleh, logo dan minifigurnya tidak; tokoh balok boleh,
  avatar dan antarmuka gimnya tidak; tekstur piksel buatan sendiri boleh, tekstur dan blok asli gimnya tidak). Nama merek juga tidak ditulis di teks layar maupun naskah, kecuali
  topik videonya memang tentang merek itu dan user memintanya.
- **Gaya bukan adegan** (Hukum #3). Dari video acuan diambil kulit dan bahasa geraknya: bahan, cahaya, tempo, dan
  efek. Bila resep gaya menulis alur acuannya (Mainan kayu 3D, Denah 3D, Grafik balap) atau user meminta mengikuti
  video acuannya persis, susunan, tata letak, gerak, tempo, dan pola audio acuan juga diikuti. Topik, kalimat, angka,
  dan aset tetap milik sendiri.
- **Titik awal tiap gaya adalah contohnya**, `assets/contoh/<nama-gaya>.html`; gaya resep 38–90 belum punya contoh, jadi titik awalnya starter di kolom Starter ditambah contoh terdekat yang disebut resepnya (misalnya `8-bit-pixel-art.html`, `quiz-style.html`; sumber potret katalog, dibangun dari
  starter di kolom Starter). Fungsi, shader, dan setelan yang disebut resep ada di sana, dan contohnya jalan di
  16:9 maupun 9:16 (`?r=916`; di salinan proyek tegak cukup `const TEGAK=true`). Salin, lalu ganti dunia, adegan,
  teks, dan topiknya; adegan contoh tidak boleh tersisa.
- **Gaya 3D** (Lego, Roblox, Low-Poly 3D, 3D Cutaway, PS1 Game, Liminal Horror, dan gaya 13–17, 21, 23–26, 32, 35–37) dibangun dari
  `assets/starter-explainer-3d.html`: Three.js r128, rig kamera `SHOTS` yang dilewati `jalur()` (Hermite monoton:
  kecepatan bersambung di tiap kunci dan tidak melampaui nilai kunci, jadi kamera video 40+ dtk tidak patah di tiap kunci;
  kamera berhenti hanya di kunci `tahan:true` atau di antara dua kunci sama), pasca-proses
  `POST.mode` (0 bersih, 1 retro, 2 VHS), `getar()`, `lowpoly()`, `kanvasTeks()`, dan label `tempel()`. Font web
  yang dipakai tekstur kanvas didaftarkan di `FONT` supaya termuat sebelum tekstur digambar. Tekstur kanvas yang
  sudah berwarna dipasang di material putih; `color` material yang sama ikut mengalikan warnanya sehingga jauh lebih gelap.
- **Gaya 2D**: 8-Bit Pixel Art dan Pixel Art 16-bit dibangun dari `assets/starter-explainer-piksel.html`;
  Chalkboard Style, Sketsa pensil, Manga page, Komik pop art, dan Wayang siluet memakai rig starter itu dengan satu kanvas penuh. Stickman dan
  Quiz Style dari `assets/starter-explainer-panggung.html`. Kartun berkarakter, Cat air, dan Neon gelap
  dari `assets/starter-explainer-kanvas.html`, sedangkan Grafik balap dari `assets/starter-explainer-data.html`.
- **Kecepatan render**: patokannya ≤ 1 detik per frame di `scripts/render_mp4.py`. Starter 3D bawaan
  ±0,4–0,6 dtk/frame pada 1920×1080, dan contoh katalog gaya 5–37 0,14–0,48 dtk/frame. Untuk tetap di bawah patokan itu: benda berulang memakai `InstancedMesh`,
  shadow map paling besar 2048, hanya satu lampu yang membuat bayangan, dan geometri dibuat sekali, bukan
  per frame.
- **WebGL di lingkungan render.** Sebelum membangun gaya 3D, pastikan Chrome di lingkungan itu bisa
  menggambar WebGL: render uji 1 detik tidak boleh menghasilkan frame hitam. Kalau gagal, beri tahu user
  dalam satu kalimat dan tawarkan gaya tanpa WebGL yang paling dekat (misalnya 8-Bit Pixel Art, Pixel Art 16-bit,
  Stickman, Kartun berkarakter, Chalkboard Style, atau Sketsa pensil).
- **Teks**: ukuran, kontras, dan batas dua lapis teks tetap mengikuti `SKILL.md` dan "Keterbacaan di
  ponsel" di `explainer.md`. Teks di dalam dunia (papan, layar, HUD) dihitung sebagai objek, bukan lapisan
  teks, selama tiap papan berisi tiga baris pendek atau kurang.
- **9:16**: teks, angka, HUD, dan subjek utama di zona aman x 70–930, y 150–1500 ("Format media sosial" di
  `explainer.md`); latar tetap penuh. Kalimat panjang dipecah ke beberapa baris, bukan dikecilkan di bawah ukuran
  minimum. Kamera 3D tidak cukup diganti W/H (fov Three.js vertikal, jadi lebar pandang menyempit): tiap resep
  menulis jarak, fov, dan elevasi 9:16-nya.
- **Warna subjek baru**: subjek yang warnanya tidak ada di palet resep (kain, akar, makanan) diberi warna turunan
  dari warna palet terdekat, dengan kejenuhan dan gelap-terang yang setara.

## 8-Bit Pixel Art

Gim platform 8-bit yang polos dan tegas, ditonton seperti orang sedang bermain: kota malam ungu di bawah bulan piksel,
pelari kecil bertopi merah di atas dinding bata, koin kuning, HUD skor gelap, dan kotak dialog yang diketik. Gridnya
sangat kasar (160×90, satu piksel = 12 px layar) dan semua warnanya datar: tidak ada dither, gradasi, bloom, maupun
garis scan; garis tepi hanya bingkai putih kotak dialog. Kesan gimnya datang dari gulir per piksel utuh dengan tiga
kecepatan, aksi yang berirama, dan efek suara gim di tiap aksi, tanpa VO.

**Cocok untuk**: fakta dan angka yang bisa "dikumpulkan" (skor, rekor, hitungan), intro kanal gim, iklan aplikasi
kasual, dan konten anak. Fakta dibawa kotak dialog, banner `LEVEL n`, dan HUD berhuruf 3×5, bukan takarir besar
maupun VO.

**Starter dan setelan**
- Contoh lengkap: `assets/contoh/8-bit-pixel-art.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin
  sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.
- `assets/starter-explainer-piksel.html`. Setel `LW=W/12, LH=H/12` (160×90; 9:16 lewat `TEGAK`: 90×160, panggung 1080×1920).
- `POST={cahaya:0, scan:0, vig:0}`. `SHOTS` diam (satu kunci di tengah) dan tanpa zoom.
- Huruf: `teks35()` bitmap 5 baris dari contoh: lebar glif 3, kecuali M dan W 5 dan N 4 (versi 3 kolomnya terbaca H dan
  n), jarak 1; S bersudut terpotong supaya beda dari 5; '×' = x kecil, juga `, / % & ±`. Putih untuk HUD dan dialog,
  kuning untuk "+1", banner, dan kata kunci dialog. Bayangan (`bayang`) selalu 1 piksel ke kanan-bawah di skala berapa
  pun. Glif baru = bit baris demi baris di `F35` (15 bit = lebar 3, 25 bit = lebar 5); `lebar35()` mengukur lebar teks.
- Palet wajib (dari acuan): HUD `#0C061D`; langit `#180E3D #28155E #481E77 #78288A #B63E89 #EC706A #F8B160`;
  gedung `#3A1F61` / `#1E1337`, jendela `#FED153`, jalan `#000000`, rumput `#3ECD59`; bata `#A8502A #B6582F`, nat
  `#974720`; bulan `#FBE8A6`; bintang `#FFFFFF #7C6CAF`; topi `#EB4332`, kulit `#F1CA99`, baju `#2D69FD`, kaki
  `#1C1418`; koin `#FCD248` + sorot `#FDF4AC`.

**Resep teknis**
- Lapisan berurutan: pita langit + bintang + bulan, gedung belakang, jalan hitam, gedung depan, rumput, bata, benda
  (penghalang, power-up), koin, tokoh, efek sekejap, dan "+1". HUD, banner, dan kotak dialog digambar di kanvas HUD
  terpisah, jadi tidak ikut bergetar.
- Pita langit = `T.B.fill(warna, baris)` per baris, tanpa transisi. Bulan = 16 baris dengan lebar `[8,8,12,12,16×8,12,12,8,8]`.
- Gedung prosedural: lebar, celah, dan puncak dari `hash(n)`; posisi layar = posisi dunia − `FL(S(t)·v)`. Belakang
  `v=15`, lebar 9–13, celah 1. Depan `v=36`, lebar 12–18, celah 2–6, jendela 2×2 tiap 4 kolom × 5 baris (±55 % menyala).
- Bata `v=60`: pita nat 2 baris, lalu bata 7×5 + nat 1 yang bergeser 4 piksel tiap baris. Nada per baris bata: dua baris
  `#A8502A`, lalu satu baris `#B6582F` (baris bata ketiga dari atas terang). Di contoh `r=FL((y−bata+5)/6)`, jadi baris
  bata pertama r=1 dan terang bila `r%3===0`; bila baris pertama dihitung r=0, terang bila `r%3===2`.
- Tokoh `spr()` 8×10 + dua frame kaki (12 fps pada laju 1), x tetap ±24 % lebar. Lompatan dari jadwal `AKSI`:
  `h = 14·4u(1−u)`, `u = (t − tLompat)/0,5`, jadi puncaknya 0,25 dtk sesudah lompat; irama dasarnya satu lompatan tiap 1 dtk.
- Gulir memakai jarak tempuh `S(t)` (integral laju; laju 1 = 60/36/15 piksel/dtk), bukan `t`, supaya dunia bisa
  berhenti, mundur, atau lebih cepat. Koin dan benda lain dijadwalkan dari waktu sentuh:
  `x = xTokoh + (S(tSentuh) − S(t))·60`, sehingga tepat tersentuh di puncak lompatan atau di tanah. Setelah tersentuh:
  skor +50, jumlah +1, dan "+1" naik 40 piksel/dtk selama 0,45 dtk.
- 16:9: HUD 9 baris (teks di baris 2), pita langit dirapatkan, jalan di baris 60–63, rumput 64–67, bata 68–89.
  Banner di baris 14–24; kotak dialog di bata, kolom 20–138 × baris 69–88: 2 baris selebar 28 huruf 3 kolom (111 piksel).
- 9:16 (90×160), ukuran benda sama: HUD 20 baris dengan teks di baris 13–17 (y 156, di bawah kepala layar Shorts),
  skor mulai kolom 6, 3 nyawa di kolom 36–54, ikon + jumlah koin berakhir di kolom 76. Pita langit mulai baris 20
  (`[20,24,36,48,62,68,77]`), bulan di (62, 42), banner di baris 22–32. Gedung, jalan, rumput, dan bata = susunan 16:9
  digeser 30 baris: puncak gedung belakang 59–66, depan 67–77, jalan 90–93, rumput 94–97, bata 98–159 (baris 125 ke
  bawah tertutup UI, cukup bata). Pelari di kolom 18–25, tokoh/koin/"+1" di baris 47–93. Kotak dialog di bata, kolom
  6–76 × baris 98–124 (x 72–924, y 1176–1500): 3 baris selebar 16 huruf 3 kolom (63 piksel). Semua teks di kolom 6–76 dan
  baris 13–124.
- Kotak dialog (`kotak()` + `dialog()` di contoh): isi `#0C061D`, bingkai putih 1 piksel dengan 4 sudut terpotong,
  jarak bingkai ke teks 3 piksel, huruf 3×5 putih, kata kunci (`*kata*` di teks) kuning `#FCD248`, jarak baris 7.
  Membuka dan menutup dari tengah (0,12 / 0,1 dtk), teks diketik 30 huruf/dtk. Halaman utuh tampil selama syarat baca
  (kata ÷ 2,5 + 0,5 dtk per kalimat) dengan ▼ 3×2 putih berkedip 2× per dtk di kanan bawah (rata kanan teks, 1 piksel di
  atas bingkai), lalu halaman berikutnya diketik di kotak yang sama atau kotak menutup. `bungkus()` memecah kalimat per
  kata menurut lebar piksel glif; isi yang lebih dari 3 baris (9:16) atau 2 baris (16:9) dijadikan halaman berikutnya.
- Banner `LEVEL n`: `teks35` skala 2, kuning, bayangan `#0C061D` 1 piksel; masuk dari kanan 0,2 dtk, diam 0,8 dtk,
  keluar ke kiri 0,2 dtk.
- Tanpa VO. Semua aksi ada di satu tabel `AKSI` (`{t, jenis}`) yang dipakai gambar dan suara sekaligus: `mulai`,
  `dialog`, `lompat`, `koin`, `tabrak` (dunia mundur 0,15 dtk lalu diam sampai lompatan berikutnya, getar 1–2 piksel
  0,3 dtk, tokoh berkedip), `kalah` (satu nyawa berkedip 0,5 dtk lalu kosong), `power-up` (tokoh berganti warna
  0,8 dtk, laju ×1,5), dan `naik-level` (banner). `rencanaSuara()` mengubahnya menjadi `AUDIO_PLAN` dengan `vo:[]`: `sfx-pilih` .30
  (mulai, kotak membuka, ganti halaman), `sfx-ketik` .25 tiap 2 huruf yang muncul, `sfx-lompat` .22, `sfx-koin` .32,
  `sfx-tabrak` .45, `sfx-kalah` .40, `sfx-power-up` .50, `sfx-naik-level` .50. Berkasnya dari ElevenLabs atau
  `python scripts/sfx_gim.py assets/audio`. Musik chiptune opsional `{src:'assets/audio/music.mp3', vol:.5}` dari
  `python scripts/musik_main.py assets/audio/music.mp3 --gaya gim --detik <D>`; di contoh lapis musik ±6,5 LU di bawah
  lapis efek. Kerapatan contoh: ±1 lompatan dan 1–2 koin per dtk, 97 entri efek untuk 16 dtk.

**Gerak khas**: kamera diam, dunia bergulir dengan tiga kecepatan per piksel utuh (60/36/15), lompatan berirama ±1 dtk,
koin "+1" yang naik, angka HUD yang bertambah, teks dialog yang diketik, dan aksi gim (tabrak, power-up, naik level)
yang masing-masing berbunyi.

**Jebakan**
- Font Google tidak terbaca di grid 160×90: pakai huruf bitmap 3×5.
- Celah gedung belakang lebih dari 1 piksel membuka bidang koral yang lebar; di acuan koral hanya garis tipis.
- Gedung yang terlalu rendah memperlihatkan pita koral/jingga sebagai bidang, bukan celah.
- Nada bata acak per bata tampak belang; acuan memakai nada per baris.

**Jangan**: menambah dither, bloom, atau garis scan, karena acuan polos; jangan memakai blok tanda tanya,
pipa hijau, jamur, atau tokoh bermerek; angka HUD dan teks tetap milik sendiri.

## Liminal Horror

Rekaman kamera video rumahan akhir 90-an yang nyaris gelap total: layar kehijauan berderau tebal, satu sumber cahaya kuning hangat di kejauhan (ruang di ujung lorong, lampu kolam, jendela), dan satu sosok kurus samar di dalam cahaya itu. Kamera genggam mendorong pelan ke cahaya; OSD putih di empat sudut. Tanpa kalimat: ketegangan datang dari gelap, derau, dan sosok yang diam.

**Cocok untuk**: misteri, fenomena ruang kosong (liminal space), legenda urban yang diceritakan ulang tanpa nama folklor, rekaman "temuan", teaser yang menegangkan.

**Starter dan setelan**
- Contoh lengkap: `assets/contoh/liminal-horror.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.
- `assets/starter-explainer-3d.html`, `POST={mode:2,grain:.36,vig:.9}`. Ubah di salinan: `rtFull` dirender **0,24 resolusi** (`RT(W*.24,H*.24,LinearFilter)`) dan **garis scan dihapus**. Urutan cabang VHS di contoh: geser kroma ±.0026 dan rata-rata mendatar ±.0018 (40 %) → desaturasi `c=mix(vec3(l),c,.86)*vec3(1.02,1.,.92)` (86 % warna asli tetap) → blur 8 sampel dari `tD` mentah berselang 3,5 & 7 px, `c=mix(c,bl/8.,.78)` (78 % blur, jadi desaturasi tadi tinggal 22 %) → hitam terangkat `c=c*.9+vec3(.06,.064,.054)` → derau kasar acak `fract(sin(dot(floor(uv*uRes/2.8)+fr,…))*43758.)` (butir ±3 px, di seluruh bingkai) + derau 1 px, diwarnai `vec3(.92,1.,.85)`. `fr` = `uAcak`, dua angka acak 0–64 per frame dari `hash()` JS, bukan nomor frame: nomor frame besar membuat `sin()` GPU kehilangan presisi, sehingga sesudah ±15 dtk derau menjadi gelombang diagonal. Pita tracking (pita ±5 % tinggi yang turun dari atas tiap ±9 dtk) menggeser `*.012`; geser `.03` bawaan starter membuat tepi garis tegas bergerigi berat.
- Huruf OSD: **VT323** 70 px di kedua rasio, `letterSpacing 5px`, ditebalkan `strokeText` sewarna 2,2 px. Isi: `● REC` kiri atas (titik #e4553a), ikon baterai 3 batang kanan atas, jam `AM 03:07` + tanggal `AUG.09.1999` rata kanan di kanan bawah. Pakai tanggal & jam sendiri.
- **9:16**: adegan dan kamera sama, hanya fov 58 → 50 (16:9: 36 → 30) supaya lebar pandang ±35° → 29°; genangan cahaya jatuh di y ±450–1250. OSD tetap 70 px di zona aman: `● REC` dari x 90 dengan garis dasar y 214, baterai berakhir di x 915, jam + tanggal rata kanan di x 915 dengan garis dasar y 1361 / 1416 (pojok bawah tertutup UI). Kalimat tambahan (bila ada) VT323 ≥ 58 px, satu baris ≤ 860 px, dipecah per frasa.
- Palet (dari acuan): gelap #1a1b17, cahaya kuning #ceb054 → tepi #efdc8c, strip lampu #f3ecc8, sosok #050403, OSD #f6f4ec.

**Resep teknis**
- **Cahaya dipanggang ke warna verteks.** Semua permukaan = `bidang(w,h,…)` (PlaneGeometry bersegmen → koordinat dunia). Tiap verteks menyimpan bobot lampu terdekat sekali (`(.06+.94·lambert)/(1+(d/r)²)`), lalu `cahaya(t)` menjumlahkan `intensitas×bobot` ke atribut `color` tiap frame. `MeshBasicMaterial({map,vertexColors:true})`. Murah, deterministik, dan lampu bisa berkedip/padam sendiri-sendiri.
- **Jangkauan**: bobot tiap lampu dipotong di `5,5×r` dan memudar 4 m sebelumnya (`cl((cut-d)/4)`), jadi bagian dekat kamera tetap gelap.
- **Pendar** = bidang aditif bertekstur gradien radial amber (`PEND`) di depan tiap lampu, opacity ikut kedip. Bila cahaya keluar dari bukaan (pintu, jendela), gradiennya persegi-membulat yang **kosong tepat seukuran bukaan** (halo hanya di luar) + bidang aditif tipis di ambang, dan ruang di baliknya dangkal (±2 m) supaya dinding belakang memenuhi bukaan dengan rata.
- **OSD** di kanvas 2D penuh di atas `#hud` (tajam). Garis dropout putih 0–2 per frame dari `hash(frame)`; derau head-switching 9 px di tepi bawah.
- **Kamera** = kunci SHOTS (dorong hampir rata) + `genggam(t)`: yaw/pitch/roll dari sinus berfrekuensi tak sebanding (amplitudo ±0,003–0,006 rad). Getar membesar sendiri saat fov menyempit.

**Gerak khas**: dorong pelan ke cahaya (ukuran cahaya 18 % → 50 % lebar layar), lampu sesekali tersendat (hash per 1/12 dtk), sosok diam lalu hilang saat lampu tersendat panjang, dan debu turun pelan di cahaya lampu (`debuGerak()`: Points aditif yang terangnya menurut jarak ke lampu dan ikut kedipnya).

**Jebakan**
- Bloom palsu yang masuk ke dalam bukaan membuat bingkai terang tebal dan pintu pucat; lubang halo harus sama dengan ukuran pintu di bidangnya.
- Garis scan `sin(uv.y*uRes.y)` + derau `h21` pada blok tetap menghasilkan pola kisi; acuan berbutir acak.
- Komentar `//` di tengah satu baris kode yang panjang memotong `.map(...)` sesudahnya → lampu kehilangan properti, ruangan gelap tanpa galat.
- OSD yang ikut pass VHS jadi tak terbaca; acuan OSD-nya tajam.
- Langit/latar di luar `cam.far` hilang; jaga radius bola langit < far.
- `PointsMaterial.size` dihitung dari tinggi kanvas, bukan tinggi `rtFull`, jadi di render 0,24 titik tampil ±4× lebih besar; kalikan `size` dengan .24 (contoh: `size` = ukuran tampak (m) × .24 ÷ tan(fov/2), sama besar di 16:9 dan 9:16).
- `filter: blur()` CSS di kanvas layar penuh memperlambat tangkapan layar render.

**Jangan** memberi nama folklor internet, darah, atau kekerasan, dan jangan menyalin adegan "lorong → pintu bercahaya → siluet" acuan untuk konten: pakai ruang ganjil sendiri (kolam kosong, tangga, parkiran, lorong lain).

## Lego

Kota mainan bata yang dipotret seperti foto mainan yang bersih dan terang. Gedung tinggi berwarna primer jenuh (merah
oranye, hijau, putih, krem, biru, kuning, hijau muda) berdinding **mulus** dengan jendela kotak yang rapi; tonjolan hanya
ada di pelat trotoar, rumput, dan atap. Di depannya ada pohon bulat low-poly dan cemara tiga kerucut, mobil mainan kotak
beroda pelek kuning, dan tiang lampu abu ramping berbola krem. Jalannya abu polos bermarka putih, trotoarnya pelat abu muda
bertonjolan, rumput depan hijau terang, dan langitnya biru pekat bergradasi; warna bata jenuh dengan bayangan jelas, tanpa kabut atau pendar putih. Satu tokoh
figur bata (kepala silinder kuning berwajah cetak, helm keras, badan trapesium berompi, tangan capit C) berdiri di
trotoar dan melambai ke kamera. Ceritanya dibawa **cahaya**: siang terang berganti malam lavender lembut, jendela menyala
kuning bergiliran, lampu jalan menyala, dan bokeh bulat muncul di latar. Kamera bergerak dari lebar kota lalu mendorong ke
tokoh dengan blur kedalaman yang kuat. Di atasnya ada label mono kecil di pojok, judul hitam tebal dengan satu kata di
kotak kuning, kotak kutipan putih, dan takarir pil gelap yang menyorot kata aktif dengan kotak kuning.

**Cocok untuk**: cerita kota dan kehidupan sehari-hari (lampu jalan, sampah, lalu lintas, petugas kota), perubahan siang
→ malam atau sebelum → sesudah, "kenapa…?" tentang benda di sekitar kita, profesi, dan konten anak atau keluarga.

**Starter dan setelan**
- Contoh lengkap: `assets/contoh/lego.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik
  awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa. Fungsi `bata()`, `gedung()`,
  `pohon()`, `lampu()`, `mobil()`, `kotak()`, dan tokoh figur bata dipakai ulang.
- `starter-explainer-3d.html` dengan `renderer.toneMapping = THREE.NoToneMapping` (warna tetap jenuh). Dunia dirender
  ke `rtFull` ber-`DepthTexture` (`UnsignedIntType`), lalu satu pass akhir: blur kedalaman 16 sampel spiral dari
  Low-Poly 3D (`POST={pita,dofKuat:.36,dofR:24,vig:.1,malam,g1,g2}`, pita fokus per kunci `SHOTS[i].pita`, ikut
  `jalur()`), dua pendar silau layar (`g1` matahari dari `SHOTS[i].silau=[x,y,kuat]` di uv layar, kuat .1–.15, hanya di
  piksel sejauh ≥ ±45 m (`smoothstep(12,45,z)`) sehingga langit dan gedung latar bersinar tetapi jalan di bidikan dekat
  tetap abu, padam saat malam; `g2` bola lampu utama yang diproyeksikan ke layar), warna malam, dan vinyet tipis. Tanpa butiran dan tanpa bloom. Render terukur ±0,05 dtk/frame
  (16:9 dan 9:16, termasuk tunggu GPU) dengan bayangan 2048, jauh di bawah patokan 0,48.
- Huruf: label **JetBrains Mono 800** 34 px putih di pil #15171c bersudut 10 px; judul **Archivo 900** hitam #111
  (16:9 84 px, 9:16 104 px), kata pertama di kotak putih dan kata kunci di kotak kuning #f7c843 (sudut 10 px), keduanya
  sebaris di 16:9 dan bertumpuk dua baris di 9:16; kotak kutipan putih bergaris tepi 4 px #15171c (sudut 16 px) berisi
  baris mono abu 30 px (`// NAMA · PERAN`) dan kalimat Archivo 800 46–48 px; jam di pil putih kanan atas (mono 36 px +
  ikon matahari/bulan); takarir **Archivo 800** (16:9 54 px, 9:16 60 px) di pil rgba(18,20,26,.88) bersudut 18 px: kata
  yang belum diucapkan abu #9ba1ac, yang sudah putih, kata aktif hitam di kotak kuning #f7c843. Tanpa "PREVIEW",
  "ILUSTRASI", atau watermark.
- Palet wajib: gedung #ee4523 #6ccb5c #dde3ea #eed7a0 #2a8ff2 #f4d63c #a6dc6c #d6dce3 (warna tidak berulang berdampingan),
  jendela #47a8ef di dinding putih/krem dan warna dinding −20 % kecerahan di dinding berwarna, atap = dinding +4 %,
  jalan #8e969f + marka #f4f5f6, trotoar #c3c9d1 + tepi #e9ecef, rumput #4fd27a, batang #9a5a2c, daun #4cc163 / #7ad97c,
  cemara #3faf78 / #6cc994, tiang #a3abb3, bola lampu #d6cfbf. Tokoh: kulit #f6cd1f, lengan/kaki #1f86e8, helm #e8431f,
  rompi #f59a1b dengan garis pantul #d4d9df. Langit (kuad layar, sRGB) siang atas (.03,.45,.93) → cakrawala
  (.34,.68,.96), malam (.50,.42,.84) → (.86,.78,.97). Kabut siang #8fc0ec (70–230), malam #b8a8e6 (42–165).
- **9:16** (`SH9`): label (70, 150), jam di `right:150px` sebaris dengan label, judul dua baris (kotak putih di atas
  kotak kuning) mulai y 226, kutipan y 512 (tepi bawah ±646, kalimat kutipan ≤ 22 huruf supaya satu baris), takarir
  berjangkar `bottom:440px` (tepi bawah y 1480) dengan `text-wrap:balance`, jadi kalimat pecah dua baris. Kamera:
  - kota lebar: fov 52 dari z 37, tinggi 3,0, bidik y 6,2 (16:9: fov 36, z 38, tinggi 2,6, bidik 8,6); langit tampak di atas
    gedung, tokoh tepat di atas takarir, rumput kabur di bawah zona aman;
  - kepala lampu: fov 44 dari jarak ±9, bidik y 9,4 (16:9: fov 30, bidik 9,8), sensor di y ±920–990 dan label tempel di
    atasnya, bola lampu di bawah kotak kutipan dan di atas takarir;
  - tokoh: fov 44 → 48 → 50 dari jarak ±14 → 15,3, elevasi 0° lalu menengadah ±12° (16:9: fov 30 → 34, jarak ±12 → 16,6).
    Wajah di y ±1050–1200 saat malam; selama kamera turun (±6,0–6,6 dtk) wajah masih tertutup takarir;
  - benda di jalan: kamera tinggi ±11,6 di atas jalan, jarak datar ±14,5 ke lajur dekat, menunduk ±37°, fov 44 (16:9:
    jarak ±15,5, fov 32): jalan mengisi ±¼ tinggi layar tepat di atas takarir, sedangkan dari sudut rendah jalan
    selebar 8 stud terbaca sebagai pita tipis.
**Resep teknis**
- Satuan bata: jarak stud `P=.8`, tinggi bata `BH=.96`, pelat `PH=.32`, stud r .24 × t .17 (`LatheGeometry` 16 segi).
  `bata(x,y,z,w,d,hp,warna,{polos})` = pelat/ubin `ExtrudeGeometry` bersudut membulat, satu `InstancedMesh` per ukuran,
  dan SEMUA stud dalam satu `InstancedMesh` (`setColorAt`, matriks statis). `satukan()` membangun semuanya sekali di frame
  pertama, jadi `bata()` dan `gedung()` boleh dipanggil di mana saja di skrip atas, tetapi tidak di `render()`.
  `polos:true` = ubin tanpa stud.
- Bahan plastik `MeshStandardMaterial({roughness:.4, envMapIntensity:.3})` dengan env equirect langit biru (`DataTexture`
  Float → PMREM). Cahaya siang cerah berkontras: hemisfer .55 (#eef4ff / #8d9cae) + matahari 1,3 dari kanan-depan (16,30,24),
  bayangan PCFSoft 2048 radius 4 dengan frustum ±30.
- Tanah: jalan pelat polos (atas y 0) selebar 8 stud dengan marka 3×1 putus-putus; trotoar pelat 2 tingkat (atas y `PH`)
  dengan baris tepi ubin putih dan stud di sisanya; alas rumput bertonjolan di depan kamera (kabur di bidikan lebar).
- `gedung(x0,zf,w,d,h,warna,sisi,id,stud)`: badan = satu kotak mulus (semua gedung satu `InstancedMesh` `BoxGeometry`
  berskala), atap pelat sedikit menjorok (+0,18) dengan stud hanya di baris depan. Jendela 0,98 × 1,1 tiap 1,8 mendatar
  dan 1,95 tegak, di fasad plus sisi yang menghadap tengah jalan, tiga grup material berwarna per instans. Baris depan
  tinggi 8–18 (fasad z −8,8), baris belakang 13–23 (z −19,5) dengan celah 1,6–4,8 supaya langit tampak di antaranya.
- Pohon low-poly (`flatShading`): bulat = batang silinder + empat bola segi (`IcosahedronGeometry(1,1)`) #4cc163 dan satu
  bola atas lebih terang #7ad97c; cemara = tiga kerucut 8 segi menyusut, hijau mint berselang. Mobil (`mobil()`): bodi dan
  kabin `kotak()` membulat tanpa stud, kaca biru tua, roda hitam berpelek kuning #f2c537, lampu depan dan belakang yang
  menyala di malam hari; varian pikap dengan bak terbuka; posisi `x0+v·t` dibungkus (deterministik).
- `lampu(x,z,arah,tNyala)`: alas bulat, tiang abu ramping 8,0, lengan pendek ke arah jalan, **bola lampu** r .42 yang
  menyala (`emissiveIntensity`), **sensor** kubah kecil di atasnya, `Sprite` aditif pendar #ffbf5a skala 5, genangan cahaya
  aditif di jalan, dan pada lampu utama satu `PointLight` hangat #ffc070 yang menerangi tokoh di malam hari. Tiap lampu punya
  detik nyala sendiri; lampu utama berkedip dua kali lalu menyala tetap.
- **Malam** = `MALAM(t)` 0..1 (contoh 5,8 → 7,8 dtk) yang mencampur kuad langit, hemisfer (→ #c9bfff / #9a8cd8, .85),
  matahari jadi bulan (#b9b4ff, .35), kabut, dan pass akhir: tangga lavender `mix((.27,.22,.52),(.88,.82,1),lum)` dicampur
  74 % warna asli bernada ungu `c*(.84,.72,1.04)+(.1,.05,.2)`, sedangkan piksel kuning yang sangat terang (r > .9, g > .7,
  r − b besar) dilindungi, jadi kota lavender lembut tetapi lampu dan jendela tetap kuning dan tokoh tetap berwarna. Jendela
  grup 0 dan 1 menyala kuning bergiliran, grup 2 jadi biru tua. 46 `Sprite` bokeh (cakram bertepi terang, aditif) muncul
  bergiliran di depan fasad.
- **Tokoh figur bata**: kaki balok biru + telapak di grup sendi pinggul `KAKI[0|1]` (poros y 1,44), pinggul pelat,
  badan **trapesium** (`ExtrudeGeometry` 1,62 bawah → 1,18 atas, tinggi 1,34) dengan cetakan rompi di bidang depan (kerah V, dua garis pantul tegak + satu mendatar, papan
  nama), lengan menekuk di siku (bahu bulat, lengan atas, siku grup, lengan bawah, pergelangan kuning) dengan tangan
  **capit C** (`TorusGeometry` busur 4,7 rad), leher, kepala **silinder kuning** bersudut membulat (`LatheGeometry`), helm
  keras merah-oranye (kubah, tepi lebar, punggung tengah, tonjolan). Wajah = kanvas 320×200 pada potongan silinder
  2,1 rad di depan kepala yang digambar ulang tiap frame dari `WAJAH={kedip,buka,senyum,alis,kaget}`: mata titik hitam
  berkilau kecil, alis garis tebal, pipi merah muda, mulut garis senyum yang membuka saat bicara dan membulat saat kaget.
  Tinggi tokoh ±4,6 (lampu ±9,1).

**Gerak khas**
- Kamera `jalur()`: kota lebar yang mendorong pelan (rumput depan kabur) → naik ke kepala lampu (sensor + label tempel
  + cincin denyut) → turun ke tokoh yang melambai saat langit menggelap → mundur pelan sambil menengadah ke lampu yang baru
  menyala. Pita fokus mengikuti subjek, jadi latar kota selalu kabur di bidikan dekat.
- Tokoh hidup: napas, kedip, melambai `sin(9t)` dengan siku ikut menekuk, kaget (mata dan mulut membulat) saat lampu menyala,
  lalu menoleh dan menunjuk. Berjalan atau mendorong: `KAKI[i].rotation.x` berayun ±.5 berlawanan, lengan berlawanan kaki.
- Mobil lewat di dua lajur, jendela menyala bergiliran, bokeh muncul, jam di pojok berlari 12.00 → 18.40, kata kuning judul
  berganti dengan pantulan (PADAM → MENYALA), takarir menyorot kata demi kata.

**Jebakan**
- ACES memudarkan merah dan kuning; pakai `NoToneMapping`.
- Dinding dari lapis bata bertekstur membuat kota ramai dan jauh dari acuan; dinding mulus dengan jendela kotak, tonjolan
  hanya di pelat.
- Malam yang hanya meredupkan cahaya jadi abu kusam, dan malam yang seluruhnya diganti tangga lavender memudarkan tokoh.
  Warnai di pass akhir, sisakan sebagian besar warna asli, dan lindungi piksel kuning terang.
- Baris belakang yang terlalu tinggi dan rapat menutup langit di bidikan lebar; acuan selalu memperlihatkan langit.
- Bola lampu putih yang licin pecah putih di siang hari; pakai krem keabuan dan kekasaran .3.
- Bidikan kepala lampu: bidik di atas bola supaya label tempel tidak menabrak judul (16:9) dan bola tidak tertutup takarir (9:16).

**Jangan** menulis nama atau logo merek di stud, gedung, kendaraan, maupun teks video. Label pojok berisi topik sendiri,
bukan "PREVIEW" atau durasi. Untuk konten, ganti kota, tokoh, kalimat, dan judul; jangan memakai "KOTA SIANG/KOTA MALAM"
atau kalimat acuan ("Halo kota!").

## PS1 Game

Dunia 3D siang ala gim konsol 32-bit akhir 90-an: kota berkabut tipis, gedung beton tinggi berjendela kaca biru, pohon bulat hijau terang, tokoh rendah-poligon berwajah dan berambut, merpati sederhana. Dunia dirender resolusi penuh: latar depan (tokoh, merpati dekat, paving dekat) **tajam**, lalu buram dan kabut bertambah menurut jarak sampai gedung jauh dan ujung jalan; warnanya sedikit pudar dengan dither halus dan verteks bergetar. Di atasnya judul huruf piksel (baris kecil putih + baris besar merah bergaris tepi hitam) dan subtitle piksel putih. Kamera setinggi mata mendorong pelan ke dalam adegan.

**Cocok untuk**: explainer kehidupan kota, pertanyaan "kenapa…?" sehari-hari, nostalgia gim, opener bergaya gim, edukasi yang ingin terasa santai.

**Starter dan setelan**
- Contoh lengkap: `assets/contoh/ps1-game.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.
- `assets/starter-explainer-3d.html`, pasca-prosesnya diganti blur jauh satu sisi (bukan `POST.mode`):
  `POST={jauhMulai:22.5,jauhPenuh:55,blurMaks:20,getar:4,grain:.018,vig:.22}`, sama di 16:9 dan 9:16. Dunia dirender
  resolusi penuh ke `rtFull` (MSAA) ber-`DepthTexture` `UnsignedIntType` (24-bit). Pass salin menulis lapis jauh `rtMip`
  (`HalfFloatType` + mipmap) = warna × m, dengan m = `smoothstep(jauhMulai,jauhPenuh,jarak)`. Pass akhir: m ≤ .01 → piksel
  apa adanya (tajam); selebihnya 16 sampel spiral berjari-jari R = m·blurMaks px (layar 1080) dari `rtMip` pada mip
  `log2(R·.44)−.5`, dijumlah lalu dibagi jumlah m, sehingga benda dekat tidak ikut terseret dan tanpa lingkaran ganda.
  Sesudah itu kontras `pow(c,vec3(1.18))*1.03`, dither 6-bit `floor(c*63.+bayer(floor(gl_FragCoord.xy/3.)))/63.`, butiran,
  vinyet; kabut tetap `Fog('#cfdbe6',16,120)`. Hasil di contoh: tokoh dan merpati sampai ±22 m tajam (R 0), pohon di
  belakang air mancur (±28 m) R ±1,5 px, gedung ±45–50 m R ±16–18 px, langit dan menara jauh R 20 px. Lebar tepi 10–90 %
  terukur di layar 1080: benda 10 m ±4 px, 28 m ±2 px, 48 m ±22 px (acuan: tokoh tajam, gedung jauh ±24 px). Pilih
  `jauhMulai` sedikit di atas jarak tokoh terjauh yang harus tajam. Render ±0,35 dtk/frame (16:9) dan ±0,28 (9:16).
- Semua material `MeshLambertMaterial` (cahaya per verteks) dibungkus `getar(mat)`: verteks diketuk ke grid layar bersel
  `POST.getar` = 4 px di kedua rasio. Bidang lebar (lantai, jalan, sawah) dibagi segmen ±4 m (paving 120 m = 30 segmen),
  karena verteks jauh segitiga raksasa yang diketuk ikut menggeser bagiannya yang dekat kamera: bidang melengkung dan
  menutupi bidang tipis di atasnya. Tanpa peta bayangan, bayangan = cakram gelap transparan di aspal. Tekstur lantai yang
  tampak dekat kamera digambar rapat (paving 256 px = desain 64 px ×4, diulang 30×) supaya nat dan bintiknya tetap tegas
  saat diperbesar.
- Huruf: **VT323** untuk judul dan subtitle. Judul baris 1: 92 px putih #f7f7f2, `-webkit-text-stroke:2.5px` sewarna + garis tepi hitam tipis dari `text-shadow` 8 arah 2 px. Baris 2: 178 px merah #e8261d, stroke 4,5 px sewarna, tepi hitam 3,5 px + bayangan keras `8px 9px 0 #111`. Subtitle: 66 px putih, stroke 1,6 px, tepi hitam 3 px, di ±67 % tinggi layar. (16:9: 82 / 150 / 62 px.)
- **9:16**: judul mulai y 150 dan subtitle y 1290 (berakhir ±1415), keduanya rata tengah di zona aman (`left:70px;
  right:150px`, pusat x 500). VT323 ±0,41 em per huruf, jadi baris merah 178 px memuat ±11 huruf (≤ 800 px) dan baris kecil
  92 px ±21 huruf; judul yang lebih panjang dipecah per frasa ke baris berikutnya, bukan dikecilkan (contoh: `TIDAK TAKUT` /
  `ORANG?`). Subtitle 66 px paling banyak ±30 huruf per baris dan dua baris. Kamera tetap setinggi mata (y 1,55), tetapi fov 52
  (lebar pandang ±31°; 16:9 fov 40 ≈ 66°) dan ±1,4× lebih jauh (contoh: radius 16 → 13,5; 16:9: 11,5 → 9,2), supaya subjek
  utama utuh di antara judul dan subtitle.
- Palet: langit dari cakrawala #cfe0ee naik ke #9fbad3 di ±30° ke atas (bola `BackSide` yang ikut posisi kamera dan
  digambar di bidang jauh, `gl_Position.z=gl_Position.w*.99999`, jadi tetap utuh saat kamera jauh atau `cam.far` kecil:
  `mix(vec3(.86,.9,.93),vec3(.64,.75,.86),smoothstep(0.,.5,vP.y))`), kabut #cfdbe6 (16–120 m), beton #d9d2c2 / #e8e8e4 / #d2b9ad, kaca #9db6cc, pohon #a8cf6a, aspal #6b6c71, bus #efefea + #f08a1c + #d23a26, baju mint #8fd7b5, jeans #3c5b9c, merpati #8a8e96.

**Resep teknis**
- Gedung = kotak dengan material per sisi; sisi jalan memakai fasad kanvas 128×256 (grid jendela kaca + bingkai putih), UV diulang per ±28 m tinggi.
- Pohon = 7 `IcosahedronGeometry(r,2)` bergerombol, warna material hampir putih × tekstur hijau (jangan hijau × hijau: jadi gelap jenuh).
- Tokoh = silinder (badan, lengan, kaki berengsel di pinggul/bahu) + `kepala(o)`; langkah dari `sin(t·f)`. Kepala gim 32-bit:
  bola 10×8 segi (r .14, skala y 1,1) bertekstur wajah kanvas 128×64 `wajah(o)` (`magFilter` Nearest; wajah di u .25 = arah +z,
  belakang kepala u .5–1): alis tebal, putih mata + pupil + kelopak, bayang hidung, mulut + bibir bawah, pipi, garis rambut,
  cambang. Hidung kerucut 4 sisi, telinga bola pipih, rambut = tudung bersegi + jambul (atau topi berlidah) + bagian belakang
  sampai tengkuk; tiap tokoh beda rambut, topi, atau kumis. Fitur wajah gelap dan tebal (mata 4×5 teksel) supaya terbaca walau
  kepala hanya ±25 px (tokoh ±8 % tinggi layar 9:16). Hadapkan wajah ±3/4 ke kamera lewat arah badan atau `kp.rotation.y`
  (tokoh menoleh ke benda yang dilihatnya).
  Lengan tanpa siku: menunjuk = lengan mendatar ke arah benda (`rotation.x` ≈ −1,5, bukan ke atas) dengan badan dan kepala
  ikut menoleh; lengan lurus di atas bahu terbaca "angkat tangan". Untuk benda tinggi atau jauh, beri benda di tangan
  (tongkat, ponsel) yang memperpanjang arah tunjuk; untuk menyentuh wajah, pecah silinder lengan bawah jadi grup `siku` sendiri.
- Merpati = elips abu + kepala gelap + dua sayap `ShapeGeometry` yang mengepak `rotation.z=±.9·sin(15t)`; di aspal sayap dilipat (`scale.x=.32`) dan kepala mematuk. Satu-dua merpati besar terbang dekat kamera di kanan atas.
- Teks di HTML (tajam) di atas dunia WebGL yang tajam di depan dan buram berkabut di kejauhan.

**Gerak khas**: dorong kamera rata pelan; merpati beterbangan naik; penyeberang melintas; air/benda kecil bergerak dari fungsi `t`.

**Jebakan**
- Blur jauh yang mengambil sampel dari warna biasa ikut menyeret benda dekat yang tajam: muncul garis terang/gelap ±5–10 px
  di sekeliling merpati dan tokoh. Ambil sampel dari lapis jauh (warna × m) lalu bagi dengan jumlah m.
- Pixelify Sans terlalu bulat/lebar untuk judul acuan; VT323 + garis sewarna lebih mirip.
- Komentar `//` di tengah baris yang masih berlanjut memutus kode (galat sintaks, halaman tidak siap).
- Merpati terbang dekat kamera menutupi judul; jaga di bawah baris merah.

**Jangan** menulis nama/logo konsol atau layar boot apa pun, dan jangan menyalin kalimat/topik acuan ("stop time") atau adegan jalan+bus+penyeberang persisnya untuk konten: ganti tempat dan topik sendiri.

## Stickman

Animasi cerita 2D yang datar tetapi bercahaya sinematik. Satu tokoh stickman berdiri di kamar datar: rak buku, jam
dinding, jendela, meja kerja dengan laptop dan lampu, dan karpet oval. Yang bercerita adalah **cahayanya**. Kamar mulai
dalam malam biru gelap (bulan di jendela, lampu meja hangat, debu melayang), lalu di momen kunci layar dihantam
letupan cahaya emas dengan kata besar serif miring, dan sesudahnya kamar yang sama tampil dalam siang krem hangat
(matahari di jendela, berkas sinar miring, pendar di belakang tokoh). Tokohnya berkepala bulat putih bergaris tebal
dengan peci kecil berpita emas, badan kapsul hijau ramping, serta lengan dan kaki lidi hitam. Takarirnya serif miring
dengan kata yang sedang diucapkan berwarna emas.

**Cocok untuk**: kebiasaan sehari-hari dengan sebelum dan sesudah (tidur, belajar, kerja, olahraga), "kenapa…?" yang
jawabannya mengubah keadaan, cerita motivasi pendek, dan iklan satu tokoh yang beralih dari masalah ke solusi.

**Starter dan setelan**
- Contoh lengkap: `assets/contoh/stickman.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin
  sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.
- `assets/starter-explainer-panggung.html` hanya memberi rig `J()`, pemutar, dan modul suara. Takarir, `ik()`, `kunci()`,
  `lompat()`, `pendar()`, `tampak()`, kepala berekspresi, dan lapis cahaya ada di contoh; catatan "tanpa caption" di
  starter tidak berlaku untuk gaya ini. Semua gambar per frame didaftarkan di `TIAP`; `render(t)` memanggil semuanya
  tiap frame dan tiap seek.
- Tiga babak cahaya: malam (0 sampai `T_LETUP`), letupan cahaya di `T_LETUP`, lalu siang sampai akhir. Contoh 11 dtk
  dengan letupan di 6,9 dtk. Video yang lebih panjang boleh punya lebih dari satu babak, tetapi tiap pergantian cahaya
  selalu lewat letupan cahaya.
- Kamera diam yang mendorong pelan: grup `KAM` diskalakan di sekitar `L.fokus` (dada tokoh), malam 1,03 → 1,11,
  lalu kembali lebar di letupan cahaya dan mendorong lagi 1,02 → 1,065. Tidak ada potongan atau geser kamera.
- Tata letak lewat objek `L` per rasio (koordinat layar). 16:9: lantai y 790, tokoh di (760, 815) skala 1, jendela
  (1330, 95, 540×345) di kanan atas, meja di kanan (x 1250–1870, permukaan y 665), rak (185, 300) di kiri atas, jam
  (1010, 200).
- **9:16**: bukan potongan 16:9. Lantai y 1236, tokoh di (510, 1300) skala 1,3, fokus kamera (510, 980), jendela
  (640, 250, 380×420) di kanan atas, jam (250, 330) r 62 dan rak (70, 640) di kiri, meja mulai x 700 dan terpotong tepi
  kanan. Takarir 76 px, paling banyak dua baris (±6 kata; baris ketiga turun ke y ±1540): pindah baris bila lebih dari
  860 px (jarak baris 1,22 × ukuran), kalimat yang lebih panjang dipecah per frasa jadi potongan `KAL` sendiri; rata
  tengah x 510, pusat y 1440, di bawah kaki. Kata besar 116 px di (84, 930), di kiri lengan tokoh. Dasar gelap takarir mulai 60 % tinggi.
- Huruf: Lora italic dari Google Fonts. Takarir 500, 64 px di 16:9 (y 968, rata tengah) dengan
  `drop-shadow(0 2px 2px rgba(0,0,0,.6)) drop-shadow(0 0 12px rgba(20,12,4,.45))`, isi `#F7EFDF`, kata aktif `#E8C15A`.
  Kata besar momen kunci 700, 150 px di (200, 500), isi `#E2B23E` dengan pendar emas dan bayangan cokelat 5 px.
  Tanda tanya dan "z" memakai Lora italic 700 yang sama.
- Palet wajib: garis `#14162A`; dinding `#F2E3C5` bergaris tegak `#E8D3AD`; plint `#A27C55`; lantai `#CDA97C` →
  `#A9845B`; kayu `#9C6B43` / `#7B5233`; karpet `#8E2D2C` berpita `#C99B42`; kepala `#FFFFFF` (malam `#E3E8F6`);
  baju `#1F7A55` (malam `#1B6455`); peci `#20212C` berpita `#E0B64A`; emas `#E8C15A`; krem `#F7EFDF`; multiply malam
  `#3A50C4`; langit malam `#0B1650` → `#1D2C78`; langit siang `#86BDE8` → `#CFE5F2`; matahari `#F4D35E`; cahaya layar
  `#8FE3FF`; letupan cahaya `#EEC659`.

**Resep teknis**
- Kamar digambar **sekali** dalam warna siang. Malam = satu persegi `#3A50C4` dengan `mix-blend-mode:multiply` di atas
  kamar, sehingga dinding, buku, meja, dan lantai ikut jadi biru tua tanpa digambar dua kali. Lampu yang dimatikan
  ditambah persegi multiply kedua `#7A86BE` (opasitas sampai .55). Benda yang digambar di depan tokoh (di atas
  multiply, mis. tepi baskom yang dimasuki tangan) memakai warna malam = warna siang × `#3A50C4` per kanal
  (`#44629E` → `#0F1F79`).
- Lapis di atas multiply: langit malam (bintang berkedip, bulan berpendar) yang di-klip ke empat kaca jendela, cahaya
  lampu meja (`mix-blend-mode:screen`: pendar bulat + kerucut gradasi ke lantai), dan berkas matahari siang (dua poligon
  gradasi miring dari jendela ke lantai, juga `screen`). Sesudahnya tokoh, efek, debu, vinyet (malam biru, siang cokelat
  hangat), dasar gelap di bawah takarir, dan persegi letupan cahaya.
- Semua cahaya memakai `radialGradient` dari `pendar(id, warna, a, b, tengah)`, tanpa filter blur SVG. Lapis yang
  opasitasnya 0 disembunyikan dengan `tampak()` (`display:none`).
- Letupan cahaya: persegi `#EEC659` naik ke .92 dalam 0,08 dtk lalu meluruh `exp(−4,2·t)`; malam di bawahnya langsung
  dimatikan. Bersamaan dengan itu cincin emas melebar dari ikon di atas kepala, 7 bintang kilau berdenyut, dan kata
  besar muncul dengan skala 1,3 → 1 (`easeBack`), bertahan ±2,6 dtk, lalu memudar.
- Tokoh: kepala r 58 bergaris 7 px, peci trapesium miring 4° dengan pita emas; badan = dua garis bertumpuk dari bahu ke
  pinggul (tepi 38 px `#14162A`, isi 27 px hijau) + kerah V; lengan 11 px dan kaki 13 px dihitung `ik()` dua tulang
  (lengan 86 + 86, kaki 91,5 + 91,5; siku dan lutut dipilih yang menjauhi badan); tangan bulat putih r 10, sepatu elips
  putih 20×11. Posisi tangan diberi kunci `[t, x, y]` dalam koordinat tokoh berdiri dan ikut badan saat melompat.
- Ekspresi = grup wajah yang ditukar: `melek` (mata bulat lebar berkantung, pupil melirik ke benda yang dipegang),
  `bingung` (satu alis naik, mulut berombak, tetes keringat), `ngantuk` (mata setengah, mulut O), `tidur`, `senang`
  (mulut terbuka lebar berlidah), dan `kedip`.
- Benda pemicu di tangan (di contoh HP) membawa cahayanya sendiri: layar `#8FE3FF` yang isinya menggulir, pendar
  `screen` r 190 di wajah, dan berkas gradasi dari layar ke mata. Semuanya padam saat benda dimatikan.
- Lambang di atas kepala (di contoh baterai penuh yang terisi tiga batang, siang) memakai 10 sinar berdenyut dan
  pendar krem r 250 di belakang kepala. Pilih lambang yang cocok dengan topik; boleh tampil sejak malam. Detail kecil
  di tangan atau jari (keriput, cincin, luka) tidak terbaca di tangan bulat r 10, jadi digambar besar sebagai lambang ini.
- Takarir: SVG text per kata yang diukur setelah font siap, pudar masuk-keluar 0,15 dtk; kata aktif = kata terakhir
  yang waktunya sudah lewat. Waktu tiap kata diambil dari bagian "Waktu per kata" di `references/suara-elevenlabs.md`.

**Gerak khas**: kamera mendorong pelan; tokoh bernapas (naik-turun 2,5 px); malam: memegang benda, menggaruk kepala
dengan tanda tanya yang meletup, menguap dengan "z" naik; letupan cahaya; siang: jongkok, lompat kodok (kaki ditekuk ke
samping, tinggi 150), mendarat, lalu kedua tangan di atas sambil bergoyang. Jarum jam berputar cepat menandai waktu;
uap cangkir, awan, bintang, dan debu selalu bergerak; grafik laptop naik batang demi batang di siang.

**Jebakan**
- Malam yang digambar ulang dengan warna sendiri hampir selalu tidak serasi dengan siangnya. Pakai multiply.
- Multiply yang terlalu gelap membuat buku dan perabot hilang; malam harus tetap memperlihatkan isi kamar.
- Kaki yang terlalu panjang untuk jarak pinggul–lantai membuat lutut menekuk ke luar seperti kaki busur saat berdiri.
- Takarir krem di lantai siang yang terang tidak terbaca tanpa dasar gelap dan bayangan ganda.
- Lapis blend dan pendar layar penuh yang tetap tergambar walau opasitasnya 0 memperlambat render.

**Jangan**: menyalin kalimat acuan, memakai topik "buntu lalu dapat ide", atau menampilkan merek dan logo apa pun.

## Low-Poly 3D

Ruang 3D rendah-poligon yang kalem dan berbayang halus — bukan diorama bersegi kasar. Senja ungu keabuan di luar, interior redup amber di dalam (konter gelap, botol cokelat), dinding krem kusam, atap pelana merah bata, merah tua kusam, lampu kuning yang membuat genangan cahaya di lantai, material agak mengilap, dan blur kedalaman yang kuat sehingga terasa seperti kamera sungguhan. Di atasnya kotak judul kuning bergaris tepi hitam ala komik dan subtitle tulisan-tangan dengan satu kata kuning. Kamera dolly pelan masuk ke ruang.

**Cocok untuk**: explainer gaya hidup, makanan & minuman, kebiasaan sehari-hari, "kenapa…?" yang santai, cerita tempat (kafe, kamar, toko).

**Starter dan setelan**
- Contoh lengkap: `assets/contoh/low-poly-3d.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa, sedangkan fungsi `tokoh()` dipakai ulang untuk tokoh baru.
- `assets/starter-explainer-3d.html`, `POST={mode:0,grain:.02,vig:.4}` + **blur kedalaman** di salinan: `rtFull` = `WebGLRenderTarget` dengan `depthTexture` (UnsignedIntType), pass DOF 16 sampel (spiral emas) yang membaca kedalaman linear; `POST.dofKuat=.3`, `dofR=22` px, **pita fokus** `POST.pita=[dekat, jauh]` (m dari kamera): CoC 0 di dalam pita dan naik sebanding jarak ke tepi pita di luarnya, jadi subjek di kedalaman berbeda (mis. tokoh 10 m + papan 20 m → `[9.5, 20.5]`) bisa tajam bersama. Pita ditulis per shot (`SHOTS[i].pita`) dari jarak subjek yang diukur di shot itu dan dipindah halus di `kamera(t)` dengan bobot `u` yang sama dengan posisi kamera; shot tanpa pita = fokus satu titik di titik lihat (`[f,f]`). Contoh: 16:9 `[6.9,8.2]` → `[4.2,4.95]` → `[2.5,3.0]`, 9:16 `[6.8,7.7]` → `[3.05,3.6]` → `[2.6,3.0]` (titik lihat sampai wajah tokoh, close-up sampai lampu). `cam.far=300` supaya kedalaman cukup presisi (bola langit radius 250). Kodenya ada di contoh: `_dt`/`rtFull`, uniform `tDepth,uNear,uFar,uPita,uDof,uMaxR`, fungsi `dof()` di shader pasca, dan `renderFrame()` yang menyalin `POST` ke uniform (`POST.dof=0` mematikan blur).
- Huruf: **Comic Neue 700**. Kotak judul: `#e9b94b`, garis tepi 6 px `#1b1a19`, sudut 26 px, teks 100 px (16:9: 58 px) `#1d1b19`, `letter-spacing:-.025em`, `-webkit-text-stroke:2.6px` sewarna. Subtitle: 88 px (16:9: 72 px) putih `#fbf7ee`, `-webkit-text-stroke:14px #231c17; paint-order:stroke fill`, kata kunci `<b>` kuning `#f0c14b`; 16:9 di ±78 % tinggi (`top:850px`), 9:16 lihat butir 9:16.
- Palet **hasil sampel piksel acuan** (warna di layar, bukan warna material): langit #938bb2, bukit #5c4e6d, atap #7c281b, atap tetangga #612d25, dinding krem #9a7264, interior bar #98603e, payung #7c141c, rumput #2f321c, lantai #523d3d. Setelan material yang menghasilkannya (dengan cahaya di bawah): langit shader `mix((.77,.73,.92),(.68,.65,.88))`, atap #974f31, atap tetangga #9a5848, dinding #beb5b5, interior #b8916e, payung #923a38, rumput #162212, lantai #6a5a56, bukit #4e4466.

**Resep teknis**
- **Atap pelana**, bukan limas: `pelana(x0,x1,xr,zf,zb,y0,h,warna,ujung,lis)` (tulis sendiri; contoh kamar tidak memakainya) = dua bidang miring (`BufferGeometry` 2 segitiga) dari tritisan kiri/kanan ke bubungan di `xr`, bubungan tegak lurus fasad, dinding segitiga di ujung depan & belakang, lisplang + plafon tritisan. Kafe: tritisan depan 1,4 m, puncak di kanan jendela, lereng kiri ±25°. Rumah lain memakai fungsi yang sama.
- `MeshStandardMaterial` tanpa `flatShading`; paling banyak dua payung, merah tua kusam roughness .42 (kilau lembut); lantai roughness .38 supaya genangan lampu memantul.
- Komposisi acuan: fasad krem membingkai satu jendela (±55 % lebar layar), payung ±3 m di depan fasad setinggi jendela dengan tiang putih, meja, dan tokoh; kamera menyerong dari kiri (±11 m, fov 62°); puncak atap di kanan atas tepat di bawah kotak judul; bukit + atap tetangga di kiri belakang.
- **9:16** (`?r=916`, `SHOTS` sendiri): fov vertikal 60 → 56 → 50 (16:9: 44 → 42 → 38), kamera ±.1–.25 m lebih tinggi dan lebih ke depan ruang (menunduk sedikit lebih dalam), sehingga subjek (ranjang, tokoh, kucing, lampu) duduk di y ±780–1300, di antara judul dan subtitle; wajah tokoh di y ±815–870, tinggi kepala ±70 px (wide) sampai ±220 px (close-up). Lebar pandang 9:16 hanya ±37° (fov 62): subjek selebar ±4–6 m mengisi frame dari ±6–11 m; fasad toko ±5,7 m dari ±11 m (fasad 8 m terlalu lebar). Kotak judul `left:70px; right:150px; top:150px`, 100 px, padding `18px 20px 24px`, `text-wrap:balance` (`<br>` 16:9 disembunyikan), jadi 3 baris rata dengan tepi bawah y ±534. Subtitle 88 px di kotak `left:70px; right:150px; bottom:440px` (tepi bawah y 1480), `text-wrap:balance`: kalimat panjang jadi 2 baris yang tumbuh ke atas.
- Cahaya: `HemisphereLight` ungu (#a49cc6) + satu `DirectionalLight` lemah berbayang + `PointLight`/`SpotLight` hangat pucat (#ffc896 interior, #ffd6b0 sorot di bawah lisplang, #ffb35e di bawah payung untuk genangan di lantai). Bayangan lampu titik (6 render kubus) terlalu mahal — cukup bayangan dari satu DirectionalLight.
- Tokoh manusia dibuat dengan `tokoh(o)` dari contoh (salin bersama `EKS`, `campurEks`, `geoMulut`): `MeshStandardMaterial` halus tanpa `flatShading`, proporsi ramah, tinggi berdiri ±1,67 m, kepala elips lebar .26 × tinggi .29 m supaya wajah terbaca di 9:16. Wajah lengkap di sisi +z kepala (letak dalam lon/lat radian):
  - mata putih #f6f1ea (bola r .034, tegak ×1,18, dipipihkan ×.33 dan terbenam) di lon ±.36, lat .05, iris gelap #2a1a12 r .021 sedikit ke tengah + kilau putih, kelopak kulit yang menutup dari atas (`mata` 0–1); di bawah .2 mata berganti garis terpejam ◡;
  - alis warna rambut × .6 di lat .33 (naik +.08 × `alis`, ujung dalam naik lewat `miring`), hidung bola r .019 di lat −.12, telinga di lon ±1,6;
  - mulut di lat −.42: garis lengkung #6e2b2b (`lengkung` −1 cemberut … 1 senyum) atau mulut "o" #3d1515 + lidah #c4645c (`buka` 0–1);
  - rambut = elips sedikit lebih besar dari kepala, digeser .03 m ke atas dan ke belakang (garis rambut ±40° di dahi, telinga terbuka) + poni tiga helai; `model` `pendek`, `panjang`, atau `sanggul`.
- Badan profil bubut, leher, lengan dua ruas bersiku, tangan pipih + ibu jari, dan kaki. Opsi `kulit, rambut, baju, celana, sepatu, model, duduk` (`false` berdiri, `'kursi'`, `'lurus'` di kasur). Per frame: ekspresi `T.userData.wajah(EKS.senyum|datar|ngantuk|menguap|kaget)` atau `campurEks(a,b,k)`, sendi `T.userData.s` (kedip, napas, kepala mengangguk), dan tangan ke wajah lewat `T.userData.raih('Ka',[x,y,z])` (siku turun sendiri, jadi tidak terbaca angkat tangan). Wajah menghadap kamera ±3/4 (±20–40°), wajah di dalam pita fokus shot dan di antara kotak judul dan subtitle. Di contoh: duduk bersandar di ranjang dekat lampu, menguap sambil menutup mulut, lalu terkantuk-kantuk.
- Teks HTML di atas kanvas; kotak judul diam, subtitle berganti per kalimat.

**Gerak khas**: dolly mengalir (campuran linear + smoothstep) dari wide ke close-up, pita fokus berpindah bersama kamera; tokoh hidup (kedip 0,18 dtk, napas, kepala menoleh atau mengangguk ngantuk, menguap dengan tangan ke mulut); benda kecil hidup (gelas diangkat, kucing bernapas, debu di cahaya lampu).

**Jebakan**
- Warna terlalu jingga-terang: potret hasilnya, ambil rata-rata piksel per bidang, lalu setel material sampai cocok dengan palet di atas; jangan dikira-kira.
- Kerucut 4 sisi = atap limas berpuncak titik, bukan pelana.
- Bola langit lebih besar dari `cam.far` → langit hitam.
- Font web yang baru dipakai lewat JS belum termuat saat `fonts.ready` → tulis teks judul di HTML dan panggil `document.fonts.load(...)`.
- Blur terlalu kuat (dofKuat .55) membuat seluruh layar kabur; acuan hanya mengaburkan latar depan & belakang.

**Jangan** menyalin merek (logo di payung, kulkas, minuman) atau kalimat/topik acuan, dan jangan memakai ulang susunan "kafe teras + payung merah" acuan untuk konten: pakai ruang hangat sendiri.

## Roblox

Gaya Roblox menampilkan video cerita bergaya gim sandbox: tokoh balok berkepala silinder dengan wajah sederhana
hidup di satu kota gim yang siang dan cerah. Rumah bata, papan kayu, dan plester beratap pelana berdiri jauh lebih
besar dari tokoh, di tepi jalan aspal biru keabuan bergaris putih putus-putus, trotoar ubin terang, tiang listrik, dan
pohon rimbun; di kejauhan ada alun-alun dan bukit hijau. Cerita dipotong cepat dari satu lokasi ke lokasi lain (±2 dtk
per bidikan) dengan satu kata takarir putih di tengah layar, wajah yang berganti ekspresi, dan cincin putih tebal yang
memancar dari setiap suara. Angka HUD besar dan angka merah yang memercik dipakai bila ceritanya tentang angka.

**Cocok untuk**: cerita warga satu kota ("Di kota ini..."), kebiasaan sehari-hari, kejadian lucu atau berantai, konten
anak muda; juga uang, kuota, skor, waktu, atau apa pun yang bertambah dan berkurang.

**Starter dan setelan**
- Contoh lengkap: `assets/contoh/roblox.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`): cerita 14 dtk, 8 bidikan, tiga lokasi dalam satu kota. Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.
- `starter-explainer-3d.html`, render langsung ke kanvas (`antialias:true`) dengan ACES exposure 1, tanpa grain atau vinyet:
  `renderFrame` diganti `renderer.render(scene,cam)` (tanpa `rtFull` dan `POST`).
- Cahaya siang cerah: hemisfer langit #eaf3ff / tanah #6f6a5e .75, matahari #fff6ea 1.35 dari arah (−8,16,14) dengan bayangan
  PCFSoft 2048 (bias −.0004, normalBias .02 × maks(1, s/18)), langit gradasi layar #2b8ce6 → #a6d6f4, kabut #b2d9f2.
  Kamera bayangan dan kabut diatur per bidikan lewat `cahaya(pusat, s, [dekat, jauh])`, berpusat di subjek bidikan: dekat
  s 14–16 dengan kabut 160–800; jalan atau rumah s 20–22, kabut 180–900; bukit s 16, kabut 300–1500; udara s 250, kabut 500–1600.
- Resolusi 16:9 1920×1080; versi 9:16 lewat `?r=916`.
- Huruf: Arimo 700 (pengganti Arial Bold) untuk angka HUD; Poppins 800 untuk takarir (huruf geometris sangat tebal seperti video
  viral), dimuat dengan `document.fonts.load('800 100px Poppins')` supaya ikut ditunggu sebelum potret.
- Skala dunia: tabel **Skala dunia** di bawah (konstanta `SK` di contoh).
- Palet wajib: kulit #efc595 (warga lain #e0ad78/#d9a066/#c99063/#b47a4c/#a8714a), kemeja kotak-kotak #4a8ad8/#1d4f9e (tokoh kedua
  belang #d33a30 di atas #f2f0ea), batik #6b3a1e/#e8cf9a atau #24406e/#e3d6b0, koko #f0ebde berlis #c9a64a, rompi #e8742a berpita
  #e9e6a6, celana #121b37, sepatu #26262c, rambut #7a3b21 atau #1b1410/#2b1d14, uban #dcdad4; rumput #55a83a, bukit #4c9a34,
  aspal #5d6679 bergaris putih #f2f2ec putus-putus 6/12, trotoar #cfd1d4 (ubin 4), bata merah #b9583c bernat #cfc7b8 (bata 1 × .31),
  bata pasir #cfae86, papan kayu #6e4733 (.5), plester putih berwarna per rumah, atap sirap abu #4f5768 atau merah #ab4630, bingkai
  putih #f3f1ec, kaca gradasi #a9d4f2 → #4f8fc6; pagar rendah balok batu cokelat keemasan #b58e57/#a8834f/#c09a62/#9b784a di atas
  nat #5f4b35.
- HUD:
  - angka besar putih 112 px (9:16) / 96 px (16:9), dengan garis hitam 4 px dari delapan `text-shadow` ditambah bayangan;
  - angka merah #e8232b 62/54 px bergaris hitam 3 px;
  - takarir putih Poppins 800 100 px (9:16) / 80 px (16:9) bergaris #141414 6 px (enam belas `text-shadow`) + bayangan jatuh
    `0 10px 14px` di 66,5 % / 72 % tinggi layar; kata yang lebih lebar dari 780 px (16:9: 1500 px) diperkecil.
- **9:16**: tiap bidikan menulis kamera 9:16 sendiri (`k9`). Lebar pandang 9:16 hanya ±17° ke kiri-kanan, jadi bidikan darat
  memakai fov 50–58 (16:9: 34–40) dari jarak yang sama atau 1–2 lebih dekat dengan subjek di tengah, dan bidikan udara fov 60
  (16:9: 42) dari sedikit lebih tinggi. Angka besar di y 298 (15,5 %), takarir di y 1277 (66,5 %), angka merah ±150 px dari
  sumbernya lalu naik 150 px, dan cincin teriakan paling besar 390 px (16:9: 470) sehingga tetap di x 150–930 bila sumbernya di
  tengah (x 540). Benda di tepi (gerobak, papan) boleh terpotong; sumber angka merah tetap di dalam bingkai.

**Skala dunia** (tabel `SK` di contoh). Tokoh 5,3 dari telapak sampai ubun-ubun (rambut menambah .1–.3), lebar 4 dengan lengan,
bahu 3,8, pinggul 2. Kolom "contoh" dipakai apa adanya; "juga lolos" = nilai lain yang tetap masuk akal.

| Benda | Contoh (satuan) | × tokoh | Catatan |
|---|---|---|---|
| Pintu | 4 × 8 | 1,5 | juga lolos 4,4 × 8,6 (1,6×) |
| Dinding satu lantai | 9,5 | 1,8 | pintu tetap punya ambang di bawah emper; juga lolos 12,5 (2,3×) di atas lantai +1 |
| Jendela | 4 × 3,6, ambang 3 | 0,7 | juga lolos 4 × 4,8 |
| Atap pelana | naik ≤ 7,5, emper 1,1 | – | bubungan rumah 1 lantai ±17 (3,2×), 2 lantai ±26 (4,9×) |
| Meja, meja lapak | 2,6 | 0,5 | setinggi pinggang |
| Etalase gerobak | 3,65 | 0,7 | setinggi dada |
| Bale-bale, bangku | 2,3 / 2 | 0,4 | kaki tokoh yang duduk menjuntai |
| Pos ronda | tiang 9,2, bubungan ±12 | 1,7 / 2,3 | atap jauh di atas kepala; juga lolos tiang 8,6 |
| Kentongan | panjang 1,8, bentang 3,5–5,3 | dada–kepala | digantung tali dari balok depan |
| Podium | 3,4 | 0,64 | |
| Tiang listrik | 24, jarak 34 | 4,5 | kabel melengkung 2,2 |
| Pohon | 16–20, beringin ±28 | 3–5 | |
| Jalan, trotoar | 22, 7 (tinggi .35) | 4,2 / 1,3 | |
| Gedung panjang 2 lantai | 70 × 18 × 19 + atap | – | |
| Bendungan | 62 × 42 | 12 × 8 | |
| Alun-alun, bukit | 100 × 110, kubah r 160 × t 58 | – | |

**Resep teknis**
- `kotak(w,h,d,r=.06,lembut=true)` = ekstrusi bersudut membulat r; `lembut=false` membiarkan normal bersegi sehingga
  tepinya tampak tajam (balok batu).
- `MW(map, uk)` = bahan bertekstur yang UV-nya dihitung ulang di shader (`onBeforeCompile`): proyeksi kotak dari posisi lokal ×
  skala model × skala instance, `uk` satuan dunia per ulangan. Dipakai untuk semua yang diskalakan atau ber-instance (dinding,
  atap, pohon, kain baju), sehingga bata, papan, sirap, daun, dan motif kain tidak meregang.
- Tokoh = hierarki `Group`. Badan `kotak(2,2,1)`; lengan dan kaki `kotak(.98,…)` dengan sendi di bahu (y 3.82) dan
  pinggul (y 2). Lengan terbagi dua: atas kain .85, bawah 1.2 yang berengsel di siku (`lengan[i].siku`, .66 di bawah
  bahu): kulit untuk lengan pendek, atau kain .8 + tangan kulit .42 untuk lengan panjang; `lengan[i].tangan` 1,1 di bawah siku
  memegang benda. Kaki terbagi dua: celana 1.7, sepatu .32.
  `tokoh({baju, celana, sepatu, kulit, rambut:[gaya, warna, biji], peci, kumis, topi, celemek})`.
- Kepala `LatheGeometry` silinder r .64 × t 1.22 dengan sudut membulat r .16. Wajah berupa
  `CylinderGeometry(.648,…, t 1, open, θ -.85…+.85)` dengan kanvas transparan 512×448 bergaya acuan: mata elips hitam besar
  berjarak lebar (x .305/.695), alis tebal dekat mata, mulut kecil bergaris hitam berisi merah. Ekspresi lewat `eks(tokoh, nama)` →
  `texWajah(nama, kumis)` (semua disiapkan sekali di awal): `senyum` (lengkung, bawaan), `netral` (garis datar), `bicara` (mulut
  terbuka merah; `bicara(tk,t)` menggantinya dengan wajah dasar ±7,5 kali per detik dengan pola acak tetap per tokoh), `napas`
  (mata terpejam ◡, mulut o kecil), `melongo` (mata membesar, alis naik, mulut lonjong tinggi), `teriak` (mata > <, bukaan hitam
  selebar jarak mata dengan deretan gigi atas rata, lidah merah muda, gigi bawah, dan garis tegang di pipi), `kaget` (alis naik,
  mulut O), `tegang` (alis menukik, gigi terkatup); `kumis` = warna kumis.
- Rambut = mesh parametrik berjumbai (`geoRambut(gaya, biji)`): kulit tipis mengikuti kepala, dibagi K gumpal berujung lancip yang
  panjangnya acak, ketebalan `m0 + hR` plus kibasan ke ujung, menyapu ke satu arah, dan `u(θ)` = tinggi ujung rambut per arah (θ 0 =
  depan). Tujuh gaya: `acak` (16 gumpal, 5 pucuk mencuat), `klimis` (jambul depan), `pendek`, `panjang` (sampai bahu), `uban`
  (bergelombang), `hijab`, `peci`. Warna verteks .8–1.1 per gumpal, material dua sisi roughness .88.
  Aksesori kepala (peci, topi koki) = anak kepala `L` dengan engsel di tepi bawah belakangnya (`aks`), jadi gerak terlonjak cukup
  memutar engsel dan aksesori tidak pernah lepas dari kepala.
- Baju bertekstur `gambarKain` (256 px = 1 satuan, lewat `MW`): `kotak` (kotak-kotak .5 dengan garis terang), `garis` (belang .25),
  `batik` (kawung .5), `koko` (serat halus), `rompi` (pita pantul), atau `polos`. Muka badan ditutup bidang 1,96 × 1,96 bertekstur
  `texBajuDepan`: kerah kemeja + kancing + saku, kerah koko berlis dan berkancing, atau garis leher kulit untuk kaus. Leher
  berupa silinder kulit pendek.
- Rumah `rumah({x,z,ry,w,d,lantai,dn,warna,atap,px,daun})` dibangun dari `balok(bahan, M, …)`: tiap balok = matriks + warna,
  digabung per bahan menjadi satu `InstancedMesh` oleh `selesaikanBagian()` (puluhan rumah = belasan draw call). Dinding bertekstur
  (`bata`, `tan`, `papan`, `plester`, semuanya `MW`), plint .55, segitiga pelana (prisma), atap sirap dua bidang dengan emper 1,1 dan
  bubungan; pintu 4 × 8 berkusen putih dengan undakan, jendela 4 × 3,6 empat kaca berkusen putih dengan ambang dan daun jendela gelap
  opsional, tiap ±8 sepanjang muka dan dilewati di dekat pintu. Kaca dan daun pintu memakai UV biasa (satu gambar per balok) dan,
  bersama kusen, tidak membuat bayangan. Semua `InstancedMesh` (rumah, pohon, garis jalan, balok batu) memakai
  `frustumCulled=false`: di r128 batasnya dihitung dari geometri dasar di titik asal, sehingga tanpa itu seluruh deret hilang
  begitu titik asal keluar layar. Tiap rumah juga mencatat volumenya (`Box3`) di `RUANG` untuk cek kamera.
- Dinding `dindingBatu(x0,x1,y0,baris,z,tebal)`: `InstancedMesh` balok `kotak(1.92,.47,.2,.035,false)` bersudut tajam (bevel kecil bersegi), rapat:
  celah .08 dan menonjol hanya .07 dari nat dangkal #5f4b35, sehingga lebar nat ≈ 0,22 tinggi bata dan terang nat ≈ 0,45 batu
  (diukur sama dengan acuan). Kedalaman ±.012 dan miring ±.01 rad per balok (`hash`); tekstur bintik gelap halus.
- Noda tekstur memakai `noda()`: bercak gelap tipis, dengan bercak terang maksimal alfa .01. Taburan titik terang
  membuat gambar tampak bersalju.
- Angka: nilai = awal − n×langkah, dengan n = jumlah kejadian yang sudah lewat (fungsi dari `t`). Angka melayang
  diproyeksikan dari titik di atas sumbernya (kepala atau benda), ±150–170 px ke samping, naik ±110–150 px dalam 1,1 dtk, lalu memudar.

**Gerak khas**
- Duduk `duduk(tk, alas)`: telapak di y alas − 1,5, kaki lurus ke depan mendatar (−90°), lengan atas x −.5, siku −.4. Bangkit
  dari duduk: tokoh turun ke lantai sambil kaki kembali ke 0 dalam .24 dtk dan maju ±2,4 dari bangku.
- Menyapu `menyapu(tk,t,s,kuat)`: badan condong .1 dan berayun .14·sin(5,5t), kepala menunduk .2, lengan kanan x −.8, lengan kiri
  x −1.05 z .3 siku −.6; sapu (gagang 2,4 + lidi 1,3) dipegang `lengan[0].tangan` dan diarahkan (`arahkan()`) ke titik tanah 3,4
  di depan tokoh yang bergeser −.4 ± 1,1 ke samping.
- Menarik napas `tarikNapas(tk,b)`: wajah `napas`, dada membesar (1+.03b, 1+.04b, 1+.08b), kepala mendongak .18b, bahu terbuka
  ±(.06+.14b), selama ±1,1 dtk sebelum teriakan.
- Berteriak: wajah `teriak`, dua lengan terangkat ke samping (z ±2,55, x −.35 berayun .2·sin(11t)), kepala mendongak .16,
  badan memantul .06, kamera bergetar (`GOY.k` .9 → .2 dalam 1,5 dtk); aksesori terlonjak tiap cincin dengan memutar engselnya
  (`aks.rotation.x` = −.5·sin selama .3 dtk).
- Bicara: `bicara()` ditambah cincin bicara kecil di sisi mulut; pendengar bernapas (`napas`) dan sesekali mengangguk.
- Menatap ponsel: lengan kiri tokoh (kanan layar) terangkat ke depan wajah (`x` −1.62±.05, `z` −.42), lengan kanan
  turun hampir lurus (`z` −.13), kepala menunduk .24.
- Angka HUD berkurang tiap kejadian (contoh: tiap roti terjual, ±.55 dtk) dan satu angka merah memercik dari sumbernya; warga lain
  berjalan (`langkah`) atau bernapas (`napas`).
- Gestur: menunjuk = lengan mendatar ke arah benda (`x` ≈ −1.5, bukan ke atas) dengan siku lurus, badan dan kepala menoleh;
  lengan lurus di atas bahu terbaca "angkat tangan", jadi benda tinggi atau jauh ditunjuk dengan benda di tangan (tongkat).
  Menyentuh dagu: lengan atas `x` ≈ −1, `z` ≈ .55 ke arah badan, siku ≈ −1.7.

**Pembuka**: setiap video bergaya Roblox dibuka langsung dengan kalimat "Di kota ini..." di VO dan takarir pertama,
tanpa judul atau intro sebelumnya; itu ciri konten Roblox yang viral. Contohnya juga dibuka dengan kalimat itu di takarir.

**Video cerita**
- **Potongan**: video dipotong per bidikan seperti acuan (rata-rata 2,1 dtk, rentang 1–4 dtk; contoh 8 bidikan 1,3–2,2 dtk).
  Tabel `BIDIKAN` berisi tiap potongan: `t` mulai, `lokasi`, `puncak` = detik puncak gerak (teriak, terlonjak, berdiri), `c` =
  cahaya [pusat, s, kabut], `k`/`k9` = kamera 16:9/9:16 [posisi awal, posisi akhir, bidik awal, bidik akhir, fov], dan `f(t,u)` isi
  adegan. Di dalam bidikan kamera bergerak dengan laju tetap (dorong masuk atau geser .5–2 satuan), lalu dipotong langsung. Tiap
  frame `render(t)` menyembunyikan semua tokoh, lalu bidikan aktif menaruh (`taruh`) tokoh yang ia perlukan, sehingga satu tokoh
  bisa muncul di beberapa lokasi.
- **Cek tiap potongan**: `DETIK_CEK` = awal (+.05), tengah, dan `puncak` tiap bidikan; potret semuanya di 16:9 dan 9:16
  (`snap.mjs … --nilai "DETIK_CEK"` mencetak daftarnya). `cekSemuaKamera()` memeriksa kamera di semua frame tanpa menggambar dan
  mengembalikan bidikan yang kameranya di dalam atau ≤ .6 dari volume `RUANG` (harus kosong); kamera close-up dipindah ke luar
  dinding atau dibidik dari sisi lain.
- **Beberapa lokasi dalam satu dunia**: semua lokasi dibangun sekali di satu kota (contoh: jalan + pos ronda di barat, alun-alun di
  timur, bukit di barat laut), sehingga bidikan udara memperlihatkan semuanya dan latar bidikan dekat berisi rumah dan jalan yang
  sama. Ukuran bidikan berselang-seling: dekat (wajah, kamera 7–9 dari tokoh) → sedang (seluruh tubuh atau dua tokoh, 12–15) → lebar
  atau udara (180–260 dari atas, tokoh hanya titik di antara rumah).
- Takarir satu kata di tengah layar (y ±66 %), Poppins 800 100 px (16:9: 80 px) putih bergaris #141414 6 px (enam belas
  `text-shadow`) + bayangan jatuh, membesar 1,12 → 1 saat kata berganti; kata yang lebih lebar dari 780 px (9:16, x 150–930) atau
  1500 px (16:9) diperkecil sebanding (`offsetWidth`) saat kata berganti. Kata berganti mengikuti VO (lihat "Waktu per kata" di
  `references/suara-elevenlabs.md`). Angka HUD hanya bila ceritanya memang tentang angka.
- Wajah ikut cerita lewat `eks` (netral, bicara, napas, teriak, melongo, kaget, tegang).
- Suara (teriakan, obrolan, bunyi, pukulan) = cincin putih tebal yang memancar dari sumbernya, tebal garisnya tetap dalam piksel
  layar di jarak berapa pun: shader bidang `d = length(uv−.5)·2·S`, `p = fwidth(d)`, `w = px·p`, inti
  `1−smoothstep(w/2−p/2, w/2+p, |d−R|)` + pendar `exp(−e²/(w²·1,6))·.35`, alfa `(1−x)^1.2`.
  `cincin(p, t0, {r | rpx, lama, px, datar, lin, dua, geser})`:
  - teriakan: bidang menghadap kamera di mulut, tebal 18 px, jari-jari sampai `rpx` 470 (9:16: 390) dalam 1,1 dtk dengan
    `1−(1−x)³`, beruntun tiap ±.4 dtk, dua cincin berselang .12 dtk;
  - bicara: cincin kecil r .16 → .55, tebal 7 px, .6 dtk, satu tiap .3 dtk, bergeser 1,1 ke samping mulut;
  - rebah di tanah (`datar`): bidang mendatar .45 di atas tanah, tebal 14 px, tumbuh dengan laju tetap (`lin`) ±117 satuan/dtk
    sampai r ±590 dalam 5 dtk; rumah menutupinya sehingga terbaca rebah. Di bidikan lokasi lain cincin yang sama dipasang setinggi
    tanah lokasi itu dengan jam yang sama, sehingga tibanya (t0 + jarak/laju) jatuh tepat saat tokoh bereaksi.

**Jebakan**
- Titik terang di tekstur (atap, aspal, beton) terbaca sebagai salju. Pakai bercak gelap saja.

**Jangan** memakai logo, nama, UI, ikon gim, angka dolar, atau kalimat acuan; beri tokoh aksi dan tempat sesuai topik.

## 3D Cutaway

Gaya 3D Cutaway memperlihatkan diorama halaman rumah dari sudut tinggi: rumput bergaris potong, rumah dua lantai
berdaun jendela biru, pohon, dan pagar kayu, dalam cahaya siang mendung yang lunak. Di depan, tanah dipotong lurus
sehingga lapisan di bawah permukaan terlihat (cokelat muda, lempung jingga, cokelat tua berserat) dan memenuhi
sepertiga bawah layar. Benda di atas tanah ikut bercerita (parit terisi air, lubang resapan, akar, pipa), sementara
satu kata takarir putih bergaris gelap berganti di tengah adegan.

**Cocok untuk**: air dan tanah (banjir, resapan, sumur, biopori), pondasi, pipa dan kabel bawah tanah, akar
tanaman, hama, dan segala "apa yang terjadi di bawah halaman rumah".

**Starter dan setelan**
- Contoh lengkap: `assets/contoh/3d-cutaway.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.
- `starter-explainer-3d.html`, render langsung ke kanvas (`antialias:true`) dengan ACES, tanpa grain atau vinyet.
- **9:16** (`?r=916`, `SH9` sendiri): kamera simetris `pos [0,17,31] → [0,16.4,29.8]`, lihat `[0,-2.5,-6]`, fov 50, elevasi ±28° (16:9: `[0,19.5,24.5] → [0,18.9,23.4]`, lihat `[0,-2.4,-7]`, fov 50, elevasi ±35°). Hasilnya: puncak atap y ±250 dengan langit di atasnya, tepi potong y ±995, lapis jingga y ±1085–1535 (±23 % tinggi, sama dengan 16:9), lapis bawah mengisi sisa di bawah zona UI. Lebar pandang 9:16 sempit, jadi benda bercerita di penampang dirapatkan ke x 70–930 (lubang biopori berjarak 3,2 m, bukan 7 m; pendar `scale.x` 1+u·1,8, bukan 1+u·3,6). Takarir tetap dari titik `[0,0,-4.2]` (y ±845).
- Takarir: satu kata huruf kecil, Arimo 700 putih 84 px, `white-space:nowrap`, berpusat di titik proyeksi (`translate(-50%,-50%)`), garis tepi #2a2a2a 3 px dari delapan `text-shadow` (±3 px di sumbu, ±2 px di diagonal) + bayangan `0 5px 8px rgba(0,0,0,.35)`.
- Palet wajib: rumput #8b9c52/#7a8c45 (garis miring yang dilembutkan; hasil render terukur #acbb6d, sama dengan acuan), penampang #3a291e (tipis, 5 % atas tekstur penampang; di bawah ACES tampil ±#22140d) → #9b5a33 bergurat →
  #6e5747 bergurat tak beraturan, dasar #7f5f3d bertekstur halus, stuko #a7a49c, atap #7c5c4f, daun jendela #3e79c0, pintu #a8c8d8,
  air #8fd3df, langit abu-biru #a9b8c8 → #d3d8dc.
- Cahaya: hemisfer 1.0 (langit #f2f6ff, tanah #7b7058) dan matahari .62. Bayangannya harus lunak, bukan siang terik.

**Resep teknis**
- Lempeng rumput = `ExtrudeGeometry` dari poligon halaman (`keShape()` + `ekstrusi()`, DP 1,25), dengan grup 0 = rumput
  dan grup 1 = sisi tanah. Parit atau takik = titik tambahan di poligon itu yang terbuka ke tepi potong `ZF`; isinya
  (air dan sebagainya) = ekstrusi bentuk yang sama, diskalakan di y saat mengisi.
- Lubang di penampang (contoh: biopori): bidang isi bertekstur selebar lubang tepat di depan bidang potong
  (`z = ZF+.015`), mulut setengah lingkaran gelap + cincin di rumput, dan pendar radial transparan yang membesar ke bawah.
- Penampang = `BoxGeometry` setinggi 11 (lapis jingga ±23 % tinggi bingkai di kedua rasio), lapis gelap 5%, dengan atas = dasar dan depan = kanvas lapisan (gelap tipis · oranye-cokelat
  bergurat). Lapisan bawah berupa `PlaneGeometry` yang menggantung dari tepi bawah balok dan dimiringkan menghadap
  kamera (`rotation.x` = −sudut tunduk kamera), dengan `MeshBasicMaterial` dan tekstur gurat tegak buram yang mulus
  berulang. Bidang tegak biasa membuat gurat menguncup ke bawah seperti efek zoom.
- Halaman berakhir di belakang rumah (`ZB` 31), sehingga langit abu-biru terlihat di atas.
- Pohon: batang dan cabang silinder, tajuk 30 `SphereGeometry` berlekuk lembut (verteks dikali 1+.16·sin·sin) di elips tinggi
  tak simetris, hijau tua kusam #5c6c47…#82905f dengan tekstur bercak abu muda dan gelap (sampel acuan). Jangan pakai jitter hash per verteks,
  karena hasilnya berduri.
- Gurat lapisan bawah: garis `stroke` dengan panjang `12+260·hash²`, tebal .8–4.4, miring ±.25 rad, berpita rapat/jarang,
  digambar ulang di tepi seberang lalu di-blur 3 px pada kanvas 3×3 supaya mulus berulang (`repeat` 6×5). Rumah cukup jauh di belakang tepi potong (±9 m), sehingga ada bentang rumput di antaranya.
- Tekstur kanvas yang diulang (`repeat`) WAJIB `RepeatWrapping`; kalau tidak, piksel tepi teregang jadi garis mendatar.
- Rumput bergaris: jajaran genjang dua hijau di kanvas 512, di-blur 9 px sekali lalu ditaburi bintik (`repeat 1/9`).
- Takarir: satu kata tampil dari detik kata itu sampai kata berikutnya (kata terakhir sampai `selesai` + .3 dtk), dari
  tabel `[kata, mulai, selesai]` = keluaran `kataScribe()` ("Waktu per kata" di `references/suara-elevenlabs.md`; tabel
  tulis tangan cukup `[kata, detik]`), huruf kecil tanpa tanda baca. Titik jangkarnya dari kunci `JANGKAR` lewat `jalur()`,
  mulai di tengah halaman antara tepi potong dan rumah (`[0,0,-4.2]`); tambah kunci saat kamera pindah adegan (misalnya
  close-up penampang) supaya kata ikut ke tengah adegan baru. Posisi layar dijaga di zona aman (9:16 x 70–930,
  y 200–1450) dan dihitung sesudah `renderFrame()` supaya memakai kamera frame itu.

**Gerak khas**
- Kamera nyaris diam dari depan simetris, mendekat ±1,5 unit dalam 8 dtk.
- Satu perubahan besar di dunia, misalnya parit terisi air. Contoh katalog: hujan turun (1,2–7,9 dtk), lalu air meresap
  dari tiap lubang biopori (mulai 2,4 dtk, berjenjang .25 dtk) sebagai pendar biru yang membesar ke bawah.

**Jebakan**
- `ctx.filter='blur()'` pada ribuan `fillRect` membuat GPU macet dan konteks WebGL hilang (layar hitam tanpa galat
  JS). Blur sekali saja di akhir lewat `drawImage`.
- Kamera terlalu tinggi menipiskan penampang jadi garis (elevasi ±45° hanya menyisakan ±12 % tinggi); makin landai,
  makin tebal: contoh 16:9 ±35°, 9:16 ±28°. Lapis bawah dimiringkan sesuai elevasi (`MIRING` −.59 / −.49 rad).
- Cahaya + ACES menggelapkan warna gelap di bidang tegak (#3a291e tampil ±#22140d). Bila suatu bidang harus tampil persis
  sewarna palet, pakai `MeshBasicMaterial({color, toneMapped:false})` untuk bidang itu saja.

**Jangan** menyalin kalimat atau kata takarir acuan; beri penampang yang menjelaskan topikmu, bukan parit acuan.
