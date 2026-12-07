# The Morgue (POV Rowan, ±94,8 dtk) — lanjutan City Volunteer

Naskah: `naskah.tsv` (14 klip VO, suara Town Story Narrator, eleven_v4, flow ElevenLabs "The Morgue — VO").
Edit di `sumber/`, lalu `python3 the-morgue/sumber/rakit.py`.

Durasi ±95 detik (lebih dari patokan skill ±60 detik) karena memakai narasi user apa adanya.

Lokasi: kamar mayat (bank laci baja 6×3, baki bisa ditarik, kartu UNIDENTIFIED / EARTHQUAKE, meja barang milik jenazah: ponsel berisi
percakapan dengan kakak, foto keluarga dengan menara jam putih), arsip pemerintah (gelap, senter, dokumen PROJECT VOLUNTEER → CONSCIOUSNESS TRANSFER),
kota asli bermenara jam putih yang runtuh oleh gempa, kota tempat Rowan kini tinggal (spanduk WELCOME HOME, rumah bertanda ✓, kafe tempat sarapan),
ruang gelap pemindahan kesadaran, kamar mandi bercermin (dunia cermin di balik bingkai, bayangan menoleh terlambat).

Tidak ada dialog di layar: kutipan pesan kakak (klip 12) dibaca narator, jadi `UCAP` kosong dan mulut tidak pernah bergerak.

## Efek suara
`assets/audio/`: sfx-laci, sfx-kamar (dengung ruang dingin, loop), sfx-detak, sfx-hp (baru, flow The Morgue);
gempa, getar, kertas, gemuruh, sting, langkah, pintu disalin dari City Volunteer; musik-latar.mp3 sama dengan video lain.

## Render (belum dijalankan — menunggu persetujuan user)
```
python3 .claude/skills/sulap-motion/scripts/render_mp4.py the-morgue --fps 24 --escala 0.667 --out the-morgue.mp4
```
Ubah audio saja: tambah `--padu-ulang`. Catat waktu render di `.claude/skills/di-kota-ini/waktu-render.md`. Jangan push MP4.
