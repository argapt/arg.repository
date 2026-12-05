# Catatan waktu render — Kota Kecil

| Tanggal | Proyek | Mulai | Selesai | Frame | Dtk/frame | Setelan | Mesin |
|---|---|---|---|---|---|---|---|
| 2026-12-05 | uji-kamera (5 dtk, 3 bidikan) | 00:55:24 | 00:56:58 | 120 | 0,78 | 24 fps, `--escala 0.667`, 1080×1920, musik latar | container 4 inti tanpa GPU |
| 2026-12-05 | uji-kamera, `--escala 0.5` | 01:08:11 | 01:09:19 | 120 | 0,57 | 24 fps, `--escala 0.5` (+ super-sampling 2× bawaan), 1080×1920, musik latar | container 4 inti tanpa GPU |
| 2026-12-05 | rowan-ekspresi (12 dtk, kota kecil susunan sendiri, Rowan close-up) | 01:32:19 | 01:34:30 | 288 | 0,45 | 24 fps, `--escala 0.5`, tanpa audio | container 4 inti tanpa GPU |
| 2026-12-05 | the-miracle-hospital (68,6 dtk, 23 bidikan, ±75 tokoh: kerumunan + 40 tubuh di ruang bawah tanah) | 01:50:44 | 02:03:30 | 1647 | 0,47 | 24 fps, `--escala 0.5`, 1080×1920, VO + efek + musik | container 4 inti tanpa GPU |
| 2026-12-05 | city-volunteer (89,4 dtk, 27 bidikan, permukiman padat dua kota kembar) | 03:47:19 | 04:03:04 | 2146 | 0,44 | 24 fps, `--escala 0.5`, 1080×1920, VO + efek + musik | container 4 inti tanpa GPU |

**Catatan:** dengan `--escala 0.667`, littlecity menyalakan super-sampling 2× (rasio piksel < 1,5), jadi kanvas
sebenarnya digambar 1,33× (±1440×2560). `--escala 0.5` (= tepat 1080×1920 dengan super-sampling) 27% lebih cepat
(0,78 → 0,57 dtk/frame) dengan garis tetap bersih. Uji per setelan (bidikan senja setinggi mata, dtk/frame termasuk tangkapan layar):
`0.667` 1,05 · `0.667&ss=1.5` 0,84 · `0.5` 0,67 · `0.667&ss=1` 0,61 (garis bergerigi) · `0.667&ss=1&tinta=half` 0,53 (garis kabur).
