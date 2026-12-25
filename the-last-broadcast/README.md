# The Last Broadcast (narator Rowan, ±104 dtk)

Naskah: `naskah.tsv` (15 klip VO, suara Town Story Narrator, eleven_v4, flow ElevenLabs "The Last Broadcast — VO").
Edit di `sumber/`, lalu `python3 the-last-broadcast/sumber/rakit.py`.

Durasi ±104 detik (lebih dari patokan skill ±60 detik) karena memakai narasi user apa adanya. Rowan tetap narator dan pengamat
(mendengar siaran di rumah, menerima pesan dari "Grandma", pagi terakhir); Elias adalah penyiar radio.

Lokasi: studio radio (meja siaran, penerima berskala amber, mik, ON AIR, mesin rol pita, rak pita, papan selidik dengan kliping
BRIDGE COLLAPSE / HOSPITAL FIRE / TRAIN ACCIDENT, kalender DEC 2026 & DEC 2056, cap CAME TRUE), studio yang sama 30 tahun kemudian
(rusak, lampu darurat merah, Elias tua), bunker penelepon (lilin, rak SUPPLIES kosong, tulisan HELP, pengungsi), ruang tamu Rowan
(radio, ponsel), kota kami dengan menara radio (utuh / runtuh), peristiwa: jembatan runtuh, rumah sakit terbakar, kereta anjlok.

Mulut: hanya klip 13 ("Stop broadcasting. They can hear you now.") diucapkan Elias tua di layar, `UCAP` = jendela klip 13.
Klip 15 adalah suara dari pengeras suara/radio, jadi tidak ada mulut yang bergerak.

## Efek suara
`assets/audio/`: sfx-statis (loop), sfx-sinyal, sfx-kereta, sfx-putus (baru); gempa, gemuruh, sting, langkah, pintu, kertas, hp, detak, getar
(dari The Morgue); api, putar, ketuk, burung (dari The Monday Confession); musik-latar.mp3 sama dengan video lain.

## Render (belum dijalankan — menunggu persetujuan user)
```
python3 .claude/skills/sulap-motion/scripts/render_mp4.py the-last-broadcast --fps 24 --escala 0.667 --out the-last-broadcast.mp4
```
Ubah audio saja: tambah `--padu-ulang`. Catat waktu render di `.claude/skills/di-kota-ini/waktu-render.md`. Jangan push MP4.
