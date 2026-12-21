// Rambut: tutup kepala + poni menyamping (gumpalan runcing) + helai samping + helai mencuat.
import * as THREE from 'three';
import { registerPart } from '../character.js';
import { gridGeometry, taperedTube, smoothstep, lerp } from '../utils.js';
import { sphereDir } from './body.js';

/** Helai rambut yang mengikuti permukaan kepala dari (phi0,theta0) ke (phi1,theta1). */
function strandOnHead(r, from, to, { width = 0.05, lift = 0.05, bulge = 0.04, segments = 14, flatten = 0.55 } = {}) {
  const pts = [];
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    // ease agar ujung menyapu ke samping lebih banyak di akhir
    const tp = t * t * (3 - 2 * t);
    const phi = lerp(from[0], to[0], tp), theta = lerp(from[1], to[1], t);
    const rr = r * (1 + lift) + Math.sin(t * Math.PI) * bulge * r + (to[2] ?? 0) * t * r;
    pts.push(sphereDir(phi, theta).multiplyScalar(rr));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return taperedTube(curve, { segments, radial: 8, radius: (t) => width * (1 - Math.pow(t, 1.4)) * (0.8 + 0.4 * Math.sin(Math.min(t * 2.5, 1) * Math.PI * 0.5)), flatten });
}

registerPart('hair', (ctx, o) => {
  const r = ctx.P.headRadius;
  const hs = ctx.joints.headSpace;
  const color = o.color ?? 'hair';
  const material = ctx.mat({ color, shade: o.shade ?? ctx.color('hairShade'), rim: o.rim ?? 1.1, highlight: 0.15, stroke: 0.25, brushScale: 12 });
  const rng = ctx.rng;

  // tutup kepala: menutup atas & belakang; di depan berakhir sebagai poni bergerigi (runcing, menyamping)
  const hairline = Math.PI * (o.hairline ?? 0.24), backLine = Math.PI * (o.backLength ?? 0.68);
  const fringe = Math.PI * (o.fringe ?? 0.4);                  // batas bawah poni di dahi
  const teeth = o.fringeTeeth ?? 7, skew = (o.sweep ?? 1) * 0.65;
  const toothDepth = Array.from({ length: teeth }, () => 0.6 + rng() * 0.4);
  const cap = gridGeometry(96, 24, (u, v, out) => {
    const phi = -Math.PI + u * Math.PI * 2;
    const front = smoothstep(1.7, 0.9, Math.abs(phi));              // 1 di depan, 0 di belakang
    // gigi gergaji asimetris -> ujung poni runcing menyapu ke satu sisi
    const span = 1.9, x = (phi + span) / (2 * span);
    let tooth = 0;
    if (x > 0 && x < 1) {
      const k = x * teeth, i = Math.floor(k), f = k - i;
      const peak = 0.5 + skew * 0.4;
      tooth = (f < peak ? f / peak : (1 - f) / (1 - peak)) ** 1.6 * toothDepth[i];
    }
    const frontLine = lerp(hairline, fringe, 0.72) + tooth * (fringe - hairline) * 0.55;
    const tMax = lerp(backLine, frontLine, front);
    const theta = v * tMax;
    // poni sedikit terangkat dari kulit
    const lift = 1.035 + 0.03 * front * smoothstep(hairline * 0.6, fringe, theta);
    sphereDir(phi, theta, out).multiplyScalar(r * lift);
  }, { wrapU: true });
  ctx.mesh(cap, material, hs, 'hairCap');

  // poni menyamping: beberapa gumpalan yang menyapu ke satu sisi
  const sweep = o.sweep ?? 1;   // 1 = menyapu ke kiri karakter (+X), -1 = ke kanan
  const n = o.bangs ?? 7;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const phi0 = lerp(-0.85, 0.85, t) + (rng() - 0.5) * 0.12;
    const len = (o.bangLength ?? 0.42) * (0.75 + rng() * 0.45) * (1 - 0.25 * Math.abs(t - 0.4));
    const phi1 = phi0 + sweep * (0.25 + rng() * 0.25);
    const g = strandOnHead(r, [phi0, hairline * 0.55], [phi1, hairline + Math.PI * len * 0.55, 0.02], { width: r * ((o.bangWidth ?? 0.22) + rng() * 0.07), lift: 0.035, bulge: 0.06 });
    ctx.mesh(g, material, hs, 'bang' + i);
  }

  // helai samping (keluar dari bawah tudung di dekat pipi)
  if (o.sideLocks !== false) {
    for (const s of [-1, 1]) {
      for (let k = 0; k < (o.sideLockCount ?? 2); k++) {
        const phi = s * (1.0 + k * 0.25);
        const g = strandOnHead(r, [phi, Math.PI * 0.3], [phi + s * 0.08, Math.PI * (o.sideLength ?? 0.72) + k * 0.05, 0.06], { width: r * 0.24, lift: 0.04, bulge: 0.03 });
        ctx.mesh(g, material, hs, 'sideLock');
      }
    }
  }

  // helai mencuat (spiky) di atas dahi
  for (let i = 0; i < (o.spikes ?? 0); i++) {
    const phi = (o.spikeSide ?? 1) * (0.2 + i * 0.22);
    const base = sphereDir(phi, Math.PI * 0.18).multiplyScalar(r);
    const dir = sphereDir(phi + 0.4 * (o.spikeSide ?? 1), Math.PI * (0.05 + i * 0.05));
    const tip = base.clone().addScaledVector(dir, r * (0.5 - i * 0.08)).add(new THREE.Vector3(0, 0, r * 0.25));
    const mid = base.clone().lerp(tip, 0.5).addScaledVector(dir, r * 0.08);
    const g = taperedTube(new THREE.CatmullRomCurve3([base, mid, tip]), { segments: 10, radial: 7, radius: (t) => r * 0.12 * (1 - t), flatten: 0.6 });
    ctx.mesh(g, material, hs, 'spike' + i);
  }
});
