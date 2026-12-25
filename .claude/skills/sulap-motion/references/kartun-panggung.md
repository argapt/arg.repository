# Kartun panggung — explainer kartun edukasi flat dengan satu panggung per adegan

Gaya explainer yang keenam. Patokan angkanya berasal dari dua jenis video: cerita kartun sekitar 40
detik dengan satu tokoh di lima lingkungan, dan explainer sekitar 80 detik (7 panggung, 2 tokoh, tanpa
caption). Kegagalan yang sering terjadi dicatat di bawah, karena model gampang merasa hasilnya sudah
benar.

**Pengertian.** Setiap adegan adalah *panggung* tersendiri seukuran frame (1920×1080 + overscan),
digambar dalam vektor, hidup sepenuhnya (≥10 benda bergerak), dan memiliki kamera sendiri. Kamera hanya
bergerak **di dalam** panggung (zoom 1,08–1,95, tidak pernah wide). Perpindahan antar panggung:
**cut**, atau geser 96 px / 72 px dengan blur ≤10 px. VO yang membawa kalimat; gambar yang membawa
makna; **caption tidak ada**.

Perbedaannya dengan mode lain di skill ini:

| | Kartun kolase (`starter-explainer-kartun`) | Kartun panggung (`starter-explainer-panggung`) |
|---|---|---|
| Dunia | satu lembar kertas besar berisi cutout diam | banyak panggung, setiap panggung satu frame |
| Gerak utama | kamera menjelajahi aset diam | isi panggung beraksi; kamera mendampingi |
| Pergantian adegan | push-through kamera | cut / geser 96 px |
| Latar | kertas krem + grain + noda | flat cerah, tanpa tekstur |
| Teks | kalimat + pill highlighter | nol caption; hanya label diegetik |
| Aset | ilustrasi hasil generate → cutout | vektor yang digambar + kepala raster bersendi |

## Hukum 1 — Satu panggung tiap adegan, kamera tidak pernah wide

Rencana kamera di proyek acuan: 1,95 → 1,08 · 1,65 → 1,14 → 1,18 · 1,90 → 1,12 → 1,36 · 1,45 → 1,57
→ 1,17. **Tidak satu pun di bawah 1,08.** Karakter pada close-up mengisi sekitar 55–65 % tinggi frame,
pada wide masih sekitar 35 %.

Kegagalan yang benar-benar terjadi: dunia dibangun sebagai satu peta raksasa (20.000 px) yang
dijelajahi kamera dengan zoom 0,2–0,7. Semuanya bergerak, tetapi separuh video berubah menjadi
miniatur — rumah seukuran ibu jari, tanah kosong 60 % layar. Kesannya tetap "slide dengan gambar kecil
di tengah". Solusinya bukan tambal sulam: dunia harus dipecah menjadi panggung-panggung seukuran frame.

Pola kamera per panggung: **diam 0,45–0,7 dtk → satu gerakan per beat VO → diam.** Gerakan yang sah:
push-in ke objek (1,12 → 1,45), tilt ke atap / ke bawah tanah pada panggung yang sengaja dibuat lebih
tinggi dari frame, mengikuti subjek (lompatan: ketinggian kamera mengikuti busur, framing longgar
selama di udara). Zoom diinterpolasi secara logaritmik agar terasa rata.

## Hukum 2 — Kontinu di dalam panggung, cut di antara panggung

Kalimat VO berganti ≠ panggung berganti. Selama keterkaitan ruang/sebab-akibatnya masih membantu
penonton, tetaplah di panggung yang sama dan ubah **aksinya**: dinding terangkat menampakkan rak, jarum
meter naik, lampu hijau menyala, tanaman tumbuh satu per satu. Pindah panggung hanya ketika lokasi,
skala, atau cara menjelaskan memang berubah. Proyek acuan: 39,6 dtk = 5 panggung; 81 dtk = 7.

Transisi beraksen hanya untuk perpindahan tempat yang sungguhan (2 dari 6 pergantian di proyek
acuan), sisanya cut langsung. Angka yang sudah terbukti:

```
keluar  0,28 dtk  offset = -d · q²        (q = 0→1)
cut
masuk   0,42 dtk  offset = +d · (1-q)³
d = 96 px horizontal atau 72 px vertikal, blur ≤ 10 px pada kontainer,
TANPA scale bump, TANPA garis-garis sapuan tambahan.
```

Offset diterapkan pada rig kamera panggung, bukan dengan menggeser frame yang sudah di-crop. Jangan
terbang melintasi dunia selama 3 detik (naik ke langit, menyelam ke bawah tanah, zoom keluar) — itu pola
"diam → pan jauh sambil zoom → cut → ulangi" yang melelahkan.

Cut antar panggung **tidak** melanggar "Larangan struktural #1" di SKILL.md selama setiap panggung
hidup (isinya beraksi). Yang dilarang adalah gambar diam yang di-fade.

## Hukum 3 — Setiap panggung berisi ≥10 benda yang bergerak

Bukan sekadar hiasan: tiap benda menerangkan tempat, kegiatan, atau keterkaitan. Contoh yang sudah
terbukti: kipas berputar (`t·100°`), jarum meter bergoyang, lampu status berdenyut, tetesan air
merambat **mengikuti jalur pipa** (parametrik `getPointAtLength`, bukan dash-offset), riak sungai
bergeser, asap/uap naik dengan opacity berkeyframe, debu tertiup, burung terbang lewat, jemuran
bergoyang, daun pohon bernapas, ayam berjalan dengan kaki yang bergerak, lampu rak menyala bergiliran
lalu berkedip acak-deterministik, tanaman tumbuh lalu layu, retakan menjalar (stroke-dashoffset),
lapisan tanah bertumpuk, permukaan air turun.

Partikel: **satu tween gerak + satu tween opacity berkeyframe** (`keyframes:{opacity:[0,.9,.9,0]}`),
keduanya `repeat:-1`. Dua tween opacity tak berujung pada elemen yang sama akan saling menimpa —
uapnya tidak akan pernah muncul.

## Hukum 4 — Pakai rig bersendi, bukan gambar utuh

Gambar utuh tidak memiliki sendi. Hierarki yang sudah terbukti (koordinat lokal, kaki di y=0):

```
root (pelvis di 0,-214)
├─ thigh_L/R  translate(±26,-214)   paha 118 → lutut di +102
│  └─ shin     translate(0,102)     betis 108 → mata kaki di +96
│     └─ foot  translate(0,96)
└─ torso       translate(0,-214)    badan -152..+8, leher -178..-138
   ├─ arm_R    translate(50,-126)   lengan atas 98 → siku +78    (digambar SEBELUM badan)
   │  └─ fore  translate(0,78)      lengan bawah 90 → pergelangan +74
   │     └─ hand translate(0,74)
   ├─ arm_L    (sama, -50; digambar SESUDAH badan)
   └─ head     translate(0,-160)    dagu di sendi leher, overlap 14 px ke leher
```

Gerak idle yang membuat tokoh terasa hidup tanpa sedang "melakukan" sesuatu: badan `±1,1° / 1,7 dtk`,
kepala `±1,7° / 2,3 dtk`, lengan `±1–1,5° / 1,9 dtk`, **kedip setiap ≈3,5 dtk selama 0,13 dtk** (offset
berbeda per tokoh agar tidak serempak). Berjalan: `step = sin(t·8)`; paha `step·15°`, betis
`max(0,step)·18°`, badan naik-turun `|step|·3–4 px`, **bayangan elips di kaki ikut bergeser**.
Melompat: paha, betis, lengan, dan bayangan (mengecil saat di udara) semuanya fungsi dari satu kurva
`jump(t)`. Aksi kecil di setiap kalimat: menunjuk (lengan atas 6° → -72° dalam 0,7 dtk), melambai,
menimba (lengan -62°/-10° yoyo 0,42 dtk + engkol `+=180°`), mengipasi wajah (lengan bawah -40° ↔ -70°,
0,35 dtk).

Ekspresi = mengganti gambar kepala (senang / cemas / kaget), bukan morph. Kedip = gambar kepala kedua
dengan mata tertutup, opacity 0 → 1 → 0.

Bayangan kaki: elips `rx ≈ 72·skala, ry 16, opacity .13`, digambar **sebelum** tokoh, ikut bergerak saat
berjalan.

## Hukum 5 — Transform ditulis manual; GSAP dilarang menyentuh sendi

Dua jebakan yang paling sering terjadi:

1. **`transformOrigin` GSAP pada SVG dihitung relatif terhadap bounding box**, sedangkan bbox grup
   berubah ketika anaknya bergerak. Akibatnya bahu, leher, poros kipas, kaki ayam — semuanya berputar
   pada titik yang bergeser: kepala tampak copot, baling-baling melayang keluar dari porosnya, kaki
   tertinggal di belakang badan.
2. **Tween `x`/`y` GSAP pada grup yang sudah memiliki `translate(...)` akan menimpa translate itu**
   (nilai absolut, bukan tambahan). Tiang listrik hilang, awan tidak pernah berpindah.

Solusinya (pola null-per-sendi): setiap sendi punya proxy `{tx,ty,x,y,r,sx,sy}` dan atribut
`transform` ditulis sendiri —

```js
function J(el,tx=0,ty=0){const j={el,tx,ty,x:0,y:0,r:0,sx:1,sy:1,
  apply(){el.setAttribute('transform',
    `translate(${j.tx+j.x},${j.ty+j.y}) rotate(${j.r}) scale(${j.sx},${j.sy})`);}};
  j.apply();return j;}
tl.to(j,{r:-62,duration:.42,onUpdate:j.apply},at);     // sumbu putar = titik asal lokal
```

Aturan turunannya: grup **penempatan** (`translate`) dan grup **yang dianimasikan** harus selalu dua
elemen yang berbeda. GSAP boleh langsung menyentuh `opacity`, `attr`, dan `x/y` pada elemen **tanpa**
transform (rect/circle dengan `x/cx`), atau `scaleX/scaleY` pada elemen tunggal (bbox-nya tetap).

## Hukum 6 — Tanpa caption, teks hanya yang diegetik

Proyek acuan tidak memuat satu kalimat pun di layar. Teks yang muncul adalah bagian dari dunia: papan
"AIRLOCK", tabung "O2", plat "PUSAT DATA", papan "DIJUAL". Kalimat VO tidak ditulis ulang di layar —
bila penonton perlu membaca, berarti gambarnya belum menjelaskan. Kalimat sorotan + pill highlighter
adalah milik mode kolase, bukan mode ini.

## Hukum 7 — Palet cerah dan flat; bukan kertas, bukan grain

Kertas krem + grain + noda air adalah kulit *kartun kolase* — di mode ini justru tampak vintage dan
keliru. Yang sudah terbukti: langit bergradien pucat (`#BFDDE3 → #F6EFDD` atau `#EDB095 → #F8D8AD`),
tanah `#D88560`/`#E6D5AC`, krem `#FFF3DC`, navy `#345867`, teal `#237C80`, mint `#8DD3C3`, emas
`#F4BC52`, koral `#E0714F`. Isian flat, tanpa outline, tanpa tekstur, tanpa vignette. Bayangan hanya
berupa elips kontak di tanah dan sisi gelap bangunan 0,86–0,9× warna dasarnya. Memilih palet dari tema
tetap berlaku (Hukum #3 SKILL.md) — yang dikunci di sini hanya **tanpa tekstur**.

## Karakter: kepala raster + tubuh vektor

Alur yang sudah terbukti (identitas boleh diambil dari foto user, boleh juga anonim):

1. **Generate KEPALA saja** (satu gambar, latar transparan). Prompt yang berhasil (tanpa menyebut
   merek apa pun):
   > ONE isolated front-facing cartoon HEAD, centered, generous margin. No body,
   > no neck below the jaw, no shoulders, no text. VERY MINIMAL flat 2D
   > educational-cartoon style: broad softly rounded head, simple small ears,
   > hair as ONE solid silhouette (no strands, no highlights), eyes ONLY TWO
   > SMALL SOLID BLACK DOTS (no sclera, iris, highlights, eyelids), two tiny
   > eyebrow strokes, nose omitted, mouth a tiny curved smile line. Flat fills,
   > ~3 colors, no gradients, no outlines, no shading. A clean silhouette for a
   > cutout animation puppet.
   Tambahkan ciri identitas (warna kulit, model rambut, kacamata, hijab polos satu warna) sebagai
   kalimat terpisah.
2. **Ekspresi & kedip dibuat secara lokal** — `scripts/kepala-ekspresi.py`: mendeteksi dua pupil
   (komponen gelap hampir persegi di tengah wajah) dan mulut (komponen lebar-tipis di bawahnya), lalu
   menggambar ulang: kedip = elips kulit + garis lengkung; cemas = mulut cekung; kaget = lingkaran.
   Hasilnya `<nama>-{senang,cemas,kaget}[-kedip].png` + `kepala-meta.json` (bbox, pupil, warna
   kulit). Tidak perlu generate ulang untuk ekspresi.
3. **Tubuh digambar dalam vektor** mengikuti hierarki Hukum 4; kepala ditempel di sendi leher memakai
   `<image>` yang dagunya (bagian bawah bbox) tepat di (0,0) dan overlap 14 px ke leher. Lebar kepala
   ≈ 150 px untuk badan selebar 130 px.
4. Semua variasi kostum (baju, celana, gaun) lewat warna & path tubuh; kepala yang sama dipakai ulang.
   Master yang sudah disetujui dibekukan.

Tanpa akses generate: `character()` di starter menyediakan kepala vektor sederhana (lingkaran kulit,
siluet rambut, dua titik mata, garis mulut) — sudah memadai untuk gaya ini.

## Panggung yang terbukti untuk cerita "proses & dampak"

Halaman rumah (tokoh + ponsel, balon respons, sinyal beterbangan) · eksterior mesin besar (push-in →
dinding terangkat → isinya menyala → tilt ke atap) · pabrik di tepi sungai (aliran dua arah + panah
melingkar) · menara & langit (panggung tinggi: tilt mengikuti uap ke awan, hujan, angin) · sumur &
penampang tanah (permukaan di y≈520, lapisan bertumpuk, akuifer, pipa penyedot berlabel) · tanah kering
& kemarau (matahari naik, retakan, tanaman layu, tokoh mengipas) · peta petak sawah (grid terisi air
berurutan, pita hujan bergeser) · kembali ke panggung sebelumnya dengan kamera lebih dekat sebagai
penutup.

Tinggi karakter ≈ 520 px pada skala 1 (kepala 186 + badan). Panggung yang memiliki bagian bawah tanah:
tinggi tokoh 0,85 dan lapisan ≤ 440 px agar kepala dan akuifer muat dalam satu frame pada zoom 1,08.

## Verifikasi

Potret 20–24 detik penting (`scripts/snap.mjs`) → lembar kontak 4 kolom, lalu nilai dengan mata:
**adakah frame yang wide?** kepala/menara terpotong? tokoh "copot" di sendi? benda yang semestinya
muncul ternyata tidak ada (tanda tween menimpa translate)? Untuk sekuens kontinu, render GIF 8 fps
satu panggung penuh — bukan montase — untuk membuktikan tidak ada patahan. Selain itu lakukan cek
mekanis: `grep` memastikan tidak ada `transformOrigin:'0px 0px'` / `rotation:` pada sendi, dan tidak ada
`tl.to(<grup ber-translate>,{x|y})`.
