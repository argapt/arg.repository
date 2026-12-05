# Rowan — tokoh utama versi littlecity

Lembar ekspresi: `kota-kecil/rowan-ekspresi/lembar-ekspresi.jpg` · seluruh badan: `kota-kecil/rowan-ekspresi/rowan-badan.jpg`
Kode: `kota-kecil/mesin/entri/tokoh.ts` (dibundel ke `kota-kecil.js`) · halaman contoh: `kota-kecil/rowan-ekspresi/index.html`

| | |
|---|---|
| Bentuk | figur warga littlecity (kepala bulat besar, badan kacang, lengan dan kaki kotak, garis tinta), tinggi 0,46 satuan dunia |
| Rambut | oranye `#ee7413`, menutup atas kepala, **poni lancip** lima ujung segitiga sampai dekat alis |
| Baju | jumper hijau `#2f8a4a` berhoodie (tudung jatuh di tengkuk), resleting atas terbuka berbentuk V dengan kaos putih `#f6f5f0`, resleting tertutup di bawahnya, saku kanguru |
| Celana | cokelat `#7a4a24`; sepatu dan kulit dari palet littlecity (kulit `#f6d2b4`) |
| Wajah | sederhana: **mata titik** hitam, **alis garis melengkung seperti huruf U terbalik (∩)**, **mulut garis**; warna tinta `#3a2f2a` |
| Suara | Town Story Narrator (`PIQKGLU4IzkvudZ9Jh44`), `eleven_v4`, bahasa Inggris |

## Ekspresi (`wajah`)
| Nama | Alis | Mata | Mulut | Pakai untuk |
|---|---|---|---|---|
| `netral` | ∩ lembut, datar | titik | garis lurus | narasi, wajah dasar |
| `senyum` | ∩ sedikit naik | titik | lengkung U | ketenangan palsu, ramah |
| `tegang` | ujung dalam naik | titik agak besar | garis turun tipis | curiga awal, cemas |
| `kaget` | ∩ tinggi | titik besar | "o" kecil | temuan, twist |
| `marah` | ujung dalam turun tajam | titik | ∩ (cemberut) | konfrontasi |
| `sedih` | ujung dalam naik | titik kecil | ∩ (cemberut) | kehilangan, penyesalan |
| `curiga` | satu turun, satu naik | garis menyipit | miring ke samping | menyelidik |
| `seringai` | tidak simetris | titik | satu sudut naik | tokoh lain yang menyimpan rahasia, twist jahat |
| `ngantuk` | ∩ rendah | tertutup (lengkung) | senyum tipis | malam, tidur, pingsan |
| `menangis` | ujung dalam naik | tertutup + air mata biru | ∩ (cemberut) | akhir yang pahit, penyesalan |
| `teriak` | ujung dalam turun | titik | "o" besar | jeritan, tokoh lain yang berteriak |

Saat bicara (`buka: true`) mulut menjadi oval gelap yang ukurannya mengikuti ekspresi; alis dan mata tetap.

## Cara pakai di halaman
```js
const ROWAN = KOTA_.tokoh({rupa:'rowan', nama:'rowan'});          // sekali, sesudah buatKota
const PENJAGA = KOTA_.tokoh({rupa:1234, nama:'penjaga'});          // warga littlecity seed 1234, juga berwajah
// di render(t), SEBELUM KOTA_.seek(t):
ROWAN.atur({x, z, arah:0, pose:'walk', fase, wajah:'tegang', buka:mulutBuka(t,'rowan')});
```
- `arah` derajat: 0 = menghadap +z (selatan), 90 = +x, 180 = −z, 270 = −x.
- `pose`: pose littlecity (`stand`, `walk`, `run`, `sit`, `look`, `wave`, `chat`, `carry`, `cover`, `panic`, `clap`, `read`, `lie`, …).
  `walk`/`run`: `fase` 0..1 per dua langkah, naikkan sesuai jarak (±0,22 satuan per fase penuh) supaya kaki tidak tergelincir.
  Pose diam: `fase` = detik (gerak kecil sendiri).
- `y` bawaan tanah di (x, z) (`KOTA_.tanah`); isi sendiri untuk tangga, dermaga, atau atap.
- `tampak:false` menyembunyikan tokoh. Tinggi mata untuk kamera POV: `ROWAN.tinggiMata` (±0,37).
