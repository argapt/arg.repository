// boneka.js: merakit karakter boneka kertas 3D (gaya papercraft) dari data JSON.
//
// Data karakter (lihat rowan.json):
//   palet   { nama: '#hex' }                   warna bernama; di bentuk dipakai sebagai '$nama' atau '$nama~-0.08'
//                                               (angka sesudah ~ = lebih gelap (-) atau lebih terang (+))
//   rangka  { skala, kepala:[x,y,z], bahu:{x,y,z}, pinggul:{x,y,z}, mulut:[x,y,z] }
//   bagian  [ { id, nama, induk, x, y, z, profil, zDepan, w, h, gaya, belakang, seed, peran, sembunyi, bentuk:[...] } ]
//     induk   'badan' | 'kepala' | 'kaki' (dipasang di dua pinggul) | 'lengan' (dua bahu) | 'mulut' (engsel mulut)
//     profil  true: kartu samping (diputar 90 derajat); z dihitung otomatis supaya tepat di belakang kartu depan di zDepan
//     w, h    kotak gambar (unit): x dari -w/2 sampai w/2, y dari 0 sampai h (y ke atas)
//     gaya    'lapis' (tiap bentuk lapisan kertas sendiri) | 'gradasi' (satu warna bergradasi + serat, untuk rambut)
//     belakang 'cermin' | 'kraft' | { polos: '$warna' }
//     peran   'mulutTutup' | 'mulutBuka' (dipakai untuk gerak bicara)
//   bentuk  { t:'rect', x, y, w, h, r } | { t:'ell', x, y, rx, ry, rot } | { t:'poly', pts:[[x,y],...] }
//           + c (warna), cetak (true: detail cetak datar, tidak mengubah potongan), cermin (true: juga digambar di -x)
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';

const D = P2.draw2;
export const TEBAL = 0.05, CELAH = 0.03, SAMPING = 0.01, PROFIL = -Math.PI / 2;
export const INDUK = ['badan', 'kepala', 'kaki', 'lengan', 'mulut'];

export function warnaDari(spek, s) {
  if (!s) return '#ff00ff';
  if (s[0] !== '$') return s;
  const [nama, k] = s.slice(1).split('~');
  const dasar = spek.palet[nama] ?? '#ff00ff';
  return k ? P2.shade(dasar, parseFloat(k)) : dasar;
}

export function cerminkan(b) {
  if (b.t === 'rect') return { ...b, x: -(b.x + b.w) };
  if (b.t === 'ell') return { ...b, x: -b.x, rot: -(b.rot || 0) };
  return { ...b, pts: b.pts.map(([x, y]) => [-x, y]) };
}

export function gambarBentuk(g, b) {
  if (b.t === 'rect') D.rect(g, b.x, b.y, b.w, b.h, b.r || 0);
  else if (b.t === 'ell') D.ell(g, b.x, b.y, Math.max(1e-3, b.rx), Math.max(1e-3, b.ry), b.rot || 0);
  else if (b.t === 'poly' && b.pts.length >= 3) D.poly(g, b.pts);
}

// [pts, paint] satu bagian, siap untuk makeCard
export function potongan(spek, bag) {
  const draw = (g, ink) => {
    for (const b of bag.bentuk) {
      g.fillStyle = ink(warnaDari(spek, b.c), b.cetak ? 'print' : undefined);
      gambarBentuk(g, b); if (b.cermin) gambarBentuk(g, cerminkan(b));
    }
  };
  const opt = { w: bag.w, h: bag.h, name: bag.nama || bag.id };
  if (bag.gaya !== 'gradasi') return P2.drawnPiece(draw, opt);
  const [pts] = P2.drawnPiece(draw, opt), c = warnaDari(spek, bag.bentuk[0]?.c);
  return [pts, (P) => {
    P.gradient(P2.shade(c, 0.14), P2.shade(c, -0.14), 0.5);
    P.marks('tick', { color: P2.shade(c, -0.38), alpha: 0.45, size: 0.05, angle: 1.35 });
    P.felt();
  }];
}

const lebarKanan = (pts) => pts.reduce((m, [x]) => Math.max(m, x), -Infinity);
const belakangDari = (spek, bel) => {
  if (!bel || bel === 'cermin') return 'mirror';
  if (bel === 'kraft') return 'kraft';
  const c = warnaDari(spek, bel.polos);
  return (P) => { P.gradient(P2.shade(c, 0.08), P2.shade(c, -0.1), 0.5); P.felt(); };
};

/**
 * bangunBoneka(H, spek, { pxPerUnit, cache }) -> THREE.Group (kaki di y = 0, menghadap +z, belum diskalakan:
 * pakai spek.rangka.skala di popup). userData: { head, body, arms, legs, mouth: { closed, open, openPivot }, stride,
 * kartu: { idBagian: [mesh, ...] } }. cache: Map dari editor, supaya hanya bagian yang berubah dicetak ulang.
 */
export function bangunBoneka(H, spek, { pxPerUnit = 160, cache = null } = {}) {
  const THREE = H.THREE, R = spek.rangka;
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const grup = (p, parent) => { const o = new THREE.Group(); o.position.set(...p); parent.add(o); return o; };
  const head = grup(R.kepala, body);
  const legs = [-1, 1].map((s) => grup([s * R.pinggul.x, R.pinggul.y, R.pinggul.z], body));
  const arms = [-1, 1].map((s) => grup([s * R.bahu.x, R.bahu.y, R.bahu.z], body));
  const openPivot = grup(R.mulut, head);
  const indukDari = { badan: [body], kepala: [head], kaki: legs, lengan: arms, mulut: [openPivot] };
  const mouth = { closed: null, open: null, openPivot }, kartu = {}, dipakai = new Set();
  for (const bag of spek.bagian) {
    if (bag.sembunyi || !bag.bentuk?.length) continue;
    (indukDari[bag.induk] || [body]).forEach((parent, i) => {
      const seed = (bag.seed ?? 1) + i;
      const kunci = cache && JSON.stringify([bag.bentuk.map((b) => ({ ...b, c: warnaDari(spek, b.c) })), bag.w, bag.h, bag.gaya,
        typeof bag.belakang === 'object' ? warnaDari(spek, bag.belakang.polos) : bag.belakang, seed, pxPerUnit, bag.nama]);
      let ent = cache?.get(kunci);
      if (!ent || dipakai.has(kunci)) {
        const [pts, paint] = potongan(spek, bag);
        const m = makeCard(pts, { paint, paper: H.paper, thickness: TEBAL, edgeWidth: 0.04, pxPerUnit, seed, back: belakangDari(spek, bag.belakang), folds: [] });
        ent = { m, kanan: lebarKanan(pts) };
        if (cache && !dipakai.has(kunci)) cache.set(kunci, ent);
      }
      if (cache) dipakai.add(kunci);
      const m = ent.m;
      const z = bag.profil ? (bag.zDepan ?? 0) - TEBAL / 2 - CELAH - ent.kanan : (bag.z ?? 0);
      m.position.set(bag.x ?? 0, bag.y ?? 0, z); m.rotation.set(0, bag.profil ? PROFIL : 0, 0);
      m.name = `${bag.nama || bag.id}${(indukDari[bag.induk] || []).length > 1 ? ' ' + i : ''}`;
      m.userData.bagian = bag.id; parent.add(m);
      (kartu[bag.id] ||= []).push(m);
      if (bag.peran === 'mulutTutup') mouth.closed = m;
      if (bag.peran === 'mulutBuka') mouth.open = m;
    });
  }
  if (cache) for (const [k, ent] of cache) if (!dipakai.has(k)) { ent.m.removeFromParent(); ent.m.geometry?.dispose(); cache.delete(k); }
  const stride = (walked, gait) => {
    const ph = walked / 1.2 * Math.PI, a = Math.sin(ph) * 0.45 * gait;
    legs[0].rotation.x = -a; legs[1].rotation.x = a; arms[0].rotation.x = a * 0.7; arms[1].rotation.x = -a * 0.7;
    body.position.y = Math.abs(Math.sin(ph)) * 0.05 * gait;
  };
  g.userData = { head, body, arms, legs, mouth, stride, kartu };
  return g;
}

// Bukaan mulut 0..1 pada detik t: suku kata semu di dalam jendela kata UCAP [[mulai, selesai, siapa], ...].
// Di luar jendela 0 (narasi VO tidak menggerakkan mulut). Deterministik: sama di tiap render.
export function mulutBuka(t, UCAP, siapa = 'rowan') {
  const w = UCAP.find(([a, b, k]) => (k ?? siapa) === siapa && t >= a && t <= b); if (!w) return 0;
  const u = t - w[0], len = Math.max(1e-3, w[1] - w[0]), syl = Math.max(1, Math.round(len * 6)), ph = (u / len) * syl;
  const r = P2.rng(1000 + Math.floor(w[0] * 100) + Math.floor(ph))();
  return Math.max(0, (0.45 + 0.55 * r) * Math.sin(Math.PI * (ph % 1)));
}

// Panggil tiap langkah (H.onStep). buka: paksa bukaan mulut (0..1) alih-alih UCAP. diam: tanpa napas dan ayunan
// lengan (misalnya saat stride berjalan).
export function hidupkanBoneka(doll, t, UCAP = [], { siapa = 'rowan', buka = null, diam = false } = {}) {
  const { mouth: M, head, body, arms } = doll.userData, o = buka ?? mulutBuka(t, UCAP, siapa);
  if (M.open && M.closed) { M.open.visible = o > 0.08; M.closed.visible = !M.open.visible; }
  M.openPivot.scale.set(1.25 + 0.25 * o, 1.4 * Math.max(0.15, o), 1);
  head.rotation.x = o * 0.05; head.rotation.z = Math.sin(t * 0.9) * 0.02;
  if (diam) return;
  body.position.y = Math.sin(t * 1.6) * 0.01;
  arms[0].rotation.x = Math.sin(t * 1.1) * 0.03; arms[1].rotation.x = -Math.sin(t * 1.1) * 0.03;
}
