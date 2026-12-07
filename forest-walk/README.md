# Hutan — game top-down pixel art

Game jalan-jalan top-down 2D di hutan berisi reruntuhan berlumut, dibuat dengan engine
[pixelcore](https://github.com/xikhar/pixelcore) (WebGL2, tanpa sprite sheet: semua digambar prosedural dan
diterangi cahaya terhitung). Lisensi engine: `engine/LICENSE` (MIT).

- Dunia 1280×960 px: banyak pohon (beberapa berdaun gugur kuning-emas), semak berbuah, rumput tinggi, bunga kecil,
  daun gugur, kuil dengan patung dan tangga batu, kanal air dengan jembatan dan batu loncatan, lingkaran batu.
- Pohon, dinding, dan karakter diurutkan otomatis lewat kedalaman: karakter lewat di belakang tajuk saat berada di
  utara pohon, dan di depan batang saat di selatannya. Bayangan dari matahari sore kiri-atas.
- Kontrol: WASD / panah di keyboard; di ponsel, sentuh dan geser di sisi kiri layar untuk joystick virtual.
- Ukuran layar menyesuaikan perangkat (potret maupun lanskap) dengan skala piksel bulat.

## Menjalankan

Butuh server statis (modul ES tidak jalan dari `file://`):

```sh
cd forest-walk
python3 -m http.server 8000   # lalu buka http://localhost:8000 (di ponsel: http://<ip-komputer>:8000)
```

Parameter URL: `?demo=1` (karakter berjalan sendiri menyusuri jalur), `?spawn=1080_250` (mulai di titik lain),
`?size=320x180` (ukuran frame tetap), `?q=low` (kualitas rendah untuk perangkat lemah; bawaannya otomatis).
