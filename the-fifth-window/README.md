# The Fifth Window (POV Rowan, 171,2 dtk / 2:51)

Naskah: `naskah.tsv` (20 klip VO, dipercepat atempo 1.12). Edit di `sumber/`, lalu `python3 the-fifth-window/sumber/rakit.py`.

## Render di MacBook
Butuh Python 3, Node, ffmpeg, Chromium/Playwright (lihat skill sulap-motion).
```
python3 .claude/skills/sulap-motion/scripts/render_mp4.py the-fifth-window --fps 24 --escala 0.667 --out the-fifth-window.mp4
```
Ubah audio saja (volume SFX di `sumber/audio.js`): tambah `--padu-ulang`.
Catat waktu render di `.claude/skills/di-kota-ini/waktu-render.md`. Jangan push MP4.
