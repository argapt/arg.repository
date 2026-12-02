# Changelog

## Sulap Motion 1.6.1 — 2026-11-29

**Lego dibuat ulang**
- Lego: foto mainan bata yang terang dengan gedung warna primer berdinding mulus, pohon low-poly, figur bata berkepala
  silinder kuning berhelm dan bertangan capit, malam lavender dengan jendela kuning dan bokeh lampu.
- Contoh `assets/contoh/lego.html`, resep di `gaya-dunia.md`, dan foto katalog 15 ikut diperbarui.
- Siang Lego tidak lagi silau putih: kabut, cakrawala, dan cahaya sekitar lebih biru dan redup, matahari lebih
  tegas, silau layar .1–.15, dinding putih/krem dan trotoar sedikit lebih gelap, kaca jendela kurang memantul; malam tetap.

**Perbaikan resep dari pemakaian 13 Shorts**
- Lego: silau matahari hanya mengenai benda jauh (jalan dan tokoh dekat tidak memutih), kamera 9:16 untuk benda
  di jalan, bata yang ditambah di mana pun ikut tergambar (`satukan()` di frame pertama), kaki figur bersendi pinggul.
- Stickman (contoh tidak berubah): detail tangan digambar besar sebagai lambang, rumus warna malam benda depan,
  takarir 9:16 paling banyak dua baris.
- Wayang siluet: waktu akhir mengikuti `DUR`, `anak({pegang})` bisa memegang benda, `bulan()` bisa gerhana sampai
  merah tembaga, letak Bulan 9:16 tidak menabrak papan judul.
- Cerita kartun sejarah: topi `peci` dan `blangkon`, topik saran baru, daftar sisa contoh yang ikut dibuang, arah lempar benda.
- Chibi 3D nusantara: takarir mengikuti kata VO, patokan tempat untuk Shorts ±50 dtk, kedip tidak jatuh di detik
  bulat, warna debu per bidikan.
- Anime sinematik: cel shading dibetulkan (bayang di sisi jauh dari cahaya), resep awan kumulus bervolume yang baru,
  pendar matahari tidak memutihkan tokoh, angka 9:16, kamera Hermite yang mengalir; foto katalog 49 baru.
- Gambar krayon: arsir zigzag menyambung, garis dasar per huruf dan warna per kata, ukuran garis putus, titik awal
  salinan Chalkboard; foto katalog 53 baru.
- Buku cerita anak: kotak teks 9:16 di zona aman, URL Fraunces lembut yang jalan di kanvas, kepala halaman,
  vinyet tepi sobek, goresan tepi kering yang jelas.
- Cetak biru: garis tepi untuk bodi transparan lewat pass kedalaman sendiri, arsir hanya di penampang potong,
  garis tebal `garisTebal()`, arah potong dan geser, HUD garis penunjuk; foto katalog 74 baru.
- Perbandingan ukuran: titik lihat 9:16 .24 × tinggi, label dijepit ke zona aman, penggaris yang berganti dekade.
- Visual novel: ketikan mengikuti waktu kata VO, elipsis `...`, koordinat tombol 9:16, pilihan suara per tokoh.
- Chat HP: pil topik dan zoom gelembung di 9:16, VO per tokoh, layar penuh riwayat sejak awal, ukuran ekor
  gelembung; foto katalog 95 baru.
- Tier list: tata letak 9:16 dengan ruang zoom, tempat kriteria, nama ubin berspasi dua baris, lemparan tanpa
  membalik teks, label tetap terang, letak panah.

- `docs/` dan `guide/` hanya untuk katalog admin; member area membuang keduanya dari zip unduhan member (claude.ai
  menolak zip di atas 200 berkas), jadi rujukan `docs/gallery/` di `gaya-dunia.md` dibuang.
- `snap.mjs` menolak detik yang bukan angka (mis. `4,4.45`) dan menampilkan cara pakai, bukan galat gambar.

## Sulap Motion 1.6.0 — 2026-11-29

**53 gaya resep: explainer kini 90 gaya**
- Gaya 38–90 adalah gaya resep: resep ringkas `references/gaya/<gaya>.md` (palet wajib, huruf, setelan
  starter, angka 9:16, gerak khas, jebakan) dan kartu katalog berpotret `docs/gallery/46–98` (adegan diam yang dibangun dari resepnya), tanpa contoh HTML. Titik
  awalnya starter di kolom Starter `gaya-dunia.md` ditambah contoh terdekat yang disebut resepnya.
  - Kartun dan ilustrasi 2D (38–46): Doodle tinta, POV doodle, Kartun 1930-an, Anime sinematik, Flat vector
    edukasi, Isometrik datar, Whiteboard animation, Gambar krayon, Buku cerita anak.
  - Sketsa, lukisan, dan cetak (47–56): Cukil kayu, Risograf, Ukiyo-e, Art Deco, Poster Swiss, Mural grafiti,
    Lukisan tinta, Koran tua, Poster film lukis, Lukisan kaca Cirebon.
  - 3D bahan dan mainan (57–65): Plastisin, Rajutan & flanel, Balon tiup, Figur vinyl, Dunia permen, Terarium,
    Miniatur tilt-shift, Kamar isometrik 3D, Maket putih.
  - 3D sains dan teknologi (66–73): Cetak biru, Peta relief merah, Dunia kristal, Mikroskopis 3D, HUD hologram,
    Kaca & krom, Zoom bumi, Relief candi.
  - Retro dan gim (74–81): VHS 80-an, Film bisu, Terminal hijau, Synthwave, Arcade vektor, Gim genggam 4 warna,
    Visual novel, Siluet senja.
  - Data, konten viral, dan Nusantara (82–90): Peta perjalanan, Perbandingan ukuran, Timeline sejarah, Angka
    besar kinetik, Diagram jaringan, Chat HP, Tier list, Sebelum–sesudah, Batik bergerak.
- Tabel gaya `explainer.md` dan `gaya-dunia.md`, baris rekomendasi, SKILL.md, dan README ikut diperbarui.
- Data katalog `guide/styles.js`: 91 gaya + "Pilihkan untukku", semuanya berpotret; kelompok "Gim & piksel" berganti nama jadi "Gim & retro".

## Sulap Motion 1.5.0 — 2026-11-28

**Lima gaya explainer baru, Stickman, dan Lego kota bata**
- Explainer kini 37 gaya. Gaya baru, masing-masing dengan resep `references/gaya/<gaya>.md`, contoh
  `assets/contoh/<gaya>.html` (16:9 dan `?r=916`), kartu katalog, dan potret `docs/gallery/41–45`:
  - 33 Komik pop art: panel komik berwarna bertitik Ben-Day, balon kata, ledakan angka, efek bunyi.
  - 34 Wayang siluet: siluet kertas berlubang hias di layar jingga yang disinari lampu, papan bergantung tali.
  - 35 Papercraft: model kertas kotak berwajah di alas potong hijau, kartu tenda yang berdiri terlipat.
  - 36 Chibi 3D nusantara: tokoh chibi 3D melambai dari warung, sawah, pantai, dan SD, berganti cepat.
  - 37 Cerita kartun sejarah: kisah nyata dengan banyak tokoh kartun bertopi di set hangat bergrain, takarir satu kata.
- Gaya 9 "2D Cartoon" diganti **Stickman**: stickman berpeci di kamar 2D datar yang cahayanya berganti malam biru →
  letupan emas → siang krem, takarir serif miring. Contohnya `assets/contoh/stickman.html`; `2d-cartoon.html` dihapus.
- Gaya 7 Lego kini kota bata: gedung bata warna-warni, tokoh bata orisinal berwajah, siang berganti malam ungu dengan
  lampu menyala, judul berkotak kuning, takarir pil gelap. Resep menyusun bangunan bata yang lama tidak dipakai lagi.
- Tabel gaya, rekomendasi gaya, README, dan data katalog `guide/styles.js` (38 gaya + "Pilihkan untukku") ikut diperbarui. Data katalog kini punya `groups` (enam
  kelompok untuk filter katalog) dan `group` di tiap kartu gaya.

## Sulap Motion 1.4.0 — 2026-11-26

**Katalog Style pindah ke member area**
- "Buka browser panduan style Sulap Motion" kini dijawab singkat: buka **Katalog Style** di member area
  https://kelas.sulapmotion.com, isi langkahnya, salin prompt, lalu tempel di chat. Claude tidak lagi membuka
  berkas atau membuat artefak katalog. Tabel "Arah gaya" tetap jadi cadangan bila member area tidak bisa dibuka.
- Data katalog (33 gaya + "Pilihkan untukku", jenis video, penonton, durasi, format) dipisah ke `guide/styles.js`,
  yang dibaca member area saat zip diunggah admin. Formatnya dijelaskan di README. Fotonya tetap di `docs/gallery/`.
- Halaman katalog `guide/index.html` dihapus dari skill; README menjelaskan jalur katalog yang baru.
- README: cara pasang mengikuti menu Claude berbahasa Indonesia (claude.ai: Pengaturan → Kemampuan, lalu Plugin → Tambahkan → Unggah plugin, lewat browser di HP; Claude Code: folder kerja Sulap Motion, seret zip, "Tolong install skill ini ke claude saya"), zip dari menu Download di member area.

## Sulap Motion 1.3.4 — 2026-11-19

**Semua temuan lama dibereskan: alat, takarir, audio, dan 11 contoh gaya**
- `OPENER.seek(DURATION)` di semua starter dan contoh tidak lagi melompat ke frame 0, jadi potret frame terakhir benar.
- `scripts/render_mp4.py`:
  - `--padu-ulang`: bila hanya `AUDIO_PLAN` yang berubah, audio dipadu ulang ke MP4 yang sudah ada tanpa merender frame.
  - `--dari` untuk merender satu rentang detik, dan `--crf` untuk berkas lebih kecil (bawaan 17).
  - Efek yang menutup VO (kurang dari 6 dB di bawah VO saat bersamaan) diberi peringatan, dengan satu cara ukur
    tertulis di `suara-elevenlabs.md` (pita bicara 16 kHz, jendela 200 ms), jadi hasilnya sama dengan pengecekan manual.
  - Entri efek bisa dipotong dan dipudarkan langsung di `AUDIO_PLAN` (`dari`, `panjang`, `pudar`), dan `vol` boleh lebih dari 1.
- MODUL SUARA: `vol` lebih dari 1 tidak lagi membuat galat di pratinjau, dan efek ber-`dari`/`panjang` diputar terpotong.
- `scripts/snap.mjs`: `--jpg` untuk potret cepat di gaya berbutir atau berderau; halaman yang ukurannya berbeda tidak
  lagi dimuat dua kali; skrip selalu selesai sesudah "beres".
- `references/suara-elevenlabs.md`:
  - `kataScribe()` membuang tag arah `eleven_v4` (`[shouting]`, `[takes a deep breath]`) dan titik/koma akhir, dan
    menerima peta ejaan lafal ke tampilan (mis. "Erte" → "RT").
  - `potongTakarir()` baru: takarir kata demi kata dipotong ±36 huruf per potongan dan pecah di jeda.
  - Volume efek disesuaikan dengan efek ElevenLabs (bersama VO .15–.3), efek perkusi dan ambien yang pelan dikuatkan,
    dan nada naik bertingkat dibuat dari satu efek dengan ffmpeg.
  - Efek suara memakai `eleven_text_to_sound_v3` bila tersedia: kentongan yang sama keluar −1,5 dB di v3 dan −36 dB di v2.
- Roblox: skala dunia yang masuk akal (pintu ±1,5× dan satu lantai ±1,8× tinggi tokoh; rumah, tiang, dan pohon jauh
  lebih besar dari orang) dan tampilan yang lebih dekat ke reel acuan: rumah bata, kayu, dan plester, aspal bergaris,
  tiang listrik, pohon rimbun. Contoh kini cerita 14 dtk dengan sistem potongan (`BIDIKAN`, 8 bidikan) di satu kota
  tiga lokasi, cincin suara setebal piksel layar (tetap terlihat di bidikan udara) dan cincin rebah di tanah, bayangan
  dan kabut per bidikan, ekspresi bicara, melongo, napas, dan netral, serta pose duduk dan menyapu.
  - Tabel **Skala dunia** di resep (pintu, lantai, jendela, meja, pos ronda, kentongan setinggi dada sampai kepala, tiang,
    pohon, jalan) dengan nilai lain yang juga lolos.
  - Tekstur tidak lagi meregang: `MW()` menghitung UV di shader untuk dinding, atap, pohon, dan kain; rumah digabung per
    bahan menjadi `InstancedMesh` dengan `frustumCulled=false` (deret rumah tidak hilang di tepi layar), dan render ±40 %
    lebih cepat.
  - Tokoh: rambut berjumbai 7 gaya (termasuk hijab dan peci), baju bertekstur (kotak-kotak, garis, batik, koko, rompi)
    berkerah dan berkancing, wajah bermata besar beralis tebal, dan mulut teriak dengan gigi atas rata tanpa taring.
  - Takarir Poppins 800 bergaris tebal; kata yang terlalu lebar diperkecil sendiri.
  - `cekSemuaKamera()` menandai bidikan yang kameranya masuk ke dinding, `DETIK_CEK` mendaftar detik potret wajib tiap
    potongan, dan peci serta topi koki berengsel di kepala sehingga terlonjak tanpa lepas.
- Starter 3D: `jalur()` menggerakkan kamera lewat kunci `SHOTS` tanpa berhenti di tiap kunci (ditahan hanya dengan
  `tahan:true`); dipakai di contoh 3D explainer, Lego, dan 3D Cutaway.
- 3D explainer: tepi Fresnel di `mb()`, judul 9:16 yang mengecil sampai 88 px, kartu dengan nilai bertanda dan
  "lebih dari", dan rig montir dengan konvensi sumbu (lengan tidak lagi masuk ke badan).
- Lego: pelat untuk langkan dan bata berongga untuk close-up. 3D Cutaway: takarir per kata dari tabel waktu.
- PS1 Game: font dimuat sebelum tekstur, galat halaman tercatat, langit tidak lagi hitam saat kamera jauh, dan resep
  meminta bidang lebar dibagi segmen supaya `getar()` tidak membengkokkannya.
- Liminal Horror: derau tetap acak di video panjang (tanpa gelombang diagonal), pita tracking lebih halus, dan contoh
  butir debu di cahaya lampu.
- Minecraft: angka memakai Jersey 25, jadi 5 tidak lagi terbaca S. 8-Bit: M dan W selebar 5 kolom dan N 4 kolom,
  jadi tidak lagi terbaca "n" atau saling tertukar; starter piksel ikut memakai huruf yang sama.
- Chalkboard: angka dalam kalimat Kalam otomatis memakai Andika ("1" tidak lagi terbaca "l"), bekas hapus tidak
  menumpuk, tangan keluar-masuk mengikuti jarak, dan gambar kapur bisa digerakkan (`hidup`).
- Sketsa pensil: rig kamera yang mendekat dan menyentak di momen kaget, `kontur()` menghormati alfa, dan "1" berbendera.
- 2D Cartoon: `TIAP` dan rig jari (bulat, genggam, buka, tunjuk).
- Manga page: gelembung banyak baris dengan lebar terukur, panel memakai kanvas seukuran panel (memori turun ±65 %),
  palet bersih, dan nama efek bunyi tidak lagi bentrok dengan daftar kata Scribe.
- Quiz Style: tiga soal berpola tetap (masuk, hitung mundur, waktu habis, jawaban, keluar) lalu papan skor, judul sebagai
  label topik, dan konfeti 9:16 tidak lagi menutup label.
- Potret dan teks kartu katalog gaya yang tampilannya berubah diperbarui.

## Sulap Motion 1.3.3 — 2026-11-18

**Audio dan render lebih andal, tur Denah 3D mengalir**
- `scripts/render_mp4.py`:
  - Video tidak lagi bisa terpotong oleh audio: campuran dipotong pas di `DURATION` dan disatukan dengan `-t`, bukan
    `-shortest`.
  - Sesudah render, skrip mencetak jumlah frame dan puncak sejati. Frame yang kurang diberi peringatan, dan puncak di
    atas −1 dBTP diturunkan otomatis.
  - Musik diputar sekali dari detik 0; musik yang lebih pendek dari video diberi peringatan, bukan diulang diam-diam.
    `music.loop:true` untuk mengulang, `music.pudar` untuk lama pudar akhir (bawaan 1,8; `0` bila video ditutup pukulan
    musik).
- MODUL SUARA di starter dan contoh kini memutar `AUDIO_PLAN.loops` di pratinjau browser, dan musiknya diulang hanya
  dengan `loop:true`, sama dengan MP4.
- `references/suara-elevenlabs.md`:
  - Efek dengan `duration_seconds`, `prompt_influence`, atau `loop` dan musik dengan `instrumental` atau
    `duration_seconds` dibuat lewat flow dan node, karena generate cepat tidak menerima parameter itu. Model efek
    yang bisa dipilih di node adalah `eleven_text_to_sound_v2`, dan model itu patuh pada `duration_seconds`.
  - Patokan biaya baru: efek ±3,3 kredit per detik, musik ±15 kredit per detik.
  - Generate yang gagal karena tagihan atau kredit tetap membalas success; kini terbaca dari status, lalu Claude
    berhenti, tidak mengulang, dan memberi tahu user dalam satu kalimat.
  - Efek sangat pendek: pop ≥ 0,6 dtk, efek lembut dikuatkan, dan dari berkas berderet diambil satu bunyi.
  - ElevenLabs Music tidak menepati isyarat waktu di prompt: musik dibuat sesudah VO diukur, DUR + 1 dtk.
  - VO berirama (hitungan) dipotong per kata menurut onset energi, karena waktu Scribe pada kata berderet bisa
    meleset sampai 0,55 dtk.
- Denah 3D: tur dalam mengalir tanpa berhenti di tiap kunci, kamera berdiri di pojok dekat pintu dan lewat di samping
  perabot, dan pintu membuka sendiri saat kamera lewat.


**Enam gaya diperbaiki: PS1 Game, Low-Poly 3D, Mainan kayu 3D, Denah 3D, Grafik balap, dan 8-Bit Pixel Art**
- PS1 Game: dunia kini dirender resolusi penuh. Benda dan tokoh di depan tetap tajam, sedangkan buram dan kabut hanya
  bertambah menurut jarak, seperti acuannya. Tokoh berwajah lengkap dan berambut, dengan tekstur wajah ala gim 32-bit.
- Low-Poly 3D: tokoh selalu berwajah lengkap (mata, alis, hidung, mulut, telinga) dan berambut, lewat `tokoh()` di
  contoh, lengkap dengan ekspresi, kedip, dan lengan bersiku. Contoh kamar kini memuat satu tokoh yang mengantuk. Blur
  kedalaman memakai pita fokus `[dekat, jauh]` per shot, jadi beberapa subjek di kedalaman berbeda bisa tajam bersama.
- Mainan kayu 3D mengikuti ritme acuannya: video berhitung 18–20 dtk untuk anak, satu hitungan tiap 2 dtk, lalu
  pertanyaan, jawaban, seruan, dan pujian. VO-nya pendek dan ikut berhitung serta bertanya, dan musik latar anak yang
  ceria selalu dipakai. Contohnya kini 18,5 dtk dengan lima bentuk, satu tabel waktu `RITME`, dan templat `AUDIO_PLAN`.
  Overlay 9:16 seukuran acuan, strip penghitung muat sampai 10 lingkaran, warna hitungan ke-6 dan seterusnya punya
  aturan, dan kata kuning atau jingga di papan kayu diberi tepi supaya terbaca. Lebih dari lima benda memakai hitungan
  yang lebih cepat (8 benda: tiap 1,5 dtk), dan hitungan boleh direkam satu klip lalu dipotong per kata.
- Denah 3D untuk agen properti, developer, dan kontrakan, mengikuti alur acuannya: pena menggambar denah, dinding
  naik 2,6 m, tur setinggi mata per ruang dengan kartu nama dan ukuran ruang, tampak depan beratap, lalu kartu listing.
  VO pria pendek membaca judul layar, dengan musik latar. Contohnya kini rumah tipe 45/90, 19 dtk, dengan tabel `ALUR`.
- Grafik balap tanpa VO: balapan berjalan terus per tahun tanpa berhenti di tahun data, tahun di antara titik data
  diinterpolasi dan ditulis di layar, bar bertukar tempat penuh walau selisihnya kecil, ada stiker SALIP!, lencana
  NO. 1, pil MUNDUR, dan label selisih. Audio cukup musik dan efek suara dari momen salip dan pergantian tahun.
  Contohnya kini sensus BPS 1971–2020 tujuh provinsi, 18 dtk; 10 bendera negara ditambah; tata letak 9:16 dirapikan.
  Bila cerita butuh, kalimat layar dua baris yang menyala kata demi kata menggantikan VO, dan tahun boleh ditahan
  sebentar di puncak cerita.
- 8-Bit Pixel Art tanpa VO: fakta dibawa kotak dialog piksel (bingkai, ketik huruf demi huruf, ▼), dan setiap aksi
  gim (lompat, koin, tabrak, naik level, power-up) punya efek suara. Contohnya 16 dtk dengan tabel `AKSI`; tanah 9:16
  naik supaya dialog muat, glif `, / % & ±` ditambah, dan bayangan teks selalu 1 piksel.
- Audio (`references/suara-elevenlabs.md`):
  - Alur video tanpa VO: teks layar → audio → animasi, dengan tempo baca kata ÷ 2,5 + 0,5 dtk per kalimat.
  - Musik latar berlisensi bila resep gaya memakainya: ElevenLabs Music lewat connector (komersial hanya di paket
    ElevenLabs berbayar), atau `scripts/musik_main.py` baru yang menggubah musik dari kode tanpa ElevenLabs, bebas
    dipakai komersial, dalam empat gaya: `anak`, `gim`, `properti`, `data`. Level musik dengan dan tanpa VO ditulis.
  - Efek suara: node `sfx` connector kini `eleven_text_to_sound_v3` dengan `duration_seconds` dan `loop`. Efek gim
    8-bit tanpa ElevenLabs dibuat `scripts/sfx_gim.py` baru.
  - Perintah potong efek suara kini menaruh `-ss` sebelum `-i`. Perintah 1.3.1 menghasilkan berkas senyap bila
    bunyinya mulai lebih lambat dari panjang potongannya.
- `scripts/render_mp4.py`: efek suara yang dipakai berulang kali kini cukup satu input ffmpeg per berkas, jadi video
  yang efeknya rapat tidak lagi melewati batas panjang perintah.
- Aturan bersama gaya: bila resep menulis alur acuannya atau user meminta mengikuti video acuannya persis, susunan,
  tata letak, gerak, tempo, dan pola audio acuan juga diikuti; topik, kalimat, angka, dan aset tetap milik sendiri.
- Potret dan teks kartu katalog keenam gaya diperbarui mengikuti contohnya.

## Sulap Motion 1.3.1 — 2026-11-18

**Semua gaya siap 9:16, contoh lengkap tiap gaya, alat render yang lebih tangguh**
- Contoh lengkap gaya 5–32 kini ikut di paket: `assets/contoh/<gaya>.html`, kode sumber potret katalog. Fungsi,
  shader, dan setelan yang disebut resep ada di sana, jadi tiap gaya dimulai dari contohnya. Potret 16:9 tidak berubah.
- Tiap contoh jalan di 16:9 dan 9:16 (`?r=916`, atau `const TEGAK=true` di salinan proyek). Teks, angka, dan subjek
  utama berada di zona aman Shorts/Reels/TikTok (x 70–930, y 150–1500), dan resep tiap gaya menulis tata letak, ukuran
  teks, serta kamera 9:16-nya.
- `scripts/render_mp4.py`: port bebas otomatis sehingga beberapa render bisa berjalan bersamaan, `--port`, dan
  `--tegak`. Render dikerjakan per segmen 10 detik; bila terputus, jalankan perintah yang sama untuk melanjutkan.
  Chrome yang terputus dibuka ulang otomatis, dan galat halaman (termasuk SyntaxError) langsung dicetak beserta barisnya.
- `scripts/snap.mjs` dan `scripts/export-frames.mjs` tidak lagi butuh puppeteer maupun `npm install`: cukup Node 22+
  dan Chrome yang sudah terpasang. Potretnya sama persis dengan frame render, dan ada opsi `--tegak` serta
  `--nilai "<ekspresi JS>"` untuk membaca nilai dari halaman.
- Starter piksel dan panggung kini punya sakelar 9:16. Starter 3D memuat font web sebelum menggambar tekstur teks,
  starter panggung punya `TIAP` untuk efek yang murni fungsi waktu, dan starter data serta kanvas menaruh teks 9:16 di
  zona aman. Huruf bitmap B dan N tidak lagi terbaca ß dan Π.
- `SKILL.md` kini memuat kontrak halaman `window.OPENER`.
- Audio (`references/suara-elevenlabs.md`):
  - Waktu per kata diambil dari transkripsi Scribe di connector ElevenLabs (`voN.json` di samping `voN.mp3`) lewat
    `kataScribe()`, yang menjepit akhir kata ke durasi klip dan mengisi kata berdurasi nol.
  - Tiap efek suara dicek puncak dan letak bunyinya, lalu dipotong atau dikuatkan dengan ffmpeg.
  - Model `eleven_v4`, tetap 1 variasi per generate, unduhan dengan `--retry 3`, patokan tempo ±2,4 kata/dtk, dan
    rumus timeline yang memperhitungkan ekor senyap MP3 serta bagian tanpa VO.
- Bagian resep yang ambigu atau bertentangan disamakan dengan kode contohnya, dan jebakan teknis yang ditemukan
  ditulis di resep gayanya.
- Roblox: setiap video dibuka dengan kalimat "Di kota ini..." di VO dan takarir pertama. Wajah tokoh punya ekspresi
  tegang, teriak, dan kaget; tokoh punya siku; resepnya juga mencatat angka lampu siang dan takarir satu kata.

## Sulap Motion 1.3.0 — 2026-11-18

**Fokus ke animasi: 20 gaya explainer baru, 6 gaya dihapus**
- Gaya baru (nomor 13–32): 3D sinematik, Poster retro, Cat minyak, Diorama 3D, 3D mengilap, Kartun
  berkarakter, Cat air, Neon gelap, Kertas pop-up, Pixel Art 16-bit, Ukiran tembaga berwarna, Mainan kayu
  3D, Denah 3D, 3D explainer, Chalkboard Style, Sketsa pensil, Manga page, Quiz Style, Grafik balap, dan
  Minecraft Style. Resep tiap gaya ada di `references/gaya/`, satu berkas per gaya, dan tabelnya di
  `references/gaya-dunia.md`.
- Gaya yang dihapus: Grainy gradient, Poster color-block, Flat vector, Flat pop berfoto, Jurnalisme
  visual, dan Katalog putih, beserta kartu katalog, potret contoh, resep, dan starter khususnya
  (`starter-explainer-jurnalisme.html`, `starter-explainer-katalog.html`). Konsep opener "Pop flat
  berfoto" dan "Menembus bentuk bergradien" ikut dihapus.
- Explainer kini 32 gaya dengan nomor baru: 1 Kartun kolase, 2 Sketsa vintage, 3 Aksi kontinu, 4 Kartun
  panggung, 5–12 delapan gaya 1.2.0, dan 13–32 gaya baru. Arah gaya opener/promo tinggal 7, dan menu
  konsep opener tinggal 17.
- Starter baru `assets/starter-explainer-kanvas.html` (Kartun berkarakter, Cat air, Neon gelap) dan
  `assets/starter-explainer-data.html` (Grafik balap).
- Katalog gaya (`guide/index.html`) kini memuat 33 gaya ditambah "Pilihkan untukku". Pilihan gaya lama
  yang tersimpan di browser dan sudah dihapus diabaikan otomatis.
- Gaya yang butuh WebGL tetap menawarkan gaya tanpa WebGL terdekat bila lingkungan render tidak bisa
  menggambarnya.
- Langkah kerja, perintah, dan skrip render tidak berubah.

## Sulap Motion 1.2.0 — 2026-11-17

**Delapan gaya explainer baru**
- Gaya baru: 8-Bit Pixel Art, Liminal Horror, Lego, PS1 Game, 2D Cartoon, Low-Poly 3D, Roblox, dan
  3D Cutaway. Resep tiap gaya (palet, huruf, setelan, jebakan) ada di `references/gaya-dunia.md`, dan
  semuanya masuk pilihan gaya explainer (nomor 7–14).
- Starter baru `assets/starter-explainer-3d.html`: Three.js dengan rig kamera berkunci, pasca-proses
  bersih, retro (resolusi rendah + dither), dan VHS, serta label yang menempel ke titik 3D.
- Starter baru `assets/starter-explainer-piksel.html`: kanvas beresolusi rendah dengan palet berindeks,
  sprite, paralaks, dan teks piksel.
- Katalog gaya (`guide/index.html`) kini memuat 19 gaya, masing-masing dengan potret contohnya.
- Gaya 3D butuh WebGL di Chrome. Bila lingkungan render tidak bisa menggambarnya, Claude menawarkan gaya
  2D terdekat (8-Bit Pixel Art atau 2D Cartoon).
- Langkah kerja, perintah, dan skrip render tidak berubah.

## Sulap Motion 1.1.0 — 2026-11-13

**Identitas Sulap Motion**
- Nama skill dan foldernya `sulap-motion`, zipnya `sulap-motion-skill-v<versi>.zip`.
  Sudah memasang versi sebelumnya? Hapus dulu folder skill versi lama di folder skill Claude Code,
  lalu pasang zip skill yang baru, supaya Claude tidak bingung memilih.
- Perintah membuka katalog kini `Buka browser panduan style Sulap Motion`.
- Pemberitahuan pembuka kini menyebut @sulapmotion dan menautkan ke https://sulapmotion.com.
- Katalog gaya (`guide/index.html`) memakai tampilan Sulap Motion: logo, warna, dan huruf baru
  (Plus Jakarta Sans, Newsreader, Geist Mono). Delapan langkah dan tombol **Salin prompt** tetap sama.
- Blok audio di ketujuh starter kini bernama "MODUL SUARA Sulap Motion". `AUDIO_PLAN`, alur kerja,
  dan semua skrip render tidak berubah.

**Dua jalur pakai**
- README menjelaskan dua jalur. Lewat claude.ai, paket gratis pun bisa, di HP atau laptop, dan MP4
  diunduh dari chat. Lewat Claude Code (Claude Pro, disarankan), video dirender di laptop dan
  langsung masuk folder. ElevenLabs opsional.
- Katalog gaya kini menyuruh menempel prompt di chat Claude, tidak lagi khusus di Claude Code.

Riwayat di bawah ini berasal dari Bang Motion, fondasi skill ini.

## 1.19.0 — 2026-09-15

**Ukuran shot — kamera ke elemen**
- "Zoom in-out" dirumuskan sebagai pergantian ukuran shot (wide ↔ medium close-up ↔ close-up) ke
  elemen yang sedang bercerita, bukan napas kamera beberapa persen yang hampir tak terlihat.
- Panduan memilih target dan waktu, dua tempo gerak, rig kamera dengan skala dari ukuran elemen
  dan klem tepi dunia, label di lapisan layar (`references/techniques.md` §3b).

## 1.18.0 — 2026-09-15

**Video sebagai layer footage**
- Semua starter membawa helper `clip(el, {at, in, out, rate, hold})`: klip video mengikuti jam
  timeline — sinkron saat diputar, tepat saat scrub — dan bisa dipotong, diperlambat, ditahan,
  di-mask, serta dianimasikan bersama elemen lain.
- `scripts/snap.mjs` dan `scripts/export-frames.mjs` menunggu frame klip siap, sehingga ekspor MP4
  tetap presisi frame.
- Panduan pemakaian, sumber klip (file sendiri, generate lewat MCP, stok berlisensi), format, dan
  pola layout di `references/techniques.md` §9b.
- Deliverable tetap `index.html` (+ `assets/` bila memakai klip atau audio), tanpa file peluncur.

## 1.17.0 — 2026-09-14

**Opener dan promo**
- Kerangka dipilih, bukan diwarisi: tiga kandidat konsep dari menu 19 konsep, sidik jari
  struktur yang dibandingkan dengan proyek sebelumnya, komponen kanonik paling banyak dua,
  dan starter opener tanpa urutan adegan contoh (`references/opener-konsep.md`,
  `assets/starter-opener.html`).
- Contoh urutan tiap konsep adalah prinsip, bukan naskah: pembuka/penutup dan momen khas
  tidak disalin; palet, bentuk, dan properti diturunkan dari brand, tiap warna menyebut
  sumbernya.
- Panduan animasi UI untuk app/SaaS, kamera yang mengikuti klik penting, dan foto dalam
  opener (foto user, generate lewat MCP, atau stok berlisensi).

**Tipografi, latar, render**
- Sorotan kata opsional; judul dan klaim tanpa titik otomatis.
- Latar tidak pernah statis; warna latar boleh berganti kapan dibutuhkan dengan pemicu
  terlihat. Grainy gradient dengan jaga-jaga encode. Menu gaya render objek.

**Explainer**
- Enam gaya: aksi kontinu, kartun kolase, jurnalisme visual, katalog putih, sketsa vintage,
  dan kartun panggung (`references/explainer.md`, `references/kartun-panggung.md`).

**After Effects**
- Dibangun langsung lewat bridge/MCP Higgsfield (`references/ae-bridge-higgsfield.md`,
  `scripts/ae/bridge/`).

**Alat kerja**
- Verifikasi visual per detik kunci (`scripts/snap.mjs`), ekspor MP4
  (`scripts/export-frames.mjs`), pemotong jeda VO (`scripts/vo-pauses.html`).
