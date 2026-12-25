# Diagram jaringan

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 86. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-kanvas.html` ditambah contoh terdekat `assets/contoh/neon-gelap.html`.

Peta hubungan di ruang ungu-hitam yang hangat: simpul bulat gelap bertepi krem berisi ikon garis (orang, rumah, toko, server), tersambung garis lengkung tipis. Garis tumbuh dari simpul ke simpul, lalu denyut cahaya amber mengalir di dalamnya dan meninggalkan ekor berkilau; saat sebuah simpul menerima aliran, cincinnya mengembang dan simpul berikutnya ikut menyala berantai. Aliran koral menandai masalah (hoaks, gangguan, kebocoran). Kamera menyorot satu klaster lalu meluncur ke klaster lain dan akhirnya mundur memperlihatkan seluruh jaringan. Takarir kata demi kata; pindah adegan dengan simpul yang berpindah tata letak, bukan potongan.

**Cocok untuk**: cara kerja internet dan pembayaran, penyebaran informasi atau penyakit, rantai pasok, struktur organisasi, hubungan antartokoh.

**Starter dan setelan**
- `starter-explainer-kanvas`: BENDA (`g`) + CAHAYA (`gc`) dengan `mulai()`, `gelap()`/`terang()`, `glow()`, `sprite()`, `kamera()` + `SHOTS`, `lapis()`, `keLayar()`, dan `TAKARIR`. Dari `neon-gelap.html` diambil dua kanvas yang saling menutup dan goresan berlapis `strokeArc()` untuk garis yang menyala. Render `POST.mode=0` (tanpa WebGL), `bloom:.9`, `butir:.05`, `vig:.5`.
- **9:16**: pusat simpul di x 110–910, y 260–1180 (r 34–70), label 38 px di sisi luar simpul dan tetap di x 70–930; pil (72, 150); takarir 76 px y 1250–1480. 16:9: graf di x 200–1720, y 140–760, takarir y 800. Kamera z 1 → 1,6 saat menyorot klaster.
- **Huruf**: Space Grotesk 700 (label simpul, takarir), IBM Plex Mono 600 (angka, pil, penghitung).
- **Palet wajib**: latar #0D0B13 → #191321, isi simpul #1E1828, garis diam #5B5266, krem #F3E9D8, amber #FFB341, koral #FF6A55, ungu redup #8A7FA0.

**Resep teknis**
- Tata letak ditulis per adegan, atau gaya pegas dijalankan sekali saat dimuat (300 iterasi, posisi awal dari `hash`) lalu dibekukan; antar adegan posisi simpul di-lerp 0,6 dtk dengan `ease`.
- Garis = kurva kuadrat, titik kendali digeser 12 % panjang tegak lurus; tumbuh dengan `setLineDash([L·u, L])`. Garis diam 2 px di BENDA, garis aktif di CAHAYA dengan tiga goresan (10/5/2 px, α .1/.35/.9) seperti `strokeArc()`.
- Aliran: tiap garis aktif punya 2–4 partikel `u=(t·v/L+fase)%1` (fase dari `hash` nomor garis, tidak acak per frame); partikel = sprite `glow()` + ekor 5 titik meluruh, digambar di CAHAYA supaya ikut bloom.
- Simpul menutup garis di belakangnya: `gelap()` → isi lingkaran #1E1828 → `terang()`, lalu tepi krem 3 px dan ikon garis 4 px di BENDA.
- Rambatan berantai: waktu nyala simpul = t0 + jarak lompatan (BFS dari simpul sumber, dihitung sekali) × 0,35 dtk; penghitung "terjangkau" naik mengikuti jumlah simpul yang menyala.
- Paralaks dua lapis: bintik debu latar `lapis(g,.4)` dan graf `lapis(g,1)`. ≤ 40 simpul dan ≤ 70 garis, jadi ringan.

**Gerak khas**
- Simpul pertama pop (`ob()` 0,35 dtk), garis tumbuh, simpul berikutnya pop di ujungnya.
- Denyut amber mengalir; simpul penerima: cincin 1 → 1,8 kali jari-jari, α 1 → 0, 0,6 dtk.
- Rambatan berantai yang menyapu seluruh graf, lalu satu garis putus (koral, bergetar) dan aliran membelok lewat jalur lain.
- Kamera meluncur antar klaster dan mundur lebar di akhir.

**Jebakan**
- Terlalu banyak garis menjadi kusut; pecah jadi beberapa adegan atau kelompokkan simpul jadi satu simpul klaster.
- Lupa `gelap()` membuat garis menyala tembus menembus simpul.
- Label di sisi dalam graf saling tumpuk; letakkan di arah menjauhi pusat graf dengan geser per simpul (`[teks, dx, dy, rata]`) yang dicek di frame supaya tidak menimpa simpul tetangga.

**Jangan**
- Memakai sian dan biru neon (milik Neon gelap), latar terang, atau logo jejaring sosial dan aplikasi sebagai simpul.
- Menampilkan nama atau akun orang sungguhan sebagai simpul tanpa izin; angka jaringan bersumber atau ditandai "data contoh".
