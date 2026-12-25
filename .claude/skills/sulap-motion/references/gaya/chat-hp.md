# Chat HP

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 87. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-panggung.html` ditambah contoh terdekat `assets/contoh/quiz-style.html`.

Percakapan fiktif di layar ponsel orisinal: badan grafit bersudut bulat tanpa ciri merek, layar krem, di atas latar gradien peach yang bergeser pelan. Dua atau tiga tokoh rekaan beravatar inisial saling berkirim pesan: gelembung masuk putih di kiri, gelembung keluar terakota di kanan. Sebelum pesan masuk muncul tiga titik yang melompat; pesan keluar diketik huruf demi huruf di kolom tulis lalu meluncur jadi gelembung. Emoji reaksi meletup di pojok gelembung, daftar bergulir naik dengan halus, dan di pesan kunci kamera mendekat sementara latar meredup. Teks pembawa cerita adalah gelembung itu sendiri; pindah adegan dengan layar digeser ke percakapan lain.

**Cocok untuk**: iklan bergaya "chat dengan teman", salah paham sehari-hari, tips yang dibawakan lewat tanya-jawab, cerita lucu dan drama ringan.

**Starter dan setelan**
- `starter-explainer-panggung`: pembuat bentuk `N`/`G`/`J`, jam `tl`, kontrol, dan MODUL SUARA; `scene()`, `cam()`, `slide()`, `character()` dibuang. Dari `quiz-style.html` diambil pola menggambar semuanya di `render(t)` tanpa tween, ukur teks `lebar()`, skala berporos `SK()`, pop `bk()` dan `elas()`. SVG murni, tanpa WebGL.
- **9:16**: pil topik (bila ada) x 120, y 160–224 (Mulish 800 34 px); ponsel x 120–880, y 250–1500 (sudut r 70, layar inset 18 px); kepala y 270–400 (avatar r 40, nama 40 px); gelembung lebar ≤ 540, teks 42 px, padding 26/20, sudut 34, jarak 18 px; kolom tulis y 1390–1470 (38 px). Di bawah y 1500 hanya latar. 16:9: ponsel 560 × 1000 di x 560–1120 (teks pesan 36 px, gelembung ≤ 380), kalimat kunci 72 px di x 1210–1850 sebagai komentar, sisi kiri gelembung samar latar.
- **Huruf**: Mulish 700 (pesan), Mulish 800 (nama, kalimat kunci), Noto Color Emoji (emoji), dengan `font-family` berurutan "Mulish","Noto Color Emoji".
- **Palet wajib**: latar #F7D9C4 → #E9A98B, ponsel #23252B, layar #FBF7F2, gelembung masuk #FFFFFF tepi #E6DCD0, keluar #D9643A, teks #1F1B17, meta #9A8E82.

**Resep teknis**
- `CHAT=[{dari, teks, t, reaksi}]`; sesudah font termuat, tiap pesan dipecah per kata dengan `lebar()` menjadi baris ≤ 488 px dan jadi `tspan` (SVG tidak membungkus sendiri). Tinggi dan y kumulatif dihitung sekali.
- Layar sudah penuh sejak frame 0: 2–4 pesan riwayat di bawah chip tanggal `Kemarin`, lalu chip `Hari ini` sebelum pesan baru. Gulir = `yBawahPesanTerakhir − 1360` (jangkar bawah), dihaluskan 0,35 dtk ease-out, sehingga pesan terbaru selalu tepat di atas kolom tulis.
- **Suara**: tiap pesan dibacakan suara tokoh pengirimnya, satu suara per tokoh dipilih sekali lewat `suara-elevenlabs.md` §3 (2–3 opsi per tokoh sesuai umur dan sifatnya, tokoh dibedakan jelas; nama + id tiap tokoh dicatat di `vo-script.md`). Gelembung masuk pop tepat di `at` klipnya; pesan keluar diketik selama klipnya berbunyi dan dikirim di akhir klip.
- Indikator mengetik: gelembung 120 × 64, tiga titik r 9 naik 8 px dengan `sin`, fase berselang 0,15; tampil 0,04 dtk per huruf pesan (0,7–1,4 dtk) dan berakhir saat pesannya pop.
- Pesan keluar: huruf muncul tiap 0,035 dtk (ber-VO: durasi klip ÷ jumlah huruf) + kursor berkedip 2 Hz, tombol kirim ditekan (`SK` .9 → 1), gelembung terbang dari kolom ke tempatnya 0,25 dtk.
- Gelembung masuk pop dari pojok ekornya: `SK(g,ekorX,ekorY,.6+.4·bk(u/.25))`; ekor = lengkung sewarna gelembung di pojok bawah sisi pengirim, menonjol ±10 px ke samping dan 12 px ke bawah. Reaksi emoji `elas()` 0,5 dtk + 6 partikel.
- Zoom pesan kunci, latar redup α .35, kata kunci digaris bawah gelombang terakota. 16:9: grup ponsel `SK` 1 → 1,18 berporos di pesan itu. 9:16 (ponsel sudah setinggi zona aman): hanya gelembung itu `SK` 1 → 1,18 berporos di tengahnya, diangkat (salinan `<use>` + bayangan) di atas ponsel yang ikut meredup α .35.

**Gerak khas**
- Ponsel naik dari bawah 0,6 dtk dengan `elas()` dan bernapas ±3 px; kepala dan avatar muncul lebih dulu.
- Irama pesan: titik mengetik → pop → gulir; pesan keluar diketik lalu meluncur.
- Reaksi emoji meletup, notifikasi pil turun dari atas layar ponsel 0,3 dtk.
- Penutup: layar redup, pesan terakhir membesar sebagai kalimat penutup.

**Jebakan**
- Emoji tampil sebagai kotak bila fontnya belum termuat: `document.fonts.load('40px "Noto Color Emoji"', '<semua emoji video>')` sebelum `ready`.
- Jam di tiap gelembung jatuh di bawah 34 px; tulis waktu hanya di kepala percakapan.
- Pesan lebih dari empat baris memenuhi layar; pecah jadi dua pesan berurutan.

**Jangan**
- Meniru tampilan aplikasi chat tertentu (gelembung hijau muda, centang ganda biru, latar bermotif coretan, tata letak kepala khasnya) atau ponsel bermerek (pulau kamera, poni, logo).
- Memakai nama, nomor, atau foto orang sungguhan; percakapan selalu fiktif dan ditandai "ilustrasi" bila meniru kejadian nyata.
