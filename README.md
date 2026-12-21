# Chibi Hand-Painted — Three.js

Model 3D karakter chibi bergaya lukisan tangan (2D hand-painted) yang dibangun **sepenuhnya secara prosedural** dengan Three.js, tanpa file model eksternal.
Karakter utama, **Pengelana Hutan**, dibuat dari gambar referensi: tudung ochre bertanduk ranting, jubah compang-camping bertambal, tas selempang, dan tongkat kayu dengan dua lentera.

![Pengelana Hutan](docs/preview-pengelana-hutan.jpg)

## Menjalankan

Karena memakai ES modules + import map, buka lewat server lokal (bukan `file://`):

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

Three.js dimuat dari CDN jsDelivr (`three@0.170.0`). Panel kiri atas: ganti preset karakter, garis tepi, latar buram (DoF), glow lentera, animasi idle, dan putar karakter.
Parameter URL: `?c=littleWitch` (pilih preset), `?nodof`, `?t=1.5` (waktu animasi awal).

## Struktur

```
src/
  chibi/                 ← BASE yang bisa dipakai ulang
    index.js             titik masuk (mendaftarkan semua part bawaan)
    character.js         createChibi(def) + registerPart(type, builder)
    rig.js               rig "tulang" kaku + proporsi + pose
    paintMaterial.js     shader hand-painted (band toon, bayangan cokelat hangat, sapuan kuas, rim light, grain)
    textures.js          tekstur canvas: wajah, tambalan, kaca lentera, langit malam
    utils.js             RNG deterministik, gridGeometry, taperedTube, ribbon, daun
    parts/
      body.js            head, face, torso, legs, hands, arms
      hair.js            hair (tutup + poni runcing menyamping + helai samping + helai mencuat)
      headwear.js        hood, antlers, hat, buildBranch()
      outfit.js          cloak, sleeves, patch, belt, chestTie, strap, bag
      props.js           staff, lantern, buildLantern()
  characters/presets.js  definisi karakter (data saja)
  scene/room.js          interior kayu, jendela langit malam, rak buram
  post/paintPost.js      garis tepi cokelat tipis + DoF + vignette + grain
  main.js                renderer, kamera, composer (bloom), UI
```

## Membuat karakter baru

Karakter hanyalah **data**. Salin preset di `src/characters/presets.js`, lalu ubah:

```js
export const karakterBaru = {
  name: 'Karakter Baru',
  seed: 42,                                   // mengubah bentuk sobekan, ranting, dsb.
  palette: { skin: '#f3d2c0', hair: '#3a5a40', cloak: '#7a2f2f', /* ... */
             face: { eyes: 'open', mouth: 'smile' } },   // eyes: closed|open|wink, mouth: smile|small|flat|open
  proportions: { headRadius: 0.4, armLength: 0.3 },      // lihat DEFAULT_PROPORTIONS di rig.js
  pose: { armR: { x: -0.5, z: -0.5 }, head: { z: 0.1 } },// rotasi sendi (radian)
  parts: [
    ...BASE_BODY_PARTS,                       // head, face, torso, legs, hands
    { type: 'hair', bangs: 6, sweep: -1, fringe: 0.45 },
    { type: 'hood' }, { type: 'antlers', length: 0.2 },
    { type: 'cloak', tatterDepth: 0.05 }, { type: 'sleeves' },
    { type: 'patch', surface: 'cloak', phi: 2.4, y: 0.4 },
    { type: 'strap' }, { type: 'bag' },
    { type: 'lantern', socket: 'handL' },
  ],
};
```

lalu tambahkan ke `PRESETS`. Preset **Penyihir Kecil** dan **Manekin Dasar** adalah contoh karakter lain dari base yang sama.

![Penyihir Kecil](docs/preview-penyihir-kecil.jpg)

### Konsep penting

- **Konvensi**: karakter menghadap +Z, origin di lantai. Sisi `R` = kanan karakter (-X), `L` = kiri (+X).
- **Sendi** (`ctx.joints`): `root, body, neck, head, headSpace, shoulderR/L, handR/L, legR/L`. `headSpace` adalah pusat kepala; semua yang menempel di kepala masuk ke sana.
- **Socket** (`ctx.sockets`): titik tempel bernama yang dibuat part, mis. `hoodR/hoodL` (ranting), `handR/handL`, `headTop`, `hatTop`, `bag`, `staff`.
- **Surface** (`ctx.surfaces`): permukaan yang bisa ditempeli secara presisi, mis. `cloak`, `sleeveL`, `sleeveR` — dipakai `patch`, `strap`, `bag`, `chestTie` agar menempel mengikuti lekuk kain.
- **Urutan part penting**: part yang memakai surface/socket harus setelah part yang membuatnya (mis. `patch` setelah `cloak`, `antlers` setelah `hood`).
- **Cahaya lentera** didaftarkan ke `ctx.lights` dan diteruskan ke semua `paintMaterial` lewat uniform global `paintLights` (maks. 4 titik cahaya).

### Menambah jenis part baru

```js
import * as THREE from 'three';
import { registerPart } from './src/chibi/index.js';

registerPart('scarf', (ctx, o) => {
  const g = new THREE.TorusGeometry(0.16, 0.04, 10, 32);
  g.rotateX(Math.PI / 2);
  const m = ctx.mesh(g, ctx.mat({ color: o.color ?? 'scarf' }), ctx.joints.body);
  m.position.y = ctx.P.neckY;
});
// pakai: { type: 'scarf', color: '#b33' }
```

`ctx.mat()` membuat `paintMaterial` (warna bisa nama di palet atau hex), sehingga part baru otomatis bergaya sama: bayangan cokelat lembut, tepi bayangan mengikuti goresan kuas, rim light, highlight kekuningan, dan grain.
