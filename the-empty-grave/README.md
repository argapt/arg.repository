# The Empty Grave (narator Rowan, ±108 dtk)

Naskah: `naskah.tsv` (18 klip VO, suara Town Story Narrator, eleven_v4, flow ElevenLabs "The Empty Grave — VO").
Edit di `sumber/`, lalu `python3 the-empty-grave/sumber/rakit.py`.

Rowan adalah pendatang di kota Greywater (narator sekaligus tokoh di layar). Arthur Moore = pria tua yang "dikubur besok";
Edwin Hale = warga yang pemakamannya dihadiri ratusan orang padahal ia berdiri hidup di antara pelayat.

Lokasi: jalan utama kota frontier (gereja di ujung, lampu minyak), pemakaman (lubang kubur kosong tanpa peti, foto berbingkai
di penyangga, nisan, kapel batu, ratusan pelayat), lorong rumah warga (pintu keluarga: "We don't have anyone by that name."),
rumah keluarga (bekas bingkai foto, lemari & ranjang kosong), kantor sheriff (laporan polisi, daftar tuduhan "NOT CONVICTED"),
rapat malam (api di tong, cincin warga berobor, papan foto dengan ARTHUR dilingkari, meja bukti palsu, akta kelahiran dibakar),
pagi berikutnya (kubur kosong Arthur, dan di sampingnya lubang baru dengan foto Rowan).

Mulut (UCAP, tiga jendela 'lain'): klip 3 dan 11 Arthur, klip 5 ibu di pintu rumah.

## Model 3D
`assets/model/*.glb` dari Polyfork (polyfork.dev): kit Frontier Town, Medieval Village, dan Grimlight Denizens (nisan).
Lisensi mesh CC BY 4.0 — kredit: "3D models by Polyfork (polyfork.dev), CC BY 4.0".
`rakit.py` menyisipkan GLB yang dipakai sebagai base64 ke `index.html` (file:// tidak bisa memuat GLB) dan memuatnya dengan
`sumber/GLTFLoader-r128.js`; halaman baru siap setelah `window.PF_SIAP` selesai. Skala: 1 m = 3 satuan (tokoh 5,3).

## Efek suara
`assets/audio/`: sfx-lonceng, sfx-angin, sfx-kerumunan, sfx-sekop (baru); sting, kertas, langkah, pintu, derit, detak,
gemuruh, laci (dari proyek sebelumnya); musik-latar.mp3 sama dengan video lain.

## Render (belum dijalankan — menunggu persetujuan user)
```
python3 .claude/skills/sulap-motion/scripts/render_mp4.py the-empty-grave --fps 24 --escala 0.667 --out the-empty-grave.mp4
```
Ubah audio saja: tambah `--padu-ulang`. Catat waktu render di `.claude/skills/di-kota-ini/waktu-render.md`. Jangan push MP4.
