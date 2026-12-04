// Pratinjau 3D editor karakter: panggung kertas sederhana, satu boneka yang dibangun ulang setiap data berubah,
// kamera orbit (seret = putar, roda = zoom, shift+seret = naik/turun), uji bicara dan uji jalan.
// Berbicara dengan editor (halaman induk) lewat postMessage.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { createHarness } from '../harness.js';
import { bangunBoneka, hidupkanBoneka, mulutBuka } from '../karakter/boneka.js';

const H = createHarness({ ground: '#cdbf9c', autoOpen: false, roam: true, crossTurn: 30,
  bounds: { x0: -30, x1: 30, z0: -24, z1: 24 }, view: { pitch: 20, dist: 14, target: [0, 2, 0] }, subject: [0, 0] });
const { THREE } = H;

// ---- panggung: lantai kertas dan dinding latar --------------------------------------------------------------------
H.printGround(({ g, X, Z, ppu, washes, drifts, rnd }) => {
  washes(['#c4b48e', '#d8caa6', '#cbbd97']);
  g.strokeStyle = 'rgba(120,96,60,0.25)'; g.lineWidth = 0.05 * ppu;
  g.beginPath(); g.ellipse(X(0), Z(0), 3.2 * ppu, 2.4 * ppu, 0, 0, Math.PI * 2); g.stroke();
  drifts((x, y) => { g.fillStyle = `rgba(110,90,60,${0.15 + rnd() * 0.15})`; g.fillRect(x, y, 2, 2); });
});
const latar = H.popup(P2.shape.rect(40, 18), (P) => { P.gradient('#e9dcc0', '#cdbb94', 0.55); P.felt(); P.innerShade('#8a7450', { alpha: 0.25, blurPx: 30 }); },
  { x: 0, z: -8, yaw: 0, level: true });
H.lamp(2.6, 4.6, 4.2, 0.9, 12);
const holder = new THREE.Group(), inner = new THREE.Group(); holder.add(inner);
H.popup(null, null, { node: holder, height: 4.5, x: 0, z: 0, yaw: 0, level: true });

// ---- kamera orbit ----------------------------------------------------------------------------------------------------
let spek = null, doll = null;
const skala = () => spek?.rangka?.skala ?? 1.4;
const tinggiWajah = () => ((spek?.rangka?.kepala?.[1] ?? 1.88) + 0.4) * skala();
const PRESET = {
  depan: () => ({ yaw: 0, pitch: 6, dist: 13, ty: 2.3 }),
  tigaperempat: () => ({ yaw: 0.7, pitch: 12, dist: 13, ty: 2.3 }),
  samping: () => ({ yaw: Math.PI / 2, pitch: 6, dist: 13, ty: 2.3 }),
  belakang: () => ({ yaw: Math.PI, pitch: 6, dist: 13, ty: 2.3 }),
  wajah: () => ({ yaw: 0, pitch: 3, dist: 5.2, ty: tinggiWajah() }),
  atas: () => ({ yaw: 0.35, pitch: 46, dist: 24, ty: 1.5 }),
};
const cur = PRESET.tigaperempat(), tgt = { ...cur };
const pasang = (nama, langsung = false) => { Object.assign(tgt, PRESET[nama]()); if (langsung) Object.assign(cur, tgt); };
let shadowY = null;
H.setCameraController((t, dt, ctx) => {
  const k = dt > 0 ? 1 - Math.exp(-dt * 8) : 1;
  for (const key of ['yaw', 'pitch', 'dist', 'ty']) cur[key] += (tgt[key] - cur[key]) * k;
  const p = cur.pitch * Math.PI / 180;
  if (ctx.camera.near !== 0.3) { ctx.camera.near = 0.3; ctx.camera.updateProjectionMatrix(); }
  ctx.target.set(0, cur.ty, 0);
  ctx.camera.position.set(Math.sin(cur.yaw) * Math.cos(p) * cur.dist, cur.ty + Math.sin(p) * cur.dist, Math.cos(cur.yaw) * Math.cos(p) * cur.dist);
  ctx.camera.lookAt(ctx.target);
  latar.group.visible = Math.cos(cur.yaw) > -0.15;   // dinding latar disembunyikan saat kamera di belakang karakter
  ctx.setFocus(0, cur.ty, 0);
  if (shadowY === null || Math.abs(shadowY - cur.ty) > 0.2) { shadowY = cur.ty; ctx.fitShadow(ctx.lights, ctx.target); }
});
const kanvas = H.renderer.domElement;
let seret = null;
kanvas.addEventListener('pointerdown', (e) => { seret = { x: e.clientX, y: e.clientY, geser: e.shiftKey || e.button === 2 }; kanvas.setPointerCapture(e.pointerId); });
kanvas.addEventListener('pointermove', (e) => {
  if (!seret) return;
  const dx = e.clientX - seret.x, dy = e.clientY - seret.y; seret.x = e.clientX; seret.y = e.clientY;
  if (seret.geser) tgt.ty = Math.min(8, Math.max(0, tgt.ty + dy * 0.01 * tgt.dist / 10));
  else { tgt.yaw -= dx * 0.008; tgt.pitch = Math.min(80, Math.max(-8, tgt.pitch + dy * 0.25)); }
});
kanvas.addEventListener('pointerup', () => { seret = null; });
kanvas.addEventListener('contextmenu', (e) => e.preventDefault());
kanvas.addEventListener('wheel', (e) => { e.preventDefault(); tgt.dist = Math.min(40, Math.max(2.5, tgt.dist * Math.pow(1.1, Math.sign(e.deltaY)))); }, { passive: false });

// ---- membangun boneka ----------------------------------------------------------------------------------------------
const cache = new Map();
const kirim = (data) => window.parent?.postMessage(data, '*');
function bangun() {
  const t0 = performance.now();
  try {
    const baru = bangunBoneka(H, spek, { cache });
    if (doll) inner.remove(doll);
    doll = baru; inner.add(doll); inner.scale.setScalar(skala());
    kirim({ cmd: 'dibangun', ms: Math.round(performance.now() - t0) });
  } catch (err) {
    console.error(err);
    kirim({ cmd: 'galat', pesan: String(err?.message || err) });
  }
}
let jadwal = 0;
const bangunNanti = () => { if (!jadwal) jadwal = requestAnimationFrame(() => { jadwal = 0; bangun(); }); };

// ---- uji bicara, uji jalan, sorotan bagian --------------------------------------------------------------------------
const uji = { mode: 'diam', buka: 0, tAudio: null, ucap: [], jalan: false, walked: 0, sorot: null };
H.onStep((t, dt) => {
  if (!doll) return;
  let o = 0;
  if (uji.mode === 'manual') o = uji.buka;
  else if (uji.mode === 'ucap' && uji.tAudio !== null && uji.ucap.length) o = mulutBuka(uji.tAudio, uji.ucap, uji.ucap[0][2] ?? 'rowan');
  if (uji.jalan) { uji.walked += dt * 2.4; doll.userData.stride(uji.walked, 1); }
  else doll.userData.stride(0, 0);
  hidupkanBoneka(doll, t, [], { buka: o, diam: uji.jalan });
  if (uji.sorot) {
    const k = (performance.now() - uji.sorot.t0) / 700, s = k < 1 ? 1 + 0.12 * Math.sin(Math.PI * k) : 1;
    for (const m of doll.userData.kartu[uji.sorot.id] || []) m.scale.setScalar(s);
    if (k >= 1) uji.sorot = null;
  }
});

// ---- lembar karakter: depan, 3/4, samping, belakang, wajah dalam satu PNG ------------------------------------------
const tungguFrame = (n) => new Promise((ok) => { const f = () => (n-- <= 0 ? ok() : requestAnimationFrame(f)); requestAnimationFrame(f); });
async function lembar() {
  const urutan = [['depan', 'Depan'], ['tigaperempat', '3/4'], ['samping', 'Samping'], ['belakang', 'Belakang'], ['wajah', 'Wajah']];
  const simpan = { ...tgt }, tinggi = 720, foto = [];
  for (const [nama] of urutan) {
    pasang(nama, true); await tungguFrame(6);
    const c = document.createElement('canvas'), r = tinggi / kanvas.height;
    c.width = Math.round(kanvas.width * r); c.height = tinggi;
    await new Promise((ok) => requestAnimationFrame(() => { c.getContext('2d').drawImage(kanvas, 0, 0, c.width, c.height); ok(); }));
    foto.push(c);
  }
  Object.assign(tgt, simpan);
  const lebarSatu = Math.min(foto[0].width, Math.round(tinggi * 0.75)), kepala = 70;
  const out = document.createElement('canvas'); out.width = lebarSatu * foto.length; out.height = tinggi + kepala + 44;
  const g = out.getContext('2d');
  g.fillStyle = '#1d1a17'; g.fillRect(0, 0, out.width, out.height);
  g.fillStyle = '#f4ead6'; g.font = 'bold 40px Georgia, serif'; g.fillText(`${spek.nama || 'Karakter'} — lembar karakter`, 24, 48);
  foto.forEach((c, i) => {
    g.drawImage(c, (c.width - lebarSatu) / 2, 0, lebarSatu, tinggi, i * lebarSatu, kepala, lebarSatu, tinggi);
    g.fillStyle = '#d9cdb4'; g.font = '26px Georgia, serif'; g.fillText(urutan[i][1], i * lebarSatu + 18, kepala + tinggi + 32);
  });
  kirim({ cmd: 'lembar', png: out.toDataURL('image/png') });
}

// ---- pesan dari editor ----------------------------------------------------------------------------------------------
function terima(d) {
  if (!d || typeof d !== 'object') return;
  if (d.cmd === 'halo') kirim({ cmd: 'siap' });
  else if (d.cmd === 'spek') { const awal = !spek; spek = d.spek; if (awal) bangun(); else bangunNanti(); }
  else if (d.cmd === 'kamera' && PRESET[d.nama]) pasang(d.nama, !!d.langsung);
  else if (d.cmd === 'mood') H.mixMood(d.nama);
  else if (d.cmd === 'mulut') { uji.mode = d.mode; if (d.buka != null) uji.buka = d.buka; if (d.ucap) uji.ucap = d.ucap; if (d.mode !== 'ucap') uji.tAudio = null; }
  else if (d.cmd === 'waktu') uji.tAudio = d.t;
  else if (d.cmd === 'jalan') uji.jalan = !!d.aktif;
  else if (d.cmd === 'sorot') uji.sorot = { id: d.id, t0: performance.now() };
  else if (d.cmd === 'lembar') lembar().catch((e) => kirim({ cmd: 'galat', pesan: 'lembar: ' + e.message }));
}
window.addEventListener('message', (e) => { if (e.source === window.parent || e.source === window) terima(e.data); });
window.__pv = { terima, uji, pasang };

H.cue(0.02, () => H.setOpen(true));
H.start();
kirim({ cmd: 'siap' });
