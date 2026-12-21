// Hair: a thin cap following the scalp (offset ~0.05) + swept clumps (bangs and
// side locks) with pointed tips. Clumps are thick tapered ribbons (a "card" with
// volume) so they read well with outlines; colour runs from navy to a silver
// highlight at the crown and tips via vertex colours.
import * as THREE from 'three';
import { createToonMaterial } from '../core/toon.js';
import { gridGeometry, finalize, solidify, sweep, mesh } from '../core/geometry.js';
import { createRng, smoothstep, lerp } from '../core/rng.js';

export const HAIR_DEFAULTS = {
  color: '#1E2440',
  highlight: '#8A94B0',
  shadow: '#120f2a',
  offset: 0.06,
  hairlineFront: 0.5, // elevation of the hairline at the forehead
  hairlineBack: -0.55, // elevation of the hairline at the nape
  bangs: 6, // helai poni per lapisan
  layers: 3, // jumlah lapisan poni yang ditumpuk (belakang panjang -> depan pendek)
  crownStrands: 14, // helai pendek di puncak/belakang kepala
  sweepDir: 1, // 1 = toward character's left (screen right), -1 = other way
  bangLength: 1.0,
  sideLocks: 3,
  sideLockLength: 1.0,
  seed: 4,
};

export function createHair(base, opts = {}) {
  const o = { ...HAIR_DEFAULTS, ...opts };
  const rng = createRng(o.seed);
  const group = new THREE.Group();
  group.name = 'hair';
  const navy = new THREE.Color(o.color);
  const silver = new THREE.Color(o.highlight);
  const mat = createToonMaterial({
    name: 'hair',
    vertexColors: true,
    shadow: o.shadow,
    shadowMix: 0.6,
    brush: 0.12,
    rim: 1.4,
  });

  // --- cap ---------------------------------------------------------------
  const hairline = (az) => {
    const front = Math.pow((Math.cos(az) + 1) / 2, 2);
    const jag = 0.06 * Math.abs(Math.sin(az * 9)) * (1 - front);
    return lerp(o.hairlineBack, o.hairlineFront, front) + jag;
  };
  const capGeo = gridGeometry(
    24,
    64,
    (i, j, u, v) => {
      const az = v * Math.PI * 2;
      const el = Math.PI / 2 - (Math.PI / 2 - hairline(az)) * u;
      return base.headPoint(az, Math.min(el, Math.PI / 2 - 1e-3), o.offset);
    },
    {
      colorFn: (i, j, u, v) => {
        const az = v * Math.PI * 2;
        const el = Math.PI / 2 - (Math.PI / 2 - hairline(az)) * u;
        // anime highlight ring around the crown
        const ring = Math.exp(-Math.pow((el - 0.95) / 0.12, 2)) * (0.6 + 0.4 * Math.sin(az * 14) ** 2);
        return navy.clone().lerp(silver, ring * 0.55);
      },
    }
  );
  const cap = mesh(solidify(finalize(capGeo, { drop: ['normal', 'uv'] }), 0.05), mat, 'hairCap');
  group.add(cap);

  // --- clumps ------------------------------------------------------------
  const clump = (pts, w, th, baseCol = navy) => {
    const points = pts.map(([az, el, off]) => base.headPoint(az, el, off));
    const geo = sweep(points, {
      segments: 18,
      radial: 8,
      width: (t) => w * Math.pow(1 - t, 0.75) * (0.75 + 0.25 * Math.sin(Math.PI * Math.min(1, t * 2))) + 0.004,
      thickness: (t) => th * (1 - t * 0.85) + 0.004,
      up: (t) => {
        const k = Math.min(pts.length - 1, Math.round(t * (pts.length - 1)));
        return base.headNormal(pts[k][0], pts[k][1]);
      },
      color: (t) => baseCol.clone().lerp(silver, smoothstep(0.55, 1, t) * 0.65),
      capStart: true,
    });
    return mesh(geo, mat, 'hairClump');
  };

  // bangs: several stacked layers. Back layers are longer and sit closer to
  // the scalp, front layers are shorter, thicker and lifted, offset in azimuth
  // so the tips interleave (helai ditumpuk).
  const d = o.sweepDir;
  const n = o.bangs;
  for (let L = 0; L < o.layers; L++) {
    const depth = o.layers === 1 ? 0 : L / (o.layers - 1); // 0 back .. 1 front
    const lift = 0.04 + depth * 0.09;
    const shift = (L % 2 ? 0.5 : 0) / Math.max(1, n - 1);
    const shade = navy.clone().lerp(silver, depth * 0.12);
    for (let i = 0; i < n; i++) {
      const k = Math.min(1, (n === 1 ? 0.5 : i / (n - 1)) + shift);
      const az0 = lerp(-0.85, 0.8, k) + rng.range(-0.06, 0.06);
      const len = o.bangLength * rng.range(0.8, 1.1) * (1.08 - depth * 0.28) * (1 - Math.abs(k - 0.4) * 0.3);
      const sweepAz = d * rng.range(0.25, 0.45) * len;
      const pts = [
        [az0 - sweepAz * 0.2, 1.25, o.offset + lift * 0.5],
        [az0 + sweepAz * 0.15, 0.85, o.offset + lift + 0.04],
        [az0 + sweepAz * 0.55, 0.55 + (1 - len) * 0.3, o.offset + lift + 0.07],
        [az0 + sweepAz, 0.18 + (1 - len) * 0.5, o.offset + lift + 0.05],
      ];
      group.add(clump(pts, rng.range(0.24, 0.34) * (1 - depth * 0.15), 0.09, shade));
    }
  }
  // side locks framing the face
  for (const s of [1, -1]) {
    for (let i = 0; i < o.sideLocks; i++) {
      const az0 = s * (1.05 + i * 0.22);
      const L = o.sideLockLength * (1 - i * 0.2);
      const pts = [
        [az0, 0.6, o.offset + 0.02],
        [az0 - s * 0.02, 0.15, o.offset + 0.08],
        [az0 - s * 0.08, -0.35 * L, o.offset + 0.1],
        [az0 - s * 0.2, -0.75 * L, o.offset + 0.14],
      ];
      group.add(clump(pts, 0.28 - i * 0.04, 0.09));
      // a thinner strand layered on top of each lock
      const top = pts.map(([a, e, off], q) => [a - s * 0.06 + rng.range(-0.03, 0.03), e + 0.05 - q * 0.04, off + 0.05]);
      group.add(clump(top, 0.17, 0.06, navy.clone().lerp(silver, 0.1)));
    }
  }
  // a few short spiky strands at the crown / back
  for (let i = 0; i < o.crownStrands; i++) {
    const az0 = Math.PI + rng.range(-2.0, 2.0);
    const el0 = rng.range(0.3, 1.0);
    const pts = [
      [az0, el0, o.offset],
      [az0 + rng.range(-0.1, 0.1), el0 - 0.25, o.offset + 0.1],
      [az0 + rng.range(-0.2, 0.2), el0 - 0.5, o.offset + 0.22],
    ];
    group.add(clump(pts, 0.28, 0.08));
  }

  base.attach('head', group);
  return group;
}
