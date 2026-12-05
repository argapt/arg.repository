# Kota Kecil — pipeline video dengan bahan dari littlecity.io

Lingkungan kota dan warganya diambil dari [littlecity.io](https://github.com/yaoderek/littlecity.io)
(MIT, © Derek Yao; lisensi di `mesin/LICENSE-littlecity.txt`). Kamera, bidikan, takarir, audio, dan render
mengikuti alur skill `di-kota-ini` + `sulap-motion` (kontrak `window.OPENER`, `AUDIO_PLAN`, `snap.mjs`, `render_mp4.py`).
Gayanya gaya littlecity (kartun gambar tangan), bukan kota balok seri "In this town".

**Aturan kerja setiap cerita versi littlecity: skill `.claude/skills/kota-kecil/` (SKILL.md, aturan-render-cepat.md, CONTOH-PROMPT.md).**

## Isi
| Path | Fungsi |
|---|---|
| `mesin/kota-kecil.js` | bundle siap pakai (satu skrip klasik, jalan lewat `file://`): `window.KOTA.buatKota(...)` |
| `mesin/entri/kota-video.ts` | sumber bundle: membangun kota, kamera perspektif, waktu deterministik |
| `mesin/siapkan.sh` | membangun ulang bundle dari littlecity pada commit terkunci (`bash kota-kecil/mesin/siapkan.sh`) |
| `uji-kamera/` | proyek uji 5 detik: 3 bidikan (udara siang, pasar senja, alun-alun malam) + takarir satu kata |

## API `KOTA.buatKota(opsi)`
```js
const K = KOTA.buatKota({
  canvas, W, H, skala: RS,          // RS dari ?rs= (render cepat)
  seed: 12, kota: 'tumbuh',         // kota utuh dari generator "Grow a town"
  watak: 'market',                  // harbour|marble|castle|market|river|farming|hill|gardens
  // atau kota: b => { b.house(10,20,{floors:2}); b.plaza(11,19,22,24); b.put('tree',23,20); } + medan:'flat'|'generated'
  jadwalWaktu: t => 'day'|'dusk'|'night'|'dawn'|fase0..1,   // waktu hari per detik video
  pemanasan: 20,                    // detik hidup kota sebelum t=0 (warga sudah keluar rumah)
  musim: 'summer', cuaca: 'clear',  // cuaca: clear|cloudy|rain|storm|fog|wind|snow
});
K.distrik  // [{nama:'alun-alun',x,z,tinggi}, {nama:'great-market',...}, ...] → jangkar bidikan
K.mata({eye:[x,y,z], yaw, pitch, fov})   // kamera perspektif (yaw 0 = menghadap -z, 90 = -x)
K.seek(t)  // simulasi hidup kota ke detik t (langkah tetap 1/24, mundur = ulang dari awal) lalu gambar
K.siap()   // shader dan bangunan siap
K.tokoh({rupa:'rowan'|seed|Look, nama})  // → atur({x,z,y?,arah,pose,fase,wajah,buka,tampak})
K.benda(jenis, nama, warna?)  // ranjang|mesin|papan|lampu|palang|pintu|meja|bangku + perabot KOTA.PERABOT → atur({x,z,y?,arah,miring,tampak})
K.ruang(nama, opsi)  // ruang interior tertutup: 4 dinding 1,2 + plafon, jendela berlubang (entri/interior.ts) → atur({x,z,y,arah})
// buatKota({…, tanpaHewan:true, kosongkan:[[x0,z0,x1,z1]]})  buang domba/ayam; kosongkan hiasan tanah di alas ruang
// medan juga bisa fungsi: t => { t.rect(4,4,43,43,3); t.rect(28,6,37,13,1); }  (lubang = ruang bawah tanah)
```
Satuan dunia: x,z = kolom grid (peta 48×48), y = level × 0,8 (tanah biasa level 1 → y 0,8; mata orang ±1,1 di atasnya).

## BIDIKAN
Sama dengan proyek di-kota-ini: `{t, waktu, jangkar, k:[P0,P1,L0,L1,fov]}`; P = posisi mata, L = titik yang dilihat,
relatif ke `jangkar` (nama distrik). Gerak di antara P0→P1 dan L0→L1 memakai ease in-out.

## Cara memilih sudut (pelajaran uji-kamera)
1. **Buat peta tampak atas dulu**: bidikan sementara `k:[[0,27.7,.01],[0,27.7,.01],[0,0,0],[0,0,0],60]` di jangkar,
   snap, lalu beri garis grid (pusat gambar = jangkar+0,5; ±62 px per kolom pada 1080×1920). Dari situ terlihat
   ruang terbuka (alun-alun, lapangan pasar, jalan) tempat kamera boleh berdiri.
2. Kamera setinggi mata di tengah kota mudah menembus dinding, pohon, atau tugu: letakkan di ruang terbuka dan
   cek dengan `snap.mjs` di awal, tengah, dan akhir tiap bidikan (lembar kontak).
3. Kota susunan generator berbeda per `seed`/`watak`: jangan menyalin offset kamera antarkota tanpa cek ulang.

## Render (aturan render cepat, disesuaikan untuk mesin littlecity)
**Pakai `--escala 0.5`, bukan 0.667.** Di bawah rasio piksel 1,5 littlecity otomatis memakai super-sampling 2×:
0.5 × 2 = tepat resolusi keluaran dengan tepi halus (0,57 dtk/frame), sedangkan 0.667 × 2 = 1,33× (0,78 dtk/frame).
Opsi halaman: `?ss=1|1.5|2` (super-sampling; 1 membuat garis bergerigi), `?tinta=half` (garis kabur; hanya untuk draf).
Aturan 5 (sembunyikan yang tak terlihat) sudah dikerjakan mesinnya: kota dipotong per chunk dengan frustum culling.
Aturan 7 (pakai ulang frame diam) jarang berguna: burung, asap, dan warga selalu bergerak.
```sh
cd kota-kecil/<proyek>
node ../../.claude/skills/sulap-motion/scripts/snap.mjs cek 0.5 2 4 --jpg          # cek visual
python3 ../../.claude/skills/sulap-motion/scripts/render_mp4.py . --fps 24 --escala 0.5 --out <nama>.mp4
```
Halaman membaca `?rs=` (kanvas diperkecil, keluaran tetap 1080×1920). MP4 tidak di-push (`*.mp4` di `.gitignore`).
Catat waktu render di `waktu-render.md`. Cantumkan kredit "town: littlecity.io" (sudah ada di pojok halaman).

## Tokoh yang diarahkan (Rowan dan warga pilihan)
```js
const ROWAN = K.tokoh({rupa:'rowan', nama:'rowan'});      // atau rupa: <seed warga littlecity>
ROWAN.atur({x, z, arah:0, pose:'walk', fase, wajah:'kaget', buka:false});   // di render(t), sebelum K.seek(t)
K.tanah(x, z)        // tinggi tanah; ROWAN.tinggiMata ±0,37 untuk kamera POV
KOTA.WAJAH           // netral senyum tegang kaget marah sedih curiga seringai ngantuk
```
Wajah sederhana: mata titik, alis garis melengkung (∩), mulut garis. Contoh dan lembar ekspresi: `rowan-ekspresi/`.
Kartu karakter: `.claude/skills/kota-kecil/karakter/rowan.md`.

## Belum ada
- Tokoh berjalan mengikuti rute otomatis (sekarang posisi diatur per frame dari halaman).
- Kabut, hujan, dan salju belum diuji dengan kamera mata.
