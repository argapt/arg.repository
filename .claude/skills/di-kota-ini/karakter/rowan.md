# Rowan — tokoh utama gaya 11 "Di kota ini"

| | |
|---|---|
| Nama | **Rowan** |
| Rambut | oranye `#ee7413`, gaya `rowan` (berduri ala anime: poni lancip sampai alis, duri samping, belakang dan atas) |
| Baju | jaket jumper HIJAU `#2f8a4a` berhoodie (tudung jatuh di belakang leher), resleting atas dibuka, kaos putih `#f6f5f0` di dalam, tali hoodie, saku kanguru |
| Celana | cokelat `#7a4a24` |
| Sepatu, kulit | bawaan palet kota (`PAL.sepatu`, `PAL.kulit`) |
| Kode | `const ROWAN=tokoh(ROWAN_DEF)` di `rowan.js` |
| Suara | Town Story Narrator (`PIQKGLU4IzkvudZ9Jh44`), model `eleven_v4`, bahasa Inggris |

## Sudut pandang
- **Setiap cerita dari sudut pandang Rowan.** Rowan adalah narator (VO orang pertama: "I", "my") sekaligus tokoh yang terlihat di layar.
- Rowan yang menemukan keanehan, mengintip, mencatat, dan menyadari plot twist. Penonton tahu hanya apa yang Rowan tahu.
- Kamera sering memakai sudut Rowan: pandangan dari matanya (POV), dari balik bahunya, atau reaksi wajahnya.
- Tokoh lain (penjaga, warga, anak-anak) adalah orang di kota Rowan. Bentuk mereka bebas, tapi Rowan tidak diganti.

## Aturan mulut
- VO narasi: mulut tidak bergerak (wajah dasar saja).
- Mulut bergerak hanya saat dialog dalam tanda kutip diucapkan, untuk SEMUA tokoh:
  `I said, "..."` / `aku berkata, "..."` -> Rowan; `he said, "..."` -> tokoh lain.
- Jendela waktu dialog dibuat otomatis:
  `python3 .claude/skills/di-kota-ini/karakter/alat/ucapan.py naskah.tsv assets/audio --awal <A[1],A[2],...>`

## Menulis naskah VO supaya terbaca
- Dialog selalu dalam tanda kutip lurus `"..."`, dan pembicara disebut di kalimat yang sama sebelum kutipan.
- Boleh memaksa pembicara dengan tag tepat sebelum kutipan: `{rowan}"..."` atau `{lain}"..."`.
