# Karakter yang dipakai berulang

- `rowan.js` — definisi Rowan (gaya 11) + helper `mulut()` dan aturan dialog.
- `wajah.js` — 12 ekspresi tambahan (sedih, menangis, marah, takut, ngeri, curiga, bingung, lega, tertawa, lelah, sinis, kosong); sisipkan sebelum `rowan.js`.
- `rowan.md` — kartu karakter (ciri, sudut pandang, suara, aturan mulut).
- `alat/ucapan.py` — membuat `const UCAP=[...]` (jendela waktu dialog) dari naskah VO + hasil Scribe.

Perakitan di proyek baru: sisipkan isi `rowan.js` ke `index.html` tepat sesudah fungsi `bicara()`
(sebelum daftar karakter lain), tempel hasil `ucapan.py` sebelum `rowan.js`, lalu di tiap shot panggil
`taruh(ROWAN, x, y, z, ry, 'netral')` dan `mulut(ROWAN, t, 'rowan')`.
