# The Miracle Hospital (POV Rowan, ±68,6 dtk)

Naskah: `naskah.tsv` (10 klip VO, suara Town Story Narrator, eleven_v4, tanpa percepatan). Edit di `sumber/`, lalu `python3 the-miracle-hospital/sumber/rakit.py`.

Adegan: halaman rumah sakit + pemrotes → ruang rawat (ibu sembuh) → pemrotes ambruk + laporan medis → lorong & pintu B1 → ruang bawah tanah (tubuh di ranjang, akta kematian 2014) → kamar pagi, Rowan menangis.

## Efek suara yang BELUM ada
`sfx-protes`, `sfx-monitor`, `sfx-jatuh`, `sfx-dengung`, `sfx-rintih`, `sfx-burung` (node sudah dibuat di flow ElevenLabs "The Miracle Hospital VO", generasi gratis sedang sibuk). Harus diunduh ke `assets/audio/` sebelum render.

## Render di MacBook
```
python3 .claude/skills/sulap-motion/scripts/render_mp4.py the-miracle-hospital --fps 24 --escala 0.667 --out the-miracle-hospital.mp4
```
Ubah audio saja: tambah `--padu-ulang`. Catat waktu render di `.claude/skills/di-kota-ini/waktu-render.md`. Jangan push MP4.
