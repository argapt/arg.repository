# City Volunteer (POV Rowan, ±89,4 dtk)

Naskah: `naskah.tsv` (13 klip VO, suara Town Story Narrator, eleven_v4). VO dan tiga efek (getar, gempa, kertas) diambil dari flow ElevenLabs "Kota Kecil — City Volunteer VO" yang sudah dibuat sebelumnya (tidak memakai kredit baru).
Edit di `sumber/`, lalu `python3 city-volunteer/sumber/rakit.py`.

Durasi ±89 detik (lebih dari patokan skill ±60 detik) karena memakai narasi user apa adanya.

Adegan: kota tanpa bencana + bus relawan → kakak pamit ("It's not about the money, Rowan") → kursi kosong, Rowan mendatangi keluarga relawan →
meja penuh surat & foto → foto kota dengan menara merah-putih & kubah hijau (tak pernah ada) vs kota asli → papan tanggal surat terakhir & ramalan bencana →
pejabat membuka kebenaran → pulau-pulau kota salinan, bencana dialihkan → kakak di pintu bus, daftar kota salinan habis → jendela bergetar malam hari →
foto terakhir (sarapan bersama Rowan lain) + tulisan di baliknya → gempa meruntuhkan kota alternatif → reruntuhan, lalu kota asli yang damai.

Mulut hanya bergerak pada kutipan kakak (klip 2). Kutipan di balik foto (klip 11) dibaca narator, tanpa gerak mulut.

## Efek suara
`assets/audio/`: sfx-getar, sfx-gempa, sfx-kertas (flow Kota Kecil); ketuk, langkah, pintu, angin, gemuruh (The Fifth Window); sting (The Extra Plate); burung (The Miracle Hospital); musik-latar.mp3 sama dengan video lain.

## Render
```
python3 .claude/skills/sulap-motion/scripts/render_mp4.py city-volunteer --fps 24 --escala 0.667 --out city-volunteer.mp4
```
Ubah audio saja: tambah `--padu-ulang`. Catat waktu render di `.claude/skills/di-kota-ini/waktu-render.md`. Jangan push MP4.
