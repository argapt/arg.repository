# Contoh prompt memanggil skill `kota-kecil` (versi littlecity)

Skill ini tersimpan di repo `argapt/arg.repository`, folder `.claude/skills/kota-kecil/`, branch `claude/zen-franklin-xmlce6`.
Di sesi baru, pastikan repo itu terpasang di sesi. Di tiap prompt ada kalimat cadangan supaya tetap jalan walau skill tidak termuat otomatis.

## A. Cerita baru (paling sering dipakai)
```
Pakai skill kota-kecil (dan sulap-motion) untuk membuat video baru versi littlecity,
dari sudut pandang Rowan (tokoh utama, sekaligus narator).
Rasio 9:16, durasi ±60 detik, voice over bahasa Inggris dengan suara A (Town Story Narrator),
takarir satu kata mengikuti VO. Tema: <horor / misteri / plot twist / ...>.
Mulai dengan 3 pilihan ide (masing-masing dengan watak kotanya), tunggu saya memilih sebelum membuat apa pun.
Jika skill tidak termuat, baca dulu .claude/skills/kota-kecil/SKILL.md di repo argapt/arg.repository
(branch claude/zen-franklin-xmlce6) dan ikuti isinya.
```

## B. Langsung dengan ide sendiri
```
Pakai skill kota-kecil. Buat video versi littlecity dari sudut pandang Rowan dengan ide ini: <ide dan plot twist>.
Kota: <watak, misalnya pelabuhan / desa ladang / kastil>, atau pilihkan yang cocok.
9:16, ±60 detik, VO bahasa Inggris suara A. Tunjukkan peta kota dan naskah (tabel adegan) dulu untuk saya setujui,
lalu buat suara, rakit, cek visual, dan render.
```

## C. Perubahan kecil pada video yang sudah ada
```
Pakai skill kota-kecil. Di proyek kota-kecil/<nama-folder>, ubah <sudut kamera adegan 4 / waktu hari adegan 7 / volume efek / ...>.
Kalau hanya audio yang berubah, pakai --padu-ulang. Kalau visual berubah, cek dulu dengan snap.
```

## D. Render saja
```
Pakai skill kota-kecil, bagian aturan render cepat (aturan-render-cepat.md di folder skill).
Render proyek kota-kecil/<nama-folder> dan laporkan pemeriksaan akhirnya.
<Opsional: "fps 30" untuk TikTok/Reels.>
```

## Tips
- Sebut "skill kota-kecil" atau "versi littlecity" supaya tidak tertukar dengan versi kota balok (skill di-kota-ini).
- Sebut rasio, durasi, dan suara bila berbeda dari bawaan (9:16, ±60 detik, bahasa Inggris, suara A).
- Sebut watak kota bila punya bayangan tempat: harbour, marble, castle, market, river, farming, hill, gardens.
