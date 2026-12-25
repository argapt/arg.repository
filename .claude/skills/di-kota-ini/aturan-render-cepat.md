# Aturan Render Cepat (tempel ke chat sebelum merender)

```
Sebelum merender video ini, terapkan aturan "Render Cepat" berikut. Lakukan semuanya
secara otomatis, lalu laporkan hasilnya. Jangan bertanya lagi kecuali ada aturan yang
mustahil dijalankan.

1. RESOLUSI 720p LALU DIPERBESAR (pakai `render_mp4.py --escala 0.667`)
   - Render frame pada resolusi 720x1280 (untuk 9:16), 1280x720 (16:9), atau 720x720 (1:1).
   - Perbesar ke resolusi akhir (1080x1920 / 1920x1080 / 1080x1080) dengan ffmpeg saat
     encoding, memakai filter scale=...:flags=lanczos.
   - Jika render_mp4.py belum punya opsi untuk ini, tambahkan opsi tersebut (misalnya
     --skala 0.667) tanpa mengubah perilaku bawaan.
   - Teks dan tepi objek tidak boleh pecah atau terpotong setelah diperbesar. Cek satu
     frame yang berisi teks.

2. 24 FPS
   - Render dan encode di 24 fps (--fps 24).
   - Semua waktu (VO, efek suara, takarir, kentongan, dst.) tetap berbasis detik, bukan
     nomor frame. Jangan menggeser sinkronisasi audio.
   - Kalau tujuan akhirnya TikTok/Reels dan saya menulis "fps 30", abaikan aturan ini.

4. BAYANGAN HANYA AKTIF DI ADEGAN YANG BUTUH
   - Periksa tiap shot di tabel kamera. Matikan bayangan (renderer.shadowMap.enabled
     atau castShadow/receiveShadow) pada shot yang bayangannya tidak terlihat jelas:
     udara jauh, close-up wajah, layar gelap, adegan malam yang gelap.
   - Nyalakan lagi hanya pada shot yang bayangannya membantu suasana.
   - Cara di proyek kota balok: beri bidikan `by:false` di tabel `BIDIKAN` (render() mengatur `sun.castShadow`); `?by=1`/`?by=0` memaksa hidup/mati untuk uji banding. Hanya matahari yang casting bayangan.
   - Perubahan harus berasal dari tl.time() (deterministik), bukan dari status acak.
   - Bandingkan sebelum dan sesudah pada 3 frame contoh. Kalau terlihat berbeda jelas,
     kembalikan bayangan di shot itu.

5. MATIKAN LAMPU TITIK DAN OBJEK YANG TIDAK TERLIHAT
   - Di tiap shot, set visible=false pada semua PointLight, mesh, dan grup yang tidak
     berada di dalam bidang pandang atau tidak berpengaruh pada gambar.
   - Pada adegan udara, kurangi atau sembunyikan objek kecil yang jauh (pohon, props).
   - Jumlah lampu titik yang aktif dalam satu frame harus sesedikit mungkin.

7. FRAME DIAM DIPAKAI ULANG
   - Cari rentang waktu di mana gambarnya tidak berubah (layar hitam penutup, adegan
     statis). Render satu frame lalu ulangi, jangan render tiap frame.
   - Pastikan durasi total video dan sinkronisasi audio tidak berubah.

8. RENDER PARALEL (HANYA BILA MESIN MENDUKUNG)
   - Terukur di container 4 inti tanpa GPU: 4 proses paralel TIDAK lebih cepat dari 1 proses
     (2,63 dtk/frame gabungan vs 2,67 dtk/frame). Satu Chrome dengan render perangkat lunak
     sudah memakai semua inti, jadi paralel di mesin seperti itu tidak berguna. Jangan dipakai.
   - Pakai paralel hanya bila mesin punya GPU, atau inti CPU jauh lebih banyak daripada yang
     dipakai satu proses. Uji dulu: render ±48 frame dengan 1 proses dan dengan N proses,
     bandingkan frame per detik gabungan. Paralel hanya dipakai kalau jelas lebih cepat.
   - Bila dipakai: bagi video menjadi N potongan (nproc dikurangi 1 inti cadangan), jalankan
     render_mp4.py dengan --dari dan --sampai tiap potongan bersamaan, masing-masing dengan
     --tanpa-audio dan port DevTools berbeda.
   - Sambung potongan berurutan dengan ffmpeg (concat), lalu padukan audio sekali di akhir
     (--padu-ulang).
   - Batas potongan harus tepat di batas frame, supaya tidak ada frame hilang atau ganda.
   - Kalau tidak dipakai, laporkan alasannya (hasil uji), jangan melewatinya diam-diam.

SETELAH RENDER, PERIKSA DAN LAPORKAN:
   - Durasi akhir sama dengan DURATION di index.html (selisih maksimal 1 frame).
   - Jumlah frame, resolusi akhir, fps, dan adanya track audio.
   - Tidak ada peringatan audio dari render_mp4.py.
   - Contact sheet dari video akhir. Tunjukkan dan sebutkan kalau ada shot yang rusak.
   - Waktu render total, dan perkiraan penghematan dibanding render biasa.
   - Hal yang tidak bisa dijalankan, beserta alasannya.

Kalau hasil terlihat jelas lebih buruk karena salah satu aturan di atas, kembalikan
aturan itu untuk shot yang bermasalah dan beri tahu saya.
```

## Catatan
- Nomor 3 dan 6 dari daftar sebelumnya sengaja tidak dimasukkan, sesuai permintaan.
- Aturan 1, 2, dan 7 menurunkan kualitas sedikit atau mengubah tampilan gerak. Hapus bagian itu dari prompt kalau mau kualitas penuh.
- Aturan 4 dan 5 mengubah isi adegan, jadi sebaiknya selalu dicek lewat contact sheet.
- Aturan 8 (paralel) tidak berguna di container CPU-only (terukur). Di Mac dengan GPU render sudah cepat; uji dulu sebelum memakai paralel.
