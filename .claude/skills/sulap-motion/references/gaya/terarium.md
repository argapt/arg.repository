# Terarium

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 62. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/low-poly-3d.html`.

Dunia mini di dalam toples kaca di ambang jendela: lapisan kerikil, arang, tanah, dan lumut terlihat dari samping kaca, pakis kecil, sukulen, batu berlumut, kadang rumah
atau tokoh mini berwajah. Kacanya memantulkan cahaya di tepi, berembun bintik, dan tetes airnya meluncur pelan. Cahaya jendela lembap kehijauan dengan sorot hangat, blur
kedalaman makro, spora melayang, tempo tenang. Teks di label kertas krem yang ditempel di toples dan takarir serif miring; adegan berganti saat kamera menembus kaca ke
dalam dunia mini. Beda dari Low-Poly 3D: ruangnya tertutup kaca yang basah dan organik, bukan ruang senja bersegi.

**Cocok untuk**: alam dan ekosistem, siklus air, tanaman dan berkebun, kesehatan mental yang tenang, gaya hidup lambat.

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh diambil `lowpoly()` untuk batu dan kerikil, pass blur kedalaman dengan pita fokus per bidikan (`SHOTS.pita`, fungsi `coc()` di shader), dan `tempel()` untuk label pendek bila perlu.
- ACES, `toneMappingExposure` 1, `POST={mode:0,grain:.015,vig:.35,dof:1,pita:[5.5,6.5],dofKuat:.4,dofR:22}`. Kaca dan embun murah; ±0,35 dtk/frame.
- 16:9: fov 34, jarak 6–7, elevasi 6–12°. **9:16**: fov 40, jarak 6–7,5, elevasi 8–15°; toples tegak selebar 600–800 px di tengah, label toples di y 1150–1400, judul di y 220–480.
- **Huruf**: **Petrona 500 italic** (label dan judul), **Work Sans 500** (takarir).
- **Palet wajib**: lumut `#5E8C4A`, pakis `#8DB86B`, tanah `#4A3426`, kerikil `#B9AE9A`, embun `#CFE5E3`, tutup kayu `#9C7A55`, label `#EFE6D2`, sorot hangat `#F4D9A6`.

**Resep teknis**
- Toples: `LatheGeometry` dinding tebal (profil luar dan dalam), `MeshStandardMaterial({transparent:true, opacity:.18, roughness:.05, depthWrite:false})`, `onBeforeCompile` menaikkan alfa di tepi (`pow(1.-abs(dot(n,v)),3.)`), `renderOrder` sesudah isi; tutup gabus berupa silinder.
- Lapisan tanah: `CylinderGeometry` bertumpuk yang tepi atasnya bergelombang oleh derau, satu warna per lapis; kerikil satu `InstancedMesh` dari `IcosahedronGeometry` + `lowpoly()` (≤ 400).
- Tanaman: daun pakis = `PlaneGeometry` sempit yang ditekuk kuadrat, bertekstur kanvas daun bertulang; sukulen = daun kerucut tersusun melingkar; lumut = bola berderau + `bumpMap` bintik (`InstancedMesh` untuk lumut kecil).
- Embun: kanvas bintik (lingkaran terang bertepi gelap, alfa .5) di lapisan kaca kedua (radius +.002); 3–5 tetes besar berupa bola gepeng kecil yang meluncur di permukaan kaca menurut t, meninggalkan jejak lebih bening.
- Cahaya: satu `DirectionalLight` hangat dari jendela (bayangan 2048) + hemisphere hijau-krem; berkas sinar palsu = sprite aditif miring di belakang toples; spora = `Points` ±150 bergerak sinus.
- Label toples: `kanvasTeks()` Petrona italic di bidang melengkung (potongan `CylinderGeometry` sedikit lebih besar dari kaca) bertepi sobek, ditempel setinggi lapisan tanah supaya tanaman tidak tertutup; pakai `alphaTest` tanpa `transparent` agar tidak salah urut dengan daun.

**Gerak khas**
- Kamera mengorbit pelan (10–15° per adegan) dengan rack focus dari kaca ke tanaman.
- Daun membuka dan menggeliat seperti bernapas; tetes embun meluncur dan sesekali menyatu.
- Tokoh mini berwajah lengkap berjalan pelan atau menyiram tanaman.
- Pindah adegan: kamera menembus kaca (embun membesar lalu kabur) ke dalam dunia mini, atau keluar ke toples berikutnya di rak.

**Jebakan**
- Kaca yang menulis kedalaman menyembunyikan isinya dan merusak blur; `depthWrite:false`, render paling akhir.
- Lebih dari dua lapis kaca transparan membuat urutan gambar kacau dan render lambat.
- Hijau di bawah ACES kusam; beri kejenuhan dasar sedikit lebih tinggi.

**Jangan**
- Lampu neon, RGB, atau latar hitam pekat.
- Toples, label, atau produk tanaman bermerek.
