# The Miracle Hospital — versi littlecity (kota-kecil)

- Cerita, VO (vo1–vo10), efek suara, musik, waktu kata: **sama persis** dengan `../../the-miracle-hospital/` (versi di-kota-ini).
  Naskah: `naskah.tsv`, takarir: `caption.md`.
- Kota: susunan sendiri (`kota: b => {...}`), **seed 7**, medan fungsi (tanah tingkat 3, ruang bawah tanah tingkat 1). Peta di komentar `index.html`.
- Tokoh: Rowan; ibu (`lookIbu`, rambut abu bersanggul, ungu); dokter (`lookDok`, jas putih); Daniel Ward (`lookDan`, kaus mustard),
  pemrotes yang berteriak (UCAP `lain` 10,977–13,147), ambruk di A4+2,65, lalu ditemukan di ranjang ke-26 ruang bawah tanah.
- Kertas laporan medis (adegan 4) dan surat kematian (adegan 7): kartu DOM.
- Render: `python3 ../../.claude/skills/sulap-motion/scripts/render_mp4.py . --fps 24 --escala 0.5 --out the-miracle-hospital.mp4`
