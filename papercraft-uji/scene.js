// Uji gaya papercraft untuk serial "Di kota ini": jalan kota kecil di malam hari, Rowan sebagai boneka kertas 3D,
// kamera bergerak dari pandangan atas ke close-up wajah, dan mulut kertas yang hanya bergerak saat dialog (UCAP).
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import * as EX from 'papercraft/examples/countryside.js';
import { boxHouse } from 'papercraft/examples/built-ground.js';
import { glideSchedule } from 'papercraft/lib/paper-motion.js';
import { createHarness } from './harness.js';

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
const rowanDoll = () => {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const PROFILE = -Math.PI / 2, T = 0.05, GAP = 0.03, SIDE = 0.01;
  const card = ([pts, paint], seed, { x = 0, y = 0, z = 0, ry = 0, parent = body, back = 'mirror', name = '' } = {}) => {
    const m = makeCard(pts, { paint, paper: H.paper, thickness: T, edgeWidth: 0.04, pxPerUnit: 160, seed, back, folds: [] });
    m.position.set(x, y, z); m.rotation.y = ry; m.name = name; parent.add(m); return m;
  };
  const ext = ([pts]) => pts.reduce((e, [x, y]) => ({ x0: Math.min(e.x0, x), x1: Math.max(e.x1, x), y0: Math.min(e.y0, y), y1: Math.max(e.y1, y) }), { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity });
  const behind = (piece, z0) => z0 - T / 2 - GAP - ext(piece).x1;
  const plain = (c) => (P) => { P.gradient(P2.shade(c, 0.08), P2.shade(c, -0.1), 0.5); P.felt(); };
  const hoodie = '#3f8a4a', hoodieSide = '#357a40', tee = '#f4f1ea', trousers = '#7a5232', skin = '#f1d3b0', hair = '#ee7413', shoe = '#2e2420';
  const Z = { hair: 0.17, face: 0.09, jacket: 0, legs: -0.16 };
  // badan: jumper hijau terbuka di depan, kaos putih di dalam, tali hoodie
  const front = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(hoodie); D.rect(gg, -0.4, 0, 0.8, 1.28, 0.2);
    gg.fillStyle = ink(tee); D.poly(gg, [[-0.14, 1.28], [0.14, 1.28], [0.1, 0.05], [-0.1, 0.05]]);
    gg.fillStyle = ink('#2c6a36', 'print'); D.rect(gg, -0.16, 0.05, 0.03, 1.2); D.rect(gg, 0.13, 0.05, 0.03, 1.2); D.rect(gg, -0.4, 0, 0.8, 0.1, 0.04);
    gg.fillStyle = ink('#d8d2c4', 'print'); D.rect(gg, -0.08, 0.8, 0.02, 0.35); D.rect(gg, 0.06, 0.8, 0.02, 0.35);
    gg.fillStyle = ink('#2c6a36', 'print'); D.rect(gg, -0.36, 0.22, 0.16, 0.2, 0.04); D.rect(gg, 0.2, 0.22, 0.16, 0.2, 0.04);
  }, { w: 0.85, h: 1.3, name: 'hoodie' });
  const jY = 0.78, jx = ext(front), jTop = jY + jx.y1;
  card(front, 401, { y: jY, z: Z.jacket, back: plain(P2.shade(hoodie, -0.06)), name: 'hoodie' });
  const sidePiece = P2.drawnPiece((gg, ink) => { gg.fillStyle = ink(hoodieSide); D.rect(gg, -0.22, 0, 0.44, 1.24, 0.18); gg.fillStyle = ink('#2c6a36', 'print'); D.rect(gg, -0.02, 0.05, 0.04, 1.1); }, { w: 0.5, h: 1.3, name: 'hoodie side' });
  card(sidePiece, 402, { y: 0.8, z: behind(sidePiece, Z.jacket), ry: PROFILE, name: 'hoodie side' });
  // tudung hoodie di punggung
  const hood = P2.drawnPiece((gg, ink) => { gg.fillStyle = ink(P2.shade(hoodie, -0.08)); D.ell(gg, 0, 0.25, 0.42, 0.28); gg.fillStyle = ink('#2c6a36', 'print'); D.ell(gg, 0, 0.25, 0.3, 0.18); }, { w: 0.9, h: 0.55, name: 'hood' });
  card(hood, 403, { y: jTop - 0.35, z: -0.45, name: 'hood' });
  // kaki
  const legF = (i) => P2.drawnPiece((gg, ink) => { gg.fillStyle = ink(trousers); D.rect(gg, -0.11, 0.18, 0.22, 0.8, 0.05); gg.fillStyle = ink(shoe); D.rect(gg, -0.13, 0, 0.26, 0.22, 0.07); gg.fillStyle = ink('#f0ece4', 'print'); D.rect(gg, -0.13, 0.02, 0.26, 0.04); }, { w: 0.32, h: 1.0, name: `leg ${i}` });
  const legS = (i) => P2.drawnPiece((gg, ink) => { gg.fillStyle = ink(P2.shade(trousers, -0.08)); D.rect(gg, -0.1, 0.18, 0.2, 0.8, 0.05); gg.fillStyle = ink(shoe); D.rect(gg, -0.1, 0, 0.3, 0.22, 0.08); }, { w: 0.45, h: 1.0, name: `leg ${i} side` });
  const hipX = ext(legF(0)).x1 + T / 2 + SIDE;
  const legs = [-hipX, hipX].map((x, i) => { const hip = new THREE.Group(); hip.position.set(x, 0.95, Z.legs); body.add(hip); const s = legS(i); card(legF(i), 410 + i, { y: -0.97, parent: hip, name: `leg ${i}` }); card(s, 420 + i, { y: -0.97, z: behind(s, 0), ry: PROFILE, parent: hip, name: `leg ${i} side` }); return hip; });
  // kepala: wajah TANPA mulut tergambar (mulut kartu terpisah), rambut di belakang
  const head = new THREE.Group(); head.position.set(0, 1.88, 0); body.add(head);
  const face = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(skin); D.ell(gg, 0, 0.38, 0.37, 0.39);
    gg.fillStyle = ink('#ffffff', 'print'); D.ell(gg, -0.13, 0.4, 0.075, 0.085); D.ell(gg, 0.13, 0.4, 0.075, 0.085);
    gg.fillStyle = ink('#2a1608', 'print'); D.ell(gg, -0.12, 0.39, 0.045, 0.06); D.ell(gg, 0.14, 0.39, 0.045, 0.06);
    gg.fillStyle = ink('#ffffff', 'print'); D.ell(gg, -0.105, 0.41, 0.014, 0.016); D.ell(gg, 0.155, 0.41, 0.014, 0.016);
    gg.fillStyle = ink('#b8582a', 'print'); D.rect(gg, -0.22, 0.52, 0.15, 0.025, 0.01); D.rect(gg, 0.07, 0.52, 0.15, 0.025, 0.01);   // alis
    gg.fillStyle = ink('#e8a88a', 'print'); D.ell(gg, -0.24, 0.26, 0.06, 0.035); D.ell(gg, 0.24, 0.26, 0.06, 0.035);                // pipi
    gg.fillStyle = ink('#d9a888', 'print'); D.ell(gg, 0.0, 0.3, 0.025, 0.02);                                                        // hidung
  }, { w: 0.8, h: 0.8, name: 'face' });
  card(face, 404, { y: 0, z: Z.face, parent: head, back: plain(hair), name: 'face' });
  const headSide = P2.drawnPiece((gg, ink) => { gg.fillStyle = ink(P2.shade(skin, -0.04)); D.ell(gg, 0, 0.38, 0.34, 0.38); gg.fillStyle = ink(hair); D.ell(gg, -0.12, 0.46, 0.26, 0.33); gg.fillStyle = ink('#2a1608', 'print'); D.ell(gg, 0.22, 0.38, 0.03, 0.045); }, { w: 0.75, h: 0.8, name: 'head side' });
  card(headSide, 405, { y: -0.02, z: behind(headSide, Z.face), ry: PROFILE, parent: head, name: 'head side' });
  // rambut oranye acak: poni runcing di depan wajah + mahkota di belakang
  // rambut oranye acak: satu "mop" berponi tak rata di depan dahi (alis tetap terlihat) dan rambut belakang yang membulat
  const mop = [[-0.44, 0.3], [-0.5, 0.52], [-0.47, 0.72], [-0.38, 0.86], [-0.33, 1.0], [-0.22, 0.95], [-0.12, 1.08], [-0.02, 1.0], [0.08, 1.12],
    [0.16, 1.0], [0.28, 1.04], [0.33, 0.92], [0.46, 0.8], [0.5, 0.6], [0.45, 0.3],
    [0.4, 0.5], [0.34, 0.62], [0.27, 0.66], [0.2, 0.58], [0.12, 0.7], [0.04, 0.6], [-0.05, 0.71], [-0.13, 0.6], [-0.21, 0.69], [-0.29, 0.59], [-0.36, 0.66], [-0.4, 0.48]];
  const hairPaint = (k) => (P) => { P.gradient(P2.shade(hair, 0.14 + k), P2.shade(hair, -0.14 + k), 0.5); P.marks('tick', { color: P2.shade(hair, -0.38), alpha: 0.45, size: 0.05, angle: 1.35 }); P.felt(); };
  card([mop, hairPaint(0)], 406, { y: 0, z: Z.hair, parent: head, name: 'hair' });
  const back = [[-0.47, 0.1], [-0.52, 0.5], [-0.45, 0.82], [-0.3, 1.0], [-0.15, 1.06], [0.05, 1.12], [0.2, 1.04], [0.38, 0.95], [0.5, 0.7], [0.5, 0.3], [0.38, 0.05], [0, -0.02]];
  card([back, hairPaint(-0.06)], 407, { y: 0, z: -0.32, parent: head, name: 'hair back' });
  // mulut: kartu kecil terpisah di depan wajah. "tutup" garis senyum tipis, "buka" oval gelap dengan lidah
  const mClosed = P2.drawnPiece((gg, ink) => { gg.fillStyle = ink('#8a3a22'); D.rect(gg, -0.08, 0, 0.16, 0.03, 0.015); }, { w: 0.2, h: 0.05, name: 'mouth closed' });
  const mOpen = P2.drawnPiece((gg, ink) => { gg.fillStyle = ink('#5a1a14'); D.ell(gg, 0, 0.06, 0.075, 0.06); gg.fillStyle = ink('#d8606a', 'print'); D.ell(gg, 0, 0.025, 0.045, 0.022); gg.fillStyle = ink('#ffffff', 'print'); D.rect(gg, -0.045, 0.1, 0.09, 0.018); }, { w: 0.18, h: 0.14, name: 'mouth open' });
  const mouthZ = Z.face + T + GAP * 0.6;
  const closed = card(mClosed, 408, { y: 0.17, x: 0, z: mouthZ, parent: head, name: 'mouth closed' });
  const openPivot = new THREE.Group(); openPivot.position.set(0, 0.2, mouthZ); head.add(openPivot);
  const open = card(mOpen, 409, { y: -0.06, parent: openPivot, name: 'mouth open' });
  // lengan
  const armArt = (c, name) => P2.drawnPiece((gg, ink) => { gg.fillStyle = ink(c); D.rect(gg, -0.1, 0.14, 0.2, 0.66, 0.09); gg.fillStyle = ink(skin); D.ell(gg, 0, 0.08, 0.09, 0.08); }, { w: 0.3, h: 0.85, name });
  const shX = jx.x1 + ext(armArt(hoodie, 'arm')).x1 + SIDE;
  const arms = [-shX, shX].map((x, i) => { const sh = new THREE.Group(); sh.position.set(x, 1.98, Z.jacket); body.add(sh); const s = armArt(hoodieSide, `arm ${i} side`); card(armArt(hoodie, `arm ${i}`), 430 + i, { y: -0.8, parent: sh, name: `arm ${i}` }); card(s, 440 + i, { y: -0.8, z: behind(s, 0), ry: PROFILE, parent: sh, name: `arm ${i} side` }); return sh; });
  g.userData = { head, body, arms, legs, mouth: { closed, open, openPivot } };
  return g;
};

// mulut(t): bergerak HANYA di dalam jendela UCAP. Bukaan mengikuti pola suku kata semu (deterministik dari t).
const mouthOpenAt = (t) => {
  const w = UCAP.find(([a, b]) => t >= a && t <= b); if (!w) return 0;
  const u = t - w[0], len = w[1] - w[0], syl = Math.max(1, Math.round(len * 6)), ph = (u / len) * syl, r = P2.rng(1000 + Math.floor(w[0] * 100) + Math.floor(ph))();
  const env = Math.sin(Math.PI * (ph % 1));
  return Math.max(0, (0.45 + 0.55 * r) * env);
};

const doll = rowanDoll();
const rowan = popup(null, null, { node: doll, height: 3.1, x: ROWAN_AT[0], z: ROWAN_AT[1], scale: 1.4, sway: 0.1 });
const M = doll.userData.mouth;
H.onStep((t) => {
  const o = mouthOpenAt(t);
  M.open.visible = o > 0.08; M.closed.visible = !M.open.visible;
  M.openPivot.scale.set(1.25 + 0.25 * o, 1.4 * Math.max(0.15, o), 1);
  // hidup kecil: kepala sedikit mengangguk saat bicara, napas pelan
  doll.userData.head.rotation.x = o * 0.05; doll.userData.head.rotation.z = Math.sin(t * 0.9) * 0.02;
  doll.userData.body.position.y = Math.sin(t * 1.6) * 0.01;
  doll.userData.arms[0].rotation.x = Math.sin(t * 1.1) * 0.03; doll.userData.arms[1].rotation.x = -Math.sin(t * 1.1) * 0.03;
});

// ---- kamera: pandangan atas (dunia naik) -> meluncur turun ke close-up wajah -> tahan saat bicara --------------------
const S = 1.4, HEAD_Y = (1.88 + 0.4) * S;                     // tinggi tengah wajah (skala boneka)
const glide = glideSchedule({ duration: 10, fps: 24, holdStart: 2.6, easeIn: 1.4, easeOut: 1.6, holdEnd: 4.2 });
const lerp = (a, b, k) => a + (b - a) * k;
H.setCameraController((t, dt, ctx) => {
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
window.__uji = { mouthOpenAt, UCAP };
