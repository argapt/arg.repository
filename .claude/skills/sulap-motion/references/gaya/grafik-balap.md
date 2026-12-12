# Grafik balap

Satu dari gaya dunia di `references/gaya-dunia.md`. Baca dulu "Aturan bersama" di sana; aturan itu tetap berlaku untuk gaya ini.

Grafik batang balapan (bar chart race) bergaya berita data di layar gelap, **tanpa VO**: suaranya musik dan efek
suara. Latarnya biru tua bervinyet. Bar berwarna menurut bendera atau identitas tiap pesaing, ujungnya membulat, dan
di ujung itu ada bendera bulat bertepi putih serta angka nilai. Tahun berjalan terus per tahun dari tahun awal ke
tahun akhir tanpa berhenti; bar-bar tumbuh, saling menyalip, dan meluncur naik-turun mengikuti peringkat, sementara
tahun besar transparan di belakangnya berganti tiap tahun (termasuk tahun hasil interpolasi). Di bawah grafik ada
garis waktu dengan kenop dan penanda peristiwa merah, lalu baris sumber data. Stiker kuning "SALIP!" memantul setiap
kali satu pesaing naik ke peringkat yang tampak, dan juara baru mendapat lencana "NO. 1". Saat satu pesaing disorot,
yang lain meredup dan bar sorotan berpendar. Teks di layar cukup judul, anak judul, sumber, stiker, dan label singkat.

Contoh lengkap: `assets/contoh/grafik-balap.html` (sumber potret katalog; 16:9, dan 9:16 lewat `?r=916`). Salin
sebagai titik awal, lalu ganti dunia, adegan, teks, dan topiknya; adegan contoh tidak boleh tersisa.

**Cocok untuk**: perbandingan negara, provinsi, kota, atau tim dari waktu ke waktu; "siapa menyalip siapa"; sejarah angka
(penduduk, produksi, pengguna, medali); berita data. **Data wajib nyata dan bersumber** di baris sumber; data rekaan
ditandai "data contoh" di anak judul, pil, dan baris sumber.

**Starter dan setelan**
- `assets/starter-explainer-data.html`: satu kanvas 2D yang digambar ulang `render(t)` tiap frame, dengan jam `tl`,
  kontrol, dan MODUL SUARA. Perkakas gaya ini ada di contoh: jadwal tahun Hermite monoton, `urutan()` dan
  `peringkat()` berbasis waktu, `MOMEN`, `batang()`, `bendera()`, stiker "SALIP!", lencana "NO. 1", pil "MUNDUR KE …",
  pita, garis waktu, tahun hantu, dan templat `AUDIO_PLAN`. Salin contohnya, lalu ganti `DATA`, warna seri, dan teks;
  kalimat per kata (`DATA.kalimat`, tata letak `L.kalimat`) diambil dari starter bila cerita butuh kalimat layar.
- Rasio: `TEGAK=q.get('r')==='916'`. Pakai `L` 9:16 dari contoh, yang sudah di zona aman Shorts.
- **9:16** (x 70–930, y 150–1500): judul (72,200), anak judul y 248, pil berakhir di x 926 (pil yang menabrak judul
  turun ke bawah anak judul); grafik `x0` 430 (nama terpanjang 330 px di 40 px muat di kiri), `xMaks` 850, 6 baris
  y 450 + 120·n (`yBawah` 1112, angka skala y 372); tahun hantu 190 px rata kanan x 926, y 1300; garis waktu y 1380,
  x 115–885; sumber dua baris y 1464/1498, dipecah per kata bila lebih dari 860 px (`bagi()`). `xTepi` 926 (16:9: 1850)
  membatasi angka skala, stiker, dan pita.
- **Letak label** (kedua rasio): stiker "SALIP!" di kanan nilai pada barisnya sendiri bila muat sampai `xTepi`
  (celah 34 px untuk ekor); kalau tidak, di atas bendera pada celah antarbaris (pusat y − 0,38·jarak, tinggi 1,5×fs),
  sehingga tidak menutup nilai atau bendera baris lain. Letaknya dipilih sekali per momen (`ujungNilai(i, t+0,8)`).
  Lencana "NO. 1" di dalam bar pemimpin, kiri bendera, tinggi 0,66×h bar. Pita selisih di kanan nilai bila muat;
  kalau tidak, di atas bar rata kanan ke `xTepi`, dan di baris teratas angka skala di bawahnya memudar. Pil "MUNDUR"
  di tengah grafik (x tengah `x0`–`xMaks`, y baris 2,5).
- Huruf: **Plus Jakarta Sans 800** untuk judul kapital (+1 px), nama, stiker, pil, dan pita; 600 untuk anak judul
  dan sumber. **Barlow 800** untuk nilai, **Barlow 700** untuk angka skala dan tahun garis waktu, **Barlow Condensed 800**
  untuk tahun hantu, lencana bar, dan "NO. 1". Muat semuanya lewat `document.fonts.load(...)` sebelum `ready`, karena
  kanvas tidak menunggu font.
- Ukuran di 9:16 (1080): judul 44, anak judul 34, nama 40, nilai 48, skala 32, tahun hantu 190 (−6 px), stiker 40,
  pil MUNDUR 40, NO. 1 44, garis waktu 34, sumber 30. Di 16:9 semua ≥ 34 (judul 44, nama 40, nilai 46, stiker 46,
  pil MUNDUR 44, tahun hantu 300).
- Palet wajib:
  - Latar radial: #141c36 → #0f1528 → #070a12. Judul #d3d8ea, anak judul dan sumber #8d93b0.
  - Bar: merah #de4a55, ungu #7366c4, merah muda #e7629b, toska #30af9e, biru #549de3, kuning #fecb4f. Lebih dari
    6 seri: seri ke-7 dst. memakai ulang warna seri yang tidak pernah tampak bersamaan dengannya (di contoh
    Sulawesi Selatan dan Banten sama-sama kuning).
  - Pil MUNDUR: isi #0c1122 α .92, tepi 3 px dan teks #fcd75a. Lencana NO. 1 #fcd34d dengan teks #1a1206.
  - Redup: α .42, nama #6e7387, nilai #8a8fa3. Sorotan: nama #fae286, pendar warna bar.
  - Tahun hantu putih α .2, sumbu putih α .35, kisi α .05.
  - Garis waktu: jalur #b0b8d5 α .22, isi #f7ca5b, peristiwa #ff4d5e. Stiker #fcd34d/#1a1206. Pita: isi #10261c α .94,
    tepi #3ee08a, teks #5cf0a0.

**Resep teknis**
- Tahun dari kunci `jalan:[[detik,tahun],…]` yang disambung Hermite monoton (kemiringan Fritsch–Carlson: 0 di ujung dan
  di kunci tahan), jadi tahun mengalir tanpa berhenti melewati kunci antara; dua kunci bertahun sama = tahan. Pola acuan:
  tahun akhir tampil ±1,7 dtk, putar balik ke tahun awal dalam 0,8 dtk, tahan 0,4 dtk, balapan sampai tahun akhir
  dengan kunci antara tiap ±4 dtk berkemiringan hampir sama (contoh: 49 tahun dalam 13,3 dtk, laju ±2,2–4,5 tahun/dtk),
  lalu tahan ±1,8 dtk. Nilai diinterpolasi linear antartitik data; `null` = belum ada, seri muncul di titik data
  pertamanya. Tahun hantu = `Math.round(tahun)`, jadi tiap tahun tampil, termasuk tahun interpolasi.
- **Peringkat lunak berbasis waktu** membuat bar meluncur, bukan melompat, dan tiap tukar tempat meluncur penuh
  ±0,4 dtk berapa pun selisih nilainya (selisih 0,1 % tetap bertukar):
```js
function urutan(yr){const v=DATA.seri.map(s=>nilai(s,yr)),r=[];v.map((_,i)=>i).sort((a,b)=>(v[b]??-1)-(v[a]??-1)||a-b).forEach((i,n)=>r[i]=n);return {v,r};}
function peringkat(t){const U=urutan(tahunPada(t)),r=U.r.map(()=>0);let wt=0;   // urutan keras dirata-rata berbobot (1−u²)² selama ±0,2 dtk
  for(let n=-24;n<=24;n++){const u=n/24,w=(1-u*u)**2,R=urutan(tahunPada(t+u*.2)).r;R.forEach((x,i)=>r[i]+=w*x);wt+=w;}
  return {v:U.v,k:U.r,M:Math.max(...U.v.filter(x=>x!=null)),r:r.map(x=>x/wt)};}
// y baris = y0 + r[i]·jarak ;  k = urutan keras (pemimpin = k.indexOf(0))
```
- Blur gerak tegak: `dy=(r(t)−r(t−.04))·jarak`; bila |dy|>1,5 gambar tiga salinan bar α .16 di `y−dy·g·.7`.
- Skala: `k=(xMaks−x0−d/2)/M`, sehingga bar teratas selalu berakhir di `xMaks`. Angka skala berjalan ikut `k` dengan
  langkah tetap (mis. 10, mayor 20) dan memudar di tepi kanan, sedangkan garis kisi dibuat setipis α .05.
- Bar = jalur kotak berujung setengah lingkaran, gradasi mendatar `shade(warna,.62) → warna`, kilap atas putih α .26 → 0,
  dan dasar gelap α .2. Bar sorotan diberi `shadowBlur 46` sewarna.
- Bendera bulat digambar di kanvas: klip lingkaran, isi bendera, lalu kilap atas, tepi putih 3 px α .9, dan bayangan
  (+2,+5). `bendera()` di contoh memuat 16 negara: ID, SG, TH, VN, PH, MY, JP, BD, IN, CN, US, MX, BR, KR, EG, PK. Untuk
  wilayah tanpa bendera sederhana, pakai lencana bulat berwarna bar (gelap .55) berisi kode resmi 2 huruf (mis. ISO
  3166-2: JB, JI, BT, SN).
- Bendera negara lain dirakit dari primitif di `bendera()`, dengan ukuran relatif terhadap jari-jari `r`: `pita(warna,bobot)`
  mendatar, `pita(warna,bobot,true)` tegak, `isi(warna)`, `bulatan(cx,cy,R,warna)`, `bint(cx,cy,R,warna,n)`, dan segitiga
  `moveTo/lineTo`. Contoh: Jepang = putih + bulatan merah r .46; Meksiko = pita tegak hijau-putih-merah + lambang cokelat
  r .17; Pakistan = hijau + pita putih ¼ kiri + bulan sabit (dua bulatan) + bintang. Tambahkan satu cabang `kode` per
  negara topik.
- `MOMEN` dipindai sekali saat halaman dimuat (120 sampel/dtk, urutan keras): `tik` = tahun bulat berganti saat tahun
  maju, `salip` = seri naik ke peringkat di dalam baris tampak (`juara` bila naik ke no. 1; seri yang baru muncul tidak
  dihitung), `mundur` = pil MUNDUR. Stiker "SALIP!" untuk seri mana pun tampil 1,6 dtk dengan `bk(u/.3)` dan goyang
  `1+.03·sin(9u)`, miring −4°, ekor segitiga ke arah nilai atau bendera. Juara baru memakai lencana "NO. 1" 2,2 dtk,
  bukan stiker; `DATA.no1` menambah jendela lencana (pembuka dan penutup). Sorotan berupa jendela
  `DATA.sorot=[[seri,dari,sampai],…]`, jadi seri yang disorot boleh berganti.
- Teks pembawa fakta tanpa VO: judul, anak judul, sumber, stiker, lencana, pil MUNDUR, pita selisih, dan label
  peristiwa di garis waktu. Bila cerita butuh, kalimat pendek dua baris di atas grafik menggantikan VO: kata menyala
  ±0,2 dtk per kata, kata kunci kuning, tampil ≥ jumlah kata ÷ 2,5 + 0,5 dtk. Label dan kalimat bertahun hanya menyebut
  tahun titik data, bukan tahun salip hasil interpolasi.
- Suara: `AUDIO_PLAN.vo` kosong, `music:{src:'assets/audio/music.mp3',vol:1}` (vol .5–1: tanpa VO musik jadi suara utama,
  efek penting ±6 dB di atas musik; render menormalkan campuran ke −15 LUFS), efek dari `MOMEN`: "tik" tiap 5 tahun (atau tiap tahun), "whoosh" 0,15 dtk sebelum
  tiap salip, "ding" saat juara baru, bunyi putar balik 0,25 dtk sesudah pil MUNDUR muncul. Templatnya ada di komentar
  MODUL SUARA contoh. Musik tanpa ElevenLabs: `python scripts/musik_main.py assets/audio/music.mp3 --gaya data
  --detik <durasi>`.
- Garis waktu: `x=lerp(x0,x1,(tahun−awal)/(akhir−awal))`, isi kuning sampai kenop, kenop putih r 11 dengan halo kuning
  α .3 r 19, label tahun putih bila sudah lewat dan #6f7693 bila belum.

**Gerak khas** (alur acuan, tanpa VO): bar tumbuh dari sumbu satu per satu (jeda 0,06 dtk per peringkat) di tahun
akhir; pemimpin berlencana "NO. 1" dan disorot, yang lain meredup dalam 0,35 dtk. Pil "MUNDUR KE <tahun awal>" pop,
tahun berputar balik dengan bar berblur, lalu tahun berjalan terus per tahun, bar memanjang dan saling menyalip dengan
luncuran berblur, stiker "SALIP!" memantul, lencana "NO. 1" pop untuk juara baru, angka skala bergeser saat sumbu
menyesuaikan, dan tahun hantu berganti tiap tahun. Tahun hanya ditahan di puncak cerita (mis. titik data salip
terpenting, ±1–2 dtk, boleh dengan zoom 1,12) dan di akhir. Di akhir tahun tertahan, pemimpin disorot lagi, dan pita hijau
selisih (mis. "unggul 7,6 juta") pop. Untuk berita buruk, latar boleh berubah merah marun (#23101d) sesaat.

**Jebakan**
- Baris lebih dari jumlah tampak (6 di kedua rasio) yang terpotong tepi tampak seperti galat: pudarkan menurut posisi,
  `tampak=cl((baris−.3−pos)/.7)·cl((pos+.7)/.7)`, sehingga baris keluar-masuk dengan halus. `DATA.seri` memuat semua
  seri yang pernah masuk 6 besar selama rentang tahun, supaya 6 baris tampak selalu 6 besar yang benar.
- Tahun hantu yang terlalu lebar menimpa nilai baris bawah; jaga sisi kirinya di kanan nilai terpanjang baris 5–6
  (9:16: 190 px rata kanan di x 926, y 1300, di bawah baris terakhir).
- Mengukur teks sebelum font termuat (pil, stiker, pita) menggeser semuanya sekali di frame awal.
- Interpolasi antartitik data bukan data: tulis "(antarsensus diinterpolasi)" atau yang setara di sumber, begitu juga
  perubahan batas wilayah (contoh: "Jawa Barat s.d. 1990 termasuk Banten").

**Jangan** menyalin watermark atau nama kanal, kalimat ajakan acuan, topik ekonomi Asia Tenggara acuan, atau logo
penyedia data; jangan menyajikan angka rekaan sebagai data nyata.
