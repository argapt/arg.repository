# Gambar krayon

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 45. Gaya resep: belum ada contoh lengkap, jadi titik awalnya salinan `assets/contoh/chalkboard-style.html` (sudah berupa rig piksel satu kanvas penuh) dengan papan dan tangannya dibuang.

Gambar anak-anak dengan krayon lilin di kertas gambar putih bertekstur. Garisnya tebal, goyah, dan melewati sudut, dan isi warnanya digores zigzag yang keluar garis. Warnanya menyala (merah, kuning, biru, hijau, ungu, oranye), dan kertas putih tembus di lembah kertas karena lilin tidak masuk. Ada matahari bersinar di pojok, rumah segitiga-persegi, dan orang berbadan sederhana. Gambar yang sudah jadi terus bergetar 6 fps, tokoh bergerak seperti potongan kertas, dan halaman baru digeser masuk dari kanan.

**Cocok untuk**: konten anak dan parenting, kenangan masa kecil, cerita lugu, fakta sederhana, iklan keluarga.

**Starter dan setelan**
- Salin `chalkboard-style.html` utuh (jam `tl`, `render(t)`, pemutar, MODUL SUARA, FOOTAGE, `garisP` dengan goyah ±4 px, `lingkaranP` `putar` 1,15, `arsirP` jarak 16 gelombang 5, `sambung`, `ubahP`, `kapur()`, `tulis()`), lalu timpa `panggangPapan()` jadi kertas, `panggangButir()` jadi gigi kertas yang lebih kasar, serta `gambar()`, `tangan()`, dan `render()`. Papan, kayu, rak, tangan, dan penghapus dibuang.
- Render kanvas 2D tanpa WebGL. Lapis krayon ditempel dengan alfa .9 (bukan .72 seperti kapur).
- **9:16**: kertas penuh dengan tepi sobek di atas (bekas buku gambar); matahari di (830, 260); garis tanah hijau y 1320; tokoh di x 200–880 berkaki di y 1300; tulisan di x 70–660, y 180–420 (kiri matahari), 64–80 px.
- **Huruf**: judul **Cabin Sketch** 700, 100 px; tulisan **Gaegu** 700, 58–64 px (9:16: 64–80 px).
- **Palet wajib**: merah `#E8392F`, oranye `#F58A1F`, kuning `#FFD21F`, hijau `#3BAA3F`, biru `#2F6FD6`, ungu `#8A4FC9`, cokelat `#8B5A2B`, hitam `#2A2A2A`, kertas `#FFFDF7` + derau dan serat.

**Resep teknis**
- Goresan krayon digambar tiga kali dengan geser ±1,5 px (lebar 10/8/6, alfa .5/.6/.8), lalu dilubangi `GR` dengan `destination-out`. Topengnya berisi bercak gigi kertas besar + butir, jadi putih kertas tampak di sela lilin.
- Isi warna: `arsirP` dengan sudut acak berbenih −.4…−.9 rad per bentuk; ujung tiap baris keluar garis 6–14 px. Bawaan Chalkboard mengangkat kapur di tiap baris (`if(o.length)rr2[0][2]=1`); untuk zigzag, angkat hanya bila awal baris berjarak > 2,6 × `jarak` dari ujung baris sebelumnya. Dua warna boleh bertumpuk (`multiply` α .85), paling banyak dua lapis.
- Unsur khas anak: matahari = lingkaran kuning yang diwarnai dengan sinar garis jari-jari, awan = lingkaran biru bertumpuk, rumah = persegi + segitiga atap + jendela bersilang, rumput = deret "v", garis putus (garis pandang, tali layangan) = potongan `garisP` ±24 px dengan celah ≥ 22 px lewat `sambung()` (celah lebih rapat tertutup ujung bulat lebar 10).
- Getar gambar jadi: tiga varian jalur (benih berbeda, geser ≤ 2 px) dipanggang ke tiga lapis, lalu bergilir `Math.floor(t*6)%3`. Murah, karena tiap frame hanya menempel satu lapis.
- Tulisan: `tulis()` 10–12 huruf/dtk; warna per kata lewat span `[['Aku ',biru],['suka ',hijau]]`. Garis dasar per huruf: di `teksKapur` pecah span jadi huruf, lalu geser `fillText` tiap huruf `Math.sin(i*2.3)*6` px (+ ±1 px per varian getar).
- Ujung batang krayon polos (pembungkus kertas warna senada tanpa tulisan) boleh tampak di titik progres sebagai pengganti tangan.

**Gerak khas**
- Gambar tergambar cepat, lalu hidup bergetar 6 fps.
- Tokoh bergerak sebagai potongan kertas dengan ayunan pose ke pose.
- Matahari berputar pelan dan awan bergeser.
- Halaman baru masuk dari kanan 0,4 dtk; kamera dorong 1 → 1,04.

**Jebakan**
- Butir terlalu halus membuatnya mirip kapur atau spidol; gigi kertas harus kasar.
- Isi yang rapi di dalam garis terasa seperti gambar orang dewasa.
- Varian getar yang terlalu berbeda membuat gambar melompat.
- Tumpukan multiply lebih dari dua lapis berubah menjadi lumpur gelap.

**Jangan**
- Menampilkan merek krayon atau pembungkus bertulisan.
- Menulis huruf terbalik yang menyulitkan baca.
- Memakai garis lurus sempurna atau gradasi.
