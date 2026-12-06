# The Monday Confession (POV Rowan, ±88,9 dtk)

Naskah: `naskah.tsv` (13 klip VO, suara Town Story Narrator, eleven_v4, flow ElevenLabs "The Monday Confession — VO"). Edit di `sumber/`, lalu `python3 the-monday-confession/sumber/rakit.py`.
Durasi ±89 detik (lebih dari patokan skill ±60 detik) karena memakai narasi user apa adanya. Lanjutan dari The Miracle Hospital (ibu Rowan, tubuh di bawah rumah sakit).

Adegan: lobi kantor polisi (kalender MONDAY, papan "CONFESSED VICTIMS — ALIVE") → kertas pengakuan "VICTIM: ROWAN'S MOTHER" → ruang interogasi →
kamar ibu → pria tertawa ("There won't be a next victim, Rowan...") → ruang bawah tanah rumah sakit → "Last time, you burned that place down" + rumah sakit terbakar →
ruang waktu (jam raksasa berputar mundur) → pot jatuh lalu utuh kembali → malam merah → korban-korban kembali mengelilinginya → sel penjara → ruang sidang "NO VICTIM, NO CRIME" →
"Which time do you want me to count?".

Mulut hanya bergerak pada tiga kutipan pria itu (klip 5, 7, 13).

## Efek suara
`assets/audio/`: sfx-api, sfx-putar, sfx-kantor, sfx-sel (baru, flow The Monday Confession); langkah, pintu, ketuk, jam, teriak, rintih, dengung, kertas, sting, burung dari proyek sebelumnya; musik-latar.mp3 sama.

## Render
```
python3 .claude/skills/sulap-motion/scripts/render_mp4.py the-monday-confession --fps 24 --escala 0.667 --out the-monday-confession.mp4
```
Ubah audio saja: tambah `--padu-ulang`. Catat waktu render di `.claude/skills/di-kota-ini/waktu-render.md`. Jangan push MP4.
