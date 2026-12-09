# Uji gaya papercraft untuk "Di kota ini"

Adegan uji: kota kecil di malam hari dalam gaya diorama kertas pop-up, Rowan sebagai boneka kertas 3D,
kamera turun dari pandangan atas ke close-up wajah, lalu Rowan mengucapkan satu kalimat dialog dengan mulut kertas
yang hanya bergerak di dalam jendela waktu kata (UCAP).

- `karakter/rowan.json`: desain Rowan sebagai data (palet, rangka, bagian, bentuk). Ubah lewat editor.
- `karakter/boneka.js`: mesin yang merakit boneka kertas 3D dari JSON, plus gerak mulut dan langkah.
- `karakter/rowan-kertas.js`: pembungkus untuk adegan (`rowanDoll(H)`, `hidupkanRowan`).
- `editor/`: editor karakter (pratinjau 3D langsung, editor gambar 2D per bagian, palet, rangka, uji bicara/jalan, lembar PNG).
- `scene.js`: adegan (jalan, rumah, lampu, kamera) yang memakai modul Rowan.
- `harness.js`, `lib/`, `examples/`, `lights.json`: dari [xikhar/papercraft](https://github.com/xikhar/papercraft) (MIT, lihat `LICENSE-papercraft`).
- `audio/dialog.mp3`: "Wait... why is every light on this street out? Except mine." (ElevenLabs, suara Town Story Narrator).
- `alat/snap.py`: gambar diam pada detik tertentu. `alat/render.py`: render MP4 + audio (Chromium software render, tanpa GPU).

```bash
pip install playwright==1.63.0          # cocok dengan Chromium bawaan container
python3 alat/snap.py . frames 540x960 1,6,7.3
python3 alat/render.py . 720x1280 11.5 24 uji.mp4 audio/dialog.mp3 6.0
```

Catatan: `capture.py` bawaan papercraft macet di container tanpa GPU, jadi dipakai `alat/render.py`.

## Editor karakter

```bash
python3 alat/server-editor.py        # buka http://127.0.0.1:8000/editor/
```

- Kiri: daftar bagian (klik untuk memilih, ● untuk sembunyikan), palet warna, rangka (kepala, bahu, pinggul, engsel mulut, skala).
- Tengah: pratinjau 3D. Seret = putar, roda = zoom, Shift+seret = naik/turun. Tombol kamera Depan/3/4/Samping/Belakang/Wajah/Atas,
  cahaya siang–malam, uji mulut (manual atau dialog dengan audio + waktu kata ElevenLabs), uji jalan, Lembar PNG.
- Kanan: sifat bagian (induk, posisi, kartu profil, ukuran, gaya, sisi belakang) dan editor gambar 2D: tambah kotak/elips/poligon,
  seret untuk memindah, titik biru untuk ukuran, klik ganda sisi poligon untuk menambah titik, Alt+klik titik untuk menghapus.
  Bentuk bisa "detail cetak" (datar, tidak mengubah potongan) dan "cerminkan kiri-kanan".
- Ctrl+Z / Ctrl+Shift+Z untuk batal/ulang. Perubahan tersimpan otomatis di browser; "Simpan ke proyek" menulis
  `karakter/<nama>.json` (perlu server di atas), "Unduh JSON" untuk menyimpan manual.

Karakter lain: ganti nama di kiri atas, ubah, lalu simpan. Di adegan:

```js
import { bangunBoneka, hidupkanBoneka } from './karakter/boneka.js';
const spek = await (await fetch('./karakter/nama.json')).json();
const doll = bangunBoneka(H, spek);
H.popup(null, null, { node: doll, height: 3.1, x, z, scale: spek.rangka.skala });
H.onStep((t) => hidupkanBoneka(doll, t, UCAP, { siapa: 'rowan' }));
```

## Rowan dari potongan gambar (lembar karakter kain-kertas)

Versi kedua Rowan dirakit langsung dari lembar karakter bergambar, bukan dari bentuk vektor.

- `karakter/aset/rowan-lembar.png`: lembar sumber (latar sudah transparan).
- `alat/potong-lembar.py`: memotong lembar menjadi `karakter/aset/potongan/*.png` (rambut depan/belakang, kepala polos,
  jaket, lengan atas/bawah, paha, betis, sepatu, serta mata/alis/mulut sebagai tinta gelap). Jalankan ulang bila
  lembarnya diganti; kotak tiap potongan ada di bagian atas skrip.
- `karakter/rowan-gambar.json`: tata letak. `pos` = pusat potongan dalam piksel lembar (y ke atas dari lantai),
  `induk` = sendi tempat potongan digantung, `z` = urutan tumpukan (depan = positif). Sendi: leher, bahu, siku,
  pinggul, lutut (kiri/kanan = sisi layar).
- `karakter/boneka-gambar.js`: `bonekaGambar(H, spek)` mengubah tiap potongan menjadi kartu kertas (`imageCard`) dan
  memberi `userData` yang sama dengan boneka vektor, jadi `hidupkanBoneka` (mulut, angguk, napas) dan `stride` (jalan,
  lutut dan siku ikut menekuk) langsung bekerja. Gambar termuat asinkron: `await doll.userData.siap`.
- `karakter/rowan-gambar.js`: pembungkus (`rowanGambar(H)`, `hidupkanRowanGambar`).
- Adegan uji: buka `index.html?boneka=gambar`. Mulut tertutup = `mulut-senyum`, terbuka = `mulut-buka` (bentuk D);
  ekspresi lain cukup mengganti `gambar` mata/alis/mulut di JSON dengan potongan lain.

### Lembar 2 (kertas lipat)

- `karakter/aset/rowan-lembar-2.png` (potongan) dan `karakter/aset/rowan-rakit-2.png` (contoh rakitan).
- `python3 alat/potong-lembar.py 2` -> `karakter/aset/potongan-2/`: rambut depan/belakang, kepala berleher, jaket,
  lengan baju, tangan, kaki utuh (celana + sepatu, jadi tanpa sendi lutut).
- `karakter/rowan-gambar-2.json`: badan dari lembar 2, mata/alis/mulut tetap dari lembar 1.
- Pakai `rowanGambar2(H)` dari `karakter/rowan-gambar.js`, atau buka `index.html?boneka=gambar2`.

Batas: potongan adalah gambar datar, jadi dari samping boneka terlihat tipis seperti boneka kertas sungguhan; tampak
belakang memakai punggung kraft polos.
