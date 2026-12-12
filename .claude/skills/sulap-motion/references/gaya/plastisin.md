# Plastisin

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 57. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/mainan-kayu-3d.html`.

Tiruan claymation: tokoh, benda, dan set dibentuk dari plastisin lembek yang permukaannya bergelombang, penuh sidik jari dan bekas alat pahat, berkilau lilin tipis. Set
meja kecil berlatar karton bercat, dua lampu studio hangat, bayangan lunak, blur kedalaman makro. Semua gerak patah-patah 12 fps dengan bentuk yang sedikit "mendidih"
tiap ketukan; takarir pil krem bertepi gelap, dan adegan berganti saat gumpalan plastisin menutup layar lalu dipenyet ke samping. Beda dari Mainan kayu 3D: bahannya
lembek dan tidak rata, bukan kayu halus, dan geraknya stop motion, bukan mulus.

**Cocok untuk**: cerita lucu sehari-hari, "kenapa…?" ringan, konten anak, iklan satu tokoh yang ramah.

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh diambil `kotakBulat()` (sudut r besar), `bayang()`, pola set `ruang()`, `rtFull` + pass blur kedalaman, dan `renderer.toneMapping=THREE.NoToneMapping`. `POST={grain:.012,vig:.22,dofKuat:.45,dofR:20,fokus:6,kabut:.03}`. Ringan, ±0,3 dtk/frame.
- 16:9: fov 38, jarak 5–6 unit, elevasi 12–18°. **9:16**: fov 50, jarak 5,5–6,5, elevasi 22–28°; tokoh di y 650–1350, papan judul plastisin di y 240–520, lebar ≤ 860 px.
- **Huruf**: **Chewy** (judul, angka, takarir), didaftarkan di `FONT`.
- **Palet wajib**: tomat `#E0533D`, mentega `#F2C14E`, biru langit `#4A90C8`, lumut `#6BAA4F`, terong `#8A5BA6`, set krem `#EFE1C6`, karton `#C9A27E`, gelap `#3A2A22`.

**Resep teknis**
- Bentuk lembek: `SphereGeometry` atau `LatheGeometry` yang verteksnya didorong sepanjang normal (dirata-rata per posisi supaya tepi tutup silinder tidak retak) oleh derau sinus halus (amplitudo 2–4 % ukuran), lalu `computeVertexNormals()`; balok dan papan memakai `kotakBulat()` dengan r ≥ 30 % sisi terpendek.
- Sidik jari: satu kanvas bump 512² berisi busur konsentris tipis (1,5 px, alfa .25) di 6–10 titik acak plus goresan alat lurus, dipakai bersama sebagai `bumpMap` (`bumpScale:.02`) di `MeshStandardMaterial({color, roughness:.62, metalness:0})`.
- Waktu stop motion: tokoh, benda, dan kamera membaca `tb=Math.floor(t*12)/12`; takarir dan audio tetap membaca `t`.
- "Mendidih": `onBeforeCompile` menambah `transformed += normal*.006*sin(dot(position,vec3(41.,53.,37.))+uSeed)`, dengan `uSeed` berganti tiap ketukan 12 fps. Murah, tanpa menghitung ulang geometri.
- Tokoh berwajah lengkap: mata bola putih + pupil, alis gilig, hidung bola, dan mulut pengganti (4 bentuk mesh yang ditukar per suku kata, seperti claymation asli).
- Teks: `kanvasTeks()` Chewy berisi warna palet, tepi lebih gelap 8 px, sorot putih alfa .35 di kiri atas tiap huruf, ditempel di papan `kotakBulat()` bertekstur sidik jari yang sama.

**Gerak khas**
- Antisipasi sebelum melompat (`scale.y` .82 → 1.12 → 1) dan napas, semuanya dalam ketukan 12 fps.
- Benda baru lahir dari gumpalan bulat yang dipenyet jadi bentuk akhir dalam 4–6 ketukan.
- Kedip dua ketukan, mulut berganti mengikuti VO, kamera bergeser pelan per ketukan.
- Pindah adegan: gumpalan besar jatuh menutup kamera lalu dipenyet ke samping (0,5 dtk) memperlihatkan set baru.

**Jebakan**
- Roughness < .5 membuat plastisin seperti plastik keras; jaga .55–.7 dan bumpScale cukup besar supaya sidik jari tampak dari jarak sedang.
- Takarir yang ikut dikuantisasi melompat-lompat dan sulit dibaca; hanya dunia yang patah-patah.
- Amplitudo "mendidih" > .01 membuat tepi bergetar seperti glitch.

**Jangan**
- Meniru tokoh atau set claymation terkenal; tokoh, hewan, dan rumahnya orisinal.
- Gerak mulus 30 fps atau motion blur pada tokoh.
