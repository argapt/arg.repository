# Balon tiup

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 59. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/3d-mengilap.html`.

Studio pastel terang tempat semua benda dan huruf berupa balon tiup: huruf foil menggembung dengan sambungan di tepinya, balon lateks bulat dan panjang, serta ikon topik
(bintang, hati, awan, benda) yang empuk seperti bantal. Permukaannya mengilap memantulkan kotak cahaya studio, bayangannya lunak di lantai melengkung tanpa sudut, dan
semuanya memantul, melayang, dan bergoyang pelan. Takarir pil putih membulat, dan adegan berganti saat kamera naik mengikuti balon yang terbang. Beda dari 3D mengilap:
suasananya pastel siang yang riang tanpa lantai cermin hitam, dan bendanya lunak, bukan krom.

**Cocok untuk**: ulang tahun dan perayaan, promo dan pengumuman, intro kanal, angka pencapaian, konten anak.

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh diambil `ENV` (PMREM dari shader `STUDIO`), `kotakBulat()`, `cTex()`, dan `mkPts()` untuk kilau partikel; `mirror()` tidak dipakai, jadi hanya satu render per frame (±0,3 dtk/frame).
- ACES, `toneMappingExposure` 1,0–1,05; satu lampu kunci berbayangan 2048 (PCFSoft, radius lebar) + hemisphere putih-lavender.
- 16:9: fov 34 (sama dengan contoh), jarak 8–10, elevasi 6–12°. **9:16**: fov 44, jarak 9–11, elevasi 8–14°; kata judul tiup ≤ 860 px lebar di y 300–700, benda di y 800–1400.
- **Huruf**: **Titan One** (huruf tiup, angka, takarir).
- **Palet wajib**: latar `#F7EEF7`, lantai `#EEDDF0`, lavender `#A98BEF`, biru `#7FC8F8`, persik `#FF9F7A`, mint `#6FD8B4`, foil perak `#DDE3EC`, tali `#8E7AA8`.

**Resep teknis**
- Huruf tiup: tiap huruf digambar putih di kanvas hitam 512² (Titan One ±400 px), diburamkan sekali (`filter='blur(13px)'`, ±3 % sisi) jadi peta tinggi b; `PlaneGeometry(1.9,1.9,170,170)` digeser ke depan sebesar `.36·√((b−.5)/.5)`, kanvas buram yang sama jadi `alphaMap` dengan `alphaTest` .52 (tepi alfa = tepi huruf, tinggi 0 di sana), dan sisi belakang berupa mesh sama dengan `scale.z=-1`. Satu mesh per huruf supaya bisa memantul sendiri; dibuat sekali, bukan per frame.
- Sambungan foil: pita tinggi .08–.12 di tepi huruf digelapkan 15 %, ditambah `bumpMap` derau halus untuk kerut foil; foil memakai `metalness:.85, roughness:.22, envMap:ENV`.
- Ikon empuk (bintang, hati, awan): teknik peta tinggi yang sama, bentuknya digambar di kanvas; `ExtrudeGeometry` ber-bevel tampak bersegi karena normalnya tidak halus.
- Balon lateks: `SphereGeometry` di-scale (1, 1.15, 1) + simpul kerucut kecil, balon panjang dari `LatheGeometry`; `MeshStandardMaterial({roughness:.18, metalness:0, envMap:ENV, envMapIntensity:1.1})`.
- Tali: kurva 24 titik yang ujungnya mengikuti balon, dibangun ulang tiap frame untuk paling banyak 8 tali.
- Lantai melengkung tanpa sudut: `PlaneGeometry` yang verteks belakangnya ditekuk naik jadi dinding, warna lantai, menerima bayangan.

**Gerak khas**
- Jatuh pelan lalu memantul 2–3 kali dengan squash .9/1.08, kemudian melayang naik-turun (amplitudo .05, fase berbeda tiap benda).
- Mengembang dari skala .2 ke 1 dengan lewatan 1,06 dalam .6 dtk sambil berputar sedikit.
- Huruf judul masuk satu per satu dan saling bersenggolan (rotasi z kecil berpegas).
- Pindah adegan: kamera naik mengikuti satu balon yang terbang (0,9 dtk) lalu turun ke set baru, atau embusan angin mendorong semua benda keluar bingkai.

**Jebakan**
- Tanpa `ENV` sorotnya hilang dan balon tampak seperti plastik doff.
- Blur terlalu besar atau ambang di bawah .5 menutup lubang huruf (O, R, E) jadi gumpalan; blur ±3 % sisi kanvas dan ambang .5.
- Pastel di bawah ACES mudah pucat dan `envMapIntensity` > 1,4 membuat putih terbakar; atur lewat lampu.

**Jangan**
- Menyalin balon angka, maskot, atau dekorasi pesta bermerek.
- Latar gelap atau neon (itu wilayah 3D mengilap dan Neon gelap).
