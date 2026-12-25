# Sulap Motion — skill pembuat video motion graphic untuk Claude

Bikin video motion graphic cukup dengan mengobrol. Sampaikan idemu ke Claude, lalu skill ini
menangani semuanya: konsep, animasi, voiceover, efek suara, hingga file MP4 yang siap diunggah.

**Versi 1.6.1** · dikembangkan dari [Bang Motion](https://github.com/bangtutorial/bang-motion)
v1.19.0 buatan Bang Tutorial (lisensi MIT). Selengkapnya di `CREDITS.md`.

## Apa saja yang bisa dibuat

| Jenis video | Durasi umum |
|---|---|
| Iklan & video promo produk | 15–40 detik |
| Intro kanal, opener, bumper | 3–12 detik |
| Kinetic typography | 10–60 detik |
| Demo aplikasi / SaaS | 20–60 detik |
| Explainer dalam 90 gaya, dari kartun dan sketsa sampai dunia 3D, pixel art, lukisan cat, papan tulis, manga, kuis, dan grafik data | 30–90 detik |

Tersedia rasio 16:9 (YouTube), 9:16 (Reels, TikTok, Shorts), dan 1:1 (feed).

## Persiapan

Skill ini bisa dipakai lewat dua jalur. Pilih yang cocok untukmu:

| Jalur | Akun Claude | Perangkat | File MP4 |
|---|---|---|---|
| **claude.ai** | paket gratis pun bisa | HP atau laptop | dirender di Claude, diunduh dari chat |
| **Claude Code** (disarankan) | Claude Pro atau paket di atasnya | laptop, lewat tab **Code** di aplikasi Claude desktop | dirender di laptopmu, langsung masuk folder |

Yang perlu disiapkan:

1. **Akun Claude**. Paket gratis bisa dipakai lewat claude.ai. Claude Pro disarankan karena sudah
   termasuk Claude Code.
2. **ElevenLabs** untuk voiceover dan efek suara (opsional): masuk ke menu **Plugin** → **Konektor** di
   aplikasi Claude → pilih **ElevenLabs** → login. API key tidak diperlukan. Paket gratisnya memberi
   10.000 kredit setiap bulan. Tanpa ElevenLabs, animasinya tetap jadi, hanya tanpa suara.
3. Khusus jalur Claude Code, untuk ekspor MP4: **Google Chrome**, **Python 3**, dan **ffmpeg**. Kamu
   tidak perlu tahu cara memasangnya — kalau belum ada, Claude akan menawarkan bantuan untuk
   menginstalnya. Di jalur claude.ai, videonya dirender di Claude, jadi tidak ada yang perlu dipasang.

## Instalasi

File zip skill ini diunduh dari menu **Download** di member area https://kelas.sulapmotion.com.
Jangan diekstrak, biarkan tetap zip.

**Lewat claude.ai (laptop atau HP):**

1. Buka claude.ai, masuk ke **Pengaturan** → **Kemampuan**, lalu aktifkan semua pengaturannya
   (termasuk **Pembuatan dan pengeditan file**). Tanpa ini, skill tidak bisa jalan.
2. Masuk ke **Plugin** → **Tambahkan** → **Unggah plugin**, seret file zip ke kotaknya, lalu klik
   **Unggah**. Kalau muncul tulisan **Ditambahkan**, skill-nya sudah siap.

Di HP, buka claude.ai lewat browser (Chrome atau Safari), bukan aplikasi Claude: aplikasi Claude di HP
tidak punya menu **Plugin**, jadi skill tidak bisa diunggah dari sana.

**Lewat Claude Code (tab Code di aplikasi Claude desktop):**

1. Di tab **Code**, buat folder kerja bernama **Sulap Motion** lewat pilihan folder di bawah kotak
   chat, lalu pilih folder itu.
2. Seret file zip dari folder Downloads ke kolom chat.
3. Ketik perintah ini, lalu kirim:

   ```
   Tolong install skill ini ke claude saya
   ```

4. Klik **Izinkan** kalau Claude meminta izin. Setelah Claude bilang skill sudah terpasang, buka chat
   baru.

> Sudah ada skill motion graphic lain yang terpasang (misalnya Bang Motion, atau skill ini versi lama)? Pakai salah satu saja
> agar Claude tidak bingung memilih.

## Cara menggunakan

Buka chat baru untuk setiap video, lalu sampaikan lima hal ini:

1. **Jenis video**: promo, intro, explainer, …
2. **Topik atau produk** + materi bila ada (logo, foto, link)
3. **Target penonton**
4. **Durasi**
5. **Rasio**: 16:9, 9:16, atau 1:1

Cara termudah: buka **Katalog Style** di member area https://kelas.sulapmotion.com, isi brief-nya,
tekan **Salin prompt**, lalu tempel prompt itu di chat. Bisa dari HP maupun laptop.

Contoh perintah:

```
buatkan video promo 20 detik untuk kedai kopi "Senja", sasarannya mahasiswa,
rasio 9:16 untuk Reels. tambahkan voiceover dan efek suara ElevenLabs. logo saya lampirkan.
```

```
buatkan explainer 60 detik tentang kenapa langit berwarna biru, gaya kartun, untuk anak SD,
rasio 16:9, voiceover suara perempuan yang hangat.
```

Prosesnya:
1. Claude memberikan **3 pilihan konsep**, kamu tinggal pilih satu.
2. Claude menyusun **naskah per adegan**, kamu tinggal menyetujui.
3. **Voiceover & efek suara** dibuat di ElevenLabs (bila tersambung). Adegan pertama diuji lebih dulu
   agar kuota hemat.
4. Animasi dibangun mengikuti audio. Di Claude Code, hasilnya bisa langsung kamu buka (`index.html`)
   di browser. Di claude.ai, pratinjaunya tampil di chat.
5. **Revisi cukup satu kalimat**, contohnya "logonya lebih besar" atau "adegan 3 kelamaan".
6. **Ekspor MP4**: ketik `render jadi mp4`. Di Claude Code, file MP4 langsung masuk folder
   proyekmu. Di claude.ai, file MP4 muncul di chat, tinggal kamu unduh.

## Isi folder

```
SKILL.md                     aturan & tahapan kerja (dibaca oleh Claude)
guide/styles.js, docs/       data dan foto Katalog Style (format di bawah); dibuang dari zip unduhan member
references/
  suara-elevenlabs.md        voiceover + efek suara ElevenLabs, AUDIO_PLAN, render bersuara
  opener-konsep.md           17 konsep opener/promo
  explainer.md               90 gaya explainer
  gaya-dunia.md              tabel gaya 5–90 dan resep gaya 5–12: 8-Bit Pixel Art, Liminal Horror,
                             Lego, PS1 Game, Stickman, Low-Poly 3D, Roblox, 3D Cutaway
  gaya/                      resep gaya 13–90, satu berkas per gaya (38–90 = gaya resep tanpa contoh)
  techniques.md              tipografi, kamera, transisi, latar
  anti-ppt.md                agar hasilnya terasa video, bukan slide
  kartun-panggung.md         explainer kartun dengan karakter
  architecture.md, roadmap.md, ae-bridge-higgsfield.md
assets/                      9 starter (sudah dilengkapi modul suara)
  contoh/                    contoh lengkap gaya 5–37 (sumber gambar katalog), 16:9 dan 9:16
scripts/
  render_mp4.py              ekspor MP4 bersuara (Python + Chrome + ffmpeg), 16:9 atau --tegak
  snap.mjs                   potret detik penting untuk dicek (Node 22+ + Chrome, tanpa npm)
  vo-pauses.html             mendeteksi jeda voiceover langsung di browser
  musik_main.py              musik latar buatan kode (anak, gim, properti, data), bebas dipakai komersial
  sfx_gim.py                 efek suara gim 8-bit buatan kode, bebas dipakai komersial
  export-frames.mjs, chrome-cdp.mjs, serve.py, kepala-ekspresi.py, ae/
```

## Data Katalog Style (`guide/styles.js`)

Katalog Style di member area membaca berkas ini dari zip yang diunggah admin. Member area membuang `guide/`
dan `docs/` dari zip yang diunduh member, supaya tetap di bawah batas 200 berkas claude.ai. Isinya satu baris
`window.STYLES=` diikuti JSON murni dan diakhiri `;`, jadi bisa dibaca dengan memotong awalan itu
lalu `JSON.parse`.

| Kunci | Isi |
|---|---|
| `updated` | tanggal data (YYYY-MM-DD) |
| `gallery` | folder foto relatif dari `guide/` (`../docs/gallery/`); foto JPEG 16:9 lebar 640 px |
| `kinds` | jenis video: `id`, `name`, `what` (teks kartu), `say` (dipakai di prompt), `dur` (durasi saran, detik) |
| `groups` | kelompok gaya untuk filter katalog, berurutan: `id`, `name` |
| `styles` | kartu gaya berurutan: `id`, `img` (nama berkas di `gallery`), `name`, `what` (teks kartu), `say` (deskripsi di prompt), `fit` (daftar `id` jenis video yang cocok), `group` (`id` kelompok). Kartu terakhir `id:"auto"` = "Pilihkan untukku", tanpa `say` dan tanpa `group` |
| `audiences` | pilihan target penonton (teks) |
| `durations` | pilihan durasi (detik) |
| `ratios` | format: `id`, `name`, `what`, `w` (lebar ikon, px), `say` (dipakai di prompt) |

Aturan prompt (sama dengan katalog): maksimal dua gaya; "Pilihkan untukku" tidak dipadukan dengan
gaya lain. Prompt berbentuk:

```
Buatkan <kinds.say> dengan skill Sulap Motion.
- Topik/produk: <topik>
- Gaya: <name> (<say>)            ← dua gaya: "paduan A (..) + B (..)"; auto: "pilihkan yang paling cocok, tawarkan 3 konsep"
- Target penonton: <penonton>
- Durasi: <n> detik
- Format: <ratios.say>
- Suara: voiceover + efek suara ElevenLabs   ← atau "voiceover ElevenLabs saja, tanpa efek suara" / "efek suara ElevenLabs saja, tanpa voiceover" / "tanpa suara"
```

Baris yang belum diisi dilewati; tanpa jenis video, kalimat pertamanya "Buatkan video motion graphic
dengan skill Sulap Motion."

## Lisensi

MIT. Lihat `LICENSE` dan `CREDITS.md`. Semua video yang kamu hasilkan sepenuhnya milikmu. Tetap
perhatikan ketentuan tiap layanan yang dipakai, misalnya aturan ElevenLabs untuk penggunaan suara
secara komersial.
