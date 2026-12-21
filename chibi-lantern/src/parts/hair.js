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
  crownStrands: 16, // helai pendek di puncak/belakang kepala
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

  // --- leaf-shaped strands -------------------------------------------------
  // Every strand is shaped like a leaf: narrow root, widest somewhere in the
  // middle (peak), pointed tip, lens-shaped cross-section. Size, peak position
  // and fullness are randomised per strand so no two look the same. Colour:
  // darker at the root, a silver sheen along the "midrib" of the outer face
  // and a lighter tip (like the reference painting).
  const leafStrand = (pts, { width, thick = 0.09, peak = 0.45, full = 0.9, baseCol = navy, sheen = 0.9 }) => {
    const points = pts.map(([az, el, off]) => base.headPoint(az, el, off));
    const warp = (t) => (t < peak ? (0.5 * t) / peak : 0.5 + (0.5 * (t - peak)) / (1 - peak));
    const bulge = (t) => Math.pow(Math.max(0, Math.sin(Math.PI * warp(t))), full);
    const dark = baseCol.clone().multiplyScalar(0.7);
    const geo = sweep(points, {
      segments: 26,
      radial: 10,
      width: (t) => width * (0.22 * (1 - t) + 0.78 * bulge(t)) + 0.003,
      thickness: (t) => thick * (0.3 * (1 - t) + 0.7 * bulge(t)) + 0.003,
      up: (t) => {
        const k = Math.min(pts.length - 1, Math.round(t * (pts.length - 1)));
        return base.headNormal(pts[k][0], pts[k][1]);
      },
      color: (t, a) => {
        const c = dark.clone().lerp(baseCol, smoothstep(0, 0.35, t));
        const rib = Math.pow(Math.max(0, Math.cos(a)), 4) * Math.sin(Math.PI * warp(t)) * sheen;
        return c.lerp(silver, Math.min(0.85, rib + smoothstep(0.7, 1, t) * 0.35));
      },
      capStart: true,
    });
    return mesh(geo, mat, 'hairStrand');
  };
  // random leaf shape for one strand
  const leafShape = (scale = 1) => ({
    width: rng.range(0.22, 0.5) * scale,
    peak: rng.range(0.3, 0.6),
    full: rng.range(0.55, 1.25),
  });
  // path helper: root -> tip with a soft curl at the end (tip lifts off the head)
  const path = (az0, el0, dAz, dEl, off, curl = 0.08) => [
    [az0, el0, off],
    [az0 + dAz * 0.3, el0 + dEl * 0.3, off + 0.05],
    [az0 + dAz * 0.65, el0 + dEl * 0.65, off + 0.08],
    [az0 + dAz * 0.9, el0 + dEl * 0.92, off + 0.08 + curl * 0.5],
    [az0 + dAz * 1.02, el0 + dEl * 1.02, off + 0.08 + curl],
  ];

  // bangs: stacked layers of leaf strands sweeping to one side. Back layers are
  // longer and flatter, front layers shorter, lifted and wider.
  const d = o.sweepDir;
  const n = o.bangs;
  for (let L = 0; L < o.layers; L++) {
    const depth = o.layers === 1 ? 0 : L / (o.layers - 1); // 0 back .. 1 front
    const lift = 0.03 + depth * 0.1;
    const shift = (L % 2 ? 0.5 : 0) / Math.max(1, n - 1);
    const shade = navy.clone().lerp(silver, depth * 0.1);
    for (let i = 0; i < n; i++) {
      const k = Math.min(1, (n === 1 ? 0.5 : i / (n - 1)) + shift);
      const az0 = lerp(-0.9, 0.75, k) + rng.range(-0.07, 0.07);
      const len = o.bangLength * rng.range(0.7, 1.15) * (1.08 - depth * 0.25) * (1 - Math.abs(k - 0.4) * 0.3);
      const el0 = rng.range(1.15, 1.35);
      const dEl = -(el0 - (0.15 + (1 - len) * 0.55));
      const dAz = d * rng.range(0.2, 0.5) * len;
      const shape = leafShape(1 + depth * 0.15);
      group.add(leafStrand(path(az0, el0, dAz, dEl, o.offset + lift, rng.range(0.04, 0.16)), { ...shape, thick: 0.08, baseCol: shade }));
    }
  }
  // side locks framing the face: bigger leaves, the outer ones flick outward
  for (const s of [1, -1]) {
    for (let i = 0; i < o.sideLocks; i++) {
      const az0 = s * (0.95 + i * 0.2 + rng.range(-0.04, 0.04));
      const L = o.sideLockLength * (1 - i * 0.15) * rng.range(0.85, 1.15);
      const flick = i === o.sideLocks - 1 ? 0.25 : 0.06;
      const pts = path(az0, 0.65, -s * rng.range(0.08, 0.22), -1.35 * L, o.offset + 0.03, flick);
      group.add(leafStrand(pts, { ...leafShape(1.1), thick: 0.085 }));
      // thinner leaf layered on top, offset a little
      const top = path(az0 - s * 0.07, 0.6, -s * rng.range(0.1, 0.25), -1.0 * L, o.offset + 0.1, 0.08);
      group.add(leafStrand(top, { ...leafShape(0.75), thick: 0.06, baseCol: navy.clone().lerp(silver, 0.1) }));
    }
  }
  // crown / back: shorter leaves fanning out from the top of the head
  for (let i = 0; i < o.crownStrands; i++) {
    const az0 = Math.PI + rng.range(-2.1, 2.1);
    const el0 = rng.range(0.4, 1.2);
    const pts = path(az0, el0, rng.range(-0.25, 0.25), -rng.range(0.45, 0.8), o.offset, rng.range(0.1, 0.25));
    group.add(leafStrand(pts, { ...leafShape(0.95), thick: 0.08 }));
  }

  base.attach('head', group);
  return group;
}
