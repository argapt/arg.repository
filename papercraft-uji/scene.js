// Uji gaya papercraft untuk serial "Di kota ini": jalan kota kecil di malam hari, Rowan sebagai boneka kertas 3D,
// kamera bergerak dari pandangan atas ke close-up wajah, dan mulut kertas yang hanya bergerak saat dialog (UCAP).
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import * as EX from 'papercraft/examples/countryside.js';
import { boxHouse } from 'papercraft/examples/built-ground.js';
import { glideSchedule } from 'papercraft/lib/paper-motion.js';
import { createHarness } from './harness.js';
import { rowanDoll, mulutBuka, hidupkanRowan } from './karakter/rowan-kertas.js';
import { rowanGambar, rowanGambar2 } from './karakter/rowan-gambar.js';

// ---- palet kota malam -----------------------------------------------------------------------------------------------
const C = {
  ground: '#8e9a7c', wash: '#7f8e70', washB: '#9aa384', road: '#6d6a72', roadEdge: '#4f4c56', walk: '#c9bda2', line: '#f1e3b8',
  wallA: '#e8d4b0', wallB: '#d9b98f', wallC: '#cfc6d8', roofA: '#b5473a', roofB: '#4f6b8a', roofC: '#8a5a3a', window: '#ffc45a', door: '#5a3a2a',
  ink: '#2a1c14', leaf: '#3f6a52', leafB: '#5a7a48', trunk: '#5a3a26',
};
const VO_AT = 6.0;   // dialog mulai di detik 6 (audio/dialog.mp3)
// UCAP: jendela per kata dari waktu kata ElevenLabs [mulai, selesai, siapa]; di luar jendela mulut tertutup.
const UCAP = [[6.00, 6.72, 'rowan'], [6.80, 6.96, 'rowan'], [7.04, 7.12, 'rowan'], [7.20, 7.44, 'rowan'], [7.52, 7.68, 'rowan'], [7.76, 7.80, 'rowan'], [7.84, 7.92, 'rowan'], [8.00, 8.24, 'rowan'], [8.32, 8.64, 'rowan'], [9.12, 9.44, 'rowan'], [9.52, 10.16, 'rowan']];

const ROWAN_AT = [0, 2.2];
const H = createHarness({ ground: C.ground, mood: 'night', autoOpen: false, roam: true, crossTurn: 30,
  view: { pitch: 46, dist: 52, target: [0, 1.5, -3] }, bounds: { x0: -60, x1: 60, z0: -50, z1: 40 }, subject: ROWAN_AT });
const { THREE } = H;
const popup = (pts, paint, o = {}) => H.popup(pts, paint, o);
const D = P2.draw2;
let rnd = P2.rng(7);

// ---- tanah: rumput, jalan aspal kertas dengan garis tengah, trotoar ------------------------------------------------
H.printGround(({ g, ppu, X, Z, washes, torn, drifts }) => {
  washes([C.wash, C.washB, C.wash]);
  const strip = (z0, z1, col) => torn([[-60, z0], [60, z0], [60, z1], [-60, z1]], col);
  strip(-5.2, 9.2, C.walk);                 // trotoar dua sisi
  strip(-3.4, 7.4, C.road);                 // aspal
  g.fillStyle = P2.rgba(C.roadEdge, 0.5); g.fillRect(0, Z(-3.4), X(60), 0.25 * ppu); g.fillRect(0, Z(7.15), X(60), 0.25 * ppu);
  g.fillStyle = P2.rgba(C.line, 0.85);
  for (let x = -58; x < 58; x += 4) g.fillRect(X(x), Z(1.85), 2.2 * ppu, 0.3 * ppu);   // garis putus-putus
  g.strokeStyle = P2.rgba(P2.shade(C.walk, -0.25), 0.5); g.lineWidth = 0.06 * ppu;
  for (let x = -60; x < 60; x += 1.6) for (const [a, b] of [[-5.2, -3.4], [7.4, 9.2]]) { g.beginPath(); g.moveTo(X(x), Z(a)); g.lineTo(X(x), Z(b)); g.stroke(); }
  drifts((x, y) => { g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#5c6e4a' : '#7d8a5a', 0.7); g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 3, y - 4 - rnd() * 4); g.stroke(); });
});

// ---- rumah-rumah di kedua sisi jalan -------------------------------------------------------------------------------
const walls = [C.wallA, C.wallB, C.wallC], roofs = [C.roofA, C.roofB, C.roofC];
const house = (x, z, yaw, i, s = 1) => {
  const dims = { w: (4.6 + (i % 3) * 0.5) * s, d: 3.8 * s, wallH: (3.4 + (i % 2) * 0.6) * s, roofH: 2.4 * s, windows: 1 + (i % 2) };
  const node = boxHouse({ ...dims, colors: { wall: walls[i % 3], roof: roofs[(i + 1) % 3], window: C.window, door: C.door, ink: C.ink }, paper: H.paper, seed: 50 + i, print: H.cardOpts(x, z) });
  const h = popup(null, null, { node, height: dims.wallH + dims.roofH, x, z, yaw, solid: 3 });
  H.glowing(h.group);
};
let n = 0;
for (let x = -36; x <= 36; x += 7.2) house(x + (rnd() - 0.5), -9.5, 0, n++);                 // baris belakang menghadap jalan
for (let x = -36; x <= 36; x += 7.2) if (Math.abs(x) > 6) house(x + 3 + (rnd() - 0.5), 13.5, Math.PI, n++, 0.9);   // baris depan (membelakangi kamera), celah di tengah
for (let x = -40; x <= 40; x += 8.5) house(x + 2, -20, 0, n++, 1.1);                          // baris jauh

// pohon dan semak di sela rumah
const K = {
  tree: () => { const h = 6.5 + rnd() * 2; return [P2.roughen(EX.shape.tree(rnd, { w: h * 0.8, h, lobes: 7, canopy: 0.76, trunk: 0.26 }), rnd), EX.paintTree({ leaf: rnd() < 0.5 ? C.leaf : C.leafB, trunk: C.trunk, ink: C.ink }, { trunkTop: 0.24 })]; },
  bush: () => { const w = 3 + rnd(); return [P2.roughen(P2.shape.mound(rnd, { w, h: w * 0.5, lobes: 6, depth: 0.2 }), rnd), EX.paintBush({ leaf: C.leafB }, { bands: 1 })]; },
  lamp: () => [P2.fromDrawing((g) => { D.rect(g, -0.07, 0, 0.14, 2.3); D.rect(g, -0.22, 2.2, 0.44, 0.5, 0.06); D.poly(g, [[-0.3, 2.68], [0, 2.95], [0.3, 2.68]]); D.rect(g, -0.25, 0, 0.5, 0.14); }, { w: 0.7, h: 3.0, name: 'lamp' }),
    (P) => { const { box, g } = P; P.fill('#3a3440'); P.draw(() => { g.fillStyle = '#ffd27a'; g.fillRect(box.x0 + box.w * 0.25, box.y0 + box.h * 0.75, box.w * 0.5, box.h * 0.12); }); P.innerShade('#120c10', { alpha: 0.4, blurPx: 4 }); }],
};
for (let x = -33; x <= 33; x += 7.2) { popup(...K.tree(), { x: x + 3.6, z: -12.5, cross: true, sway: 0.5 }); popup(...K.bush(), { x: x + 1.5, z: -6.4, yaw: (rnd() - 0.5) * 0.4 }); }
for (const x of [-9, 7, -24, 22]) { popup(...K.lamp(), { x, z: -4.6, scale: 1.5 }); H.lamp(x, 4.2, -4.2, 1, 12); }
H.lamp(ROWAN_AT[0] + 1.5, 3.2, ROWAN_AT[1] + 3, 0.7, 9);    // lampu kecil yang menerangi wajah Rowan

// ---- Rowan: boneka kertas 3D (rambut oranye acak, jumper hoodie hijau terbuka, kaos putih, celana cokelat) ----------

// ?boneka=gambar / gambar2 memakai Rowan dari potongan lembar karakter (rowan-gambar.json / rowan-gambar-2.json)
const BONEKA = new URLSearchParams(location.search).get('boneka'), GAMBAR = BONEKA === 'gambar' || BONEKA === 'gambar2';
const doll = BONEKA === 'gambar2' ? rowanGambar2(H) : GAMBAR ? rowanGambar(H) : rowanDoll(H);
window.__bonekaSiap = !GAMBAR;
if (GAMBAR) doll.userData.siap.then(() => { window.__bonekaSiap = true; }, (e) => { console.error(e); window.__bonekaSiap = true; });
// boneka gambar: wajahnya di 2.65 satuan, jadi skala 1.2 menaruh wajah setinggi wajah boneka vektor (2.28 x 1.4)
const rowan = popup(null, null, { node: doll, height: GAMBAR ? 4.4 : 3.1, x: ROWAN_AT[0], z: ROWAN_AT[1], scale: GAMBAR ? 1.2 : 1.4, sway: 0.1 });

const JALAN = new URLSearchParams(location.search).get('adegan') === 'jalan';
const SKALA = GAMBAR ? 1.2 : 1.4;
// ?adegan=jalan: Rowan berjalan menyusuri jalan (0-5.4 dtk), berhenti dan menoleh ke kamera, lalu bicara sambil
// mengangkat tangan. Posisi dihitung dari waktu saja (deterministik untuk render).
const JALAN_DARI = -7.5, JALAN_SELESAI = 5.4, JALAN_KECEPATAN = 1.45;      // satuan dunia per detik
const halus = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
// jarak tempuh: percepat 0.5 dtk pertama, perlambat 0.6 dtk terakhir (integral kecepatan yang dihaluskan)
const jarak = (t) => { let d = 0; const n = 200, T = Math.min(t, JALAN_SELESAI); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n * T; d += JALAN_KECEPATAN * halus(0, 0.5, u) * (1 - halus(JALAN_SELESAI - 0.6, JALAN_SELESAI, u)) * T / n; } return d; };
const JALAN_PANJANG = jarak(JALAN_SELESAI);
const posRowan = (t) => JALAN ? ROWAN_AT[0] + JALAN_DARI * (1 - jarak(t) / JALAN_PANJANG) : ROWAN_AT[0];
// berjalan menyerong mendekati kamera: mulai 2.8 satuan lebih jauh, berhenti di ROWAN_AT
const JALAN_DARI_Z = -2.8;
const posRowanZ = (t) => JALAN ? ROWAN_AT[1] + JALAN_DARI_Z * (1 - jarak(t) / JALAN_PANJANG) : ROWAN_AT[1];
H.onStep((t) => {
  if (JALAN) {
    const gait = halus(0, 0.35, t) * (1 - halus(JALAN_SELESAI - 0.5, JALAN_SELESAI + 0.1, t));
    doll.position.x = (posRowan(t) - ROWAN_AT[0]) / SKALA;
    doll.position.z = (posRowanZ(t) - ROWAN_AT[1]) / SKALA;
    doll.rotation.y = 0.75 * (1 - halus(JALAN_SELESAI - 0.3, JALAN_SELESAI + 0.6, t));   // menghadap arah jalan, lalu ke kamera
    doll.userData.stride(jarak(t), gait);
    hidupkanRowan(doll, t, UCAP, { diam: gait > 0.02 });
    // saat bicara: tangan kanan (sisi layar kanan) terangkat dan bergerak kecil mengikuti kalimat
    const angkat = halus(VO_AT - 0.3, VO_AT + 0.3, t) * (1 - halus(10.1, 10.7, t));
    if (angkat > 0) {
      const [, kanan] = doll.userData.arms;
      kanan.rotation.z = angkat * (0.55 + 0.12 * Math.sin(t * 5.2));
      kanan.rotation.x = -angkat * 0.25;
    }
  } else hidupkanRowan(doll, t, UCAP);
});

// ---- kamera: pandangan atas (dunia naik) -> meluncur turun ke close-up wajah -> tahan saat bicara --------------------
const S = 1.4, HEAD_Y = (1.88 + 0.4) * S;                     // tinggi tengah wajah (skala boneka)
const glide = glideSchedule({ duration: 10, fps: 24, holdStart: 2.6, easeIn: 1.4, easeOut: 1.6, holdEnd: 4.2 });
const lerp = (a, b, k) => a + (b - a) * k;
H.setCameraController((t, dt, ctx) => {
  const ov = window.__camOverride;
  if (ov) { ctx.camera.near = 0.3; ctx.camera.updateProjectionMatrix(); ctx.target.set(...ov.look); ctx.camera.position.set(...ov.pos); ctx.camera.lookAt(ctx.target); ctx.setFocus(...ov.look); ctx.fitShadow(ctx.lights, ctx.target); return; }
  if (JALAN) {   // ikuti Rowan dari depan-samping saat berjalan, lalu mendekat ke wajah saat bicara
    const rx = posRowan(t), rz = posRowanZ(t), k = halus(JALAN_SELESAI - 0.2, VO_AT + 0.8, t);
    const fy = HEAD_Y - 0.1;
    const look = [rx + lerp(0.7, 0, k), lerp(2.3, fy - 0.35, k), rz];
    const pos = [rx + lerp(1.4, 0.4, k), lerp(3.2, fy, k), Math.min(11, rz + lerp(9.4, 7.4, k))];   // baris rumah depan di z 13.5: kamera tetap di depannya
    // lensa sedikit lebih lebar saat berjalan (kamera tidak bisa mundur melewati baris rumah depan)
    ctx.camera.userData.fov0 ??= ctx.camera.fov;
    ctx.camera.fov = ctx.camera.userData.fov0 * lerp(1.3, 1, k);
    ctx.camera.near = 0.3; ctx.camera.updateProjectionMatrix();
    ctx.target.set(...look); ctx.camera.position.set(...pos); ctx.camera.lookAt(ctx.target);
    ctx.setFocus(rx, lerp(2.3, fy - 0.35, k), rz + 0.2); ctx.fitShadow(ctx.lights, ctx.target);
    return;
  }
  const u = glide(t), k = u * u * (3 - 2 * u);
  const [rx, rz] = ROWAN_AT;
  const tx = lerp(0, rx, k), ty = lerp(1.5, HEAD_Y - 0.1, k), tz = lerp(-3, rz, k);
  const pitch = lerp(46, 6, k) * Math.PI / 180, dist = lerp(52, 8.6, Math.pow(k, 0.8)), yaw = lerp(-0.12, 0.05, k) + Math.sin(t * 0.3) * 0.01;
  ctx.camera.near = lerp(5, 0.5, k); ctx.camera.updateProjectionMatrix();
  ctx.target.set(tx, ty, tz);
  ctx.camera.position.set(tx + Math.sin(yaw) * Math.cos(pitch) * dist, ty + Math.sin(pitch) * dist, tz + Math.cos(yaw) * Math.cos(pitch) * dist);
  ctx.camera.lookAt(ctx.target);
  ctx.setFocus(lerp(tx, rx, k), lerp(ty, HEAD_Y, k), lerp(tz, rz + 0.2, k));
  ctx.fitShadow(ctx.lights, ctx.target);
});
H.cue(0.05, () => H.setOpen(true));
H.start();
window.__uji = { mouthOpenAt: (t) => mulutBuka(t, UCAP), UCAP };
