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
  bangs: 5, // helai poni per lapisan
  layers: 2, // jumlah lapisan poni yang ditumpuk (belakang panjang -> depan pendek)
  crownStrands: 16,
  wisps: 3, // helai panjang tipis yang mencuat ke samping
  cheekSpikes: 2, // duri rambut kecil di sisi pipi
  crownLift: 0, // 0 = helai puncak rebah, 1 = mencuat (rambut jabrik)
  longStrands: 0, // helai panjang di punggung (rambut panjang)
  longLength: 3.6, // seberapa jauh di bawah pusat kepala helai panjang berakhir
  frontLocks: false, // helai panjang di depan bahu
  clip: null, // warna jepit rambut bunga, mis. '#E86A7A'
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
    // entries are [az, el, offset] on the head, or free THREE.Vector3 (head space)
    const points = pts.map((q) => (q.isVector3 ? q : base.headPoint(q[0], q[1], q[2])));
    const ups = pts.map((q) => (q.isVector3 ? new THREE.Vector3(q.x, 0.2, q.z).normalize() : base.headNormal(q[0], q[1])));
    const warp = (t) => (t < peak ? (0.5 * t) / peak : 0.5 + (0.5 * (t - peak)) / (1 - peak));
    const bulge = (t) => Math.pow(Math.max(0, Math.sin(Math.PI * warp(t))), full);
    const dark = baseCol.clone().multiplyScalar(0.7);
    const geo = sweep(points, {
      segments: 26,
      radial: 10,
      width: (t) => width * (0.22 * (1 - t) + 0.78 * bulge(t)) + 0.003,
      thickness: (t) => thick * (0.3 * (1 - t) + 0.7 * bulge(t)) + 0.003,
      up: (t) => {
        return ups[Math.min(pts.length - 1, Math.round(t * (pts.length - 1)))];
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

  // bangs (as in the reference close-up): a few big leaf-shaped locks hanging
  // almost straight down from the crown over the forehead, overlapping in two
  // layers; the centre lock is the longest (reaches between the eyes). Each
  // lock runs from dark navy at the root to a grey-blue lower half.
  const d = o.sweepDir;
  const n = o.bangs;
  const lower = navy.clone().lerp(silver, 0.55);
  for (let L = 0; L < o.layers; L++) {
    const depth = o.layers === 1 ? 0 : L / (o.layers - 1); // 0 back .. 1 front
    const shift = L % 2 ? 0.5 / Math.max(1, n - 1) : 0;
    for (let i = 0; i < n; i++) {
      const k = Math.min(1, (n === 1 ? 0.5 : i / (n - 1)) + shift);
      const az0 = lerp(-0.85, 0.85, k) + rng.range(-0.05, 0.05);
      const centre = 1 - Math.min(1, Math.abs(az0 + 0.1) / 0.9); // 1 in the middle
      const len = o.bangLength * rng.range(0.8, 1.05) * (0.7 + 0.45 * centre) * (1 - depth * 0.12);
      const el0 = rng.range(1.25, 1.45);
      const elTip = 0.62 - 0.55 * len; // centre lock ends near the eyes
      const dAz = (d * 0.12 + az0 * 0.12) * rng.range(0.5, 1.3); // mostly straight down, slight fan
      const shape = { width: rng.range(0.32, 0.5) * (0.85 + 0.3 * centre), peak: rng.range(0.35, 0.55), full: rng.range(0.6, 1.0) };
      group.add(
        leafStrand(path(az0, el0, dAz, elTip - el0, o.offset + 0.03 + depth * 0.09, rng.range(0.02, 0.07)), {
          ...shape,
          thick: 0.09,
          baseCol: navy.clone().lerp(lower, 0.25 + depth * 0.15),
          sheen: 0.75,
        })
      );
    }
  }
  // long thin wisps from the temple, sweeping out and down in front of the
  // hood rim (mencuat keluar)
  for (let i = 0; i < o.wisps; i++) {
    const az0 = d * (0.55 + i * 0.1);
    const el0 = 0.85 - i * 0.12;
    const reach = rng.range(0.95, 1.2) * (1 - i * 0.1);
    const pts = [
      [az0, el0, o.offset + 0.12],
      [az0 + d * 0.3 * reach, el0 - 0.12 * reach, o.offset + 0.22],
      [az0 + d * 0.6 * reach, el0 - 0.32 * reach, o.offset + 0.38 * reach],
      [az0 + d * 0.82 * reach, el0 - 0.58 * reach, o.offset + 0.6 * reach],
      [az0 + d * 0.95 * reach, el0 - 0.8 * reach + rng.range(-0.05, 0.08), o.offset + 0.85 * reach],
    ];
    group.add(leafStrand(pts, { width: rng.range(0.11, 0.17), peak: 0.3, full: 0.6, thick: 0.05, baseCol: navy.clone().lerp(silver, 0.45), sheen: 0.6 }));
  }
  // side hair: dark masses down the cheeks + small spikes poking outward
  for (const s of [1, -1]) {
    for (let i = 0; i < o.sideLocks; i++) {
      const az0 = s * (0.95 + i * 0.22 + rng.range(-0.04, 0.04));
      const L = o.sideLockLength * (1 - i * 0.12) * rng.range(0.9, 1.1);
      const pts = path(az0, 0.7, -s * rng.range(0.05, 0.15), -1.45 * L, o.offset + 0.03, 0.06);
      group.add(leafStrand(pts, { ...leafShape(1.2), thick: 0.09, sheen: 0.35 }));
    }
    for (let i = 0; i < o.cheekSpikes; i++) {
      const az0 = s * (0.9 + i * 0.12);
      const el0 = -0.25 - i * 0.22;
      // short spike from the side mass pointing onto the cheek
      const pts = [
        [az0 + s * 0.12, el0 + 0.12, o.offset + 0.1],
        [az0 + s * 0.02, el0 + 0.02, o.offset + 0.1],
        [az0 - s * 0.08, el0 - 0.06, o.offset + 0.08],
        [az0 - s * 0.16, el0 - 0.1, o.offset + 0.06],
      ];
      group.add(leafStrand(pts, { width: rng.range(0.1, 0.15), peak: 0.25, full: 0.7, thick: 0.06, sheen: 0.2 }));
    }
  }
  // crown / back: shorter leaves fanning out from the top of the head
  for (let i = 0; i < o.crownStrands; i++) {
    const az0 = Math.PI + rng.range(-2.1, 2.1);
    const el0 = rng.range(0.4, 1.2);
    const fall = lerp(rng.range(0.45, 0.8), rng.range(0.15, 0.35), o.crownLift);
    const curl = lerp(rng.range(0.1, 0.25), rng.range(0.35, 0.6), o.crownLift);
    const pts = path(az0, el0, rng.range(-0.25, 0.25), -fall, o.offset, curl);
    group.add(leafStrand(pts, { ...leafShape(0.95), thick: 0.08 }));
  }

  // long hair: curtain of long leaf strands down the back
  const R = base.headRadii;
  for (let i = 0; i < o.longStrands; i++) {
    const k = o.longStrands === 1 ? 0.5 : i / (o.longStrands - 1);
    const az = Math.PI + lerp(-1.45, 1.45, k) + rng.range(-0.05, 0.05);
    const dir = new THREE.Vector3(Math.sin(az), 0, Math.cos(az));
    const rr = Math.hypot(dir.x * R.x, dir.z * R.z);
    const len = o.longLength * rng.range(0.85, 1.05) * (1 - Math.abs(k - 0.5) * 0.25);
    const pts = [
      [az, 0.55, o.offset + 0.02],
      [az, -0.15, o.offset + 0.12],
      dir.clone().multiplyScalar(rr + 0.28).setY(-1.4),
      dir.clone().multiplyScalar(rr + 0.12).setY(-1.4 - (len - 1.4) * 0.55),
      dir.clone().multiplyScalar(rr + 0.18 + rng.range(0, 0.15)).setY(-len),
    ];
    pts[3].z = Math.min(pts[3].z, -1.0);
    pts[4].z = Math.min(pts[4].z, -0.95);
    group.add(leafStrand(pts, { width: rng.range(0.32, 0.5), peak: rng.range(0.3, 0.5), full: rng.range(0.5, 0.8), thick: 0.1, sheen: 0.6 }));
  }
  if (o.frontLocks) {
    for (const s of [1, -1]) {
      for (let i = 0; i < 2; i++) {
        const pts = [
          [s * (1.2 + i * 0.12), 0.55, o.offset + 0.03],
          [s * (1.3 + i * 0.1), -0.45, o.offset + 0.12],
          new THREE.Vector3(s * (1.6 + i * 0.12), -1.85, 0.75 - i * 0.2),
          new THREE.Vector3(s * (1.45 + i * 0.15), -2.75 + i * 0.25, 1.0 - i * 0.25),
        ];
        group.add(leafStrand(pts, { width: rng.range(0.24, 0.32), peak: 0.35, full: 0.7, thick: 0.08, sheen: 0.55 }));
      }
    }
  }
  // flower hair clip
  if (o.clip) {
    const clip = new THREE.Group();
    clip.name = 'hairClip';
    const petal = createToonMaterial({ name: 'clipPetal', color: o.clip, shadow: '#7A2E4A', bands: 2, rim: 1.2 });
    const centre = createToonMaterial({ name: 'clipCentre', color: '#FFE08A', shadow: '#9A6A30', bands: 2 });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const pm = mesh(new THREE.SphereGeometry(0.12, 12, 8).scale(1, 0.6, 0.35), petal, 'petal');
      pm.position.set(Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0);
      pm.rotation.z = a;
      clip.add(pm);
    }
    clip.add(mesh(new THREE.SphereGeometry(0.07, 10, 8), centre, 'clipCentre'));
    const az = -o.sweepDir * 0.95;
    clip.position.copy(base.headPoint(az, 0.75, o.offset + 0.2));
    clip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), base.headNormal(az, 0.75));
    group.add(clip);
  }

  base.attach('head', group);
  return group;
}
