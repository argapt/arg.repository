# Peta relief merah

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 67. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-3d.html` ditambah contoh terdekat `assets/contoh/diorama-3d.html`.

Maket ruang komando: daratan arang matte yang gunung dan lembahnya hanya terbaca lewat satu cahaya dingin yang menyapu rendah, laut hitam rata, dan kisi koordinat tipis yang mengikuti kontur. Wilayah yang dibahas menyala merah dari dalam seperti cairan panas di bawah kaca, menjalar dari satu titik sampai garis batasnya; titik kota berdenyut dan rute tumbuh sebagai garis merah. Kamera miring, dolly dan orbit pelan, lalu terbang rendah ke wilayah berikutnya sementara nyala lama meredup. Beda dari Diorama 3D: tanpa senja, tanpa faset, tanpa warna per ketinggian; monokrom gelap dengan satu warna merah.

**Cocok untuk**: sejarah wilayah dan perang, penyebaran (wabah, bahasa, kerajaan, perdagangan), data per provinsi atau negara, bencana yang meluas, geopolitik.

**Starter dan setelan**
- `starter-explainer-3d`. Dari contoh terdekat: cache bahan `M()` (di sini `flatShading:false`), `glowTex`/`glowMat` untuk denyut kota, jalur kamera `mkPath` (atau `jalur()` starter), dan pola bidang tanah bersegmen yang tingginya dari fungsi.
- Render: ACES 1,35, multisampel, `PCFSoftShadowMap` 2048, satu `DirectionalLight('#cfd8ff',3.4)` 12–20° di atas cakrawala dan menyamping, hemisfer `#20232c/#000000` .8 (lebih lemah dari itu daratan arang hilang), `Fog('#050608',70,170)`; `POST.mode=0` grain .03, vig .6.
- **9:16**: fov 50, jarak 34–42, elevasi 55–62° (lebih menunduk dari 16:9: fov 38, jarak ±64, elevasi 52–58°, satu pulau utuh di layar); wilayah sorot di pita y 500–1200, kartu angka di (70, 150), takarir y 1250–1480.
- **Huruf**: Saira Condensed 700 kapital (nama wilayah 110 px, takarir 74 px), Martian Mono 500 (koordinat, label, angka kartu, 34–40 px).
- **Palet wajib**: laut `#050608`, daratan `#1B1D22`, puncak `#3A3D45`, kisi `#2E333D`, merah `#FF2B2B`, merah tua `#7A0C10`, garis batas `#FF6A5A`, label `#ECEDEF`.

**Resep teknis**
- Relief = `PlaneGeometry(110,80,440,320)` (lebih kecil dari itu tepi bidang terlihat), tinggi = derau berlapis (pola `fbm2` di `3d-sinematik.html`) × topeng daratan. Topeng = kanvas 2048 berisi poligon daratan (tempat nyata: 30–80 titik lon/lat kira-kira), diblur 12 px untuk emisif; untuk tinggi pakai salinan yang diblur ±36 px supaya dataran pantai landai (topeng sempit membuat pantai seperti dinding dan wilayah merah tampak seperti kain berdiri); tinggi ≤ 3 unit. Laut y 0 rata. Tepi pantai diberi emisif abu `.17` dari pita topeng .06–.75 supaya garis pantai terbaca.
- Bahan daratan `MeshStandardMaterial` roughness 1, metalness 0. `onBeforeCompile` menambah emisif dari tekstur wilayah (R = isi wilayah, G = garis batas): `isi·smoothstep(r(t),r(t)-1.5,jarak dari titik asal)`, berdenyut `.8+.2·sin(t·3+derau)` dan lebih kuat di lembah supaya terlihat seperti cairan.
- Pendar tanpa bloom: salinan topeng wilayah yang diblur 40 px di kanvas (sekali saat siap) dipakai sebagai emisif kedua × .25. Semua topeng dibaca dari kanal **alfa** `getImageData` (kanal warna kanvas transparan tetap 255 sampai ujung blur).
- Kisi di shader yang sama: `fract(vWP.xz/4.)` → garis abu tipis (emisif ±.03), tiap 5 sel lebih terang, tanda silang di persimpangan; dipudarkan menurut jarak kamera.
- Kota = sprite `glowMat('#FF2B2B')` + `RingGeometry` yang meluas `r=3τ` dan memudar; rute = `TubeGeometry` merah di atas relief yang tumbuh lewat `setDrawRange`.
- Label wilayah = `kanvasTeks()` di sprite menghadap kamera; angka besar menghitung naik di kartu HTML.

**Gerak khas**
- Nyala menjalar dari satu kota sampai batas wilayah dalam 1,2–2 dtk, kisi berdenyut sekali saat wilayah baru menyala.
- Kamera dolly + orbit 4°/dtk, terbang rendah 1 dtk ke wilayah berikutnya; nyala lama turun ke 30 %.
- Arah cahaya berputar pelan sehingga bayangan relief bergeser; rute tumbuh dengan kepala panah yang berdenyut.

**Jebakan**
- Cahaya tinggi membuat relief rata; cahaya harus rendah dan menyamping.
- Emisif merah > 1,4 di bawah ACES bergeser ke jingga-merah muda: warna lewat `C()`, kekuatan ≤ 1,4.
- Garis batas dan pantai tempat nyata hanya kira-kira: beri pil "ilustrasi peta".

**Jangan**
- Memakai warna wilayah lain (hijau, biru, kuning), langit senja, awan, atau faset bersegi.
- Memakai tile atau citra layanan peta bermerek, bendera sebagai tekstur, atau peta dari sumber lain yang disalin.
