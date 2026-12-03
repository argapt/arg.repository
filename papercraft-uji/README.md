# Uji gaya papercraft untuk "Di kota ini"

Adegan uji: kota kecil di malam hari dalam gaya diorama kertas pop-up, Rowan sebagai boneka kertas 3D,
kamera turun dari pandangan atas ke close-up wajah, lalu Rowan mengucapkan satu kalimat dialog dengan mulut kertas
yang hanya bergerak di dalam jendela waktu kata (UCAP).

- `karakter/rowan-kertas.js`: Rowan versi kertas (boneka 3D + mulut bicara), modul mandiri.
- `scene.js`: adegan (jalan, rumah, lampu, kamera) yang memakai modul Rowan.
- `harness.js`, `lib/`, `examples/`, `lights.json`: dari [xikhar/papercraft](https://github.com/xikhar/papercraft) (MIT, lihat `LICENSE-papercraft`).
- `audio/dialog.mp3`: "Wait... why is every light on this street out? Except mine." (ElevenLabs, suara Town Story Narrator).
- `alat/snap.py`: gambar diam pada detik tertentu. `alat/render.py`: render MP4 + audio (Chromium software render, tanpa GPU).

```bash
pip install playwright==1.63.0          # cocok dengan Chromium bawaan container
python3 alat/snap.py . frames 540x960 1,6,7.3
python3 alat/render.py . 720x1280 11.5 24 uji.mp4 audio/dialog.mp3 6.0
```

Catatan: `capture.py` bawaan papercraft macet di container tanpa GPU, jadi dipakai `alat/render.py`.
