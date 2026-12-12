# Lukisan tinta

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 53. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-kanvas.html` ditambah contoh terdekat `assets/contoh/cat-air.html`.

Lukisan tinta hitam di kertas beras yang tergambar di depan mata: sapuan kuas meruncing dan pecah kering di ekornya, gunung berlapis tinta
encer yang memudar ke kabut, daun bambu ditoreh satu gerakan, dan ruang kosong yang luas. Satu-satunya warna adalah **cap merah** penutup
tiap gagasan. Tempo pelan, kabut hanyut terus, adegan berganti lewat tetes tinta yang melebar. Beda dari Cat air (19): monokrom, sapuan kaligrafis.

**Cocok untuk**: filosofi dan kebiasaan baik, sejarah Asia, alam dan musim, kutipan dan renungan, teh, kopi, dan kerajinan.

**Starter dan setelan**
- Starter kanvas `POST.mode=1` (shader kertas), `POST.cahaya=false`, `POST.luber` .7, `POST.gelapTepi` 5, `POST.granul` .35. Dari contoh
  terdekat diambil `paint()` (warna dasar = nada tinta), `limb()`, `sp()`, `lapis()`, dan `kertas()`. Tiap frame `mulai('#fff')`, dan paling
  akhir (sesudah semua sapuan) satu persegi `multiply` warna kertas beras.
- **9:16**: komposisi tegak seperti gulungan: gunung y 300–1000, sungai atau bambu menembus tengah, ruang kosong ≥ 40 %; kamera turun pelan
  (y kunci 760 → 980, z 1 → 1,05). Judul di kolom kanan x 760–930; takarir y 1260–1480 di kolom x 70–930.
- **Huruf**: judul **Nanum Brush Script** 160–200 px digambar di BENDA (ikut luber tinta; huruf Latinnya berupa sapuan kuas); takarir
  HTML **Zen Old Mincho** 700 64 px tinta pekat tanpa bayangan, kata kunci merah cap.
- **Palet wajib**: kertas beras `#F1ECDF`, tinta pekat `#161514`, tinta sedang `#4A4844`, tinta encer `#8C8A83`, tinta kabut `#C9C6BC`,
  cap merah `#B8312F`, kertas tua `#D9C7A0` (noda tepi saja).

**Resep teknis**
- Sapuan = tulang `[x,y]` 6–14 titik + jari-jari tekanan (mulai .3, puncak 1, ekor .15) → `limb()` → `paint()`; sapuan tumbuh dengan
  memotong tulang sampai panjang `u·L`, 0,3–0,8 dtk per sapuan.
- Kuas kering: di 30 % ekor sapuan, titik yang relief `kertas()`-nya di bawah .38 dicat putih (pola topeng yang dipanggang sekali
  dari relief itu, diklip ke `limb()` ekor; bukan `destination-out`, yang melubangi BENDA), jadi ekor pecah mengikuti tekstur kertas.
- Gunung = 3–4 lapis `sp()` bergradien tegak tinta → transparan ke bawah, makin jauh makin encer (`lapis()` f .3–.8); kabut = pita putih
  alfa .5–.8 yang bergeser di antara lapisan. Daun bambu = sapuan dua titik bertekanan; batang = ruas sapuan dengan sela putih di tiap buku.
- Cap merah: persegi 120–160 px `#B8312F` bertepi gerigi `lumpy()`, satu kata pendek atau inisial ditulis putih (jadi warna kertas), sedikit miring.
- Shader bawaan sudah menggoyang tepi 8 fps; satu pass layar penuh ±0,15–0,3 dtk/frame.

**Gerak khas**: sapuan tumbuh mengikuti arah kuas sementara ikan atau burung tinta bergerak kecil di ruang kosong; kabut hanyut, daun bambu
bergoyang, riak air melebar. Cap merah ditekan (skala 1,15 → 1 dalam 0,15 dtk). Pindah adegan: tetes tinta jatuh lalu melebar (radius
ease-out 0,6 dtk) menutupi layar, kemudian memudar ke kertas kosong.

**Jebakan**
- Tinta yang semuanya pekat menghilangkan kedalaman; minimal tiga nada dan banyak ruang kosong.
- `POST.granul` tinggi membuat tinta berbintik seperti cat air; sapuan yang muncul utuh sekaligus terasa seperti tempelan.

**Jangan** menulis aksara Tionghoa atau Jepang tiruan sebagai hiasan, memakai warna selain merah cap, atau menyalin lukisan maestro tertentu.
