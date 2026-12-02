# Contoh prompt memanggil skill `di-kota-ini`

Skill ini tersimpan di repo `argapt/arg.repository`, folder `.claude/skills/di-kota-ini/`, branch `claude/install-skill-from-zip-h97mhr`.
Di sesi baru, pastikan repo itu terpasang di sesi (pilih repo saat memulai sesi, atau minta Claude "tambahkan repo argapt/arg.repository").
Di tiap prompt di bawah ada kalimat cadangan supaya tetap jalan walau skill tidak termuat otomatis.

## A. Prompt dasar: cerita baru (paling sering dipakai)
```
Pakai skill di-kota-ini (dan sulap-motion) untuk membuat video baru bergaya 11 "Di kota ini",
dari sudut pandang Rowan (tokoh utama, sekaligus narator).
Rasio 9:16, durasi ±60 detik, voice over bahasa Inggris dengan suara A (Town Story Narrator),
takarir satu kata mengikuti VO. Tema: <horor / misteri / plot twist / ... >.
Mulai dengan 3 pilihan ide, tunggu saya memilih sebelum membuat apa pun.
Jika skill tidak termuat, baca dulu .claude/skills/di-kota-ini/SKILL.md di repo argapt/arg.repository
(branch claude/install-skill-from-zip-h97mhr) dan ikuti isinya.
```

## B. Langsung dengan ide sendiri
```
Pakai skill di-kota-ini. Buat video dari sudut pandang Rowan dengan ide ini: <tuliskan idenya, plot twist-nya>.
9:16, ±60 detik, VO bahasa Inggris suara A. Tulis naskah dulu (tabel adegan) dan minta persetujuan saya,
lalu buat suara, rakit, cek visual, dan render.
```

## C. Cerita dengan dialog (mulut bergerak hanya saat dialog)
```
Pakai skill di-kota-ini. Cerita dari sudut pandang Rowan dengan dialog.
Tulis dialog dalam tanda kutip dan sebut pembicaranya, misalnya: I said, "..." / the watchman said, "...".
Mulut tokoh hanya boleh bergerak saat kalimat dialog itu, bukan saat narasi.
Buat jendela dialognya dengan alat ucapan.py dari skill.
```

## D. Perubahan kecil pada video yang sudah ada
```
Pakai skill di-kota-ini. Di proyek <nama-folder>, ubah <volume efek suara / kata di takarir / sudut kamera adegan 4 / ... >.
Kalau hanya audio yang berubah, pakai --padu-ulang (tanpa render frame). Kalau visual berubah, cek dulu dengan snap
dan render hanya bagian yang berubah bila memungkinkan.
```

## E. Render saja (cepat)
```
Pakai skill di-kota-ini, bagian aturan render cepat (aturan-render-cepat.md di folder skill).
Render proyek <nama-folder> dengan aturan itu dan laporkan pemeriksaan akhirnya.
<Opsional: "fps 30" bila untuk TikTok/Reels, atau "kualitas penuh" untuk melewati aturan 720p dan 24 fps.>
```

## F. Memperbarui video The Night Watchman agar memakai Rowan
```
Pakai skill di-kota-ini. Perbarui proyek the-night-watchman: ganti narator di jendela dengan Rowan,
hilangkan gerak mulut saat narasi, lalu render ulang dengan aturan render cepat.
```

## Tips
- Cukup sebut "skill di-kota-ini" dan "Rowan". Sebut juga sulap-motion bila video pertama di sesi itu.
- Sebut **rasio**, **durasi**, dan **suara** bila berbeda dari bawaan (9:16, ±60 detik, bahasa Inggris, suara A).
- Hasil render lama (±1,5 jam di container tanpa GPU): minta render di Mac M1 bila sudah tersambung lewat Remote Control.
- Kalau skill sama sekali tidak ditemukan: "Baca .claude/skills/di-kota-ini/SKILL.md di repo argapt/arg.repository branch claude/install-skill-from-zip-h97mhr, lalu ikuti."
