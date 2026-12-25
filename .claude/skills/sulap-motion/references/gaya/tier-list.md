# Tier list

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 88. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-data.html` ditambah contoh terdekat `assets/contoh/grafik-balap.html`.

Papan peringkat gelap dengan lima baris berlabel huruf tebal: S merah, A jingga, B kuning, C hijau, D biru. Satu per satu barang muncul besar di tengah sebagai ubin krem bersudut bulat (ikon digambar kode atau gambar milik user), bergoyang seolah sedang ditimbang sementara panah di kolom label menyisir S sampai D, lalu barang dilempar melengkung ke barisnya, mendarat memantul, baris itu menyala, dan stempel hurufnya memantul di pojok ubin. Alasan singkat tampil di kotak bawah. Penutup: kamera mundur memperlihatkan papan penuh dan baris S berkilau.

**Cocok untuk**: peringkat makanan, tempat wisata, kebiasaan, alat, atau pilihan apa pun; konten pemancing komentar "setuju nggak?"; ulasan seri.

**Starter dan setelan**
- `starter-explainer-data`: kanvas 2D `render(t)`, `bulat()`, `teks()`, `shade()`, `mix()`, `eo`, `bk`, dan MODUL SUARA. Dari `grafik-balap.html` diambil blur gerak tiga salinan saat ubin melayang, stiker pop bermiring, `MOMEN` yang dipindai sekali saat dimuat untuk `AUDIO_PLAN`, dan tata letak `L` per rasio. Tanpa WebGL.
- **9:16**: judul 64 px y 160–250 (judul ≤ 12 huruf bila ada pil di kanannya, x ≤ 910); papan x 90–910: panah x 90–124, label x 130–270 (huruf 120 px), slot x 286–898, ubin 144 × 144 berjarak 12 (4 per baris); baris y 300–1300 (5 × 192, celah 10); barang besar 420 px di (500, 780); kotak alasan y 1340–1490 (nama 56 px, alasan 44 px). Kamera hanya menggerakkan papan, paling dekat 1,04 berporos (500, 800), supaya papan tetap di x 70–930. 16:9: baris y 170–1010 (5 × 168), panah x 20–54, label x 60–220 (huruf 110 px), slot x 240–1240 (6 per baris), panel barang di kanan x 1320–1860.
- **Kriteria**: ambang tiap tier di sel label di bawah hurufnya (Onest 600 34 px, mis. `100+` … `<10`), satuan dan sumber di pil kanan judul (`DATA USDA`) atau di kotak alasan; peringkat selera ditandai pil `PENDAPAT`.
- **Huruf**: Russo One 400 (huruf tier, stempel), Onest 700 (nama barang, judul, alasan), Onest 600 (label kecil ≥ 34 px).
- **Palet wajib**: latar #14161B, baris #23262E, ubin/teks #F6F3EC, S #F0595A, A #F39A43, B #F1CD48, C #77C766, D #5A97E3.

**Resep teknis**
- `TIER=[{huruf,warna,ambang}]`, `BARANG=[{nama,tier,t,alasan,ikon}]`. Slot ubin = urutan masuknya di baris itu, dihitung dari `BARANG` (fungsi murni dari t), dan ubin lama bergeser ke slot baru dengan lerp 0,3 dtk saat ada yang disisipkan.
- Menimbang (0,8–1,2 dtk): barang besar bergoyang ±6° 2,2 Hz; panah segitiga 34 × 52 di kiri label (ujungnya 6 px dari label) turun-naik, melambat, berhenti di tier tujuan dengan `bk()`. Di 9:16 hanya isi baris dan ubin ditimpa latar α .5; label dan panah tetap terang.
- Lempar: bézier kuadrat dari barang besar ke slot, titik kendali 260 px di atas garis lurusnya; `u=eo((t−t0)/.5)`, skala besar → 1, miring −20° → 0 meluruh (`−.35·(1−u)²` rad, nama ubin tetap tegak); tiga salinan α .16 di belakang sebagai blur gerak.
- Mendarat: mampat `sy` .82 → 1 dengan `bk()`, isi baris di-`mix()` ke warna tier α .25 lalu meluruh 0,5 dtk, ubin tetangga terdorong 10 px.
- Ikon dipanggang sekali ke kanvas 300 px (bentuk tebal sewarna palet), atau gambar milik user dipotong bulat-sudut; nama di ubin Onest 700 34 px selebar ≤ ubin − 16 px (`measureText`); nama dua kata yang tidak muat dipecah dua baris dengan ikon .52 ubin, nama yang masih terlalu lebar ditulis di kotak alasan saja.
- Suara dari `MOMEN`: whoosh 0,1 dtk sebelum lempar, ketuk saat mendarat, denting untuk S, bunyi lucu menurun untuk D.

**Gerak khas**
- Barang masuk membesar dari titik (`bk()` 0,35 dtk) dan langsung bergoyang; tidak ada jeda diam.
- Panah menyisir tier → vonis → lempar melengkung → mendarat → stempel huruf memantul.
- Sesekali kejutan: panah berhenti di S lalu "turun" ke D dengan getar, papan bergetar 6 px.
- Penutup mundur ke seluruh papan; kilau menyapu baris S.

**Jebakan**
- Baris penuh mendorong ubin keluar layar: paling banyak 4 (9:16) atau 6 (16:9) per baris, sisanya mengecil .8 jadi dua lajur.
- Slot yang dihitung dari keadaan frame sebelumnya membuat ubin melompat saat di-scrub; selalu hitung dari `BARANG` dan t.
- Nama barang di ubin di bawah 34 px tidak terbaca di ponsel; pindahkan ke kotak alasan.

**Jangan**
- Meniru tampilan situs pembuat tier list tertentu, atau memakai logo dan foto produk bermerek kecuali topiknya merek itu dan user memintanya.
- Menyajikan pendapat sebagai fakta: tulis kriterianya ("menurut kadar gula per 100 g", bersumber) atau tandai "pendapat".
