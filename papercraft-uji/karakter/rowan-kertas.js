// Rowan versi papercraft: tokoh utama serial "Di kota ini" sebagai boneka kertas 3D.
// Rambut oranye #ee7413 (acak, berponi), jumper hoodie hijau terbuka, kaos putih, celana cokelat.
// Dibangun seperti heroDoll template papercraft: tiap bagian = kartu depan + kartu profil di belakangnya.
// Menghadap +z, kaki di y = 0, tinggi ~3,1 unit (pakai scale 1.4 di popup untuk close-up 9:16).
//
// Pakai:
//   import { rowanDoll, mulutBuka, hidupkanRowan } from './karakter/rowan-kertas.js';
//   const doll = rowanDoll(H);
//   H.popup(null, null, { node: doll, height: 3.1, x, z, scale: 1.4, sway: 0.1 });
//   const UCAP = [[6.00, 6.72, 'rowan'], ...];          // jendela waktu kata dialog (detik), dari ElevenLabs/Scribe
//   H.onStep((t) => hidupkanRowan(doll, t, UCAP));
//
// Aturan mulut (sama dengan skill di-kota-ini): narasi VO TIDAK menggerakkan mulut; mulut bergerak hanya di dalam
// jendela UCAP milik 'rowan'. Di luar jendela mulut tertutup.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
const D = P2.draw2;

export function rowanDoll(H) {
  const THREE = H.THREE;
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
  // langkah kaki untuk H.setHero(..., { stride }) bila Rowan berjalan (rotasi saja, kaki dan lengan berlawanan)
  const stride = (walked, gait) => {
    const ph = walked / 1.2 * Math.PI, a = Math.sin(ph) * 0.45 * gait;
    legs[0].rotation.x = -a; legs[1].rotation.x = a; arms[0].rotation.x = a * 0.7; arms[1].rotation.x = -a * 0.7;
    body.position.y = Math.abs(Math.sin(ph)) * 0.05 * gait;
  };
  g.userData = { head, body, arms, legs, mouth: { closed, open, openPivot }, stride };
  return g;
}


// Bukaan mulut 0..1 pada detik t: suku kata semu di dalam jendela kata (deterministik, sama tiap render).
export function mulutBuka(t, UCAP, siapa = 'rowan') {
  const w = UCAP.find(([a, b, k]) => (k ?? 'rowan') === siapa && t >= a && t <= b); if (!w) return 0;
  const u = t - w[0], len = w[1] - w[0], syl = Math.max(1, Math.round(len * 6)), ph = (u / len) * syl;
  const r = P2.rng(1000 + Math.floor(w[0] * 100) + Math.floor(ph))();
  return Math.max(0, (0.45 + 0.55 * r) * Math.sin(Math.PI * (ph % 1)));
}

// Panggil tiap langkah (H.onStep): mulut, anggukan kecil saat bicara, napas pelan, lengan bergoyang tipis.
// diam: true untuk mematikan gerak napas/lengan (misalnya saat Rowan sedang berjalan dengan stride).
export function hidupkanRowan(doll, t, UCAP = [], { diam = false } = {}) {
  const { mouth: M, head, body, arms } = doll.userData, o = mulutBuka(t, UCAP);
  M.open.visible = o > 0.08; M.closed.visible = !M.open.visible;
  M.openPivot.scale.set(1.25 + 0.25 * o, 1.4 * Math.max(0.15, o), 1);
  head.rotation.x = o * 0.05; head.rotation.z = Math.sin(t * 0.9) * 0.02;
  if (diam) return;
  body.position.y = Math.sin(t * 1.6) * 0.01;
  arms[0].rotation.x = Math.sin(t * 1.1) * 0.03; arms[1].rotation.x = -Math.sin(t * 1.1) * 0.03;
}
