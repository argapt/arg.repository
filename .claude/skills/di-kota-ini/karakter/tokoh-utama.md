# Tokoh Utama — gaya 11 "Di kota ini"

| | |
|---|---|
| Rambut | oranye `#ee7413`, gaya `acak` (jambul runcing) |
| Baju | putih polos `#f6f5f0` |
| Celana | cokelat `#7a4a24` |
| Sepatu, kulit | bawaan palet kota (`PAL.sepatu`, `PAL.kulit`) |
| Peran | muncul di layar sekaligus narator (VO) |
| Suara | Town Story Narrator (`PIQKGLU4IzkvudZ9Jh44`), model `eleven_v4`, bahasa Inggris |

## Aturan mulut
- VO narasi: mulut tidak bergerak (wajah dasar saja).
- Mulut bergerak hanya saat dialog dalam tanda kutip diucapkan, untuk SEMUA tokoh:
  `I said, "..."` / `aku berkata, "..."` -> tokoh utama; `he said, "..."` -> tokoh lain.
- Jendela waktu dialog dibuat otomatis: `python3 .claude/skills/di-kota-ini/karakter/alat/ucapan.py naskah.tsv assets/audio --awal <A[1],A[2],...>`

## Menulis naskah VO supaya terbaca
- Dialog selalu dalam tanda kutip lurus `"..."`, dan pembicara disebut di kalimat yang sama sebelum kutipan.
- Boleh memaksa pembicara dengan tag tepat sebelum kutipan: `{utama}"..."` atau `{lain}"..."`.
