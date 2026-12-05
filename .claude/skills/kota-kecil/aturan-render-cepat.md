# Aturan Render Cepat — versi littlecity (Kota Kecil)

Diadaptasi dari aturan render cepat di-kota-ini untuk mesin littlecity. Tempel ke chat sebelum merender, atau cukup sebut
"aturan render cepat kota-kecil".

```
Sebelum merender video ini, terapkan aturan "Render Cepat" versi littlecity berikut. Lakukan semuanya
secara otomatis, lalu laporkan hasilnya. Jangan bertanya lagi kecuali ada aturan yang mustahil dijalankan.

1. SKALA 0.5 DENGAN SUPER-SAMPLING (pakai `render_mp4.py --escala 0.5`)
   - littlecity menggambar dengan super-sampling 2x bila rasio piksel di bawah 1,5. Dengan --escala 0.5
     kanvas digambar tepat 1080x1920 (9:16) dengan tepi halus, lalu ditangkap pada ukuran keluaran.
   - Jangan pakai 0.667: kanvasnya jadi 1,33x (±1440x2560) dan lebih lambat (0,78 vs 0,57 dtk/frame).
   - ?ss=1 dan ?tinta=half hanya untuk draf: garis tinta bergerigi atau kabur.
   - Cek satu frame berisi teks dan garis bangunan: tidak boleh pecah atau bergerigi.

2. 24 FPS
   - Render dan encode di 24 fps (--fps 24).
   - Semua waktu (VO, efek, takarir, BIDIKAN, jadwal waktu hari) berbasis detik, bukan nomor frame.
   - Kalau tujuan akhirnya TikTok/Reels dan saya menulis "fps 30", abaikan aturan ini.

3. KOTA SECUKUPNYA
   - Kota susunan sendiri (kota: b => {...}) hanya sebesar yang terlihat di bidikan.
   - Kota generator tidak dipangkas: mesin sudah membuang chunk di luar pandangan (frustum culling).
   - Cuaca berat (rain, storm, snow, fog) diukur dulu 48 frame sebelum dipakai di video penuh.

4. FRAME DIAM DIPAKAI ULANG
   - Hanya untuk layar hitam penuh dan kartu judul. Adegan kota selalu bergerak (burung, asap, warga).
   - Durasi total dan sinkronisasi audio tidak boleh berubah.

5. RENDER PARALEL (HANYA BILA MESIN MENDUKUNG)
   - Di container 4 inti tanpa GPU tidak lebih cepat: jangan dipakai, laporkan alasannya.
   - Di mesin ber-GPU: uji 48 frame dengan 1 proses dan N proses, pakai paralel hanya bila jelas lebih cepat.
     Bagi rentang (--dari/--sampai, --tanpa-audio, port berbeda), sambung dengan ffmpeg concat, padukan audio
     sekali dengan --padu-ulang. Batas potongan tepat di batas frame.

SETELAH RENDER, PERIKSA DAN LAPORKAN:
   - Durasi akhir sama dengan DURATION di index.html (selisih maksimal 1 frame).
   - Jumlah frame, resolusi akhir 1080x1920, fps, dan adanya track audio.
   - Tidak ada peringatan audio dari render_mp4.py.
   - Contact sheet dari video akhir: tidak ada bidikan tertutup benda, kredit "town: littlecity.io" terlihat.
   - Waktu render (mulai, selesai, frame, dtk/frame) dicatat di kota-kecil/waktu-render.md dan dibandingkan
     dengan render sebelumnya.
   - Hal yang tidak bisa dijalankan, beserta alasannya.
```

## Catatan pengukuran (container 4 inti tanpa GPU, bidikan senja setinggi mata)
| Setelan | dtk/frame | Kualitas |
|---|---|---|
| `--escala 0.667` (super-sampling 2× otomatis) | 1,05 | paling tajam |
| `0.667` + `?ss=1.5` | 0,84 | tajam |
| **`--escala 0.5`** | **0,67** | sedikit lebih lembut, garis bersih (**dipakai**) |
| `0.667` + `?ss=1` | 0,61 | garis patah-patah, berkedip saat kamera bergerak |
| `0.667` + `?ss=1&tinta=half` | 0,53 | garis kabur (draf saja) |

Render penuh uji-kamera (120 frame): `0.667` 0,78 dtk/frame → `0.5` 0,57 dtk/frame (−27%).
