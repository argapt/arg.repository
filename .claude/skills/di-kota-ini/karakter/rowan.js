/* =====================================================================================================
   ROWAN, tokoh utama — gaya 11 "Di kota ini" (kota balok 3D). Dipakai berulang di banyak cerita.
   Nama: Rowan. Ciri tetap: rambut oranye (gaya 'acak'), baju putih polos, celana cokelat.
   Disisipkan SESUDAH fungsi tokoh(), eks(), bicara() di index.html (lihat perakit di karakter/README.md).

   ATURAN MULUT (berlaku untuk SEMUA tokoh, bukan hanya tokoh utama):
   - Narasi VO tidak menggerakkan mulut. Wajah dasar saja (netral / senyum / tegang / ...).
   - Mulut bergerak HANYA saat kalimat dialog dalam tanda kutip diucapkan
       aku berkata, "..."     -> Rowan         (k:'rowan')
       dia berkata, "..."     -> tokoh lain    (k:'lain')
   - Jendela waktunya dibuat otomatis oleh .claude/skills/di-kota-ini/karakter/alat/ucapan.py dari naskah + Scribe, hasilnya const UCAP.
   Pakai: mulut(ROWAN, t, 'rowan', 'netral')  -- bukan bicara() langsung.
   ===================================================================================================== */
const ROWAN_DEF={baju:{j:'polos',w1:'#f6f5f0'},celana:'#7a4a24',rambut:['acak','#ee7413',3]};
const ROWAN=tokoh(ROWAN_DEF);   // Rowan: seluruh cerita dari sudut pandangnya (VO orang pertama, 'I')

/* UCAP (const, wajib ada SEBELUM berkas ini; boleh []): [{k:"rowan"|"lain", a:detik mulai, b:detik selesai}] dalam detik video. Kosong = tidak ada dialog = mulut tidak pernah bergerak. */
const ucapAktif=(t,k)=>UCAP.some(u=>(!k||u.k===k)&&t>=u.a&&t<=u.b);
/* k: 'rowan' atau 'lain'; dasar: wajah di luar dialog. Panggil di tiap frame (dari render(t)). */
function mulut(tk,t,k='lain',dasar='netral'){if(ucapAktif(t,k))bicara(tk,t,dasar);else eks(tk,dasar);}
