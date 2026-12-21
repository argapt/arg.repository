// Penutup kepala: tudung (hood) dengan bibir tebal, ranting bercabang berdaun, topi kerucut.
import * as THREE from 'three';
import { registerPart } from '../character.js';
import { gridGeometry, taperedTube, leafGeometry, makeRng, periodicNoise1D } from '../utils.js';

// ---- tudung ---------------------------------------------------------------
registerPart('hood', (ctx, o) => {
  const r = ctx.P.headRadius;
  const R = r * (o.size ?? 1.2);
  const alpha = o.opening ?? 0.98;        // setengah sudut lubang wajah
  const tilt = o.tilt ?? 0.32;            // lubang wajah condong ke bawah
  const peak = o.peak ?? 0.18;            // puncak lancip di belakang-atas
  const rng = makeRng(o.seed ?? 5);
  const frame = new THREE.Group(); frame.rotation.x = tilt;
  ctx.joints.headSpace.add(frame);

  // bola yang dibuka di sekitar sumbu +Z (lokal frame); kutub belakang (-Z) dibuat lancip
  const bumps = periodicNoise1D(rng, 7);
  const geo = gridGeometry(56, 28, (u, v, out) => {
    const psi = u * Math.PI * 2;
    const a = alpha + v * (Math.PI - alpha);
    const back = Math.max(0, (a - Math.PI * 0.55) / (Math.PI * 0.45));
    const wob = 1 + 0.05 * (bumps(u) - 0.5) + 0.02 * Math.sin(psi * 5 + v * 3);
    const rr = R * wob * (1 + peak * back * back * Math.max(0, Math.sin(psi)) * 1.2);
    out.set(Math.sin(a) * Math.cos(psi) * rr, Math.sin(a) * Math.sin(psi) * rr, Math.cos(a) * rr);
    // sedikit melebar di bawah (menjuntai ke bahu)
    if (out.y < 0) { out.x *= 1 + 0.12 * (-out.y / R); }
  }, { wrapU: true });
  const mat = ctx.mat({ color: o.color ?? 'cloak', inner: o.inner ?? ctx.color('cloakInner'), side: THREE.DoubleSide, rim: 0.7, highlight: 0.6, brushScale: 7 });
  ctx.mesh(geo, mat, frame, 'hood');

  // bibir tudung tebal (gulungan kain) di tepi lubang
  const ringR = R * Math.sin(alpha), ringZ = R * Math.cos(alpha);
  const rimGeo = new THREE.TorusGeometry(ringR + 0.005, o.rimThickness ?? 0.045, 12, 48);
  const p = rimGeo.attributes.position;
  for (let i = 0; i < p.count; i++) { // tebal-tipis tak beraturan
    const a = Math.atan2(p.getY(i), p.getX(i));
    const k = 1 + 0.08 * Math.sin(a * 3 + 1.2);
    p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i));
  }
  rimGeo.computeVertexNormals();
  const rim = ctx.mesh(rimGeo, ctx.mat({ color: o.rimColor ?? o.color ?? 'cloak', rim: 0.8, highlight: 0.8 }), frame, 'hoodRim');
  rim.position.z = ringZ;

  // socket untuk tanduk/ranting di sisi atas tudung
  const sock = (name, x) => {
    const d = new THREE.Vector3(x, 0.66, -0.02).normalize().multiplyScalar(R * 0.92);
    ctx.socket(name, ctx.joints.headSpace, [d.x, d.y, d.z]);
  };
  sock('hoodR', -0.72); sock('hoodL', 0.72);
  ctx.socket('hoodTop', ctx.joints.headSpace, [0, R * 0.95, -R * 0.2]);
});

// ---- ranting/tanduk berdaun ---------------------------------------------------
/**
 * Bangun cabang rekursif: dipakai untuk ranting di tudung DAN ujung tongkat.
 * opts: length, radius, dir, bend, depth, twigs, leaves, buds, colors{wood, leaf, leaf2, bud}
 */
export function buildBranch(ctx, opts, rng = ctx.rng) {
  const g = new THREE.Group();
  const o = { length: 0.4, radius: 0.03, dir: [0, 1, 0], bend: 0.3, depth: 2, twigs: 2, leaves: 3, buds: 1, jitter: 0.12, ...opts };
  const woodMat = ctx.mat({ color: o.wood ?? 'wood', rim: 0.5, highlight: 0.4, stroke: 0.3, brushScale: 14 });
  const leafMats = [ctx.mat({ color: o.leaf ?? 'leaf', side: THREE.DoubleSide, rim: 0.3, highlight: 0.9, soft: 0.08 }),
    ctx.mat({ color: o.leaf2 ?? 'leaf2', side: THREE.DoubleSide, rim: 0.3, highlight: 0.9, soft: 0.08 })];
  const budMat = ctx.mat({ color: o.bud ?? 'bud', rim: 0.2 });
  const leafGeo = leafGeometry(o.leafSize ?? 0.085, (o.leafSize ?? 0.085) * 0.55);
  const up = new THREE.Vector3(0, 1, 0);

  const addLeaf = (pos, dir, parent) => {
    const m = new THREE.Mesh(leafGeo, leafMats[rng() < 0.6 ? 0 : 1]);
    const d = dir.clone().add(new THREE.Vector3(rng() - 0.5, rng() - 0.3, rng() - 0.5).multiplyScalar(1.4)).normalize();
    m.quaternion.setFromUnitVectors(up, d);
    m.rotateY(rng() * Math.PI * 2);
    m.position.copy(pos);
    m.scale.setScalar(0.75 + rng() * 0.5);
    parent.add(m);
    const phase = rng() * 6, base = m.rotation.x;
    ctx.animators.push((t) => { m.rotation.x = base + Math.sin(t * 2.2 + phase) * 0.06; });
  };

  const grow = (start, dir, length, radius, depth, parent) => {
    const side = new THREE.Vector3().crossVectors(dir, up);
    if (side.lengthSq() < 1e-4) side.set(1, 0, 0);
    side.normalize();
    const pts = [start.clone()];
    const bendDir = up.clone().multiplyScalar(o.bend).add(side.multiplyScalar((rng() - 0.5) * o.bend));
    for (let i = 1; i <= 4; i++) {
      const t = i / 4;
      const p = start.clone().addScaledVector(dir, length * t).addScaledVector(bendDir, length * t * t * 0.6);
      p.add(new THREE.Vector3(rng() - 0.5, rng() - 0.5, rng() - 0.5).multiplyScalar(length * o.jitter * (i < 4 ? 1 : 0.3)));
      pts.push(p);
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    parent.add(new THREE.Mesh(taperedTube(curve, { segments: 12, radial: 7, radius: (t) => radius * (1 - 0.82 * t), jitter: 0.08, rng }), woodMat));
    const tip = curve.getPointAt(1), tipDir = curve.getTangentAt(1);
    if (depth > 0) {
      for (let k = 0; k < o.twigs; k++) {
        const t = 0.4 + rng() * 0.45;
        const p = curve.getPointAt(t), tan = curve.getTangentAt(t);
        const d = tan.clone().applyAxisAngle(new THREE.Vector3(rng() - 0.5, rng() - 0.5, rng() - 0.5).normalize(), 0.6 + rng() * 0.5).normalize();
        grow(p, d, length * (0.45 + rng() * 0.2), radius * 0.55, depth - 1, parent);
      }
    }
    // daun di ujung (+ sepanjang ranting)
    const nLeaves = depth === 0 ? o.leaves : Math.max(1, Math.floor(o.leaves / 2));
    for (let k = 0; k < nLeaves; k++) addLeaf(k === 0 ? tip : curve.getPointAt(0.55 + rng() * 0.4), tipDir, parent);
    if (depth === 0 && rng() < o.buds) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), budMat);
      b.position.copy(tip).addScaledVector(tipDir, 0.012); parent.add(b);
    }
  };
  grow(new THREE.Vector3(), new THREE.Vector3(...o.dir).normalize(), o.length, o.radius, o.depth, g);
  return g;
}

registerPart('antlers', (ctx, o) => {
  const sockets = o.sockets ?? ['hoodR', 'hoodL'];
  sockets.forEach((name, i) => {
    const s = ctx.sockets[name];
    if (!s) return console.warn('[chibi] socket tidak ada:', name);
    const side = s.position.x < 0 ? -1 : 1;
    const rng = makeRng((o.seed ?? 9) + i * 31);
    const br = buildBranch(ctx, {
      length: (o.length ?? 0.34) * (side < 0 ? 1 : (o.asymmetry ?? 1.15)), radius: o.radius ?? 0.026,
      dir: [side * 1.0, 0.75, -0.1], bend: o.bend ?? 0.5, depth: o.depth ?? 2, twigs: o.twigs ?? 2,
      leaves: o.leaves ?? 2, buds: o.buds ?? 0.5, leafSize: o.leafSize ?? 0.075,
    }, rng);
    s.add(br);
  });
});

// ---- topi kerucut (contoh part tambahan untuk karakter lain) ------------------
registerPart('hat', (ctx, o) => {
  const r = ctx.P.headRadius;
  const g = new THREE.Group();
  g.position.set(0, r * (o.y ?? 0.62), 0); g.rotation.set(-0.12, 0, o.tiltZ ?? 0.1);
  ctx.joints.headSpace.add(g);
  const brimR = r * (o.brim ?? 1.55);
  const brim = new THREE.CylinderGeometry(brimR, brimR * 1.02, 0.03, 48, 1);
  const p = brim.attributes.position;
  for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)); p.setY(i, p.getY(i) + Math.sin(a * 2) * 0.02 * (Math.hypot(p.getX(i), p.getZ(i)) / brimR)); }
  brim.computeVertexNormals();
  ctx.mesh(brim, ctx.mat({ color: o.color ?? 'hat', side: THREE.DoubleSide }), g);
  const h = o.height ?? 0.7;
  const curve = new THREE.CatmullRomCurve3([[0, 0, 0], [0, h * 0.45, -0.02], [0.03, h * 0.8, -0.08], [o.droop ?? 0.18, h * 0.92, -0.2]].map((v) => new THREE.Vector3(...v)));
  ctx.mesh(taperedTube(curve, { segments: 24, radial: 24, radius: (t) => r * 0.92 * Math.pow(1 - t, 1.15) + 0.004, jitter: 0.02 }), ctx.mat({ color: o.color ?? 'hat', rim: 0.7 }), g);
  if (o.band) {
    const band = new THREE.TorusGeometry(r * 0.86, 0.028, 10, 40); band.rotateX(Math.PI / 2);
    ctx.mesh(band, ctx.mat({ color: o.band }), g).position.y = 0.04;
  }
  ctx.socket('hatTop', g, [0.15, h * 0.9, -0.18]);
  ctx.socket('hatSide', g, [r * 0.9, 0.06, 0.2]);
});
