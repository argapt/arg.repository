# Karakter yang dipakai berulang

- `tokoh-utama.js` — definisi tokoh utama (gaya 11) + helper `mulut()` dan aturan dialog.
- `tokoh-utama.md` — kartu karakter (ciri, suara, aturan mulut).
- `alat/ucapan.py` — membuat `const UCAP=[...]` (jendela waktu dialog) dari naskah VO + hasil Scribe.

Perakitan di proyek baru: sisipkan isi `tokoh-utama.js` ke `index.html` tepat sesudah fungsi `bicara()`
(sebelum daftar karakter lain), tempel hasil `ucapan.py` sebelum `tokoh-utama.js`, lalu di tiap shot panggil
`taruh(UTAMA, x, y, z, ry, 'netral')` dan `mulut(UTAMA, t, 'utama')`.
