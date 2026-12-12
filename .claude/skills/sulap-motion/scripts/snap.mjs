/* =========================================================
   CEK VISUAL: memotret beberapa detik penting, bukan merender semuanya.

   AI tidak dapat menonton video — yang bisa ia lakukan hanyalah MELIHAT frame.
   Skrip ini menghentikan timeline di detik yang diminta (OPENER.seek), menunggu
   browser rampung menggambar (sama persis dengan render_mp4.py), lalu mengambil
   gambar. 6–20 frame sudah memadai untuk menilai satu explainer; JANGAN merender
   seluruh frame hanya untuk mengecek — render penuh itu tugas render_mp4.py, dan
   hanya kalau user meminta MP4.

   Kebutuhan: Node 22 atau lebih baru + Google Chrome (atau Edge/Chromium) yang sudah
   terpasang. Tanpa npm install. Tanpa Node: cek manual lewat ?debug=1.

   Cara pakai (dari folder proyek, tanpa server; file dibuka lewat file://):
     node <folder-skill>/scripts/snap.mjs shots 1 3.5 8 12 20
     node <folder-skill>/scripts/snap.mjs shots 1 3.5 8 --tegak          # versi 9:16 (?r=916)
     node <folder-skill>/scripts/snap.mjs shots 4 --nilai "OPENER.W+'x'+OPENER.H"
     node <folder-skill>/scripts/snap.mjs shots 1 3.5 8 --jpg              # JPEG: jauh lebih cepat untuk gaya berbutir/berderau
     URL="file:///C:/proyek/index.html?clean=1" node <folder-skill>/scripts/snap.mjs shots 1 3.5 8
   Hasilnya: shots/t1_00.png, shots/t3_50.png, ... (.jpg dengan --jpg) — susun menjadi lembar
   kontak (PIL/ffmpeg tile) lalu NILAI dengan mata: ada teks terpotong? saling
   tumpuk? teks muncul sebelum kamera berhenti? masih terasa seperti slide?
   --nilai "<ekspresi JS>" mencetak nilai ekspresi itu di tiap detik (posisi benda di layar,
   jadwal unsur, dan sebagainya; lihat "Kontrak halaman" di SKILL.md).

   Halaman wajib menyediakan window.OPENER = { W, H, ready, seek(t) } — seluruh
   starter dalam skill ini sudah memenuhinya. ?clean=1 menahan autoplay & panel.
   ========================================================= */
import { pathToFileURL } from 'node:url';
import { mkdir, writeFile } from 'node:fs/promises';
import { bukaHalaman } from './chrome-cdp.mjs';

const arg = process.argv.slice(2), tegak = arg.includes('--tegak'), jpg = arg.includes('--jpg');
const iN = arg.indexOf('--nilai'), ekspr = iN >= 0 ? arg[iN + 1] : null;
const [outDir, ...times] = arg.filter((a, i) => a !== '--tegak' && a !== '--jpg' && (iN < 0 || (i !== iN && i !== iN + 1)));
if (!outDir || !times.length || !times.every(s => Number.isFinite(Number(s)))) { console.log('cara pakai (detik dipisah spasi, desimal pakai titik): node snap.mjs <folder-hasil> <detik> [<detik> ...] [--tegak] [--jpg] [--nilai "<ekspresi JS>"]'); process.exit(1); }
let URL = process.env.URL || pathToFileURL(process.cwd()).href + '/index.html?clean=1';
if (tegak) URL += (URL.includes('?') ? '&' : '?') + 'r=916';
await mkdir(outDir, { recursive: true });

let c, info;
try { ({ c, info } = await bukaHalaman(URL, tegak)); } catch (e) { console.log('GAGAL:', e.message); process.exit(1); }
if (tegak && info.H < info.W) console.log(`PERINGATAN: halaman tetap ${info.W}×${info.H}; tulis const TEGAK=true di salinannya.`);
for (const ts of times) {
  const t = Number(ts);
  await c.seek(t);
  await writeFile(`${outDir}/t${t.toFixed(2).replace('.', '_')}.${jpg ? 'jpg' : 'png'}`, await c.potret(info.W, info.H, 1, jpg ? 'jpeg' : 'png'));
  if (ekspr) console.log(`${t}: ${JSON.stringify(await c.nilai(ekspr).catch(e => 'GALAT ' + e.message))}`);
  else process.stdout.write(`${t} `);
}
if (c.galat.length) console.log('\nPAGEERROR', c.galat.join(' | '));
await c.tutup(); console.log(`\nberes (${info.W}×${info.H})`);
process.exit(0);   // jangan menunggu pegangan yang tertinggal (soket, proses anak): skrip selalu selesai sesudah "beres"
