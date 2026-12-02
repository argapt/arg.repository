/* =====================================================================================================
   TOKOH UTAMA — gaya 11 "Di kota ini" (kota balok 3D). Dipakai berulang di banyak cerita.
   Ciri tetap: rambut oranye (gaya 'acak'), baju putih polos, celana cokelat.
   Disisipkan SESUDAH fungsi tokoh(), eks(), bicara() di index.html (lihat perakit di karakter/README.md).

   ATURAN MULUT (berlaku untuk SEMUA tokoh, bukan hanya tokoh utama):
   - Narasi VO tidak menggerakkan mulut. Wajah dasar saja (netral / senyum / tegang / ...).
   - Mulut bergerak HANYA saat kalimat dialog dalam tanda kutip diucapkan
       aku berkata, "..."     -> tokoh utama   (k:'utama')
       dia berkata, "..."     -> tokoh lain    (k:'lain')
   - Jendela waktunya dibuat otomatis oleh .claude/skills/di-kota-ini/karakter/alat/ucapan.py dari naskah + Scribe, hasilnya const UCAP.
   Pakai: mulut(tokoh, t, 'utama', 'netral')  -- bukan bicara() langsung.
   ===================================================================================================== */
const TOKOH_UTAMA_DEF={baju:{j:'polos',w1:'#f6f5f0'},celana:'#7a4a24',rambut:['acak','#ee7413',3]};
const UTAMA=tokoh(TOKOH_UTAMA_DEF);

/* UCAP: [{k:'utama'|'lain', a:detik mulai, b:detik selesai}] dalam detik video. Kosong = tidak ada dialog = mulut tidak pernah bergerak. */
if(typeof UCAP==='undefined')var UCAP=[];
const ucapAktif=(t,k)=>UCAP.some(u=>(!k||u.k===k)&&t>=u.a&&t<=u.b);
/* k: 'utama' atau 'lain'; dasar: wajah di luar dialog. Panggil di tiap frame (dari render(t)). */
function mulut(tk,t,k='lain',dasar='netral'){if(ucapAktif(t,k))bicara(tk,t,dasar);else eks(tk,dasar);}
