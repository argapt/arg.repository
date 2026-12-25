# Mural grafiti

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 52. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-piksel.html` ditambah contoh terdekat `assets/contoh/chalkboard-style.html`.

Mural yang sedang disemprot di dinding bata: tangan bersarung memegang kaleng menggambar garis luar berkabut, mengisi huruf graffiti gemuk
bergaris tebal, dan cat yang berlebih meleleh menjadi tetesan. Bata dan adukan tetap terlihat menembus cat; warnanya cerah (kuning, toska,
magenta) dengan hitam dan putih untuk garis dan kilap. Tempo energik; kamera menyusuri dinding dari karya ke karya dengan sentakan cepat.

**Cocok untuk**: budaya anak muda, musik dan olahraga jalanan, kota dan kampung, ajakan dan kampanye sosial, promo yang berani.

**Starter dan setelan**
- Rig starter piksel (jam `tl`, `render(t)`, pemutar, MODUL SUARA); lapis piksel dibuang, diganti satu kanvas penuh `W×H`, tanpa WebGL. Dari
  contoh terdekat diambil pola `panggangPapan()` (jadi dinding bata), `jalur()` + `titik()` untuk posisi semprotan, `sapu()` sebagai topeng
  isian (bukan penghapus), dan `tangan(t)` dengan kaleng semprot alih-alih kapur.
- **9:16**: dinding penuh layar; tiap karya di x 70–930, y 200–1150; takarir y 1250–1480; tangan dan kaleng masuk dari kanan bawah.
  16:9: karya selebar ±1400 px, kamera menyusuri dinding mendatar.
- **Huruf**: judul **Sedgwick Ave Display** 140–220 px (isi warna + garis hitam 10 px + kilap putih + bayangan 3D); takarir
  **Permanent Marker** 60–64 px putih bergaris hitam 8 px.
- **Palet wajib**: bata `#A0492F`, bata gelap `#7A3524`, adukan `#CFC4B2`, hitam cat `#121212`, putih `#F6F4EE`, kuning `#FFC93C`,
  toska `#1FB5A8`, magenta `#E6378B`.

**Resep teknis**
- Dinding dipanggang sekali: bata 64 × 22 px berselang, warna per bata dari `hash`, adukan 4 px, bercak noise, dan kanvas "bayang adukan"
  terpisah yang ditimpa `multiply` di atas cat supaya cat masuk ke celah bata.
- Semprotan: tiap 3 px di sepanjang `jalur()` ditempel sprite radial lembut 64 px (dipanggang sekali) alfa .18 + 20 titik kabut berbenih
  dalam radius 1,8×. Garis yang selesai dipanggang ke sprite unsurnya; per frame hanya ujung yang sedang disemprot yang dihitung.
- Isian huruf: huruf penuh dipanggang ke kanvas sendiri, lalu ditampakkan oleh topeng zigzag `sapu()` (`destination-in`) yang tumbuh mengikuti tangan.
- Tetesan: tiap tetes tumbuh ke bawah 40–160 px dalam 0,8–1,6 dtk (ease-out), lebar 4–6 px, ujung bulat sedikit lebih lebar.
- Huruf graffiti: 8 salinan hitam bergeser (2, 2) px sebagai bayangan 3D, lalu isi, garis luar, dan kilap putih pendek di pojok tiap huruf.
  Semprotan dihitung per frame: ±0,15–0,3 dtk/frame.

**Gerak khas**: kaleng dikocok (getar ±6 px 0,3 dtk) lalu menyemprot dengan kabut yang memudar 0,4 dtk; garis luar tergambar dulu, lalu
isian, kilap, dan tetesan yang turun pelan. Kamera menyusuri dinding; pindah karya dengan sentakan 0,3 dtk (3–4 salinan bergeser alfa .25
sebagai blur gerak), atau rol cat putih menutup dinding lalu karya baru disemprot di atasnya.

**Jebakan**
- Cat yang menutup bata penuh terlihat seperti stiker; bayang adukan dan bercak dinding harus menembus cat.
- Menggambar ulang semua titik semprot tiap frame sangat lambat; panggang unsur yang selesai. Huruf graffiti cukup satu kata 4–8 huruf.

**Jangan** menyalin tag, tanda tangan, atau karakter seniman dan kelompok nyata, atau logo merek; jangan menulis kata kasar atau ajakan merusak.
