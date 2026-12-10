# The Next Recipient (narator Rowan, ±118 dtk)

Naskah: `naskah.tsv` (18 klip VO, suara Town Story Narrator, eleven_v4, flow ElevenLabs "The Next Recipient — VO").
Edit di `sumber/`, lalu `python3 the-next-recipient/sumber/rakit.py`.

Durasi ±118 detik karena memakai narasi user apa adanya. Rowan tetap narator; di layar Rowan adalah salah satu dari enam pasien
(ranjang 3). Mara adalah perawat jaga, Dr. Adrian adalah "resipien" di ruang bawah tanah.

Lokasi: gedung Mercy Hill Hospital (malam), bangsal enam ranjang (monitor EKG, tirai, papan klip berisi pesan "WHO IS HE?"),
ruang arsip (koran "DR. ADRIAN DIES AT 41", enam map "TREATED BY DR. ADRIAN", rekam medis TERMINAL → cap RECOVERED, surat kematian DECEASED),
kenangan 2014 (bangsal terang, Adrian muda berjas putih), lorong bawah tanah (lampu berkedip, pintu RESTRICTED), ruang mesin
(Adrian di ranjang miring "RECIPIENT 01", puluhan mesin, selang dengan denyut ungu, kartu identitas, pengeras suara, ranjang kosong "RECIPIENT 02").

Ekspresi: memakai 21 ekspresi standar (sedih, menangis, kosong, lelah, ngeri, takut, curiga, bingung, ...).

Mulut (UCAP, tiga jendela 'lain'): klip 5 pasien ranjang 4 ("Tell him I'm still waiting."), klip 11 dan 17 Dr. Adrian.
Klip 18 adalah pengumuman pengeras suara, jadi tidak ada mulut yang bergerak.

## Efek suara
`assets/audio/`: sfx-pengumuman dan sfx-ventilator (baru); monitor, dengung, derit, langkah, pintu, kertas, sting, laci, rintih, detak,
getar, kamar, gemuruh (dari proyek sebelumnya); musik-latar.mp3 sama dengan video lain.

## Render (belum dijalankan — menunggu persetujuan user)
```
python3 .claude/skills/sulap-motion/scripts/render_mp4.py the-next-recipient --fps 24 --escala 0.667 --out the-next-recipient.mp4
```
Ubah audio saja: tambah `--padu-ulang`. Catat waktu render di `.claude/skills/di-kota-ini/waktu-render.md`. Jangan push MP4.
