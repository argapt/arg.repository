# Gim genggam 4 warna

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 79. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-piksel.html` ditambah contoh terdekat `assets/contoh/8-bit-pixel-art.html`.

Gim di layar LCD kecil perangkat genggam lawas: hanya empat tingkat hijau zaitun, piksel besar dengan celah kisi yang terlihat, bayangan piksel tipis
di kaca, dan jejak samar saat benda bergerak. Layar 160 × 144 duduk di badan plastik krem keabuan tanpa tulisan, dikelilingi bezel gelap dan tombol
bulat. Isinya gim petualangan yang sederhana: tokoh kecil berjalan, membuka peti, dan berbicara lewat kotak dialog yang diketik; animasi patah 8 fps.
Pindah adegan dengan layar yang memudar ke hijau paling terang lalu terbentuk lagi.

**Cocok untuk**: fakta dan angka yang "dikumpulkan", nostalgia masa kecil, langkah-langkah sebagai "level", konten anak, intro kanal gim.

**Starter dan setelan**
- `starter-explainer-piksel`, `LW=160, LH=144`, `PAL` 4 warna, `POST={cahaya:0,scan:0,vig:.2}`; `#dunia` dan `#hud` ditaruh di persegi LCD. Dari
  contoh terdekat: `kotak()`, `dialog()`, `bungkus()` (`KETIK`), `banner()`, `plusSatu()`, tabel `AKSI` + `BUNYI`, `teks35()`. ±0,05 dtk/frame.
- **9:16**: layar skala 5 = 800 × 720 di (140, 300), badan y 180–1800, tombol y 1150–1500, teks 2 piksel dari tepi (16:9: skala 6 di (480, 108)).
- **Huruf**: tanpa font Google (di 160 × 144 font web koyak, lihat catatan font di starter): semua teks `teks35`, dialog dan judul skala 2 (60 px di
  16:9, 50 px di 9:16), HUD skala 2 di baris atas.
- **Palet wajib**: layar hanya `#1F2A14` `#4E5E2A` `#8E9C48` `#C7CF8F`; badan `#C9C4B5`, bezel `#4B4F5C`, tombol `#7A2E4E`.

**Resep teknis**
- Kisi LCD: lapis CSS di atas layar, `repeating-linear-gradient` mendatar dan tegak, celah 1 px α .18 tiap satu piksel dunia.
- Bayangan piksel: salinan kanvas yang sama digeser 3 px kanan-bawah, `opacity:.2` + `mix-blend-mode:multiply` di atasnya (di bawah kanvas buram tidak tampak).
- Jejak gerak: sprite yang berpindah digambar juga di posisi `t − .07` dengan indeks satu tingkat lebih terang, lalu sprite aslinya.
- Gerak 8 fps: `f12(t,8)` untuk animasi sprite; kamera bergeser per piksel dunia dan per petak 16 px saat pindah layar.
- Efek kena/hadiah: `setPal()` membalik urutan empat warna selama 2 frame; layar menyala = palet naik dari terang ke normal 0,4 dtk.
- Badan perangkat digambar sekali (kanvas 2D atau CSS): sudut membulat, kisi speaker titik, tombol bulat dengan bayangan lembut.

**Gerak khas**
- Tokoh berjalan 2 frame, lompat 3 frame; peti terbuka dan "+1" naik sambil angka HUD bertambah.
- Kotak dialog membuka dari garis tipis, huruf diketik dengan bunyi ketik; tombol perangkat ikut tertekan saat tokoh beraksi.
- Gulir layar per petak saat tokoh keluar tepi, dengan jeda 0,25 dtk seperti gim lama.

**Jebakan**
- Skala layar yang tidak bulat (mis. 5,4) membuat piksel tidak rata: pakai skala bulat dan biarkan badan perangkat mengisi sisanya.
- Warna kelima di dalam layar (putih, hitam murni) langsung merusak kesannya: semua efek lewat empat indeks.
- Dialog lebih dari ±18 huruf per baris di skala 2 tidak muat: pecah kalimat lewat `bungkus()` ke halaman berikutnya.

**Jangan**
- Meniru bentuk konsol bermerek (susunan tombol, tulisan, atau logo di bezel) atau tokoh dan peta gim yang dikenal.
- Memakai bloom, garis pindai, atau gradien di dalam layar.
