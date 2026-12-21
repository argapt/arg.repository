// Hood (tudung): a shell ~1.15x the head with a face opening, extra volume at
// the back/sides, a wavy capelet that rests on the shoulders, solidified 0.08
// and a rolled rim along the face opening (kesan kain tebal yang melipat keluar).
// Optional "antler" branches with leaves grow from its upper sides.
import * as THREE from 'three';
import { createToonMaterial } from '../core/toon.js';
import { latheSurface, profileCurve, finalize, solidify, sweep, mesh } from '../core/geometry.js';
import { smoothstep, lerp, clamp } from '../core/rng.js';
import { createBranch } from './branch.js';

export const HOOD_DEFAULTS = {
  color: '#C9A24A',
  shadow: '#7A5A2B',
  scale: 1.15,
  thickness: 0.08,
  tip: 0.35, // how pointy the top is
  capeLength: 1.0, // 1 = capelet rests on the shoulders
  opening: 1.2, // max half angle (rad) of the face opening
  waves: 7,
  antlers: true,
  antlerOptions: {},
};

export function createHood(base, opts = {}) {
  const o = { ...HOOD_DEFAULTS, ...opts };
  const R = base.headRadii.multiplyScalar(o.scale);
  const group = new THREE.Group();
  group.name = 'hood';

  const top = R.y + o.tip;
  const cape = o.capeLength;
  const profile = profileCurve([
    [0.0, top],
    [R.x * 0.28, top - 0.15],
    [R.x * 0.65, R.y * 0.95],
    [R.x * 0.92, R.y * 0.52],
    [R.x * 1.0, 0.0],
    [R.x * 0.97, -R.y * 0.45],
    [R.x * 0.86, -R.y * 0.8],
    [R.x * 0.95, -R.y * 0.8 - 0.6 * cape],
    [R.x * 1.17, -R.y * 0.8 - 1.25 * cape],
  ]);
  const yc = -0.05;
  const hh = R.y * 0.8;
  const open = (s, y) => {
    const e = (y - yc) / hh;
    const face = Math.abs(e) < 1 ? o.opening * Math.sqrt(1 - e * e) : 0;
    const slit = 0.13 * smoothstep(-R.y * 0.7, -R.y * 0.95, y);
    return Math.max(face, slit);
  };
  const shape = (az, s, p) => {
    const w = smoothstep(0.8, 1, s);
    const wave = Math.sin(az * o.waves + 0.5) + 0.45 * Math.sin(az * 13 + 1.3);
    const r = (p.r ?? Math.hypot(p.x, p.z)) * (1 + w * 0.05 * wave) + w * 0.12;
    const back = Math.cos(az) < 0 ? -Math.cos(az) : 0;
    const bulge = Math.sin(Math.PI * clamp((s - 0.08) / 0.6, 0, 1));
    const zs = lerp(0.98, 0.84, smoothstep(0.6, 1, s));
    const tipBack = -0.3 * (1 - smoothstep(0, 0.3, s));
    return new THREE.Vector3(
      Math.sin(az) * r,
      p.y + w * (0.11 * wave),
      Math.cos(az) * r * zs - back * 0.32 * bulge + tipBack
    );
  };
  const col = new THREE.Color(o.color);
  const geo = latheSurface({
    rows: 72,
    cols: 96,
    profile,
    open,
    shape,
    colorFn: (az, s) => col.clone().multiplyScalar(lerp(1.04, 0.86, smoothstep(0.7, 1, s))),
  });
  const mat = createToonMaterial({
    name: 'hood',
    vertexColors: true,
    color: '#ffffff',
    shadow: o.shadow,
    shadowMix: 0.55,
    fabric: 1,
    fabricScale: 34,
    dirt: 0.35,
    brush: 0.1,
    side: THREE.DoubleSide,
  });
  mat.userData.paint.uShadowColor.value.set(o.shadow);
  const shell = mesh(solidify(finalize(geo, { drop: ['normal', 'uv'] }), o.thickness), mat, 'hoodShell');
  group.add(shell);

  // rolled rim around the face opening
  const rows = 160;
  const left = [];
  const right = [];
  for (let i = 0; i <= rows; i++) {
    const s = i / rows;
    const p = profile(s);
    const h = open(s, p.y);
    if (h < 0.05 || p.y < -R.y * 0.95) continue;
    const pl = shape(h, s, p);
    const pr = shape(-h, s, p);
    const push = (q, az) => q.add(new THREE.Vector3(Math.sin(az), 0, Math.cos(az)).multiplyScalar(0.03));
    left.push(push(pl, h));
    right.push(push(pr, -h));
  }
  const rimPts = [...right.reverse(), ...left];
  const thin = [];
  for (let i = 0; i < rimPts.length; i += 4) thin.push(rimPts[i]);
  thin.push(rimPts[rimPts.length - 1]);
  const rimGeo = sweep(thin, {
    segments: 120,
    radial: 10,
    radius: (t) => 0.1 * (0.7 + 0.3 * Math.sin(Math.PI * t)),
    capStart: true,
  });
  const rimMat = createToonMaterial({ name: 'hoodRim', color: col.clone().multiplyScalar(1.05), shadow: o.shadow, fabric: 1, fabricScale: 34, brush: 0.1 });
  group.add(mesh(rimGeo, rimMat, 'hoodRim'));

  /** point on the outer hood surface (head-local) */
  const surfacePoint = (az, s) => shape(az, s, profile(s));

  if (o.antlers) {
    for (const side of [1, -1]) {
      const s = 0.2;
      const az = side * 1.2;
      const p = surfacePoint(az, s);
      const out = new THREE.Vector3(Math.sin(az), 0, Math.cos(az));
      const branch = createBranch({
        seed: side > 0 ? 7 : 13,
        direction: out.clone().multiplyScalar(0.9).add(new THREE.Vector3(0, 1, 0)),
        bendAxis: [0, 0, 1],
        bend: -side * 0.7,
        length: 2.5,
        radius: 0.12,
        subBranches: 2,
        leaves: 8,
        buds: side > 0 ? 1 : 1,
        ...o.antlerOptions,
      });
      branch.position.copy(p).addScaledVector(out, -0.15);
      branch.name = side > 0 ? 'antler.L' : 'antler.R';
      group.add(branch);
    }
  }

  base.attach('head', group);
  return { group, shell, surfacePoint };
}
