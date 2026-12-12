# Sebelum–sesudah

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 89. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-panggung.html` ditambah contoh terdekat `assets/contoh/stickman.html`.

Satu adegan ilustrasi datar digambar dua kali dalam dua keadaan dan dibelah pemisah tegak putih berkenop bulat. Sisi kiri adalah "sebelum": abu dingin, kusam, lampu berkedip, debu melayang, tanaman layu. Sisi kanan adalah "sesudah": krem hangat, hijau daun, kuning cerah, cahaya lembut, kilau kecil, tanaman tegak bergoyang. Pemisah menyapu dari kiri ke kanan, menyentak balik, berhenti di tengah, lalu didorong pelan, dan kedua sisi tetap hidup bersamaan sehingga sapuan selalu memperlihatkan gerak. Pil SEBELUM dan SESUDAH di pojok atas, angka perubahan muncul di sisi sesudah, takarir kata demi kata di bawah. Pindah adegan: pemisah menyapu penuh ke kanan, lalu perbandingan berikutnya masuk.

**Cocok untuk**: renovasi dan bersih-bersih, kebiasaan yang mengubah keadaan, hasil jasa atau produk yang bisa dibuktikan, kota dulu dan kini.

**Starter dan setelan**
- `starter-explainer-panggung`: `N`/`G`/`J`, sendi `J()`, jam `tl`, dan MODUL SUARA. Dari `stickman.html` diambil kamar 2D datar yang dibangun dari tata letak `L` per rasio, cahaya `pendar()` (radialGradient), klip `N('clipPath',…)`, takarir `tataTakarir()` + `takarir()`, dan `easeO`/`easeBack`. SVG murni, tanpa WebGL, tanpa filter blur.
- **9:16**: pemisah tegak, subjek berpusat di x 540 dan digambar di x 70–1010; kenop di y 820; pil SEBELUM di (70, 150), SESUDAH rata kanan x 930; angka perubahan x 600–930, y 300; takarir 72 px di y 1250–1480, kata kunci kuning. 16:9: pil (64, 56) dan rata kanan x 1856, kenop y 540, takarir y 860.
- **Huruf**: **Readex Pro** 700 (pil, angka, takarir), **Readex Pro** 500 (keterangan kecil ≥ 34 px).
- **Palet wajib**: sebelum #9AA1AA, sebelum benda #6B717A, sebelum gelap #454A52, sesudah #F3E6D0, hijau #3E9F6C, kuning #F6C445, kenop #1F2430, pemisah #FFFFFF.

**Resep teknis**
- Satu fungsi pembangun yang menerima keadaan ("sebelum" atau "sesudah") membuat grup `#sebelum` dan `#sesudah` dari bentuk yang sama (warna dan properti beda), jadi garis kedua sisi selalu sejajar di pemisah. Grup sesudah diklip `clipPath` `userSpaceOnUse` berisi satu rect `x=P(t)` sampai W, diperbarui tiap frame.
- `P(t)` dari kunci `[detik, x]`, tiap gerak 0,5–0,9 dtk dengan `easeBack` (lewat sedikit lalu kembali); saat "diam", P tetap melayang ±12 px.
- Pemisah = garis putih 6 px + bayangan gelap α .25 di sisinya; kenop r 46 isi #1F2430, tepi putih 5 px, dua chevron putih yang bergeser 4 px ke arah gerak.
- Sisi sebelum: opacity lampu dari `hash` 8 fps (1 ↔ .6), debu 20 titik melayang lambat, tanaman merunduk. Sisi sesudah: `pendar()` hangat di jendela, kilau bintang empat sudut pop bergiliran, tanaman bergoyang `sin`.
- Pil label hanya tampak bila sisinya ≥ 30 % lebar (opacity dari P); angka perubahan naik hitung saat pemisah melewati posisinya.

**Gerak khas**
- Buka: layar penuh "sebelum", lalu pemisah masuk dari kiri dan menyapu sampai 85 % lebar, menyentak balik ke tengah.
- Dorongan pelan bolak-balik ±40 px di tengah sambil detail sisi sesudah bermunculan satu per satu.
- Puncak: sapuan penuh ke kanan 0,6 dtk, "sesudah" memenuhi layar, angka perubahan pop dengan `easeBack`.
- Selalu ada gerak di kedua sisi; kenop berdenyut halus saat pemisah diam.

**Jebakan**
- `clipPath` dengan `objectBoundingBox` mengikuti kotak grup, bukan layar, sehingga belahan meleset; pakai `userSpaceOnUse`.
- Dua keadaan yang dibangun terpisah bergeser beberapa piksel dan "patah" di pemisah.
- Filter SVG (saturasi, blur) di grup layar penuh tiap frame berat; tulis warna kedua keadaan langsung dari palet.

**Jangan**
- Memakai foto orang nyata sebelum-sesudah untuk klaim tubuh, kesehatan, atau penghasilan; adegan tetap ilustrasi.
- Menampilkan angka hasil yang tidak benar atau tidak bersumber; angka rekaan ditandai "ilustrasi".
