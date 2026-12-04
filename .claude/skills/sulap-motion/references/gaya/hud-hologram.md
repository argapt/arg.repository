# HUD hologram

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 70. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-kanvas.html` ditambah contoh terdekat `assets/contoh/neon-gelap.html`.

Antarmuka hologram biru yang melayang di ruang gelap: panel tipis bersudut potong, cincin putus-putus yang berputar berlawanan, grafik garis yang tergambar, angka yang terus bergulir, garis pindai horizontal, dan pita terang yang menyapu turun. Semua cahaya biru-sian berpendar, dengan satu warna peringatan jingga untuk angka terpenting. Panel tersusun tiga lapis paralaks dan kamera mendorong pelan; adegan pindah dengan panel lama terlipat menjadi garis lalu panel baru terbuka dari garis. Beda dari Neon gelap: tidak ada benda, alam, atau busur listrik, hanya antarmuka data.

**Cocok untuk**: data dan statistik, teknologi, AI, dan keamanan siber, "kenapa angkanya naik?", perbandingan spesifikasi, intro dan teaser.

**Starter dan setelan**
- `starter-explainer-kanvas`, `POST.mode=2` (komposit + bloom, Three.js r128). Dari contoh terdekat: kanvas `BENDA`/`CAHAYA` dengan `mulai()`, `terang()`, `gelap()`, `poly()`, `glow()`, `sprite()`, kamera 2,5D `lapis()`/`keLayar()`, dan `komposit()`.
- Setelan: `POST.wob=0` (tanpa goyang cairan), `POST.ca=.0018` tetap, `POST.bloom=.9`, `POST.butir=.05`, `POST.vig=.5`, latar `#020711`.
- **9:16**: panel utama x 70–930, y 300–900; dua panel kecil berdampingan y 950–1340; cincin di belakang panel utama; takarir y 1380–1500; tidak ada teks di luar x 70–930. 16:9: panel utama 900 px di tengah, dua kolom panel kecil di kiri-kanan.
- **Huruf**: Oxanium 700 (angka besar 120–160 px), Rajdhani 600 (label panel 30–34 px, takarir 62 px kapital, `letter-spacing:.08em`).
- **Palet wajib**: latar `#020711`, kisi lantai `#0A2440`, isi panel `#06213D`, panel `#1E8BFF`, sian `#6FE6FF`, teks `#E8FCFF`, peringatan `#FF9A3C`.

**Resep teknis**
- Panel = `poly()` bersudut potong 18 px: isi `#06213D` alfa .45 di `BENDA`, tepi 2 px + kurung sudut 40 px di `CAHAYA` (`terang()`), judul panel kecil di atasnya.
- Garis pindai: sesudah panel digambar, `gc.globalCompositeOperation='multiply'` dan isi pola garis gelap tiap 4 px (`createPattern` dari kanvas 1 × 4) beralfa .35, lalu kembali `terang()`; pita terang 60 px turun `y=(t·320)%H` dengan `'lighter'`.
- Angka bergulir: tiap digit = kolom 0–9 yang diklip, offset y = pecahan dari nilai yang sedang dihitung (ease, fungsi dari t) sehingga digit menggulir seperti odometer; deret heksa latar berganti tiap `floor(t·12)` dari `hash`, alfa ≤ .35. Pendar angka jingga di `CAHAYA` memakai jingga tua (`#5a1800`); jingga terang yang dijumlah menjadi kuning.
- Grafik garis: `setLineDash([L,L])` + `lineDashOffset=L·(1−u)`; titik ujung = `glow()`; cincin = 3 `arc` putus-putus yang berputar beda arah dan kecepatan.
- Panel terbuka: garis horizontal memanjang 0,15 dtk lalu skala Y 0 → 1 dari garis tengah 0,25 dtk; kedip sinyal `hash(floor(t·24)+id)>.06?1:.35` selama 0,3 dtk.
- Paralaks: kisi lantai perspektif di `lapis(x,.6)`, panel di `lapis(x,1)`, partikel depan di `lapis(x,1.25)`.

**Gerak khas**
- Kamera mendorong z 1 → 1,03 di tiap adegan (lebih jauh dari itu panel tepi keluar zona aman); angka terus bergulir, cincin terus berputar.
- Pita pindai turun tiap ±3 dtk; panel membuka dan melipat sebagai transisi.
- Momen penting: `POST.flash` .3 singkat dan angkanya berganti jingga.

**Jebakan**
- Garis 1 px di `CAHAYA` hilang sesudah bloom: tepi minimal 2 px.
- Mode `multiply` yang lupa dikembalikan ke `terang()` membuat semua cahaya sesudahnya menghitam.
- Teks biru di atas panel biru tidak terbaca: teks utama `#E8FCFF`, biru hanya untuk tepi dan grafik.

**Jangan**
- Meniru HUD dari film, gim, atau produk tertentu (helm, logo, tata letak khasnya).
- Memakai warna selain biru, sian, dan satu jingga, atau menambah tokoh dan ilustrasi benda.
