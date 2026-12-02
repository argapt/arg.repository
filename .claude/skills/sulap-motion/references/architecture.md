# Arsitektur — susunan proyek beserta alasannya

Setiap keputusan di halaman ini pernah keliru dulu sebelum akhirnya tepat. Bagian "alasannya" lebih
berharga daripada potongan kodenya.

## Susunan file

```
proyek/
├── index.html          markup seluruh adegan + filter SVG motion blur
├── css/app.css         token warna, layout adegan, state awal yang tersembunyi
├── js/three-scene.js   dunia WebGL berbasis state (latar, partikel, ornamen, bloom)
├── js/timeline.js      SATU-SATUNYA tempat waktu didefinisikan (GSAP master timeline)
├── js/util.js          splitChars + blurTween (motion blur berarah)
├── js/main.js          penghubung: fit stage, loop render, panel kontrol
└── tools/
    ├── serve.py        dev server Cache-Control: no-store
    └── export-frames.mjs  render frame-by-frame (Node 22+ + Chrome, tanpa npm)
```

Untuk prototipe boleh diringkas menjadi satu file (lihat `assets/starter-opener.html`); pecah ke
susunan di atas begitu jumlah adegan > 3.

## Panggung: dikunci 1920×1080, lalu di-scale

```css
#stage{position:fixed;left:50%;top:50%;width:1920px;height:1080px;
  transform:translate(-50%,-50%) scale(var(--fit));overflow:hidden}
```
```js
const s = Math.min(innerWidth/1920, innerHeight/1080);
```

**Alasannya:** komposisi tidak boleh bergeser karena ukuran jendela. Posisi yang sudah disetujui
di monitor 27" harus sama persis ketika direkam. Ukuran jendela cukup mengubah zoom, bukan layout.

## Rig kamera `#world`

```
#stage
└── #world            ← rig kamera: DI-SCALE/TRANSLATE oleh timeline
    ├── <canvas>      ← WebGL (latar 3D)
    ├── .bgfx         ← gradient overlay (blend screen)
    └── #dom          ← seluruh adegan teks/UI
├── .leak             ← light leak: DI LUAR world, lapisan teratas
├── .vignette, .grain
```

**Alasan world ikut membungkus canvas:** ketika kamera zoom, yang membesar harus teks SEKALIGUS
latarnya. Men-zoom layer teks saja terasa palsu; men-zoom seluruh dunia baru terasa seperti kamera.
Sebaliknya light leak WAJIB berada di luar world: ia adalah cahaya di depan lensa, bukan bagian
dunia.

## WebGL yang digerakkan state

Scene Three.js sama sekali tidak mengenal waktu. Ia hanya membuka satu objek:

```js
const state = {
  grid: 0, dust: .5, nebula: .6, stars: 0, tunnel: 0, flow: 0,
  camX: 0, camY: 0, camZ: 16, camRoll: 0, bloom: .85, shake: 0,
  heroO: 0, heroS: 1, heroX: 0, heroY: 0, heroZ: 6,   // ornamen utama
};
```

lalu timeline GSAP men-tween angka-angka tersebut. Fungsi `render(t)` menerima `t = tl.time()`.

**Alasannya:** hanya ada satu sumber kebenaran waktu. Scrub, jeda, dan ekspor otomatis tepat karena
WebGL tidak memiliki jam sendiri.

**Ketentuan `flow`:** benda yang "mengalir" (terowongan, hujan partikel) disimpan sebagai JARAK yang
di-tween (`flow: '+=300'`), posisi tiap partikel = `(seed + flow*speed) % span`. JANGAN memakai
`pos += speed*dt` — akumulasi semacam itu membuat scrub dan ekspor tidak bisa direproduksi.

## Timeline: detik absolut

```js
tl.fromTo(chars, {...}, {...}, 8.10);   // ← angka absolut, bukan "+=0.3"
```

**Alasannya:** rundown adegan ditulis dalam detik; menuliskan angka yang sama di kode membuat urutan
langsung terbaca, dan menggeser satu adegan tidak merambat ke adegan lain. Simpan konstanta
`DURATION` di satu tempat saja.

## State awal ditaruh di CSS, bukan di GSAP

```css
.hero, .line, .obj, .ornament { opacity: 0 }
```
```js
tl.fromTo(el, {opacity:0,y:60}, {opacity:1,y:0, immediateRender:false}, 8.1);
```

**Alasannya:** dengan `immediateRender:false`, CSS yang memegang keadaan sebelum tween dimulai —
tanpa itu semua elemen akan berkedip di frame pertama.

**JEBAKAN yang pernah terjadi:** selector state awal kalah spesifisitas. `.card.ghost{opacity:.85}`
mengalahkan `.card{opacity:0}` sehingga elemen muncul sebelum animasinya. Jangan pernah menulis
`opacity` pada selector yang lebih spesifik daripada selector state awal; serahkan nilai akhirnya
kepada GSAP.

## Determinisme — daftar yang dilarang

| Dilarang | Penggantinya |
|---|---|
| `Math.random()` di render loop | sinus berfrekuensi tinggi: `Math.sin(t*137.2)` |
| `Date.now()` / `performance.now()` | `tl.time()` dioper sebagai parameter |
| `setInterval` untuk teks berjalan/mengetik | tween `{i:0→n}` + `onUpdate` slice |
| akumulasi `pos += v*dt` | posisi = fungsi(seed, state.flow) |
| `Math.random()` saat SETUP diperbolehkan | seed dibuat sekali ketika load, bukan setiap frame |

## Dev server harus tanpa cache

`python -m http.server` membiarkan browser menyimpan module JS versi lama lewat heuristic caching —
editan seolah "tidak berpengaruh", dan kamu akan sibuk mengejar hantu. Selalu gunakan server yang
mengirim `Cache-Control: no-store` (`scripts/serve.py`). ES module tidak berjalan lewat `file://`,
jadi server memang diperlukan.

## Verifikasi dan ekspor adalah dua hal berbeda

- **Verifikasi** (setiap kali ada sekumpulan perubahan): `scripts/snap.mjs` memotret 6–20 detik
  penting lewat `OPENER.seek(t)`; hasilnya untuk dilihat, bukan disimpan. Tanpa Node: `?debug=1` +
  screenshot manual.
- **Ekspor** (hanya saat user meminta MP4): render seluruh frame. Jangan tertukar — merender penuh
  untuk "ngetes" hanya menghasilkan ribuan gambar tanpa memberi penilaian apa pun.

## Mengekspor ke video

Jangan merekam layar untuk hasil final (frame bisa drop). Karena semuanya deterministik: atur
`tl.time(frame/fps)` → tunggu 2× rAF (satu agar GSAP menulis style, satu agar render loop
menggambar) → screenshot → ulangi. `scripts/render_mp4.py` mengerjakannya sekaligus memadukan audio;
`scripts/export-frames.mjs` (tanpa audio) menyimpan PNG-nya, gabungkan dengan:

```
ffmpeg -framerate 60 -i frames/f%05d.png -c:v libx264 -pix_fmt yuv420p -crf 16 out.mp4
```

Ekspos `window.OPENER = { tl, DURATION }` agar skrip ekspor (dan debugging lewat konsol) bisa
mengendalikan timeline.

## Panel kontrol developer — disembunyikan

Jangan tampilkan player di file hasil. Bawaan: autoplay saat dibuka, mengulang saat selesai, R untuk
ulang, Space untuk jeda. Panel (play/pause, slider scrub, jam `t.toFixed(2)`) hanya muncul lewat
`?debug=1`; `?clean=1` = tanpa panel dan tanpa autoplay untuk skrip ekspor. Scrub tetap jadi alat
review utama user — mereka berpikir dalam satuan "detik ke-X" — tetapi lewat URL debug, bukan di
hasil akhir.

## Verifikasi visual (tidak boleh dilewati)

Setelah setiap kumpulan perubahan: buka di browser, jalankan `tl.pause(); tl.time(X)` di konsol untuk
tiap detik penting, ambil screenshot, nilai dengan heuristik di `anti-ppt.md`. Kode yang berjalan ≠
adegan yang benar; hampir seluruh revisi user muncul karena MELIHAT, bukan karena error.


## Bentuk hasil akhir: satu file, tanpa server

Selama pengembangan boleh memakai banyak file (css/, js/) + server tanpa cache. Namun yang
DISERAHKAN adalah satu `index.html` yang bisa diklik dua kali:

- `<style>` dan `<script type="module">` ditulis inline. Alasannya teknis: Chrome menolak
  `<script type="module" src="js/app.js">` dari `file://` (origin `null` → CORS), sementara module
  inline tetap boleh meng-`import` dari CDN https tanpa kendala.
- Import map + GSAP/Three dari CDN tetap dipakai (perlu internet, tidak perlu server). Begitu juga
  Google Fonts.
- Aset lokal (ikon, gambar) cukup memakai path relatif — `<img src="icon.png">` aman di `file://`.
- Hindari `fetch()`/XHR ke file lokal — keduanya diblokir di `file://`.
- Python/Node hanya untuk potret dan render MP4; jangan sampai user mengira opener memerlukan `node_modules`.
  Jelaskan hal itu di README. Tanpa Node: rekam layar (dengan catatan frame bisa drop). Tanpa Python:
  tidak ada yang hilang — server hanya diperlukan bila memakai module lokal, dan hasil satu file tidak
  memakainya.
- Skrip render/snap memakai default `pathToFileURL(process.cwd())` agar bisa berjalan tanpa server;
  URL http tetap bisa diberikan lewat env `URL`.

Cara aman meng-inline: baca isi css & js, ganti tag `<link>`/`<script src>` dengan isinya, pastikan
JS tidak memuat `</script>`, lalu hapus folder sumbernya agar tidak ada dua versi kebenaran.
