# Audio dengan ElevenLabs — voiceover per adegan + efek suara

Modul tambahan Sulap Motion. Wajib dibaca setiap kali video memakai audio: explainer dengan VO,
promo bernarasi, atau video apa saja yang diberi efek suara. Sasarannya: user cukup mengobrol,
lalu audio dibuat, disimpan, disinkronkan, dan ikut masuk ke MP4 tanpa user perlu membuka
aplikasi editor audio.

## 0. Urutannya tidak bisa ditukar: naskah → audio → animasi

Audio dibuat LEBIH DULU, baru animasi dibangun — bukan kebalikannya. Durasi setiap klip VO
menentukan panjang setiap adegan, sehingga animasi langsung klop dengan suara tanpa perlu retime.
Membangun animasi dulu lalu menyesuaikannya dengan VO yang datang belakangan = dua kali kerja dan
dua kali token. Retime (`explainer.md` → "Retime ke VO yang datang belakangan") hanya dipakai bila
user merekam VO sendiri setelah videonya selesai.

**Video tanpa VO** (8-Bit Pixel Art, Grafik balap, atau bila user memintanya): urutannya teks layar → audio →
animasi. Kalimat pembawa fakta tampil selama jumlah kata ÷ 2,5 + 0,5 dtk (tempo baca), atau mengikuti jadwal data
(Grafik balap). `AUDIO_PLAN.vo` kosong, musik menjadi suara utama, dan efek suara mengikuti aksi sesuai resep gaya.

## 1. Pastikan plugin ElevenLabs aktif

ElevenLabs terpasang sebagai **connector/plugin** di aplikasi Claude (menu Plugin › Konektor → ElevenLabs
→ login ke akun). API key tidak dibutuhkan.

- Periksa daftar tool yang tersedia. Connector ElevenLabs umumnya menyediakan tool untuk melihat
  daftar suara (list voices), mengubah teks menjadi suara (generate speech / text to speech), dan
  membuat efek suara (sound effects / sound generation). Nama tool bisa berubah antar versi; pilih
  berdasarkan fungsinya, jangan terpaku pada namanya.
- **Belum tersambung?** Sampaikan ke user dalam satu kalimat: "Plugin ElevenLabs belum tersambung.
  Buka menu Plugin › Konektor, pilih ElevenLabs, login, lalu mulai chat baru." Selama menunggu, lanjutkan
  menulis naskah. Jangan pernah meminta API key.
- **User memilih tidak memakai ElevenLabs?** Video tetap dibuat tanpa audio (atau user merekam
  sendiri → alur retime di `explainer.md`). Naskah VO tetap disusun.

## 2. Naskah VO (`vo-script.md`)

Satu paragraf = satu klip = satu adegan. Susun dalam bentuk tabel dan perlihatkan ke user sebelum
generate, karena proses generate memotong kuota karakter mereka.

```markdown
# Naskah VO: <judul>

Suara: <nama suara> (<id suara>), model <model>, bahasa Indonesia.
Satu paragraf = satu klip = satu adegan (`assets/audio/vo1.mp3` … `voN.mp3`).
Efek suara: `assets/audio/sfx-*.mp3`. Musik: tidak ada, atau `assets/audio/music.mp3` beserta sumber dan lisensinya.

| # | Adegan | Naskah |
|---|---|---|
| 1 | … | … |
```

Ketentuan naskah:
- Kalimat pendek bergaya tutur; angka ditulis dalam huruf ("tiga ratus delapan puluh ribu"),
  singkatan dieja sesuai pengucapannya.
- Patokan durasi bahasa Indonesia ±2,4 kata per detik (terukur 2,1–2,6, tergantung suara). Gunakan
  patokan ini untuk menjaga durasi sesuai brief SEBELUM generate.
- Sebutkan perkiraan kuota: jumlah karakter naskah ≈ jumlah karakter ElevenLabs yang terpakai.
  Contoh: "Naskah ini sekitar 900 karakter, berarti memakai ±900 kredit karakter ElevenLabs."
- Titik tiga (…) atau koma menghasilkan jeda yang alami; jangan memakai tag jeda yang tidak
  didukung.

## 3. Pemilihan suara (sekali pilih, lalu konsisten)

- Ambil daftar suara, saring yang berbahasa Indonesia atau multibahasa. Tawarkan 2–3 opsi dengan
  alasan singkat (hangat/ceria/berwibawa, perempuan/laki-laki), satu direkomendasikan sesuai nuansa
  brief. Kalau user menyebut suara yang pernah dipilihnya di proyek lalu, gunakan suara itu.
- Pakai model suara terbaru yang tersedia di connector (per Nov 2026 `eleven_v4`), yang pelafalan bahasa
  Indonesianya stabil.
- Catat nama + id suara + model di bagian atas `vo-script.md`, agar video berikutnya bisa memakai
  suara yang sama.

## 4. Menghemat kuota

0. **Selalu minta 1 variasi setiap generate.** Secara bawaan tool ElevenLabs menghasilkan lebih dari satu
   variasi (`generations_count` bawaan 2 untuk suara dan 4 untuk jenis lain, per Nov 2026), artinya kuota
   terpotong berlipat. Atur ke 1, kecuali user memang menginginkan beberapa pilihan. Jangan memanggil ulang
   untuk "coba lagi" selama hasilnya masih diproses — itu dihitung generate baru dan ditagih lagi.
   Patokan biaya (diuji Nov 2026): VO `eleven_v4` ≈ 1 kredit per karakter (kalimat 40 karakter = 40 kredit);
   efek suara ±3,3 kredit per detik (0,5 dtk ≈ 1,7; tanpa `duration_seconds` ±5 dtk ≈ 17); musik ±15 kredit per
   detik (22 dtk ≈ 330). Angka `estimate_only` lebih tinggi dari biaya sebenarnya di `credit_costs`.
1. Generate **adegan 1 lebih dulu** sebagai uji suara. Minta user mendengarkan, baru generate
   sisanya.
2. Bila naskah direvisi, generate ulang hanya paragraf yang berubah (misalnya `vo3.mp3` saja),
   bukan semuanya.
3. Jangan generate ulang hanya demi mengubah jeda; jeda cukup diatur lewat `at` di AUDIO_PLAN.

## 5. Efek suara (SFX)

- Bawaan: 3–8 efek per video, khusus di momen yang punya arti: elemen penting muncul (pop),
  transisi besar (whoosh), angka/hasil rampung (ding), benda jatuh/mendarat (thud), kertas (paper
  swish). Tidak di setiap gerakan. Gaya gim (8-Bit Pixel Art) memakai efek di setiap aksi (lompat, koin, tabrak,
  naik level, ketik dialog), sesuai resep gayanya.
- Prompt efek suara memakai bahasa Inggris, singkat dan spesifik: "soft cartoon pop, single, short",
  "quick airy whoosh transition", "bright bell ding notification".
- Satu efek bisa dipakai berulang; cukup generate sekali, lalu tulis beberapa `at`.
- Model efek suara: node `sfx` dengan `eleven_text_to_sound_v3` (per 19 Nov 2026 bisa dipilih di `creative_add_flow_node`,
  begitu juga v2; bila hanya v2 yang ada, pakai v2), dengan `duration_seconds` 0,5–30 dan `loop` (bunyi suasana yang bisa diulang tanpa sambungan). Isi `duration_seconds` sepanjang bunyi yang dibutuhkan;
  durasi di prompt tidak dipatuhi. Tanpa parameter itu hasilnya 0,5–16 dtk, berkas panjang berisi bunyi berulang, dan
  puncak bunyinya bisa di tengah atau di akhir berkas.
- Tanpa ElevenLabs, efek gim 8-bit dibuat `python scripts/sfx_gim.py assets/audio` (`--mp3` bila ada ffmpeg):
  lompat, koin, tabrak, naik-level, power-up, kalah, pilih, dan ketik, bebas dipakai komersial. Gelombang kotaknya
  terdengar keras, jadi volumenya .3–.5.
- **Periksa setiap efek sesudah diunduh.** Cek `file` saja tidak cukup, karena efek yang nyaris senyap tetap lolos.
  ```
  ffmpeg -hide_banner -i sfx-pop.mp3 -af volumedetect -f null - 2>&1 | grep max_volume
  ffmpeg -hide_banner -i sfx-pop.mp3 -af silencedetect=n=-35dB:d=0.08 -f null - 2>&1 | grep -o "silence_[a-z]*: [0-9.]*"
  ```
  - Puncak (`max_volume`) di bawah −18 dB: kuatkan dengan `volume=<−1 − puncak>dB` (puncak hasilnya −1 dB),
    atau generate ulang.
  - Bunyi pertama berlangsung dari `silence_end` pertama (atau dari 0 bila berkas langsung berbunyi) sampai
    `silence_start` sesudahnya. Potong ke bunyi itu dengan fade pendek, sehingga berkas dimulai tepat di bunyinya
    dan `at` = detik momennya:
    `ffmpeg -y -ss <mulai> -i mentah.mp3 -t <panjang+0.15> -af "afade=t=in:d=0.01,afade=t=out:st=<panjang>:d=0.15" sfx-pop.mp3`
    (`-ss` sebelum `-i`, supaya waktu `afade` dihitung dari awal potongan)
  - Tanpa ffmpeg: buka `scripts/vo-pauses.html`, pilih berkas efeknya, dan baca `SEG` untuk letak bunyinya.
- Efek sangat pendek sering tak layak: hasil 0,5 dtk bisa nyaris senyap (−45 sampai −70 dB) atau berulang (lima
  "tik" berderet), dan efek "soft" keluar pelan (±−27 dB). Minta pop ≥ 0,6 dtk dengan `prompt_influence` ±.6;
  efek lembut dikuatkan (cek puncak di atas), bukan diulang; dari berkas yang berderet, ambil satu bunyi saja.
- Penamaan file: `assets/audio/sfx-<nama>.mp3` (sfx-pop, sfx-whoosh, sfx-ding, …).
- Di v2, efek perkusi sekali pukul (kentongan, tiang, beduk) dan ambien sering keluar sangat pelan walau `duration_seconds`
  diisi (−50 sampai −22 dB; ambien ±−32 dB). Prompt kentongan yang sama keluar −36 dB di v2 dan −1,5 dB di v3
  (uji 19 Nov 2026). Cek puncaknya seperti di atas, lalu kuatkan berkas yang pelan ke −1 dB.
- Volume efek di `AUDIO_PLAN`: efek ElevenLabs berpuncak ±0 dB, jadi efek yang berbunyi bersama VO mulai dari .15–.3;
  di sela VO boleh .3–.6. `render_mp4.py` memperingatkan efek yang menutup VO, dengan satu cara ukur: tiap jalur diberi
  pembobotan mirip K (highpass 60 Hz + treble +4 dB di 1,5 kHz) di 16 kHz, yaitu pita bicara, lalu energi efek dibanding
  energi VO di jendela 200 ms (langkah 50 ms) saat keduanya berbunyi. Bersamaan ≥ .3 dtk: di atas −6 dB = menutup;
  .1–.3 dtk: menutup bila lebih keras dari VO. Bunyi terang di atas 8 kHz (klik, tik) hampir tidak menutup ucapan dan
  tidak terhitung di sini; kerasnya dinilai lewat puncak dan telinga.
  `vol` > 1 boleh untuk efek yang tetap pelan (MP4 memakainya; pratinjau browser berhenti di 1).
- Entri efek bisa dipotong tanpa membuat berkas baru: `{at, src, vol, dari, panjang, pudar}` = mulai dari detik `dari`
  di berkas, sepanjang `panjang` dtk, dengan pudar akhir `pudar` dtk (pudar hanya di MP4).
- Nada naik bertingkat (do-re-mi, hitung ulang) dari satu efek: naikkan n semitone dengan panjang tetap,
  `ffmpeg -y -i sfx-ting.mp3 -af "asetrate=44100*<2^(n/12)>,aresample=44100,atempo=<1/2^(n/12)>" sfx-ting-n.mp3`
  (n = 0, 2, 4, 5, 7, 9, 11, 12 untuk tangga mayor; nilai di dalam `< >` dihitung dulu, mis. n = 4 → 1.2599 dan 0.7937).
- **Musik latar: tidak dipakai, kecuali user memintanya atau resep gayanya memakainya** (Mainan kayu 3D, Denah 3D,
  Grafik balap, dan 8-Bit Pixel Art). Cukup satu file `assets/audio/music.mp3` (atau `.wav`) sepanjang video.
  Level: dengan VO, musik ±10–20 dB di bawah VO (`vol` .12–.3; acuan Mainan kayu dan Denah 3D ±10–14 dB, jadi .2–.3);
  tanpa VO, musik jadi suara utama (`vol` .8–1; di gaya gim yang efeknya rapat .5, ±6 LU di bawah efek), karena render
  menormalkan campuran ke −15 LUFS. `render_mp4.py` memutar musik sekali dari detik 0 (diulang hanya dengan
  `loop:true`; musik yang lebih pendek dari video diberi peringatan) dan memudarkannya `pudar` dtk terakhir (bawaan
  1,8; `pudar:0` bila video ditutup pukulan musik), tanpa fade-in dan tanpa ducking; atur levelnya lewat `vol`.
  Musik harus berlisensi untuk dipakai di video user. Sumbernya, yang pertama yang bisa dipakai:
  1. ElevenLabs Music lewat connector: node `music` (per Nov 2026 `eleven_music_v2_5`), `duration_seconds` = durasi
     video, instrumental (`lyrics_type: instrumental`), 1 variasi. Prompt bahasa Inggris berisi suasana, instrumen, tempo,
     dan nada, mis. "cheerful children's playtime music, xylophone, ukulele, glockenspiel, light claps and shaker,
     120 BPM, C major, bouncy, no vocals". Ketukannya tidak dijamin jatuh di detik tertentu; bila gambar harus pas
     ketukan (hitungan Mainan kayu), ukur ketukan pertama dari hasilnya lalu geser jadwal, atau pakai jalan 2.
     Isyarat waktu di prompt (mis. "pukulan di detik 38") juga tidak ditepati. Buat musik sesudah VO diukur dengan
     `duration_seconds` = DUR + 1, ukur tempo dan ketukan pertamanya, sambung per birama di transien bila perlu, dan
     buat pukulan akhir sebagai efek terpisah.
     Pemakaian komersial (kanal yang dimonetisasi, iklan, video klien) hanya boleh di paket ElevenLabs berbayar; di
     paket gratis hasilnya untuk pemakaian pribadi non-komersial dan wajib menyebut "Eleven Music" (syarat ElevenLabs
     per Nov 2026). Bila videonya komersial, tanyakan paket user sekali.
  2. Tanpa ElevenLabs, atau paket gratis untuk video komersial: `python scripts/musik_main.py assets/audio/music.mp3
     --gaya <anak|gim|properti|data> --detik <durasi> [--ketukan <detik hitungan pertama>]`. Gaya `anak` (xilofon,
     ukulele; 120 BPM), `gim` (chiptune; 140), `properti` (piano dan pad tenang; 92), `data` (pluk synth dan tendang
     tiap ketukan; 120). Lagunya digubah kode dari nol tanpa sampel pihak lain, jadi bebas dipakai komersial. `--seed`
     mengganti lagu, `--bpm` dan `--nada` mengubah tempo dan nada. Cukup Python bawaan, jadi jalan juga di claude.ai;
     tanpa ffmpeg keluarannya `.wav`.
  3. Berkas musik milik user yang lisensinya jelas (mis. YouTube Audio Library atau situs stok musik berbayar).

## 6. Menyimpan file ke folder proyek

Seluruh audio wajib tersimpan sebagai file di `assets/audio/` di dalam folder proyek.

**Jalur yang sudah teruji dengan connector ElevenLabs (Sep 2026):**
1. Generate (tool speech / generate in flow) → langsung mengembalikan `flow_id` dan `session_ids`;
   prosesnya berjalan di latar belakang (VO pendek sekitar 5–10 detik). Generate cepat
   (`creative_generate_in_flow`) tidak menerima `model_parameters`, jadi efek dengan `duration_seconds`,
   `prompt_influence`, atau `loop` dan musik dengan `instrumental`, `lyrics_type`, atau `duration_seconds` dibuat
   lewat node: `creative_create_flow` → `creative_add_flow_node` (tipe `sfx`/`music`, parameter di
   `model_parameters`; ubah dengan `creative_update_node`) → `creative_run_flow_nodes`. Hasilnya patuh durasi.
2. Cek status run (tool run status dengan `flow_id` + `session_ids`) sampai `all_completed`.
   Hasilnya berisi `media[].url` (MP3, tautan bertanda tangan yang **kedaluwarsa sekitar 2 jam**)
   dan `duration_secs`. Hasil generate bisa memuat catatan agar tidak memanggil cek status; untuk
   Sulap Motion cek status tetap perlu, karena URL unduhan hanya ada di hasil cek itu. Cek sekali
   per kelompok kecil (3–5 sesi) sesudah ±10–20 detik, karena hasil cek banyak sesi sekaligus sangat
   panjang (tiap URL muncul dua kali).
   Generate yang gagal karena tagihan atau kredit tetap membalas `success: true` beserta `credit_costs`;
   kegagalannya baru terlihat di status (`has_failures`, `error_message` seperti "failed or incomplete payment"
   atau "Insufficient funds"), dan `all_completed` tidak pernah true. Saat itu berhenti, jangan generate ulang,
   dan sampaikan ke user dalam satu kalimat: "Generate ElevenLabs gagal karena tagihan atau kredit akun; selesaikan
   di ElevenLabs lalu kabari saya, atau kita lanjut tanpa ElevenLabs." Sisa kredit tidak bisa dicek dari connector.
   Tanpa ElevenLabs, musik dan efek gim dibuat skrip (§5), dan naskah VO diberikan ke user untuk direkam sendiri.
3. Unduh SEGERA: `curl -sSL --retry 3 -o assets/audio/vo1.mp3 "<url>"`, lalu periksa
   `file assets/audio/vo1.mp3` (harus terbaca "Audio file") dan ukur durasinya.
4. Generate beberapa adegan dalam satu flow (`flow_id` yang sama) agar tetap rapi di akun
   ElevenLabs user.

Kemungkinan lain bila versi connector berbeda:
- Tool mengembalikan file/path → pindahkan/salin ke `assets/audio/` dengan nama yang tepat.
- Tool mengembalikan URL unduhan → unduh (`curl -L --retry 3 -o assets/audio/vo1.mp3 "<url>"`).
- Hasil hanya muncul sebagai pemutar di chat tanpa file atau URL → minta user mengklik unduh pada
  setiap hasil dan menyimpannya di `assets/audio/` dengan nama persis yang kamu sebutkan (tulis
  daftarnya: `vo1.mp3` = adegan 1, …). Tunggu sampai filenya ada sebelum melanjutkan.
- Pastikan setiap file benar-benar audio dan ukur durasinya: `ffprobe -v error -show_entries
  format=duration -of csv=p=0 berkas.mp3`, atau tanpa ffmpeg buka `scripts/vo-pauses.html` lalu
  baca nilai `DUR`.

## 7. Mengatur waktu (AUDIO_PLAN)

Durasi VO yang menentukan timeline, bukan sebaliknya:

```
T1 = 0.6                              # jeda napas di awal
T(n+1) = T(n) + durasi(vo n) + 0.3    # MP3 ElevenLabs sudah berekor senyap ±0,2–0,3 dtk, jadi jeda yang
                                      # terdengar ±0,5–0,6 dtk; tambah 0,2–0,5 untuk ganti babak
       + bagian tanpa VO              # bila ada: hitung mundur kuis (3–4 dtk), aksi tanpa kalimat, jeda dramatis
DUR = T(terakhir) + durasi(vo terakhir) + 1.5   # ekor untuk penutup
```

Adegan ke-n dimulai sedikit sebelum `T(n)` (sekitar 0,3 detik) agar gambar sudah bergerak ketika
suara masuk. Teks/objek yang disebut dalam kalimat muncul tepat di detik kata itu diucapkan (pakai
`SEG` dari `vo-pauses.html` bila butuh presisi per frasa).

Lengkapi `window.AUDIO_PLAN` di `index.html` ("MODUL SUARA Sulap Motion" sudah tersedia di semua
starter):

```js
window.AUDIO_PLAN = {
  vo:  [ {at: 0.6,  src: 'assets/audio/vo1.mp3', vol: 1},
         {at: 13.2, src: 'assets/audio/vo2.mp3', vol: 1} ],
  sfx: [ {at: 1.4,  src: 'assets/audio/sfx-pop.mp3',    vol: .5},
         {at: 12.9, src: 'assets/audio/sfx-whoosh.mp3', vol: .45} ],
  music: null
};
```

**Waktu per kata** (takarir kata demi kata, kata kunci yang menyala tepat saat diucapkan):
- Transkripsikan tiap klip VO dengan tool transkripsi connector (Scribe, `eleven_scribe_v1`; per Nov 2026
  `creative_transcribe_audio`) yang disambungkan ke node suara klip itu di flow yang sama. Terukur 0 kredit
  (18 Nov 2026). Endpoint "with-timestamps" tidak ada di connector, dan API key tidak boleh diminta.
- Simpan hasilnya di samping audionya: `assets/audio/vo1.json`, format Scribe
  `{"words":[{"text","type","start","end"}]}` dalam detik sejak awal klip.
- Sifat datanya: kata pertama selalu 0,00; ada kata berdurasi nol; akhir kata terakhir melewati durasi klip
  ±0,04–0,08 dtk. Scribe menyalin ejaan naskah, jadi transkripsi ini bukan cek lafal. Pada kata berderet (hitungan
  "Satu! Dua! Tiga!") waktunya bisa meleset sampai 0,55 dtk, jadi awal kata diambil dari onset energi:
  `silence_end` dari `ffmpeg -i vo.mp3 -af silencedetect=n=-30dB:d=0.05 -f null -`, dicocokkan berurutan dengan
  kata Scribe.
- Halaman yang dibuka lewat `file://` tidak bisa membaca JSON lokal, jadi isi `voN.json` ditempel ke halaman
  sebagai konstanta (`const VO1={"words":[…]}`), lalu diubah ke detik video:
  ```js
  // j = isi voN.json, at = `at` klip itu di AUDIO_PLAN, dur = durasi MP3 → [[kata, mulai, selesai], …]
  // tag arah eleven_v4 ([shouting], [takes a deep breath] = beberapa kata) dibuang; titik/koma akhir dibuang (tanda baca
  // hanya bila perlu); peta = ejaan lafal → tampilan, mis. {Erte:'RT'}
  function kataScribe(j,at,dur,peta={}){let tag=0;const w=j.words.filter(x=>{if(x.type!=='word')return false;
    const t=x.text.trim(),buang=tag||t.startsWith('[');tag=buang&&!t.endsWith(']');return !buang;});
    return w.map((x,i)=>{const a=Math.min(x.start,dur),b=Math.min(x.end,dur),n=i+1<w.length?Math.min(w[i+1].start,dur):dur;
      const k=x.text.replace(/[.,]+$/,'');return [peta[k]||k,at+a,at+(b>a?b:n)];});}
  ```
  Takarir di starter kanvas dan data memakai `[kata, detik]`: `kataScribe(VO1,.6,5.92).map(([k,a])=>[k,a])`.
- Takarir kata demi kata dipotong per potongan pendek, bukan per kalimat utuh: ±36 huruf per potongan untuk bar
  takarir 860 px (satu baris PS1 ±22 huruf), pecah di jeda ≥ .25 dtk. Tiap potongan tampil dari kata pertamanya sampai
  kata pertama potongan berikutnya:
  ```js
  // kata = keluaran kataScribe → [{teks, dari, sampai, kata:[[kata, mulai, selesai], …]}, …]
  function potongTakarir(kata,maks=36){const out=[];let cur=[];for(const w of kata){const teks=cur.map(c=>c[0]).concat(w[0]).join(' ');
    if(cur.length&&(teks.length>maks||w[1]-cur[cur.length-1][2]>=.25)){out.push(cur);cur=[];}cur.push(w);}
    if(cur.length)out.push(cur);
    return out.map((c,i)=>({teks:c.map(x=>x[0]).join(' '),dari:c[0][1],sampai:i+1<out.length?out[i+1][0][1]:c[c.length-1][2],kata:c}));}
  ```
- Tanpa connector (VO rekaman sendiri), bagi durasi tiap frasa (`SEG` dari `vo-pauses.html` atau `silencedetect`) menurut panjang huruf,
  bukan rata per kata:
  ```js
  // seg = [mulai, selesai] satu frasa, kata = ['Tiap','hari','Bumi',…] → [[mulai, selesai], …] per kata
  function waktuKata(seg,kata){const n=kata.reduce((s,k)=>s+k.length+1,0);let t=seg[0];
    return kata.map(k=>{const a=t;t+=(seg[1]-seg[0])*(k.length+1)/n;return [a,t];});}
  ```
  Periksa hasilnya dengan potret di detik kata kunci; geser manual kata yang meleset jelas.

Volume: VO 1; SFX .15–.3 bila bersamaan dengan kalimat, .3–.6 di sela kalimat; musik .12–.3 (lihat §5). Saat MP4
dirender, semuanya dinormalisasi ke sekitar -15 LUFS.

Modul suara di starter sudah mengurus: audio mengikuti scrub `?debug=1`, jeda, dan loop; bila
browser memblokir autoplay bersuara, video ditahan di frame awal lalu mulai bersamaan dengan suara
pada klik/tombol pertama. Bagian itu jangan diubah; cukup isi `AUDIO_PLAN`.

## 8. Ekspor MP4 bersuara

```
python3 <folder-skill>/scripts/render_mp4.py <folder-proyek>            # 30 fps
python3 <folder-skill>/scripts/render_mp4.py <folder-proyek> --sampai 8  # uji 8 detik pertama
python3 <folder-skill>/scripts/render_mp4.py <folder-proyek> --padu-ulang  # AUDIO_PLAN saja yang berubah: tanpa render frame
python3 <folder-skill>/scripts/render_mp4.py <folder-proyek> --dari 12 --sampai 20 --crf 23   # satu bagian, berkas lebih kecil
```

Memerlukan Python 3, Google Chrome, dan ffmpeg (tanpa Node). Skrip memotret setiap frame setelah
seek (tidak ada frame drop), memadukan VO + SFX (+ musik dan `loops`) sesuai `AUDIO_PLAN`, lalu menormalisasi
loudness. Audio selalu dipotong pas di `DURATION`, jadi video tidak ikut terpotong. Di akhir skrip mencetak jumlah
frame dan puncak sejati: frame yang kurang diberi peringatan, dan puncak di atas −1 dBTP diturunkan otomatis. Hasilnya: `<nama-folder>.mp4` di dalam folder proyek. Untuk 9:16, starter sudah mengatur
`OPENER.W/H`; skrip menyesuaikan ukurannya.

Sebelum render penuh, jalankan `--sampai 8` lalu minta user menontonnya sebentar: apakah suara
sudah pas dengan gambar? apakah volume efek tidak menenggelamkan VO?

## 9. Daftar periksa audio

- [ ] Naskah diperlihatkan + perkiraan jumlah karakter disebutkan SEBELUM generate
- [ ] Nama suara, id, dan model tercatat di `vo-script.md`
- [ ] Adegan 1 diuji dulu, baru adegan lainnya
- [ ] Semua file ada di `assets/audio/` dengan nama baku, durasinya sudah diukur
- [ ] Timeline mengikuti durasi VO (T1…Tn), bukan VO yang dipaksa masuk ke timeline lama
- [ ] SFX hanya di momen penting, volumenya di bawah VO; musik hanya bila diminta atau dipakai resep gaya, dan sumbernya berlisensi (§5)
- [ ] Tiap efek suara sudah dicek puncak dan letak bunyinya, lalu dipotong atau dikuatkan bila perlu
- [ ] Render uji `--sampai 8` sudah ditonton user sebelum render penuh
