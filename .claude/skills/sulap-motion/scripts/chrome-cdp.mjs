/* Klien Chrome DevTools Protocol kecil untuk snap.mjs dan export-frames.mjs.
   Tanpa npm/puppeteer: cukup Node 22+ (WebSocket bawaan) dan Google Chrome, Edge, atau Chromium yang sudah
   terpasang (lokasi lain: env CHROME=/path/ke/chrome). Setiap pemanggilan memakai port bebas dan profil
   sementara sendiri, jadi beberapa proses boleh berjalan bersamaan. */
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir, platform } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:net';

const tidur = ms => new Promise(r => setTimeout(r, ms));

export function cariChrome() {
  if (process.env.CHROME && existsSync(process.env.CHROME)) return process.env.CHROME;
  const c = [];
  if (platform() === 'darwin') c.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser');
  else if (platform() === 'win32') for (const b of [process.env.PROGRAMFILES || 'C:\\Program Files', process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)', process.env.LOCALAPPDATA || ''])
    c.push(join(b, 'Google\\Chrome\\Application\\chrome.exe'), join(b, 'Microsoft\\Edge\\Application\\msedge.exe'));
  else c.push('/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium', '/usr/bin/microsoft-edge');
  const p = c.find(x => x && existsSync(x));
  if (!p) throw new Error('Chrome belum terpasang. Instal Google Chrome, atau atur env CHROME=/path/ke/chrome.');
  return p;
}

const portBebas = () => new Promise((ok, gagal) => {
  const s = createServer(); s.on('error', gagal);
  s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => ok(p)); });
});

// Sama persis dengan render_mp4.py: seek (atau seekFrame bila ada klip video), lalu tunggu 2× rAF.
const SEEK = t => `(async()=>{const O=window.OPENER,s=O.seek||(x=>{O.tl.pause();O.tl.time(x)});`
  + `await (O.seekFrame?O.seekFrame(${t}):s(${t}));await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return 1})()`;

export async function bukaChrome({ W = 1920, H = 1080 } = {}) {
  if (typeof WebSocket === 'undefined') throw new Error('Butuh Node 22 atau lebih baru (WebSocket bawaan). Cek dengan: node --version');
  const port = await portBebas();
  const prof = await mkdtemp(join(tmpdir(), 'sm-cdp-'));
  const proc = spawn(cariChrome(), ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--hide-scrollbars',
    '--force-device-scale-factor=1', '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required', '--mute-audio',
    '--enable-webgl', '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' });
  const selesai = new Promise(r => proc.once('exit', r));
  let tab;
  for (let i = 0; i < 150 && !tab; i++) {
    try { tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); } catch {}
    if (!tab) await tidur(200);
  }
  if (!tab) { proc.kill(); throw new Error('Chrome tidak memberi respons.'); }
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((ok, gagal) => { ws.onopen = ok; ws.onerror = () => gagal(new Error('gagal tersambung ke Chrome')); });
  let id = 0; const antre = new Map(); const galat = [];
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id && antre.has(m.id)) { const [ok, gagal] = antre.get(m.id); antre.delete(m.id); m.error ? gagal(new Error(m.error.message)) : ok(m.result); }
    else if (m.method === 'Runtime.exceptionThrown') {   // termasuk SyntaxError di skrip inline
      const d = m.params.exceptionDetails;
      galat.push(String(d.exception?.description || d.text).split('\n')[0] + (d.lineNumber != null ? ` (baris ${d.lineNumber + 1})` : ''));
    }
  };
  const kirim = (method, params = {}) => new Promise((ok, gagal) => { antre.set(++id, [ok, gagal]); ws.send(JSON.stringify({ id, method, params })); });
  const nilai = async expr => {
    const r = await kirim('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(String(r.exceptionDetails.exception?.description || r.exceptionDetails.text).split('\n')[0]);
    return r.result.value;
  };
  const ukuran = (w, h) => kirim('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  await kirim('Page.enable'); await kirim('Runtime.enable'); await ukuran(W, H);

  // Muat halaman dan tunggu OPENER.ready. Galat halaman dilaporkan ±3 dtk kemudian, tanpa menunggu batas 60 dtk.
  async function muat(url) {
    galat.length = 0;
    await kirim('Page.navigate', { url });
    const t0 = Date.now(); let tGalat = 0;
    for (;;) {
      if (await nilai('!!(window.OPENER&&window.OPENER.ready&&(!window.OPENER.clipsReady||window.OPENER.clipsReady()))').catch(() => false)) break;
      if (galat.length && !tGalat) tGalat = Date.now();
      if (tGalat && Date.now() - tGalat > 3000) throw new Error('halaman galat: ' + galat.join(' | '));
      if (Date.now() - t0 > 180000) throw new Error('window.OPENER.ready tak kunjung true. Buka halamannya di browser lalu periksa Console.');
      await tidur(100);
    }
    await nilai('document.fonts.ready.then(()=>1)');
    return nilai('({W:window.OPENER.W||1920,H:window.OPENER.H||1080,D:window.OPENER.DURATION||0})');
  }
  const seek = t => nilai(SEEK(Number(t).toFixed(5)));
  const potret = async (W, H, scale = 1, format = 'png') => Buffer.from((await kirim('Page.captureScreenshot',
    { format, ...(format === 'jpeg' ? { quality: 92 } : {}), clip: { x: 0, y: 0, width: W, height: H, scale } })).data, 'base64');
  async function tutup() {
    try { ws.close(); } catch {}
    proc.kill();
    await Promise.race([selesai, tidur(3000)]);
    await rm(prof, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }).catch(() => {});
  }
  return { muat, ukuran, nilai, seek, potret, tutup, galat };
}

// Buka url pada ukuran halaman itu sendiri (OPENER.W/H): viewport diset sebelum halaman dimuat; bila ukurannya
// berbeda, viewport disesuaikan (fit() halaman ikut lewat event resize), tanpa memuat ulang halaman.
export async function bukaHalaman(url, tegak = false) {
  const c = await bukaChrome(tegak ? { W: 1080, H: 1920 } : {});
  try {
    let info = await c.muat(url);
    if (info.W !== (tegak ? 1080 : 1920) || info.H !== (tegak ? 1920 : 1080)) {
      await c.ukuran(info.W, info.H);
      await c.nilai('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))))');
    }
    return { c, info };
  } catch (e) { await c.tutup(); throw e; }
}
