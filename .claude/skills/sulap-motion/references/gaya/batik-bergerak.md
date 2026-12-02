# Batik bergerak

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 90. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-piksel.html` ditambah contoh terdekat `assets/contoh/wayang-siluet.html`.

Kain mori krem berserat yang dilukis kode seperti dibatik: garis malam cokelat tua tergambar pelan seolah dari canting (tetes bulat di ujung, sedikit bergetar), lalu bidang di antaranya terisi soga dan indigo yang merembes melingkar dari satu titik. Motifnya orisinal, terinspirasi pola umum parang (pita diagonal berlekuk), kawung (empat elips mengitari titik), dan mega mendung (awan berlapis gradasi indigo); ubin motif tumbuh bergelombang dari tengah ke tepi. Antar adegan, motif lama berganti motif baru lewat sapuan pita diagonal bergerigi, dan kain berombak pelan. Retak malam halus tampak di bidang indigo. Judul tertulis di pita indigo, takarir kata demi kata di pita mori di bawah.

**Cocok untuk**: budaya dan kerajinan Nusantara, sejarah daerah, intro kanal dan opener bernuansa lokal, promo acara budaya, cerita rakyat.

**Starter dan setelan**
- Rig `starter-explainer-piksel` (jam `tl`, `render(t)`, pemutar, MODUL SUARA); lapis piksel dibuang, diganti satu kanvas penuh `W×H`, sama seperti Wayang siluet. Dari `wayang-siluet.html` diambil panggang-sekali-pasang-per-frame `sprite()` + `pasang()`, titik kurva `bez()`, `poli()`, `rrect()`, latar dipanggang ala `panggangLayar()`, serta `ease`/`eo`. Tanpa WebGL.
- **9:16**: ubin 240 px, kisi 5 × 9 memenuhi layar; pita judul indigo x 70–930, y 560–860 (dua baris 96 px); takarir 72 px di y 1260–1480 di atas pita mori α .85. 16:9: ubin 270 px, pita judul x 360–1560, y 330–650, takarir y 860.
- **Huruf**: Marcellus 400 (judul, label), Alegreya Sans 800 (takarir; kata kunci soga muda), Alegreya Sans 700 (label kecil ≥ 34 px).
- **Palet wajib**: mori #EFE2C6, serat #E2D1AE, malam #3A1F0E, soga #9C5A2C, soga muda #C98A4E, indigo #22305A, indigo muda #4F6B9C.

**Resep teknis**
- Motif = fungsi yang mengembalikan daftar jalur (titik dari `bez()`) untuk satu ubin bersimetri cermin/putar empat; jalur yang menyeberang tepi dibuat di kedua sisi supaya ubin bersambung. Tiap motif dipanggang ke tiga sprite: garis malam, isi soga, isi indigo.
- Canting: hanya ubin utama yang digambar langsung, segmen jalur sampai panjang kumulatif s(t), goresan 4–5 px #3A1F0E, tetes r 6 di ujung, getar ±0,6 px dari `hash` 24 fps. Ubin lain memakai sprite jadi.
- Tumbuh bergelombang: ubin (i, j) mulai pada t0 + jarak dari pusat × 0,06 dtk, skala .6 → 1 dengan `eo`; isi warna merembes lewat klip lingkaran yang membesar dari pusat ubin, tepinya diberi cincin gelap α .15 seperti pewarna yang meresap.
- Ganti motif: pita diagonal 45° selebar 1,4 × diagonal layar yang menyapu 1,2 dtk; di dalam pita motif baru, di luar motif lama, tepinya bergerigi.
- Kain berombak: adegan digambar ke kanvas bantu lalu ditempel per strip tegak 12 px dengan `dy=6·sin(x·.008+t·1.6)` (±90 `drawImage` per frame, murah) + bayangan lipatan gradien α .12 mengikuti turunan sin.
- Retak malam dipanggang sekali (jalan acak berbenih, garis 1 px α .3) dan ditempel hanya di bidang indigo lewat `source-atop`.

**Gerak khas**
- Pembuka: kain kosong, satu garis canting tumbuh di tengah, lalu warna merembes dan motif menjalar ke seluruh kain.
- Pita judul turun membuka seperti kain dilipat (skala y 0 → 1 0,5 dtk); teks masuk seperti dicap: 1,15 → 1 dengan sedikit melebar.
- Motif berganti lewat sapuan diagonal di tiap gagasan baru; kain terus berombak pelan.
- Penutup: kamera mendekat ke satu titik canting yang menetes, lalu kain kembali kosong untuk berulang.

**Jebakan**
- Menggambar ratusan jalur ubin tiap frame terlalu berat; hanya ubin utama yang hidup, sisanya sprite.
- Ubin tanpa simetri tepi memperlihatkan jahitan kisi yang jelas; pada pita diagonal (parang) periode lekuk dan jarak isen sepanjang pita harus S/√2 supaya bersambung antar-ubin.
- Warna jenuh (merah terang, biru listrik) membuat kain tampak seperti cetakan digital, bukan soga dan indigo.

**Jangan**
- Menyalin persis motif keraton atau motif khas daerah, karya pembatik atau rumah batik tertentu, atau foto kain batik; motif tetap ciptaan sendiri.
- Menambah warna di luar palet, glow, atau tekstur foto.
