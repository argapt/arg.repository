# Explainer — bercerita lewat gambar, bukan berjualan

Untuk kartun edukasi flat dengan karakter (gaya 4, **kartun panggung**: satu panggung per adegan, rig
sendi, tanpa caption), pelajari [kartun-panggung.md](kartun-panggung.md). Banyaknya kalimat tidak
menentukan banyaknya shot; kamera yang lebih sering bergerak juga belum tentu lebih menarik. Resep
kolase di bawah adalah pilihan, bukan pola yang wajib untuk setiap explainer.

Gaya explainer yang paling sering diminta:

| | Kartun + VO |
|---|---|
| Cocok untuk | sains/edukasi, sekitar 75 dtk, 9:16 |
| Latar | kertas krem bertekstur + noda warna |
| Gambar | ilustrasi flat hasil generate (GPT Image 2) lalu latarnya dihapus → cutout |
| Teks | Bricolage Grotesque tebal + Caveat (tulisan tangan) |
| Aksen | pill warna (oranye/teal/merah/mustard), coretan spidol |
| Audio | VO terikat ke timeline |

Opener menjual satu perasaan; explainer **menuntun satu argumen**. Hukum anti-PPT tetap berlaku, dengan
dua kelonggaran: satu adegan boleh berisi kalimat + satu angka/anotasi, dan mockup/peta/grafik boleh
"padat" karena dibaca sebagai gambar.

## Langkah nol: pastikan gaya, rasio, durasi, dan audio

User sering cuma berkata "buatkan explainer tentang X". Kalau dibiarkan, model akan mengarang gaya,
rasio, SEKALIGUS durasinya — bisa-bisa jadi 10 menit. Sebelum menulis apa pun, ajukan SATU pertanyaan
(gunakan mekanisme tanya-jawab agen bila tersedia; bila tidak, tulis daftarnya lalu tunggu jawaban)
yang memuat empat hal. Lewati bagian yang sudah disebut user; bila ada video referensi, gaya diambil
dari sana (ritmenya — lihat SKILL.md Hukum #3).

**Gaya** (sertakan satu baris rekomendasi: sejarah → 2, 23, 15, atau 37 (kisah nyata bertokoh banyak); legenda dan cerita rakyat → 34; peristiwa alam, pulau, dan peta → 16 atau 21;
antariksa dan benda nyata dari dekat → 13 atau 14; gerak/rute → 3; sains/edukasi berkarakter → 4 atau 18; topik
ringan → 1; pelajaran sekolah dan rumus → 27 atau 29; kuis → 30; data dan peringkat dari waktu ke waktu → 31; angka
yang naik-turun → 11 atau 5; cerita kota dan siang → malam → 7; cara kerja mesin dan alat → 26; rumah, toko, dan tata ruang → 25;
air/tanah/bawah tanah → 12; produk premium dan teknologi → 17; misteri → 6 atau 28; kota/nostalgia gim → 8, 22,
atau 32; gaya hidup/tempat → 10; kebiasaan sehari-hari yang mengubah keadaan (tidur, belajar, olahraga) → 9; konten anak → 24, 18, atau 35; cara kerja benda sehari-hari dengan angka besar → 33; kampung, kuliner, dan budaya Nusantara → 36; alam dan
perjalanan yang tenang → 19; listrik, energi, dan malam → 20; gaya resep 38–90 dipilih bila topiknya cocok dengan kolom
Cocok untuk, misalnya proses bisnis → 44, dongeng → 46, budaya Nusantara → 56, 73, atau 90, kuliner manis → 61, cara kerja
mesin dari dalam → 66, tubuh dan sel → 69, nostalgia → 74, rute dan mudik → 82, urutan tahun → 84, percakapan → 87,
peringkat → 88, sebelum–sesudah → 89):

| # | Gaya | Nuansanya | Cocok untuk | Aset |
|---|---|---|---|---|
| 1 | Kartun kolase | kertas krem, cutout ilustrasi flat, pill warna, tulisan tangan | edukasi sains/anak, topik ringan | ilustrasi hasil generate → latar dihapus |
| 2 | Sketsa vintage | kertas sepia, ukiran/etsa, serif klasik, anotasi warna karat | sejarah, biografi, penemuan | ilustrasi gaya ukiran hasil generate |
| 3 | Aksi kontinu (vektor) | dunia mengalir, satu subjek, angka di dalam dunia, sudut berganti | kecepatan, rute, transportasi, olahraga, proses | 100 % SVG digambar, tanpa generate |
| 4 | Kartun panggung | flat cerah, satu panggung per adegan, tokoh bersendi yang beraksi, mesin/air/tanaman yang hidup, tanpa caption | edukasi sains/sosial berkarakter, proses & dampak, cerita | tubuh & dunia vektor; kepala hasil generate → ekspresi lokal |
| 5 | 8-Bit Pixel Art | gim platform 8-bit tanpa VO, grid kasar, warna datar, koin, HUD skor, kotak dialog yang diketik, efek gim di tiap aksi | fakta & angka yang "dikumpulkan", intro kanal gim, anak | 100 % piksel digambar kode |
| 6 | Liminal Horror | rekaman kamera video 90-an yang nyaris gelap, derau tebal, satu cahaya kuning, OSD REC | misteri, ruang kosong, teaser tegang | 3D digambar kode (Three.js) |
| 7 | Lego | foto mainan bata yang terang: gedung warna primer, figur bata berkepala kuning melambai, siang biru → malam lavender dengan bokeh lampu, blur kedalaman | cerita kota dan kehidupan sehari-hari, siang → malam atau sebelum → sesudah, profesi, anak | 3D digambar kode (Three.js) |
| 8 | PS1 Game | kota 3D ala gim konsol 32-bit, depan tajam dan jauh buram berkabut, judul piksel merah | kehidupan kota, "kenapa…?" sehari-hari, nostalgia | 3D digambar kode (Three.js) |
| 9 | Stickman | stickman berpeci di kamar datar, malam biru → letupan emas → siang krem, takarir serif miring | kebiasaan sehari-hari sebelum-sesudah, "kenapa…?", cerita motivasi, iklan masalah → solusi | 100 % vektor digambar kode |
| 10 | Low-Poly 3D | ruang 3D kalem berbayang halus, blur kedalaman, kotak judul kuning | gaya hidup, makanan & minuman, cerita tempat | 3D digambar kode (Three.js) |
| 11 | Roblox | video cerita "Di kota ini...": tokoh balok berkepala silinder di kota gim, potongan cepat, cincin suara, takarir satu kata | cerita warga sekota, kebiasaan sehari-hari, uang, kuota, skor | 3D digambar kode (Three.js) |
| 12 | 3D Cutaway | diorama halaman rumah, tanah terpotong memperlihatkan lapisan di bawahnya | air & tanah, pipa, akar, pondasi | 3D digambar kode (Three.js) |
| 13 | 3D sinematik | foto 3D realistis dari dekat, matahari rendah keras, bayangan panjang, butiran film | antariksa, bencana alam, laut, benda nyata, kesan dokumenter | 3D digambar kode (Three.js) |
| 14 | Poster retro | adegan 3D dicetak seperti poster sablon lawas: 6 tinta, raster titik, kertas berserat | sains dan antariksa, poster wisata, sejarah abad ke-20, nostalgia | 3D digambar kode (Three.js) |
| 15 | Cat minyak | adegan 3D dilukis cat minyak: sapuan, impasto, kanvas, pernis hangat | sejarah, legenda, bangunan tua, pemandangan dramatis | 3D digambar kode (Three.js) |
| 16 | Diorama 3D | dunia miniatur bersegi tajam dilihat dari udara saat senja, kabut jingga | gunung api dan bencana, pulau, kota pelabuhan, rute, peristiwa yang menyebar | 3D digambar kode (Three.js) |
| 17 | 3D mengilap | krom dan kaca di lantai cermin hitam, pendar biru, flare anamorfik | fisika ekstrem, teknologi dan produk, logam mulia, benda istimewa | 3D digambar kode (Three.js) |
| 18 | Kartun berkarakter | tokoh kartun ekspresif yang berkedip, dunia berlapis blur, berkas sinar, bokeh | sains hewan dan tubuh, "kenapa…?", anak dan keluarga | 100 % kanvas digambar kode, tanpa WebGL |
| 19 | Cat air | lukisan cat air bergerak di kertas bertekstur, tepi luber, palet senja | geografi dan alam, fenomena langit, perjalanan, anak | kanvas digambar kode + shader kertas (Three.js) |
| 20 | Neon gelap | benda gelap bertepi neon di malam pekat, bloom, busur listrik | listrik dan energi, bioluminesensi, petir, dunia mikro, teaser | kanvas digambar kode + komposit (Three.js) |
| 21 | Kertas pop-up | diorama kertas 3D berlapis, benda berwajah berdiri pop-up, bayangan lembut | geografi dan peta, cerita tempat, sains anak, proses berurutan | 3D digambar kode (Three.js) |
| 22 | Pixel Art 16-bit | pixel art senja yang halus: dither, paralaks berlapis, tokoh berwajah | fakta sehari-hari yang dibawakan satu tokoh, "level", intro kanal gim, anak | 100 % piksel digambar kode |
| 23 | Ukiran tembaga berwarna | adegan 3D jadi cetakan ukiran: arsir mengikuti bentuk, cat air tipis, kertas rag | sejarah abad ke-17–19, biografi, penemuan, kota dan istana lama | 3D digambar kode (Three.js) |
| 24 | Mainan kayu 3D | foto makro mainan kayu dan bebek karet di karpet pastel, papan judul kayu; video berhitung 18–20 dtk dengan VO pendek dan musik anak | anak dan keluarga, berhitung, warna dan bentuk, kebiasaan baik | 3D digambar kode (Three.js) |
| 25 | Denah 3D | denah digambar pena, dinding naik jadi rumah 3D putih, tur per ruang, tampak depan + kartu listing | agen properti, developer, kontrakan/kos, tata letak toko/kantor/sekolah, renovasi | 3D digambar kode (Three.js) |
| 26 | 3D explainer | bengkel 3D kartun, bodi benda tembus pandang memperlihatkan isinya, kartu data | cara kerja mesin dan alat, mitos teknis, "apa isinya?" | 3D digambar kode (Three.js) |
| 27 | Chalkboard Style | papan tulis hijau, tangan menulis lalu menghapus kapur warna-warni | "kenapa…?", rumus dan langkah, materi sekolah | 100 % kanvas digambar kode, tanpa WebGL |
| 28 | Sketsa pensil | grafit monokrom berarsir silang, tokoh komik, gelembung tulisan tangan | cerita orang pertama, misteri ringan, pengalaman sehari-hari | 100 % kanvas digambar kode, tanpa WebGL |
| 29 | Manga page | halaman manga hitam-putih: panel miring, raster titik, efek bunyi katakana | proses bertahap, teknologi dan sains, sebelum-sesudah, remaja | 100 % kanvas digambar kode, tanpa WebGL |
| 30 | Quiz Style | panggung kuis TV, tombol A–D, jawaban benar menyala, maskot bereaksi | kuis pemancing komentar, tebak fakta, uji pengetahuan produk | 100 % vektor digambar kode |
| 31 | Grafik balap | bar berbendera saling menyalip, tahun besar berganti tiap tahun, stiker SALIP!; tanpa VO | perbandingan dari waktu ke waktu, "siapa menyalip siapa", berita data | kanvas digambar kode; data nyata bersumber |
| 32 | Minecraft Style | ruang dan tokoh balok berkepala kubus, tekstur piksel di semua permukaan | rekonstruksi kejadian, cerita sekolah/kantor, penonton muda | 3D digambar kode (Three.js) |
| 33 | Komik pop art | komik pop art berwarna: panel Ben-Day biru dan kuning-jingga, balon kata, ledakan angka, efek bunyi miring, kamera membaca panel | cara kerja benda sehari-hari, proses 2–4 langkah, angka dramatis, edukasi remaja | 100 % kanvas digambar kode, tanpa WebGL |
| 34 | Wayang siluet | teater bayangan: siluet kertas hitam berornamen di layar kuning-jingga bercahaya lampu, papan bergantung tali, angka serif | legenda dan cerita rakyat, fenomena langit dan alam, sejarah, proses bertahap, anak dan budaya | 100 % kanvas digambar kode, tanpa WebGL |
| 35 | Papercraft | model kertas kotak berwajah di meja prakarya: alas potong hijau berkisi, kartu tenda berstrip yang berdiri terlipat, grafik balok kertas, bintang emas, foto miring berblur kedalaman | "bagaimana… bisa…?", sebab-akibat, angka yang tumbuh, materi sekolah, explainer produk yang ramah | 3D digambar kode (Three.js) |
| 36 | Chibi 3D nusantara | tokoh chibi 3D berkepala besar melambai dari tempat sehari-hari Indonesia yang berganti cepat, kostum per tempat, toon lembut hangat | cerita tempat dan kebiasaan sehari-hari, kuliner dan budaya Nusantara, anak dan sekolah | 3D digambar kode (Three.js) |
| 37 | Cerita kartun sejarah | kisah nyata ala kartun 3D hangat bergrain: tokoh kepala bulat putih bergaris tepi, bertopi bowler, banyak tokoh, potongan ±1,7 dtk, takarir satu kata | sejarah lucu atau ironis, penemuan tak disengaja, perjanjian dan penipuan terkenal, asal-usul nama | 3D digambar kode (Three.js) |
| 38 | Doodle tinta | stickman tinta tangan yang garisnya bergetar, isi pastel cat poster meleset, efek doodle, kertas gading | cerita lucu sehari-hari, "tipe-tipe orang saat…", tips singkat, iklan ringan | 100 % vektor digambar kode |
| 39 | POV doodle | sudut pandang orang pertama: tangan menulis dengan pena di buku catatan krem, coretan hitungan hari | tantangan harian, progres belajar atau menabung, jurnal, cerita orang pertama | 100 % kanvas digambar kode, tanpa WebGL |
| 40 | Kartun 1930-an | film kartun hitam-putih: tangan-kaki selang karet, dunia memantul serentak, grain dan goresan film, iris | sejarah ringan, "dulu vs sekarang", asal-usul benda, iklan nostalgia | 100 % kanvas digambar kode, tanpa WebGL |
| 41 | Anime sinematik | langit sore berawan kumulus raksasa, cahaya jingga, cel shading bersih, angin dan daun, tilt pelan | cerita reflektif dan motivasi, musim dan cuaca, perjalanan, opener emosional | 100 % kanvas digambar kode, tanpa WebGL |
| 42 | Flat vector edukasi | bentuk bulat warna cerah datar di latar biru tinta, tokoh mungil, angka dan cincin progres, zoom menembus skala | sains dan skala, tubuh dan kesehatan, angka besar, "bagaimana jika…?" | 100 % vektor digambar kode |
| 43 | Isometrik datar | kota atau kantor isometrik 2D 30° pastel, gedung tumbuh, kendaraan beredar, label pil berangka | cara kerja sistem, logistik, alur layanan, data bisnis per lokasi | 100 % kanvas digambar kode, tanpa WebGL |
| 44 | Whiteboard animation | tangan menggambar dengan spidol di papan putih, gambar muncul garis demi garis, kamera geser antarbagian | explainer bisnis dan proses, presentasi jualan, langkah-langkah, ringkasan buku | 100 % kanvas digambar kode, tanpa WebGL |
| 45 | Gambar krayon | goresan krayon anak di kertas bertekstur, warna menyala, garis goyah, isi zigzag keluar garis | konten anak dan parenting, kenangan masa kecil, cerita lugu, iklan keluarga | 100 % kanvas digambar kode, tanpa WebGL |
| 46 | Buku cerita anak | ilustrasi gouache lembut di halaman buku, tokoh hewan, teks cerita serif, halaman dibalik | dongeng dan cerita anak, nilai kebaikan, cerita sebelum tidur, iklan keluarga | 100 % kanvas digambar kode, tanpa WebGL |
| 47 | Cukil kayu | adegan 3D dicetak seperti linocut: tinta hitam pekat, garis cukil putih mengikuti bentuk, satu warna aksen meleset | kisah perjuangan, buruh dan petani, sejarah pergerakan, cerita rakyat, isu sosial | 3D digambar kode (Three.js) |
| 48 | Risograf | zine risograf 2D: 2–3 tinta neon bertumpuk, butir tinta, register meleset dan bergetar, gerak tersendat 12 fps | tips dan daftar, gaya hidup, musik dan acara, promo anak muda, konten kreatif | 100 % kanvas digambar kode, tanpa WebGL |
| 49 | Ukiyo-e | cetakan kayu Jepang bergerak: warna datar bergaris kunci, bokashi, ombak bergaris dengan busa cakar, nila dan merah bata | laut, cuaca, dan musim, perjalanan dan tempat, legenda, fakta alam yang dramatis | 100 % kanvas digambar kode, tanpa WebGL |
| 50 | Art Deco | ornamen emas simetris di hitam pekat: garis ganda tergambar, kipas membuka, sinar berputar, kilau emas menyapu | produk premium dan perhiasan, sejarah 1920–30-an, arsitektur, undangan dan acara | 100 % kanvas digambar kode, tanpa WebGL |
| 51 | Poster Swiss | tipografi Swiss bergerak: kisi kolom, huruf sans tebal raksasa, bentuk geometri primer merah-hitam yang melompat antarsel | angka dan statistik, definisi, langkah berurutan, pengumuman acara, teknologi dan desain | 100 % kanvas digambar kode, tanpa WebGL |
| 52 | Mural grafiti | mural disemprot di dinding bata: kabut cat semprot, huruf graffiti gemuk, tetesan cat, kamera menyusuri dinding | budaya anak muda, musik dan olahraga jalanan, kota dan kampung, kampanye sosial | 100 % kanvas digambar kode, tanpa WebGL |
| 53 | Lukisan tinta | lukisan tinta hitam di kertas beras: sapuan kuas tumbuh dan pecah kering, gunung berkabut, ruang kosong, cap merah | filosofi dan kebiasaan baik, sejarah Asia, alam dan musim, kutipan dan renungan | kanvas digambar kode + shader kertas (Three.js) |
| 54 | Koran tua | halaman koran tua: kertas kuning bernoda, judul besar menghentak, foto raster bergerak, spidol merah, koran berputar masuk | sejarah abad ke-20, "pada hari ini", peristiwa dan penemuan besar, mitos lawas | 100 % kanvas digambar kode, tanpa WebGL |
| 55 | Poster film lukis | poster bioskop lukisan tangan 70-an: wajah besar di langit merah-ungu, aksi dramatis, cat kuas jenuh, judul raksasa berekstrusi | kisah heroik dan petualangan, sejarah dramatis, teaser dan pembuka acara, promo sinematik | 3D digambar kode (Three.js) |
| 56 | Lukisan kaca Cirebon | lukisan kaca terbalik: garis hitam tegas, warna cerah dituang dari balik kaca, awan mega mendung, kilau kaca | budaya dan kerajinan Nusantara, cerita rakyat, sejarah kota pesisir, anak dan sekolah | 100 % kanvas digambar kode, tanpa WebGL |
| 57 | Plastisin | tiruan claymation: plastisin lembek bersidik jari, tokoh berwajah, set meja kecil berlatar karton, gerak stop motion 12 fps | cerita lucu sehari-hari, "kenapa…?" ringan, konten anak, iklan satu tokoh | 3D digambar kode (Three.js) |
| 58 | Rajutan & flanel | lapisan kain flanel bertepi gunting dan jahitan jelujur, boneka rajut bermata kancing, huruf flanel dijahit, cahaya pagi lembut | cerita keluarga dan anak, kebiasaan baik, dongeng pendek, produk rumahan dan kerajinan | 3D digambar kode (Three.js) |
| 59 | Balon tiup | huruf foil dan benda tiup mengilap di studio pastel, memantul, melayang, mengembang; lantai melengkung tanpa sudut | perayaan dan ulang tahun, pengumuman, angka pencapaian, intro kanal, konten anak | 3D digambar kode (Three.js) |
| 60 | Figur vinyl | figur koleksi orisinal berkepala besar bercat doff di rak berlampu LED, kemasan berjendela, foto produk tele berblur | perkenalan tim atau persona, daftar "5 tipe…", seri koleksi, peluncuran produk, profesi | 3D digambar kode (Three.js) |
| 61 | Dunia permen | negeri permen pastel: bukit krim, lolipop, sungai karamel, sprinkle, huruf bergaris permen, goyang jeli | kuliner manis, promo toko kue dan jajanan, konten anak, angka dan hadiah | 3D digambar kode (Three.js) |
| 62 | Terarium | dunia mini dalam toples kaca berembun: lapisan tanah, lumut, pakis, tetes air, cahaya jendela lembap, tempo tenang | alam dan ekosistem, siklus air, tanaman dan berkebun, gaya hidup lambat | 3D digambar kode (Three.js) |
| 63 | Miniatur tilt-shift | kota nyata dari atas yang tampak seperti maket: pita fokus tipis, warna jenuh, lalu lintas time-lapse, label penunjuk tipis | kehidupan kota, lalu lintas dan transportasi, logistik, "sehari di…", data mobilitas | 3D digambar kode (Three.js) |
| 64 | Kamar isometrik 3D | satu kamar terpotong dilihat isometrik, barang detail, lampu hangat dan jendela senja, label pil di barang | rutinitas dan produktivitas, kerja dari rumah, kamar kos, "isi meja…", tips rumah tangga | 3D digambar kode (Three.js) |
| 65 | Maket putih | model arsitek putih polos: kontur karton, gedung kotak, pohon bola, bayangan lembut, satu aksen, label hairline | rencana kota dan kawasan, properti dan pembangunan, proyek publik, sebelum-sesudah tata ruang | 3D digambar kode (Three.js) |
| 66 | Cetak biru | mesin tergambar garis putih di kertas cetak biru, terbelah berarsir, aliran merah putus-putus, label tangan | cara kerja mesin dan alat, "apa isinya?", aliran di dalam benda, proses rekayasa | 3D digambar kode (Three.js) |
| 67 | Peta relief merah | peta relief 3D arang berkisi, wilayah menyala merah menjalar dari satu titik, kota berdenyut | sejarah wilayah dan perang, penyebaran, data per provinsi, geopolitik, bencana yang meluas | 3D digambar kode (Three.js) |
| 68 | Dunia kristal | pulau batu ungu melayang dilihat isometrik, kristal biru es berpendar jadi sumber cahaya | proses bertingkat atau "level", energi dan sumber daya, batuan dan mineral, intro kanal gim | 3D digambar kode (Three.js) |
| 69 | Mikroskopis 3D | sel, virus, dan molekul tembus cahaya melayang di cairan gelap, blur kedalaman, rack focus | tubuh dan kesehatan, biologi sekolah, cara kerja vaksin secara umum, kuman dan kebersihan | 3D digambar kode (Three.js) |
| 70 | HUD hologram | panel hologram biru melayang, garis pindai, cincin berputar, angka bergulir, satu peringatan jingga | data dan statistik, teknologi dan AI, keamanan siber, perbandingan spesifikasi, teaser | kanvas digambar kode + komposit (Three.js) |
| 71 | Kaca & krom | bentuk abstrak kaca buram dan krom melayang di gradasi pastel terang, teks muncul dari balik kaca | fitur produk digital, fintech dan aplikasi, branding, angka kunci yang dipamerkan dengan tenang | 3D digambar kode (Three.js) |
| 72 | Zoom bumi | satu tarikan kamera dari antariksa ke jalan: bumi, peta, lalu kota 3D, penanda merah dan koordinat | "di mana…?", lokasi peristiwa, cerita kota dan tempat, pembuka video perjalanan atau berita | 3D digambar kode (Three.js) |
| 73 | Relief candi | dinding batu berukir yang reliefnya bergerak, cahaya senja menyapu dari samping, teks terpahat | sejarah dan legenda Nusantara, cerita rakyat, kisah berurutan, budaya dan pariwisata sejarah | 3D digambar kode (Three.js) |
| 74 | VHS 80-an | rekaman video keluarga atau acara TV 80-an yang terang: warna luntur, garis pindai, tanggal kamera oranye, pita tracking, rekam-berhenti | nostalgia dan "dulu vs sekarang", sejarah keluarga dan acara, tren 80–90-an, iklan bernuansa kenangan | 3D digambar kode (Three.js) |
| 75 | Film bisu | film bisu hitam-putih yang bergetar dan berkedip, tokoh cepat patah-patah, kartu tulisan berbingkai hias, iris lingkaran | sejarah penemuan dan "dulu orang…", kisah lucu sebab-akibat, kebiasaan yang dilebih-lebihkan, teaser | 100 % vektor digambar kode |
| 76 | Terminal hijau | layar tabung monokrom: teks fosfor hijau diketik dengan kursor berkedip, garis pindai, batang data blok, bloom lembut | cara kerja internet dan data, keamanan siber, "apa yang terjadi saat…", misteri dan teka-teki, teaser | 100 % kanvas digambar kode, tanpa WebGL |
| 77 | Synthwave | jalan neon retro-futuristik: grid magenta mengalir, matahari bergaris, gunung rangka kawat, mobil melaju, bloom, judul krom | teknologi dan masa depan, "dulu kita membayangkan…", intro kanal, musik dan hiburan, kecepatan | kanvas digambar kode + komposit (Three.js) |
| 78 | Arcade vektor | layar hitam berisi garis vektor bercahaya, jejak fosfor, ledakan ruas, skor huruf garis di atas | antariksa dan fisika gerak, angka yang dihitung naik, "level" dan tantangan, intro kanal gim | 100 % kanvas digambar kode, tanpa WebGL |
| 79 | Gim genggam 4 warna | layar LCD kecil 160 × 144 empat warna hijau zaitun, piksel berkisi, tokoh kecil, kotak dialog diketik, badan perangkat krem | fakta dan angka yang "dikumpulkan", nostalgia masa kecil, langkah sebagai "level", anak, intro kanal gim | 100 % piksel digambar kode |
| 80 | Visual novel | latar ilustrasi lembut, tokoh anime orisinal setengah badan yang berkedip dan berganti ekspresi, kotak dialog diketik, tombol pilihan | cerita orang pertama dan curhat, "kenapa…?" sehari-hari, kuis pilihan, tips sekolah dan kerja, iklan satu tokoh | 100 % kanvas digambar kode, tanpa WebGL |
| 81 | Siluet senja | tokoh siluet di ruangan sore, petak cahaya jendela jingga yang merambat, debu berkilau, jam dinding berjalan, takarir serif miring | refleksi dan cerita pribadi, kebiasaan harian dan waktu, nostalgia, kesehatan mental | 100 % vektor digambar kode |
| 82 | Peta perjalanan | peta gambar sendiri: rute merah tumbuh antarkota, kendaraan di kepala rute, pin jatuh, HUD jarak dan waktu | mudik dan rute perjalanan, ekspedisi dan jalur dagang sejarah, "seberapa jauh…?", promo wisata | 100 % kanvas digambar kode, tanpa WebGL; jarak nyata dari koordinat |
| 83 | Perbandingan ukuran | studio 3D tanpa sudut, benda berjajar dari kecil ke besar berlabel tinggi, kamera mundur terus, manusia acuan | "seberapa besar…?", hewan, gedung, gunung, planet, skala sel dan virus, ukuran produk | 3D digambar kode (Three.js); ukuran nyata bersumber |
| 84 | Timeline sejarah | garis waktu emas bergulir di ruang arsip gelap, tahun besar menggulung, kartu foto duotone dan ikon | sejarah negara dan kota, riwayat penemuan, biografi tokoh yang sudah wafat, evolusi benda | kanvas digambar kode + foto domain publik atau milik user; tahun bersumber |
| 85 | Angka besar kinetik | angka raksasa menggulung dan mendarat, satuan meluncur, perbandingan cepat, latar berganti warna per angka | fakta berangka yang mengejutkan, statistik dan persen, opener, iklan dengan satu angka, rekap tahunan | 100 % kanvas digambar kode, tanpa WebGL; angka nyata bersumber |
| 86 | Diagram jaringan | simpul dan garis lengkung tersambung, aliran amber berkilau merambat berantai di ruang gelap hangat | cara kerja internet dan pembayaran, penyebaran informasi atau penyakit, rantai pasok, organisasi | 100 % kanvas digambar kode, tanpa WebGL |
| 87 | Chat HP | percakapan fiktif di ponsel orisinal: titik mengetik, gelembung pop, emoji reaksi, gulir halus | iklan gaya chat teman, salah paham sehari-hari, tips lewat tanya-jawab, cerita lucu | 100 % vektor digambar kode; percakapan fiktif |
| 88 | Tier list | papan baris S sampai D, barang ditimbang lalu dilempar melengkung ke barisnya, stempel huruf tier | peringkat makanan, tempat, alat, kebiasaan; konten pemancing komentar "setuju nggak?" | 100 % kanvas digambar kode, tanpa WebGL; ikon digambar kode atau gambar milik user |
| 89 | Sebelum–sesudah | layar terbelah pemisah yang digeser: sebelum abu kusam, sesudah hangat segar, kedua sisi tetap bergerak | renovasi dan bersih-bersih, kebiasaan yang mengubah keadaan, hasil jasa yang bisa dibuktikan, kota dulu-kini | 100 % vektor digambar kode |
| 90 | Batik bergerak | kain mori dibatik kode: garis canting tumbuh, soga dan indigo merembes, motif tumbuh dan berganti | budaya dan kerajinan Nusantara, sejarah daerah, intro kanal bernuansa lokal, promo acara budaya | 100 % kanvas digambar kode, tanpa WebGL; motif orisinal |

Gaya 5–90 punya resep, palet, dan starter sendiri. Tabelnya ada di [gaya-dunia.md](gaya-dunia.md): resep gaya 5–12
ada di berkas itu, sedangkan resep gaya 13–90 masing-masing satu berkas di folder [gaya/](gaya/). Baca resep gaya
yang dipilih sebelum menulis kode.

**Tiga hal lain di pertanyaan yang sama:**

| Hal | Pilihan | Bila user bilang "terserah" |
|---|---|---|
| Rasio | 16:9 (YouTube/layar) · 9:16 (Reels/TikTok/Shorts) · 1:1 | 16:9 |
| Durasi | 30 dtk · 60 dtk · 90 dtk | 60 dtk |
| Audio | VO + efek suara ElevenLabs (dibuat sebelum animasi) · efek suara saja · VO direkam user nanti (bangun dulu, retime belakangan) · tanpa audio | plugin ElevenLabs tersambung → VO + efek suara; tidak tersambung → tanpa audio, naskah VO tetap ditulis |

Yang TIDAK perlu ditanyakan: caption (bawaannya tidak ada) dan player (bawaannya tidak ada, autoplay +
loop).

**Batas durasi:** ikuti durasi di brief dan VO; bawaannya tetap ringkas. Jumlah adegan ditentukan oleh
perubahan konteks. Beberapa kalimat bisa berbagi satu dunia dengan aktivitas yang berkembang. Materi
yang berlebihan dipangkas, bukan videonya yang diperpanjang. Permintaan "10 menit" → konfirmasi dulu,
lalu pecah per bab ≤ 90 dtk dalam file terpisah.

## Penyerahan: audio dulu bila ElevenLabs tersambung, naskah di pesan bila tidak

**Sulap Motion — plugin ElevenLabs tersambung (jalur utama):** naskah disetujui → VO per adegan + efek
suara di-generate → durasinya diukur → animasi dibangun mengikuti durasi tersebut → `AUDIO_PLAN` diisi →
ekspor MP4 bersuara. Seluruh langkahnya ada di `references/suara-elevenlabs.md`. Pesan penutup tetap
menyertakan ringkasan naskah VO agar user tahu apa yang diucapkan di setiap adegan.

**Tanpa ElevenLabs / user merekam sendiri:** urutan bakunya: bangun tanpa audio dengan timing baca →
serahkan `index.html` + naskah VO DI DALAM pesan penutup → minta user merekam/generate lalu mengirimkan
audionya → retime video ke audio tersebut. Contoh penutup:

> Naskah VO (satu paragraf = satu adegan, angka ditulis dalam huruf):
> 1. …
> 2. …
> Silakan rekam atau generate dengan suara pilihanmu — bicara biasa saja, beri jeda sekitar 1 detik
> antar paragraf, format wav/mp3 bebas — lalu kirim ke sini; nanti videonya saya sinkronkan dengan
> suara itu.

Naskah yang sama disimpan sebagai `vo-script.md`. Jangan hanya menulis "naskahnya ada di file": user
membaca pesan, bukan folder.

## Selalu mulai dari starter yang tepat

Explainer SELALU berangkat dari starter sesuai gayanya (folder `assets/`): `starter-explainer-kartun.html`,
`starter-explainer-sketsa.html`, atau `starter-explainer.html` untuk aksi kontinu. Ketiganya memakai rig yang
sama; yang berbeda hanya PERMUKAANNYA (tekstur latar, jenis aset, font, warna). Gaya 5–37 berangkat dari
contoh gayanya di `assets/contoh/` dan gaya resep 38–90 dari starter + contoh terdekat (lihat [gaya-dunia.md](gaya-dunia.md)), yang dibangun dari
`starter-explainer-3d.html`, `-piksel.html`, `-panggung.html`, `-kanvas.html`, atau `-data.html`: dunianya dibangun kode dan kameranya mengikuti kunci `SHOTS` atau
`render(t)`, bukan dua mode di bawah. Ada dua mode gerak:

| Mode | Dunia | Gerak utama | Gaya yang memakainya |
|---|---|---|---|
| ALIRAN | strip parallax yang mengalir berdasarkan profil kecepatan, subjek diam di frame, objek dunia melintas | dunianya yang bergerak | aksi kontinu (vektor) |
| KOLASE | kertas/foto yang diam berisi cutout & foto, boleh lebih besar dari frame | kamera: `into` → `settle` → `look` → `home` lalu DIAM; aset `fly` dan tetap bergoyang | kartun kolase, sketsa vintage |

Keduanya boleh dicampur dalam satu video (misalnya kolase untuk bagian sejarah, lalu whip ke peta
simulasi). Starter kolase sudah memuat contoh koreografi wajib: mulai dari close-up aset A → `look` ke
aset B → `home` (zoom out selesai) → baru `say` kalimat + `draw` anotasi + label → `unsay` →
`into`/`settle` push-through ke adegan 2 yang letaknya di luar frame (bukan section yang di-fade).

Jebakan scrub: `tl.pause(t)` milik GSAP menahan callback (`suppressEvents`), sehingga
`onUpdate: applyCam` tidak berjalan saat snapshot/scrub meski berjalan normal saat diputar. `seek` harus
memakai `tl.pause(t,false)` lalu `applyCam()`. Yang dilarang: menulis dari nol atau dari starter opener —
hampir pasti berakhir menjadi "section yang di-fade".

## Default yang sering salah dikira

- **Rasio: bawaannya 16:9 (1920×1080) atau menyesuaikan layar user.** 9:16 HANYA bila user memintanya
  (Reels/TikTok/Shorts). Jangan menganggap explainer = vertikal.
- **Tanpa player.** Autoplay + loop; panel scrub hanya lewat `?debug=1`.
- **Tanpa subtitle/caption.** Bawaannya tidak ada teks pendamping VO di bagian bawah layar; caption hanya
  bila diminta user. Informasi dibawa oleh angka besar, label yang hidup di dalam dunia (papan nama,
  tanda stasiun), dan gambar.
- **Pelajari prinsip referensinya, jangan menyalin perangkat tata letaknya.** Panel tiga kolom, subtitle
  di bawah, bentuk odometer — kalau referensi memakainya, itu contoh, bukan resep. Ambil prinsipnya
  (angka berada di dalam dunia, subjek terus bergerak) lalu wujudkan dengan caramu sendiri.
- **Panggung diskalakan mengikuti jendela dengan `position:absolute; left:50%; top:50%;
  transform:translate(-50%,-50%) scale(s)`**, bukan grid `place-items:center` — sel grid ikut setinggi
  panggung mentah, sehingga panggung terdorong ke bawah dan terpotong.

## Kerangka yang dipelajari dari referensi (bukan ditiru)

Explainer kolase yang bagus memiliki tulang yang sama, dan tulang inilah yang boleh dipakai ulang:

1. **Hook** = satu gambar + satu klaim yang memancing rasa penasaran (viral, angka janggal, pertanyaan).
2. **Pertanyaan yang tertulis** di layar ("Kenapa bisa?", "Kenapa tahun ini?").
3. **Konteks visual**: peta / foto lokasi / ilustrasi dunia, lengkap dengan label dan satu lingkaran
   merah di titik penting.
4. **Angka besar** yang menghitung naik, lalu dibandingkan (batang sebelum/sesudah).
5. **Linimasa** berisi 2–3 tanggal, satu kalimat untuk tiap tanggal.
6. **Grafik** yang menggambar dirinya sendiri (garis harga, area di bawahnya).
7. **Dampak ke penonton** ("terasa di dompet sehari-hari").
8. **Penutup yang memantul ke hook** + daftar sumber kecil.

Yang tidak boleh diambil: palet, font, tata letak persis, maskot, kalimat. Ganti semuanya.

## Satu adegan = 3–5 elemen yang menumpuk (bukan satu gambar)

Kegagalan yang umum: setiap adegan hanya berisi SATU cutout + satu kalimat. Meskipun kameranya sudah
bergerak, penonton tetap tidak tahu "seperti apa" hal yang sedang diceritakan — satu simbol tidak cukup
untuk menjelaskan. Explainer yang bagus (sekitar 20 beat per 30 dtk) memakai pola berikut:

1. **Bertambah per frasa.** Setiap frasa VO MENAMBAHKAN satu elemen; elemen lama tetap di tempatnya.
   Adegan berakhir dengan 3–5 elemen (paling banyak 5) yang bersama-sama menjelaskan: subjek
   (foto/cutout) + bukti (dokumen, kliping, layar) + skala (angka atau grid pengulangan) + label/stempel
   tanggal + coretan. Contoh "pesan musuh tak terbaca" = kapal → kapal selam melintas → radio penyadap →
   lembaran telegram berisi sandi yang terus berganti + stempel RAHASIA → kalimat.
2. **Bukti, bukan pajangan.** Pilih elemen yang menjawab "bentuknya seperti apa?": dokumen ketik dengan
   stempel (nama perkara · BERSALAH), kliping koran dengan frasa yang disorot, kartu sumber (badge media
   + judul), layar/mockup, blok tanggal. Dokumen dibangun dengan HTML (kertas putih + border tipis + mono
   + stempel miring merah) — tidak perlu di-generate.
3. **Pengulangan untuk menunjukkan skala.** Satu gambar diperbanyak menjadi grid (foto anak sekolah
   menjadi puluhan; satu rotor mesin menjadi 12 rotor) dengan stagger `back.out` — lebih terasa daripada
   angka saja. Angkanya tetap ada, tapi bukan satu-satunya.
4. **Foto → dokumen.** Foto di-zoom out lalu ternyata berada di sampul majalah / koran; blok tahun
   muncul di sebelahnya. Satu aset, dua makna.
5. **Elemen yang bergerak sendiri** (deterministik dari `tl.time()`): huruf sandi berganti lalu terurai
   menjadi teks yang terbaca, jarum jam berlari ke tengah malam, angka menghitung naik, palu hakim
   mengetuk.
6. **Kamera tetap satu per adegan**: elemen menumpuk di area yang sama; kamera melakukan `look` sedikit
   (±200 px, z 1–1,15) untuk menyambut elemen baru. Elemen baru = look kecil, bukan cut.
7. **Batas teks tidak berubah**: satu kalimat besar + satu label per adegan. Dokumen/stempel/blok
   tanggal/catatan tangan dihitung sebagai OBJEK (dibaca sebagai gambar), bukan lapisan teks —
   syaratnya isinya ≤ 3 baris pendek.
8. **Aset tambahan yang cepat**: properti fotoreal "studio product photo, isolated on pure white"
   (Higgsfield `gpt_image_2_5`, tanpa wajah orang nyata) ditumpuk dengan `mix-blend-mode:multiply` —
   latar putihnya lenyap di atas grid tanpa perlu menghapus latar. Jangan beri `drop-shadow` pada
   elemen multiply (bayangannya jadi persegi); bayangan sudah ada di fotonya. Foto arsip berlatar rumit
   tetap melalui `image_background_remover` (memerlukan `prompt`), lalu pangkas margin transparan (bbox
   alpha) agar ukuran CSS = isinya.
9. Bila `remove_background` malah menghapus subjeknya (kapal hilang, tersisa haluan kapal lain), jangan
   dipaksakan — generate properti pengganti.

## Resep teknis

**Panggung 9:16**: `#stage` 1080×1920, `fit()` sama dengan 16:9. Judul 88–168 px, kicker mono 26 px,
kredit foto 20 px di kiri-bawah.

**Kalimat per kata** (`say/unsay`): setiap kata `<span class="wd">` (nowrap) masuk dengan
`yPercent 60→0, scaleY 1.3→1`, stagger 0.07–0.12, blur vertikal; kata kunci memakai
`<span class="wd hl"><i></i>kata</span>` — `<i>` adalah highlighter yang `scaleX 0→1` dari kiri SETELAH
kata-katanya selesai (`hlAt`). Frasa yang perlu bisa patah baris JANGAN dijadikan satu `.wd` (inilah
penyebab teks meluber keluar frame di 9:16).

**Foto** (`photo(sel, at, end, {from,to,x,y})`): `object-fit:cover`, masuk dengan blur berarah, lalu Ken
Burns `scale 1→1.12–1.25` + geser sedikit sepanjang adegan (`ease:'none'`). Gradasi gelap di atas/bawah
(`.dim`, `.top`) agar teks kontras. Grain ringan `mix-blend-mode:overlay`.

**Cutout ilustrasi** (`enter/leave`): masuk dari bawah dengan overshoot `back.out(1.4)`, drop-shadow pada
elemen pembungkus. Filter warna (grayscale) dipasang di `<img>`, bukan di pembungkus — `blurTween`
menulis `filter` ke pembungkus dan menghapus filter lain.

**Anotasi SVG** (`draw`): `strokeDasharray = L`, `strokeDashoffset L→0`. Set `opacity:0` sampai detik
mulainya — linecap bulat dengan panjang 0 tampak seperti titik nyasar. Garis putus-putus tidak bisa
memakai dashoffset (akan "berjalan"); gunakan `clip-path: inset()` yang dibuka dari kiri (`drawDash`).

**Peta**: citra satelit domain publik (NASA MODIS/Worldview) sebagai dasar + label `.tag` mono dengan
garis kiri kuning + lingkaran merah + garis putus-putus untuk jalur. Lebih jujur dan lebih cepat
daripada menggambar peta sendiri.

**Grafik garis**: hitung titik dari data di JS, `path` digambar dengan dashoffset, area gradasi fade-in
sesudahnya, titik data muncul dengan stagger, label hanya untuk 2–3 titik penting (awal, puncak,
terakhir).

**Angka besar**: tween objek `{v}` → `textContent = Math.round(v)`; `font-variant-numeric: tabular-nums`.

**Tint per adegan**: lapisan `.tint` full-frame (malam/dingin/gelap) di dalam `#world`, opacity-nya
di-tween — murah dan langsung mengubah suasana.

**Perpindahan antar adegan** (`cut`): dorong dunia 1.05× lalu adegan baru lahir di 1.08–1.12× dan
mengendap ke 1 dalam 0.8 dtk; elemen lama keluar ke atas dengan blur SEMENTARA yang baru masuk. Kamera
tetap bernapas di sela-selanya.

**Retime ke VO yang datang belakangan** (video dirancang lebih dulu tanpa audio). Tanpa ffmpeg: buka
`scripts/vo-pauses.html`, pilih audionya, salin `SEG` (awal setiap potongan ucapan), `PARA` (awal setiap
paragraf = adegan) dan `DUR`; angkanya sama persis dengan `silencedetect` (ambang -30 dB relatif puncak,
jeda >= 0,45 dtk, paragraf >= 0,8 dtk; ubah bila VO-nya berisik). Langkahnya: jangan menulis ulang
build(). Bungkus `tl.to/fromTo/set` dengan pemetaan posisi linear per adegan `T(t)` dari batas adegan
lama (OLD) ke awal paragraf VO (NEW, dari silencedetect jeda ≥0,9 dtk; VO berderau memerlukan ambang
−25 dB). Durasi tween tetap; yang meregang hanya posisinya. Transisi push-through dihitung langsung di
waktu baru (`T(cut)-.9`) agar tetap presisi. Satu file VO lebih mudah daripada delapan klip.

**VO terikat timeline** (bila ada): semua starter Sulap Motion sudah dilengkapi "MODUL SUARA Sulap
Motion" — cukup isi `window.AUDIO_PLAN` (`vo` per klip, `sfx`, `music`); pemutaran, scrub, loop, dan
penahanan autoplay sudah ditangani, dan `scripts/render_mp4.py` membaca rencana yang sama untuk memadukan
audio MP4. Durasi adegan mengikuti durasi klip (ukur dulu dengan ffprobe atau `vo-pauses.html`). Satu file
VO panjang tetap diperbolehkan lewat `<audio id="vo">` + retime.

## Sumber gambar

- **Hasil generate** (kartun): Higgsfield `gpt_image_2` (1k, medium), satu gaya prompt untuk semua aset
  ("flat vector, outline coklat tebal, warna hangat, latar putih polos"), lalu `remove_background` → PNG
  transparan. Generate dalam satu batch agar gayanya seragam.
- **Foto asli**: Wikimedia Commons API
  `action=query&generator=search&gsrnamespace=6&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1920`
  → periksa `LicenseShortName` (Public domain / CC BY / CC BY-SA), unduh thumb 1920 px, tulis kreditnya
  di layar. NASA (MODIS/Worldview) dan DVIDS/DoD berstatus domain publik. Jangan memakai screenshot
  berita/TV.
- Bila foto lokasi yang persis tidak tersedia, pakai foto sejenis dan beri label "ilustrasi" — jangan
  berpura-pura.
- **Video pelengkap**: klip 3–8 dtk sebagai layer footage (`techniques.md` §9b) — dari user, stok
  berlisensi, atau hasil generate lewat MCP bila disetujui (beri label "ilustrasi/rekonstruksi" untuk
  topik faktual). Klip tetap dibungkus desain adegan: kartu, bingkai, anotasi, angka.

## Entitas yang disebut WAJIB ditampilkan (aturan penting)

Kegagalan yang umum: nama perusahaan disebut tanpa foto perusahaannya, nama penemu disebut tanpa
wajahnya, "17 pabrik" tanpa pabriknya, produk disebut tanpa kemasannya — penonton tidak bisa
menghubungkan kata dengan gambar. Prosedurnya:

1. Dari naskah, buat **daftar entitas**: orang, perusahaan, gedung/kota, produk/varian, peristiwa.
   Setiap entitas = satu gambar di adegannya.
2. Urutan sumber: foto bebas lisensi (Commons/NASA) → foto resmi dari situs produk/artikel (`og:image`
   halaman, kredit dicantumkan) → foto kiriman user → generate fotoreal berlabel "ilustrasi" hanya untuk
   tempat/objek generik (pabrik, lini produksi), **tidak pernah** untuk wajah orang nyata.
3. Foto orang dari komposit/meme (misalnya tangkapan layar viral) boleh dipotong dan dihapus latarnya
   menjadi cutout — hasilnya malah cocok dengan gaya kolase. Cantumkan sumbernya.
4. Bila semuanya gagal, tanyakan ke user sebelum memakai siluet/placeholder.

## Keterbacaan di ponsel (aturan keras)

Keterangan ilustrasi 22 px dan sub-label nama 26 px hampir tidak terbaca, apalagi di ponsel. Video 9:16
ditonton di layar sekitar 6 inci, dan safe-area scale 0,78 memperkecil semuanya lagi. Ukuran MINIMUM pada
panggung 1080 px (sebelum safe-scale):

| jenis teks | minimum |
|---|---|
| body copy / keterangan | 44 px |
| label nama, kicker, tahun | 34 px (sub-label 32 px) |
| kredit / sumber | 30 px, kontras memadai (opacity ≥ .6) |
| anotasi tulisan tangan | 48 px |
| judul | 100 px ke atas; judul panjang boleh mengecil sampai 88 px |

Bila memakai safe-scale, kalikan dulu dengan 1/0,78. Tidak ada teks di bawah 30 px, tanpa kecuali. Bila
ada informasi yang "tidak muat", pindahkan ke adegan lain atau buang — bukan dikecilkan.

## Variasi, bukan pola yang tetap

Dua kebiasaan yang membuat video terasa "itu-itu lagi":

- **Teks hantu / angka tahun berukuran besar**: pilih SATU gaya untuk satu video (outline di satu
  adegan dan isi penuh di adegan lain terasa tidak konsisten) — dan pastikan terlihat: isian transparan
  ≥ .18–.25, jangan .08–.12 karena akan menyatu dengan latar. Gaya lain (outline, blur, terpotong tepi)
  dipakai di video lain, bukan dicampur dalam satu video.
- **Lingkaran / anotasi** tidak harus putus-putus. Bergantianlah: garis utuh tipis, garis warna aksen,
  garis ganda, kotak sudut, garis bawah tulisan tangan, atau tanpa lingkaran sama sekali.

## Aset harus terasa hidup

Ayunan cutout ±10 px selama 2 dtk terlihat diam. Minimumnya: ayunan ±22–28 px dengan durasi 1,3–1,8 dtk
(`sine.inOut`, yoyo), ditambah putaran kecil ±1,5° dan pertumbuhan skala 1→1,06 secara pelan sepanjang
adegan, serta geser x beberapa belas px. Beri fase/durasi berbeda untuk tiap objek agar tidak serempak.
Untuk objek besar (kapal, kota) tambahkan gerak berarah (berlayar, kamera mendorong) dengan `ease:'none'`.

## Resep kamera kolase: close-up → meluncur → zoom out

Prinsip umum ukuran shot untuk semua jenis video ada di `techniques.md` §3b. Bagian ini adalah satu resep
untuk kolase yang berteks. Untuk animasi karakter/proses, kamera boleh diam, mengikuti subjek, atau
menyusuri sistem setelah penyingkapan awal. Jangan memaksakan resep ini ke setiap segmen; jadikan
kebutuhan narasi sebagai alasannya.

Resep ini menjawab tiga kegagalan yang umum: (a) animasi yang hanya "elemen masuk, elemen keluar" terasa
PPT; (b) setelah kamera zoom out lalu mendorong lagi ke catatan, "info lain terpotong"; dan perpindahan
langsung dari wide ke close-up "terasa mendadak karena latar tiba-tiba zoom in".

- Rig `#world` = kamera: state `C={x,y,z}` (titik fokus dalam koordinat adegan + zoom), diterapkan setiap
  frame: `transformOrigin:'0 0'; scale:z; x:540-sx*z; y:960-sy*z` dengan (sx,sy) titik fokus setelah
  safe-scale. Helper `look(at,x,y,z,dur,ease)`; `HOME` = posisi identitas (pusat frame, z 1) — hitung dari
  safe-scale, bukan sembarang (540,960).
- **Pola per adegan**: lahir di close-up aset pertama (z ≈ 1,4, mengendap ke 1,32) → meluncur ke aset
  kedua bersamaan dengan masuknya aset itu → zoom out ke HOME saat judul muncul → **diam** di HOME
  hingga transisi. Tidak ada dorongan lagi setelah zoom out; catatan/rute cukup dianimasikan elemennya.
- **Transisi = push-through** (bukan lompatan): 0,9 dtk sebelum cut, elemen lama sudah pergi dan kamera
  mendorong (`power2.in`) ke titik aset pertama adegan berikutnya; tepat di cut, adegan baru lahir pada
  framing itu dan kamera mengendap (`power3.out`). Latar yang berkesinambungan membuat potongan tidak
  terasa. Aset pertama sudah harus masuk ≤ 0,1 dtk setelah cut agar close-up tidak kosong.
- **Urutan wajib: zoom out TUNTAS dulu, baru teks muncul.** Alasannya: teks yang lahir bersamaan (atau
  lebih dulu) dengan zoom out "terasa terpotong". Judul, body, label tahun, catatan tangan — semuanya
  dijadwalkan ≥ 0,1 dtk setelah `home()` selesai. Zoom out dibuat singkat (1,0–1,2 dtk) agar masih ada
  waktu membaca; bila tidak cukup, buang satu kalimat (kalimat pembuka yang sudah disampaikan VO adalah
  kandidat pertama).
- Panorama (kota, kapal): pan menyusur 2,5–3 dtk pada z 1,3–1,5, baru ke HOME. Objek yang masuk dari
  samping "disambut" oleh kamera yang ikut bergerak.
- Wajib: latar/kertas jauh lebih lebar dari frame (`inset:-1400px`) dan vignette DI LUAR rig; jangan
  menumpuk tween scale lain pada rig (kamera bernapas digantikan oleh koreografi ini).

## Format media sosial (IG Reels / TikTok / Shorts)

- **Zona aman** (semua gaya): pada 1080×1920, teks, angka, HUD, dan subjek utama berada di x 70–930 dan
  y 150–1500. UI aplikasi menutup ±420 px bawah dan kolom tombol kanan (x > 930, y 880–1520); latar dan dunia
  tetap mengisi penuh frame. Gaya 1–3 mencapainya dengan membungkus adegan dalam
  `.safe{transform:scale(.78); transform-origin:50% 45%}`, lalu tidak menaruh teks di bawah y 1500. Gaya 4–32
  menyusun tata letaknya langsung di zona itu; angka 9:16 tiap gaya ada di resepnya dan di contohnya
  (`?r=916`).
- **Tanpa kontrol**: tidak ada overlay Play maupun slider. R = putar ulang, spasi = jeda. `?clean=1` tetap
  tersedia untuk render.
- **Audio harus terdengar sejak awal.** Browser memblokir autoplay audio tanpa interaksi (termasuk di
  `file://`), dan user menganggap "suaranya tidak keluar" sebagai bug. Dua lapis penanganan:
  1. Di halaman: coba `vo.play()`; bila berhasil → putar dari 0 dengan suara.
  2. Bila ditolak: **JANGAN mulai tanpa suara** — tahan di frame awal dengan petunjuk kecil "ketuk / tekan
     tombol apa saja", lalu interaksi pertama memulai video + audio bersamaan dari 0. (Memutar visual
     lebih dulu lalu mengulang saat diketuk terasa seolah suaranya hilang.)
  Jangan membuat file peluncur (`.cmd`, `.bat`, skrip shell) untuk memaksa autoplay — hasilnya cukup
  `index.html` (+ `assets/`). Trik putar-tanpa-suara-lalu-unmute juga tidak berhasil: unmute tanpa
  interaksi tetap diblokir.

## Fakta

Explainer berita wajib bersumber: cari lebih dulu (EIA/lembaga resmi, media besar, Wikipedia Current
Events untuk tanggal), simpan daftar sumbernya di README dan tampilkan ringkasannya di kartu penutup.
Angka yang belum terverifikasi tidak ditampilkan — tulis klaim kualitatifnya saja.

## Jebakan yang sudah pernah terjadi

| Gejala | Penyebab | Solusi |
|---|---|---|
| Kalimat meluber keluar frame 9:16 | satu frasa panjang dijadikan satu `.wd` nowrap | pecah per kata |
| Mockup ponsel menutupi baris ke-3 judul | posisi ponsel dihitung untuk judul 2 baris | ukur tinggi judul sebenarnya, ponsel mulai ≥ 60 px di bawahnya |
| Cutout tetap berwarna meski diberi grayscale | `blurTween` menimpa `filter` pada pembungkus | pasang filter warna di `<img>` |
| Titik merah nyasar sebelum coretan digambar | linecap bulat dengan dash length 0 | `opacity:0` sampai `draw` dimulai |
| Latar kanvas WebGL sebenarnya tidak dibutuhkan | explainer 2D | lewati Three.js; cukup rig `#world` + tint + grain |


## Gaya kedua: "buku sketsa vintage" (ukiran sepia di atas kertas tua)

Dipakai untuk explainer sejarah (mesin uap, 64 dtk, 9:16, tanpa audio).

- Semua gambar di-generate dalam satu batch dengan awalan prompt yang sama: "Vintage 19th-century
  copperplate engraving illustration, fine sepia ink cross-hatching, etching style … isolated on a plain
  white background, no text, no border". Potret tokoh sejarah: "engraved portrait … bust inside an oval" —
  sebutkan era/profesinya, bukan namanya, lalu beri label nama di layar dan kredit "ilustrasi gaya
  ukiran".
- Latar dihapus (remove background) lalu cutout dipasang dengan `mix-blend-mode:multiply` di atas
  tekstur kertas (juga hasil generate, 9:16) agar tinta seolah "meresap" ke kertas; bayangan hanya untuk
  objek besar.
- Tipografi: serif display tebal (Playfair Display 900) + Garamond italic untuk kalimat penghubung +
  small-caps berspasi (Cinzel) untuk label tahun/nama; anotasi tulisan tangan berwarna karat; highlighter
  emas transparan.
- Tahun besar sebagai "ghost" outline di bagian atas, label "Tempat · Tahun" di bawahnya — ini linimasa
  tanpa garis linimasa.
- Batas generator (maksimal 4 job bersamaan): kirim remove-background secara bertahap, 3–4 sekaligus.


## Gaya ketiga: "aksi kontinu" — satu subjek yang tak pernah berhenti

Penawar untuk explainer yang "terasa slide PPT" meski kameranya sudah dikoreografi. Contoh polanya:
explainer olahraga berkecepatan tinggi (ilustrasi flat, 16:9): semua fakta disampaikan TANPA menghentikan
aksinya. Bisa 100 % vektor SVG yang digambar secara prosedural di JS (tanpa gambar hasil generate) —
justru itulah yang menghadirkan rasa motion graphic After Effects.

Prinsip-prinsipnya (urutannya penting):

1. **Satu pahlawan, dari detik 0 sampai akhir.** Subjek utama (atlet, kereta, motor, kurir) tidak pernah
   keluar frame. Yang berganti adalah DUNIA di sekelilingnya, bukan subjeknya. Bila ada 10 adegan,
   pahlawan hadir di kesepuluhnya.
2. **Selalu bergerak.** Latar mengalir (parallax 2–3 lapis, looping), ada garis kecepatan, partikel
   percikan/debu/asap, subjek sendiri bergoyang halus. Tidak ada satu detik pun yang benar-benar diam —
   bahkan ketika angka besar sedang dibaca.
3. **Angka adalah properti panggung, bukan overlay.** Angka besar berdiri di dalam dunia (di belakang
   subjek, dengan kedalaman parallax), lalu subjek MELINTAS DI DEPANNYA dan menyapu angka itu keluar.
   Angka yang berubah (35 → 43) berputar seperti odometer di tempatnya, bukan fade in/out.
4. **Sudut pandang berganti, subjek tetap di tengah.** Samping → depan (head-on) → miring mengikuti
   tikungan (seluruh dunia di-rotate 8–15°) → atas (top-down). Pergantian sudut = pergantian adegan;
   tidak perlu cut.
5. **Perubahan palet = perubahan tempo.** Ketika cerita memuncak (kecepatan, bahaya), latar berganti
   warna dalam 0,3 dtk + blur gerak; subjek tetap. Kembali ke palet awal saat tempo menurun.
6. **Perbandingan tetap di dalam dunia yang sama** (angka pembanding berdiri di latar, objek pembanding
   lewat di jalur lain), bukan layar yang dibelah menjadi panel — membelah layar terasa "templat" dan
   menghentikan dunia.
7. **Teks hanya dua lapis: angka besar + label dunia.** Tanpa subtitle (lihat "Default yang sering salah
   dikira"); tanpa kicker/body/badge.

Resep teknis (HTML + GSAP):

- Pahlawan = beberapa lapisan PNG (badan, kepala/helm, kendaraan, bayangan) dalam satu `#hero` agar tiap
  bagian bisa bergoyang sendiri (`yoyo` ±6–10 px dengan periode berbeda) + `#hero` di-nudge ±25 px.
- Latar = 2–3 strip lebar (`width:300%`) yang `x`-nya di-loop (`repeat:-1`, `ease:'none'`); kecepatan
  lapisan belakang ½ dari lapisan depan. Ganti "tempat" dengan mengganti isi strip ketika berada di luar
  frame.
- Angka dunia: elemen di lapisan `.deep` (skala .9, bergerak ¾ kecepatan latar depan) sehingga subjek di
  depan menutupinya saat melintas. Odometer: dua `<span>` bertumpuk di dalam `overflow:hidden`, tween `y`.
- Ganti sudut: siapkan 2–3 set gambar pahlawan (samping/depan/atas) yang di-generate dalam satu batch
  dengan gaya sama; saat berganti, whip 0,25 dtk (blur gerak berarah + geser 60 px) lalu set berikutnya
  sudah dalam keadaan bergerak.
- Tikungan: `rotate` seluruh `#world` 8–15° selama 1,5 dtk, subjek ikut miring sedikit lebih banyak
  (lead 3–5°).
- Palet: semua warna lewat CSS variable; tween `--bg`, `--ink` dengan gsap (registerPlugin tidak perlu;
  tween sebuah objek lalu `style.setProperty`).
- Objek dunia diberi `t0` (masuk) dan `t1` (dibuang) agar gunung/portal yang sudah "ditembus" tidak tetap
  tergambar di depan subjek.
- Menyembunyikan satu view dengan `visibility:hidden` TIDAK menyembunyikan anak SVG yang punya atribut
  `visibility="visible"` sendiri — atribut anak mengalahkan induknya, sehingga objeknya "tembus" ke view
  lain (penanda peta muncul di atas kereta tampak samping, dan tampak buram karena view lama masih
  ber-filter). Untuk menampilkan anak, HAPUS atributnya (`removeAttribute('visibility')`), jangan diset
  'visible'.
- Bangunan/peron yang "melayang": hanya kanopi + tiang tipis tanpa dinding di belakang subjek dan lantai
  di depan roda. Tambahkan dinding berjendela di lapisan belakang dan lantai peron di lapisan depan yang
  menutupi bogie.
- Grup SVG yang di-scale/diputar dari titik (0,0) lokalnya (kereta yang mendekat, subjek yang miring):
  tulis atribut `transform` secara langsung (`translate(x y) scale(s)`), jangan `gsap.set` —
  `transformOrigin` GSAP diukur dari kotak pembatas elemen dan `svgOrigin` dari koordinat global,
  sehingga objek meloncat atau menghilang saat berukuran kecil.
- Ukuran teks tetap mematuhi aturan "Keterbacaan di ponsel".

**Sudut pandang WAJIB berganti.** "Subjek tampak samping + teks" dari awal sampai akhir terasa diam dan
monoton, sekalipun latarnya mengalir dan kameranya bergerak. Aturannya: tidak boleh ada tiga adegan
berurutan dengan sudut yang sama, dan setiap fakta baru idealnya mendapat "instrumen" sendiri. Katalog
sudut yang sudah terbukti (semuanya vektor, semuanya dari rig yang sama):

| Fakta | Sudut / instrumen |
|---|---|
| pembuka & penutup | samping (jangkar visual — hanya di sini subjek boleh "sekadar lewat") |
| kecepatan | kabin pengemudi: jarum speedometer menyapu + angka digital mengikuti, rel mengalir di kaca depan |
| rute / jarak / titik henti | simulasi peta: rute tergambar, penanda berjalan, titik muncul, kamera zoom di awal → seluruh rute |
| medan / terowongan / tanjakan | profil ketinggian (grafik kontur), rute memotong bukit, terowongan sebagai segmen berongga, yang terpanjang disorot lalu di-zoom |
| perbandingan waktu | balapan di peta: tiga penanda berangkat bersamaan di jalurnya masing-masing, satu jam tempuh berjalan, pemenang tiba ketika yang lain baru menempuh ¼ jalan — bukan panel |
| jumlah / kapasitas | interior: lorong kabin berperspektif, deretan kursi menyala berurutan, jendela dengan pemandangan mengalir |
| kedekatan / skala | tampak depan: subjek mendekat dari titik hilang hingga memenuhi frame |

Urutan yang nyaman: samping → kabin → peta → profil → balapan di peta → depan → interior → samping. Setiap
view = satu `<div class="view">` berisi SVG sendiri, diganti dengan whip (blur + geser 0,3 dtk); render
setiap view tetap berupa fungsi murni dari waktu & jarak dunia yang sama, sehingga sinkronisasi VO tidak
terganggu saat view berganti.

Pemecah monoton paling murah bila hanya sempat membuat satu: **simulasi peta rute**. Peta vektor bergaya
(garis pantai, sungai, waduk, ikon gunung, jalan tol tipis, gumpalan kota, kompas + skala), rute digambar
dengan `stroke-dasharray = panjang` dan `dashoffset` mengikuti progres; penanda subjek bergerak lewat
`getPointAtLength` dan diputar mengikuti garis singgungnya; stasiun/titik "muncul" (scale 0→1 dengan sedikit
overshoot) ketika progres melewati fraksi panjangnya; kamera peta mulai dengan zoom 2–2,5× di titik awal,
mengikuti penanda, lalu melonggar ke seluruh rute (`translate(pusat) scale(z) translate(-cx -cy)` dihitung
dari progres). Angka total (jarak, waktu) muncul setelah zoom out. Tanpa ini, "subjek + teks" dari awal
sampai akhir tetap terasa diam meskipun latarnya mengalir.

Kamera tampak samping juga harus "bernapas": rangkaian keyframe `[t, zoom, cx, cy]` (dorong masuk
1,06–1,12× di momen penting: angka besar, mulut terowongan, kedatangan) + osilasi lambat ±0,6 %,
diterapkan pada satu `<g>` pembungkus isi SVG — bukan pada teks HTML yang menempel di kamera.

Jebakan: bila gambar pahlawan berganti di setiap adegan (pose baru, warna baru), efek "satu subjek" hilang
— jaga siluet, warna, dan posisinya di frame. Dan jangan hentikan latar demi membaca teks; cukup
perlambat sampai 40 %.
