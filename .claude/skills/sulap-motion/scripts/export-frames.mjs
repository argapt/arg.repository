/* =========================================================
   Mengekspor opener menjadi deretan PNG, satu frame demi satu frame (cadangan
   tanpa audio; jalur utama MP4 adalah render_mp4.py).

   Ini bukan rekam layar: skrip MENGATUR waktu timeline, menunggu browser
   rampung menggambar, barulah memotret. Karena itu tidak ada frame yang
   hilang meskipun satu frame memakan waktu 300 ms untuk dirender.

   Kebutuhan: Node 22 atau lebih baru + Google Chrome yang sudah terpasang (tanpa npm install).
   Proyek multi-file dengan module lokal butuh server:
     python -m http.server 5178      (di folder proyek, pada jendela terpisah)

   Cara pakai:
     node <folder-skill>/scripts/export-frames.mjs
     ffmpeg -framerate 60 -i frames/f%05d.png -c:v libx264 -pix_fmt yuv420p -crf 16 opener.mp4
   Env: URL, FPS (60), OUT (frames), SCALE (1 = ukuran OPENER.W×H, 0.5 = separuhnya), TEGAK=1 (?r=916).
   ========================================================= */
import { mkdir, writeFile } from 'node:fs/promises';
import { bukaHalaman } from './chrome-cdp.mjs';

const tegak = process.env.TEGAK === '1';
let URL = process.env.URL || 'http://127.0.0.1:5178/index.html?clean=1';
if (tegak) URL += (URL.includes('?') ? '&' : '?') + 'r=916';
const FPS   = Number(process.env.FPS   || 60);
const OUT   = process.env.OUT   || 'frames';
const SCALE = Number(process.env.SCALE || 1);

await mkdir(OUT, { recursive: true });
const { c, info } = await bukaHalaman(URL, tegak);
const total = Math.ceil(info.D * FPS);
console.log(`${total} frame @ ${FPS} fps (${info.D}s, ${info.W}×${info.H}) -> ${OUT}/`);

for (let i = 0; i < total; i++) {
  const t = i / FPS;
  await c.seek(t);
  await writeFile(`${OUT}/f${String(i).padStart(5, '0')}.png`, await c.potret(info.W, info.H, SCALE));
  if (i % FPS === 0) process.stdout.write(`\r${i}/${total}  ${t.toFixed(1)}s`);
}

console.log(`\nberes — ${total} frame tersimpan di ${OUT}/`);
await c.tutup();
