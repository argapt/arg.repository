# Mikroskopis 3D

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 69. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/3d-explainer.html`.

Render mikroskop 3D: sel, bakteri, virus, dan molekul melayang lambat di cairan toska gelap. Bendanya setengah tembus sehingga tepinya menyala oleh cahaya dari belakang dan inti di dalamnya terlihat samar; hanya satu bidang yang tajam, sisanya buram kedalaman, dan partikel kecil yang dekat lensa menjadi bokeh. Semua bergerak seperti di cairan kental, kecuali satu aksi singkat di tiap adegan (menempel, mengunci, membelah). Adegan pindah dengan rack focus atau kamera menembus membran; label skala mono ("× 40.000", "100 nm") di pojok. Beda dari Neon gelap: benda 3D tembus cahaya, tanpa garis neon dan busur listrik.

**Cocok untuk**: tubuh dan kesehatan (imun, darah, virus), biologi sekolah, cara kerja obat atau vaksin secara umum, kebersihan dan kuman, bahan aktif produk (ilustrasi).

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh terdekat: pass blur kedalaman (`DepthTexture` + 24 sampel, `POST.dofKuat`, `POST.dofR`, `POST.fokus`), pola tepi Fresnel lewat `onBeforeCompile` (uniform `RIM`), `batang()` untuk ikatan molekul, `potongTakarir()` untuk takarir.
- Render: ACES .95, tanpa bayangan; cahaya utama `#FFE2C4` dari belakang + hemisfer `#e8efe9/#0B3A44` .75 sebagai isi (isi toska membuat jingga jadi hijau zaitun); `POST={dofKuat:.55,dofR:24,grain:.03,vig:.55}`. Pass blur 24 sampel adalah bagian terberat (±.1 dtk/frame).
- **9:16**: fov 42, jarak ke subjek 4–6, elevasi 0–10° (hampir sejajar); subjek tajam di y 550–1150, bokeh mengisi atas dan bawah; label skala di (70, 150); takarir y 1250–1480. 16:9: fov 34, jarak 5–7.
- **Huruf**: Albert Sans 800 (takarir 70 px, kata kunci `#F4A24C`), Fragment Mono 400 (label skala dan nama bagian, 34 px).
- **Palet wajib**: cairan `#04161C` → `#0B3A44`, cahaya tembus `#FFE2C4`, sel `#F08AA0`, virus `#F4A24C`, bakteri `#B5E061`, molekul `#DDEBFF`, partikel `#7ED3C9`.

**Resep teknis**
- Bahan tembus: `MeshStandardMaterial` transparan + `onBeforeCompile` (pola `RIM` contoh): `f=pow(1.-abs(dot(n,v)),2.2)`, warna `+= cahaya·f·1.6`, alfa `mix(.35,.95,f)` → tengah samar, tepi menyala (kulit virus .6 supaya warnanya tetap terbaca). Inti dan organel = bola opak lebih gelap di dalamnya.
- Urutan gambar: isi digambar dulu (`renderOrder` 1), lalu membran dengan `depthWrite:true` (`renderOrder` 2), supaya isi tetap terlihat dan blur kedalaman membaca jarak membran, bukan latar.
- Sel = `IcosahedronGeometry(1,5)` digeser jumlah sinus halus, membran berdenyut `1+.02·sin(t·1.3+i)`. Virus = bola det 3 + paku: satu `InstancedMesh` (tabung pendek + bola ujung) diarahkan ke 42 atau 162 verteks `IcosahedronGeometry` det 1/2.
- Molekul = bola `InstancedMesh` (warna per atom lewat `setColorAt`) + `batang()` untuk ikatan; seluruh grup berputar pelan.
- Cairan = bola `BackSide` gradasi radial (terang di belakang subjek; `ShaderMaterial` menulis warna layar langsung, jadi tulis nilai `#04161C` → `#0B3A44`, bukan nilai linear) + pola kaustik jumlah sinus yang bergeser; partikel = `Points` 1.500 bergerak Brown deterministik `p0 + Σ a·sin(f·t+φ)`, ukuran dunia (`gl_PointSize` dibagi −z) supaya yang dekat menjadi bokeh besar.
- Rack focus: `POST.fokus` di-lerp ke jarak benda berikutnya dalam 0,6 dtk.

**Gerak khas**
- Semua benda bergoyang dengan periode 3–6 dtk; aksi singkat 0,3 dtk ease-out (virus menempel, antibodi mengunci, sel membelah).
- Rack focus antarbenda sebagai pengganti potong; kamera melayang 0,2 unit/dtk.
- Masuk lebih dalam: kamera menembus membran ke dalam sel dan label skala naik (× 4.000 → × 40.000).

**Jebakan**
- Banyak benda transparan bertumpuk salah urut: atur `renderOrder` dari jauh ke dekat.
- Cahaya dari depan + warna jenuh membuat benda seperti mainan plastik; cahaya utama selalu di belakang.

**Jangan**
- Menulis klaim medis, nama obat bermerek, atau dosis; angka dan bentuk mikro diberi pil "ilustrasi".
- Menampilkan luka atau darah nyata, atau memakai garis neon (itu Neon gelap).
