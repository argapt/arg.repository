# Chibi "Penjelajah Hutan Lentera" (three.js)

![preview](assets/preview.png)

Model 3D karakter chibi yang dibangun sepenuhnya secara prosedural dengan three.js
(tanpa file model eksternal), mengikuti gambar referensi (`assets/reference.png`)
dan instruksi pemodelan. Base tubuhnya dipisah dari kostum dan properti, jadi
bisa dipakai ulang untuk membuat karakter lain.

## Menjalankan

ES module butuh server lokal (tidak bisa dibuka lewat `file://`):

```bash
cd chibi-lantern
python3 -m http.server 8000
# buka http://localhost:8000
```

three.js r188 dimuat dari CDN jsDelivr lewat import map di `index.html`.

Parameter URL opsional: `?preset=<nama>`, `?view=<derajat>`, `?nogui`, `?nodof`.

Panel GUI berisi: pilihan karakter, outline (tebal), noise batas band, rim,
bloom, depth of field, film grain, kabut, latar, gambar referensi, animasi idle,
preset kamera (depan, 3/4 15°, 3/4 45°, samping, belakang) dan **ekspor glTF (.glb)**.

## Struktur

```
src/
  core/
    toon.js        shader toon "lukisan" (3 band + noise kuas, bayangan bergeser ke ungu-cokelat,
                   tekstur kain/kotoran/kuas prosedural, rim) + outline inverted hull
    geometry.js    toolkit: latheSurface, sweep (tabung/pita sepanjang kurva), solidify,
                   gridGeometry, finalize (weld + normal), projectOnto (raycast)
    textures.js    tekstur canvas: wajah (blush), daun, tambalan + jahitan, papan kayu, langit malam
    rng.js         random ber-seed (hasil selalu sama)
  base/
    ChibiBase.js   BASE YANG BISA DIPAKAI ULANG: kepala, wajah, badan, kaki, lengan, tangan mitten,
                   hierarki joint ("rig") dan socket untuk menempel part
    Face.js        gaya mata/mulut (closed, open, sleepy / smile, open, flat, cat), blush, hidung
  parts/           kostum & properti, masing-masing dengan objek *_DEFAULTS
    hair.js        cap rambut + helai berbentuk daun (ukuran, titik terlebar, kegemukan acak) berlapis:
                   poni, helai samping, helai puncak; kilau perak di "tulang daun" tiap helai
    hood.js        tudung + capelet berombak + tepi tergulung + ranting tanduk
    branch.js      generator ranting (8 sisi, taper 0.2), daun instanced, kuncup
    robe.js        jubah lonceng + lipatan + hem robek + lengan lebar, tambalan, simpul dada
    accessories.js sabuk + gesper, tali selempang, tas selempang dengan tutup
    staff.js       tongkat kayu melengkung + kulit kayu + ikatan tali + ranting
    lantern.js     lentera (kisi X, kaca emissive, point light) + animasi ayun & kedip
  characters/
    presets.js     Penjelajah Hutan Lentera, Base polos (template), Pengembara Salju (contoh variasi)
  scene/room.js    lantai & dinding papan, jendela malam + bintang, rak buram
  main.js          renderer, kamera 35 mm, lampu, post-processing, GUI, ekspor
```

## Skala & orientasi

- Tinggi total (lantai -> ujung tudung) = 10 unit, kepala 3,5 unit (rasio ~1:3).
- Pinggang tinggi (y 3,95), pinggul y 2,95, kaki 2,0 unit; hem jubah dinaikkan ke y ~1,55 supaya kaki terlihat.
- Pivot di tengah telapak kaki (y = 0), sumbu Y ke atas, karakter menghadap +Z.
- Kiri karakter = +X (kanan layar bila dilihat dari depan).
- Lebar bahu jubah 4,2, hem 5,5, tongkat 9 unit, lentera 0,6 x 0,8 x 0,6.

## Membuat karakter baru dari base

```js
import { ChibiBase } from './base/ChibiBase.js';
import { createHair } from './parts/hair.js';
import { createHood } from './parts/hood.js';
import { createRobe } from './parts/robe.js';
import { addOutlines } from './core/toon.js';

const base = new ChibiBase({
  skin: '#F6E6DA',
  head: { width: 3.6 },
  face: { eyes: 'open', mouth: 'cat' },
  body: { shirtColor: '#5E7FA8' },
  pose: { handL: [1.9, 3.5, 0.8], handR: [-1.9, 3.5, 0.8] },
});
createHair(base, { color: '#E8E6F2', sweepDir: -1 });
createHood(base, { color: '#B8433F', antlers: false });
createRobe(base, { color: '#3E6D8C', frontOpening: 0.2 });
addOutlines(base);          // panggil paling akhir
scene.add(base);
// di loop: base.update(time, dt)
```

Socket yang tersedia: `root, body, hips, torso, chest, neck, head, face, waist,
leg.L, leg.R, arm.L, arm.R, hand.L, hand.R`. Part yang mengikuti kepala (rambut,
tudung) dibuat di ruang lokal kepala (origin = pusat kepala); gunakan
`base.headPoint(az, el, offset)` / `base.headNormal(az, el)` untuk menaruh detail
di permukaan kepala. Animasi tambahan: `base.addAnimator((t, dt) => ...)`.

Lihat `src/characters/presets.js` untuk tiga contoh lengkap.

## Catatan interpretasi

Beberapa langkah di instruksi adalah alur kerja DCC (Blender dsb.). Di three.js
semuanya dibuat secara prosedural:

- Sculpt/Cloth Sim -> deformer parametrik (lipatan, gelombang tepi, hem bergerigi).
- Solidify -> `solidify()`; Bevel kecil -> tube/rim tipis dan outline.
- Normal map kain, curvature, AO bake -> tekstur kain/kotoran/kuas dihitung di shader
  (object space), jadi tidak perlu UV untuk jubah dan tudung.
- Mata, mulut: goresan geometri tipis (0,02 di atas kulit); blush dilukis di
  tekstur wajah 1024.
- Rambut: clump bervolume (kartu yang diberi tebal) supaya outline bekerja, bukan kartu alpha datar.
- Key light ditaruh di lentera tapi sedikit digeser ke arah karakter agar
  tongkat tepat di atasnya tidak terlalu terang.
- Ekspor .glb: outline dan lampu tidak ikut; material toon dikonversi ke PBR
  (warna, map, vertex color, roughness sesuai spesifikasi), kaca lentera jadi emissive.
  Satuan dipertahankan (1 unit = 1 m); skala bisa diubah di panel Ekspor.
