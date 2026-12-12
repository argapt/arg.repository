# Anti-PPT — hukum merancang adegan

Inilah alasan utama skill ini dibuat: hasil yang "secara teknis sudah benar" tetap dianggap gagal
kalau rasanya seperti presentasi PowerPoint.

## Mengapa model selalu terseret ke pola slide

Model terlatih untuk menata INFORMASI: judul → penjelasan → bukti pendukung. Susunan itu cocok untuk
dokumen, tapi mematikan untuk motion graphic. Video promosi tidak sedang menjelaskan — ia
**menegaskan**, satu pukulan di setiap shot, lalu membiarkan gerak + musik yang mengangkut emosinya.
Kalau sebuah adegan terasa "kurang informasi", justru itu pertanda adegannya sudah tepat.

## Tabel pelanggaran → perbaikan

| Pelanggaran | Perbaikan |
|---|---|
| Kicker "02 — FITUR" + judul 2 baris + body copy 2 baris + 4 chip badge, tata letak kolom kiri-kanan | Satu kalimat ≤ 5 kata di tengah-atas + satu objek produk yang naik ke tengah |
| Tiga baris teks besar berisi tiga klaim "TANPA …" | Headline 2 kata + satu cara dari menu fitur (`opener-konsep.md`): satu fitur didemokan, kata bergantian, objek berubah wujud, kartu dikocok, grid tile… — dipilih per proyek |
| Opener produk B memakai kulit opener produk A (palet, glow, nebula, font yang sama) karena diambil dari starter/proyek lama | Gaya diturunkan dari brand B melalui style brief: palet dari logo/ikon B, font berkarakter lain, bahasa latar lain, tanda tangan gerak lain (SKILL.md Hukum #3) |
| Semua judul KAPITAL SEMUA, font lebar bobot 800, selalu di tengah, masuk dengan stagger huruf yang sama — terasa kaku | Sentence case bobot 500, penekanan pada kata kunci (sorotan kata opsional — bisa juga kata demi kata, ukuran, jeda, objek di samping kata), tanpa titik otomatis (tanda baca hanya bila mengubah makna), ukuran/arah/posisi bergantian (techniques.md §1) |
| Setiap judul/klaim ditutup titik, termasuk frasa dua kata — terasa kaku dan seperti templat | Bawaannya tanpa titik; `?` untuk pertanyaan sungguhan, titik hanya untuk gaya dua kalimat pendek yang disengaja dan konsisten (techniques.md §1 aturan 5) |
| Hamparan 96 batang cahaya putih ber-bloom di belakang judul — latar ramai, teks tidak kontras | Area gelap di bawah teks, partikel berwarna sisi gelap palet dan redup, ≤ 40 elemen terang, bloom hanya pada objek (techniques.md §1b) |
| Semua opener gelap dengan nebula/partikel, latar tidak pernah dipikirkan per segmen | Latar dari tema (gradien terang, warna lembut, blok warna, kertas, foto, atau gelap); pergantiannya ditetapkan per segmen di style brief dan terjadi di balik cut/wipe (techniques.md §7b) |
| Setiap opener memberi sorotan (garis bawah/pill) di setiap kalimat, atau memakai pill + bintang yang sama persis dengan proyek lain | Sorotan kata opsional dan ditetapkan di style brief; bila dipakai, satu bentuk per video yang dipilih khusus untuk proyek itu, tidak di setiap kalimat, ornamen hanya dari bentuk brand (techniques.md §1) |
| Opener app/SaaS hanya memperlihatkan screenshot diam yang di-zoom atau digeser | UI dirakit ulang dari komponen produk, dipakai (kursor, jari, atau UI yang bereaksi sendiri), data terisi, transisi dibawa oleh UI (`opener-konsep.md` bagian animasi UI) |
| Video ditempel layar penuh dengan `autoplay loop`, berjalan dengan jamnya sendiri, dan animasi lain berhenti selama klip diputar | Klip dipasang lewat `clip()` sebagai layer footage yang terikat timeline, dibungkus wadah/perangkat/bingkai yang ikut dianimasikan, teks dan anotasi tetap hidup di atasnya (techniques.md §9b) |
| Dua opener untuk produk berbeda sama-sama berlatar batang/potongan cahaya melesat menyamping ("lane" / "range") — buah aturan "objek melintas setiap detik" | Gerak latar dipilih dari menu techniques.md §7c (gradien berpindah, blob, grain hidup, sapuan cahaya, bentuk berputar, partikel naik, grid bernapas…) dan berbeda dari proyek sebelumnya; aliran horizontal hanya untuk tema kecepatan/aliran |
| Transisi: balok/persegi warna datar raksasa menyapu miring di setiap cut ("kotak persegi aneh"), atau garis tipis yang menyapu | Menu transisi techniques.md §4c: push-through 3D, kartu berputar dari kedalaman, objek bervolume melintasi lensa, mask berbentuk brand, sapuan cahaya; minimal dua jenis, satu di antaranya berkedalaman, wipe ≤ 2 |
| Latar flat satu warna (gelap atau terang) dari awal sampai akhir | Permukaan latar ≥ 2 lapis dari menu §7d: glow horizon, duotone diagonal, mesh blob, spotlight + tint, langit berlapis, tekstur — warnanya dari palet |
| Latar diam, atau warna latar tak pernah berganti walau segmen/energinya berubah | Latar selalu bergerak (§7c); warna latar boleh berganti kapan saja diperlukan asalkan pemicunya terlihat: benda menutup lensa, aksi UI, push ke bidang warna, bidang menyapu, cut di ketukan (techniques.md §7b) |
| Menyalin palet, font, dan tata letak video referensi yang diberikan user | Ambil ritme dan energinya saja; kulitnya lahir dari tema produk — sampaikan itu ke user dalam satu kalimat |
| Menampilkan `com.example.app` (nama package) di adegan CTA | Buang. User tidak peduli; kalau memang perlu, cukup satu baris hasil pencarian store |
| Teks in/out dengan kamera diam | Ukuran shot berganti ke elemen yang sedang bercerita (techniques.md §3b) + koreografi elemen yang beririsan (§4b); napas kamera sebagai lapisan dasar; push-through hanya bila ada alasannya, sekitar 1 kali per video |
| "Zoom in-out" diterjemahkan sebagai napas kamera beberapa persen — tidak kelihatan, video tetap terasa diam | Pergantian ukuran shot yang tegas: kamera mendekati elemen (medium close-up / close-up) lalu mundur ke wide ketika komposisi butuh seluruh frame; label di lapisan layar agar tidak terpotong (techniques.md §3b) |
| Glow tebal 4 lapis di semua judul | Judul putih bersih + drop shadow tipis; glow disimpan untuk OBJEK (objek produk, ornamen) |
| Latar warp dengan 520 garis putih panjang | 300 partikel pendek berwarna gelap senada — latar tidak boleh menyaingi subjek |
| Latar biru merata (flat) | Gradasi vertikal yang tegas: hampir hitam di atas, menyala di horizon bawah |
| Elemen UI (badge status) muncul lebih dulu daripada kalimat utamanya | Urutan perhatian: kalimat → objek utama → detail pendukung |
| Zoom push-through dipakai di SEMUA transisi | Koleksi gerakan: spin, yaw 3D, roll, elemen terbang melintasi lensa; zoom hanya bila ada motivasinya (misalnya menyelam ke layar mockup). "Satu jenis transisi di semua cut" = templat transisi PPT, hanya versi mahalnya |
| Whip-pan berupa translasi — tepi panggung tersingkap menjadi celah hitam | Terbaca "pindah halaman". Jangan pernah menggeser dunia sampai tepinya kelihatan |
| Spin/yaw/roll mengagetkan (zoom+putar mendadak dengan blur di setiap cut) | Itu bahasa PRESET editor video, bukan motion design. Ganti dengan: kamera bernapas + koreografi elemen yang beririsan + object wipe |
| Demo UI terasa kaku: UI memenuhi frame, kamera diam, hanya kursor yang bergerak, klik terlalu kecil untuk terbaca | Kamera mengikuti interaksi bila diperlukan: dekati area yang akan diklik (scale 1,4–2,2, 0,6–0,9 dtk ease in-out), klik terbaca, lalu mundur/geser ke hasilnya; tidak di setiap klik (techniques.md §8) |
| Opener produk yang berbeda-beda keluar dengan kerangka sama: teks zoom lalu keluar ke kiri, tiga tile fitur, kotak input diketik, hook → fitur → fitur → janji → logo → CTA — terkesan templat walau warnanya baru | Tiga kandidat konsep dari `opener-konsep.md`, satu dipilih berdasarkan sifat produk; sidik jari struktur berbeda dari opener sebelumnya; komponen kanonik paling banyak dua dan hanya bila dituntut konsep |

## Pola gagal yang sering muncul di explainer

Contoh kasus: explainer sejarah 30 detik, 6 adegan, yang terasa seperti PPT. Isi kodenya:

| Yang dibuat | Mengapa jadi PPT | Seharusnya |
|---|---|---|
| 6 × `<section class="scene">` berisi foto full-bleed, dihidupkan bergantian dengan `autoAlpha` | Ganti section = ganti slide, apa pun transisinya | Satu dunia yang mengalir; adegan berganti karena kamera/dunia bergerak atau whip ke sudut lain |
| Setiap section: eyebrow (kicker) + judul 2 baris + kredit | Tiga lapis teks = tata letak slide | Satu angka/kalimat besar + satu label yang hidup di dalam dunia |
| Gerak hanya Ken Burns foto 1.08 → 1.015 dan scale bump `#world` 1.12 → .96 di setiap cut | Gerak yang sama di semua cut = templat | Parallax, objek melintas, whip, instrumen (peta/profil/speedometer), kamera bernapas yang berbeda tiap momen |
| Light leak di setiap cut | Preset editor video | Simpan untuk satu momen spesial |
| Tidak ada subjek yang bertahan antar adegan | Tak ada yang "dibawa" penonton | Hero hadir > 60 % durasi |

Pelajarannya: hukum naratif saja belum cukup; diperlukan larangan struktural yang bisa diperiksa dari
kode (SKILL.md → "Larangan struktural") dan starter yang memaksa rig yang benar
(`assets/starter-explainer.html`).

## Prinsip yang berlaku di proyek apa pun

1. **Satu shot = satu pernyataan.** Kalimat ≤ 5 kata lebih bertenaga daripada kalimat lengkap. "Dua
   kata. Satu pukulan." menang telak atas "Aplikasi ini bisa melakukan X, Y, dan Z untuk kamu".
2. **Urutan perhatian di setiap adegan:** kalimat lebih dulu, objek utama menyusul, detail paling
   belakang — jangan pernah dibalik.
3. **Teks panjang adalah bug.** Bila sebuah klaim memerlukan > 6 kata, pecah menjadi dua adegan atau
   ubah menjadi visual (ikon, angka, mockup).
4. **Metadata bukan konten.** Nama package, URL panjang, nomor versi, catatan kaki — buang saja.
   Penonton awam tidak membacanya, penonton teknis tidak memerlukannya.
5. **Mockup UI adalah pengecualian teks padat** — layar aplikasi boleh penuh teks kecil karena
   dibaca sebagai GAMBAR, bukan sebagai teks. Justru karena itu mockup harus setia pada aplikasi
   aslinya (font, warna, tata letak).
6. **Gerakan juga merupakan kalimat.** Zoom masuk = penekanan; pan menyusur = pengungkapan bertahap;
   pull-back = penyingkapan; pantulan kecil = jenaka. Pilih gerakan yang sejalan dengan makna
   kalimatnya, jangan asal.
7. **Transisi ala motion designer, bukan preset editor.** Dua kegagalan yang umum: whip translasi
   yang menyingkap tepi ("pindah halaman"); spin/yaw mengagetkan yang terbaca sebagai efek preset
   editor. Yang benar: (a) kamera BERNAPAS — drift zoom pelan terus-menerus, tak pernah menyentak;
   (b) perpindahan dijalankan oleh KOREOGRAFI ELEMEN yang keluar-masuk dengan waktu beririsan;
   (c) OBJECT WIPE — sebuah elemen/ornamen menyapu dekat lensa menutup frame, dan adegan berganti di
   baliknya; (d) zoom cepat hanya bila ADA MOTIVASINYA (menyelam ke layar mockup). Efek kejutan
   apa pun (zoom/putar mendadak + blur di setiap cut) adalah tanda bahaya.
8. **Kamera adalah perekat.** Begitu ada rig kamera yang menggerakkan seluruh dunia, adegan-adegan
   yang terpisah akan terasa seperti satu film. Tanpa itu, sebanyak apa pun polesan per adegan,
   hasilnya tetap deck yang diputar otomatis.
9. **Ritme masuk-keluar yang asimetris.** Masuk pelan dan tegas (0.7–1.3 detik, `power4.out`), keluar
   cepat (0.35–0.55 detik, `power2.in`). Yang simetris terasa mekanis.
10. **Pilih 1–2 momen spesial.** Efek termahal (pan 3D per kata, logo build-on) cukup dipakai sekali
   atau dua kali. Kalau dipakai di mana-mana, ia tak lagi terasa spesial.
11. **Saat ragu, gelapkan latarnya dan perbesar teksnya.** Kontras adalah produksi paling murah yang
    paling sering terlupakan.

## Uji rasa (heuristik cepat)

Ambil screenshot satu frame, lalu tanyakan:

- Bisakah frame ini langsung dijadikan slide korporat tanpa diubah? → gagal, bongkar ulang.
- Apakah mata langsung tahu harus melihat ke mana dalam 0,2 detik? → kalau tidak, kurangi elemen.
- Bila semua teks disembunyikan, apakah latarnya tetap menarik tapi tidak berisik? → keduanya harus ya.
- Adakah sesuatu yang BERGERAK karena kamera, bukan karena elemen menganimasikan dirinya sendiri? →
  harus ya di setiap transisi.
