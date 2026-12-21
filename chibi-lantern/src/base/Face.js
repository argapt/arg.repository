// Modular face: EYES, BROWS and MOUTHS are independent libraries, and
// EXPRESSIONS are presets that combine one of each (+ blush / tears).
// Strokes are thin tapered tubes laid ~0.02 above the skin; filled shapes
// (open eyes, open mouths) are thin patches conformed to the head surface.
// Blush and nose are painted into the 1024 face texture.
//
// Change at runtime with base.setFace({ expression: 'senang' }) or
// base.setFace({ eyes: 'sparkle', brows: 'raised', mouth: 'open' }).
import * as THREE from 'three';
import { sweep, gridGeometry } from '../core/geometry.js';
import { faceTexture } from '../core/textures.js';

// ---------------------------------------------------------------------------
// drawing helpers (all coordinates are (azimuth, elevation) on the head)
// ---------------------------------------------------------------------------
function makeKit(base, f) {
  const ink = new THREE.MeshBasicMaterial({ color: f.lineColor, side: THREE.DoubleSide });
  const white = new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide });
  const mats = {
    ink,
    white,
    iris: new THREE.MeshBasicMaterial({ color: f.eyeColor, side: THREE.DoubleSide }),
    mouth: new THREE.MeshBasicMaterial({ color: f.mouthColor, side: THREE.DoubleSide }),
    tongue: new THREE.MeshBasicMaterial({ color: '#E9878A', side: THREE.DoubleSide }),
    tear: new THREE.MeshBasicMaterial({ color: '#BFE6FF', side: THREE.DoubleSide, transparent: true, opacity: 0.9 }),
  };
  const tag = (m) => {
    m.userData.outline = false;
    m.castShadow = false;
    return m;
  };
  /** tapered stroke through [[az, el], ...] */
  const stroke = (pts, width, mat = ink, offset = 0.02) => {
    const points = pts.map(([az, el]) => base.headPoint(az, el, offset));
    const taper = (t) => 0.35 + 0.65 * Math.pow(Math.sin(Math.PI * t), 0.5);
    const geo = sweep(points, {
      segments: Math.max(8, pts.length * 6),
      radial: 6,
      width: (t) => width * taper(t),
      thickness: (t) => width * 0.45 * taper(t),
      up: (t) => {
        const i = Math.min(pts.length - 1, Math.round(t * (pts.length - 1)));
        return base.headNormal(pts[i][0], pts[i][1]);
      },
      capStart: true,
    });
    return tag(new THREE.Mesh(geo, mat));
  };
  /**
   * Filled shape conformed to the head. x in [-1, 1] runs across (azimuth),
   * the shape spans el + lo(x)*rh .. el + hi(x)*rh.
   */
  const fill = (az, el, rw, rh, mat, { lo = (x) => -Math.sqrt(1 - x * x), hi = (x) => Math.sqrt(1 - x * x), offset = 0.018, tilt = 0 } = {}) => {
    const geo = gridGeometry(
      10,
      24,
      (i, j, u, v) => {
        const x = v * 2 - 1;
        const a = lo(x);
        const b = Math.max(a, hi(x));
        const y = a + (b - a) * u;
        return base.headPoint(az + x * rw, el + y * rh + x * tilt, offset);
      },
      { uv: false }
    );
    geo.computeVertexNormals();
    return tag(new THREE.Mesh(geo, mat));
  };
  const ellipse = (az, el, rw, rh, mat, offset) => fill(az, el, rw, rh, mat, { offset });
  return { stroke, fill, ellipse, mats };
}

// ---------------------------------------------------------------------------
// EYES — fn(kit, side s (+1 = character's left), centre az c, el y, f) -> meshes
// ---------------------------------------------------------------------------
const lashes = (k, s, c, y, f, top = 0.15) =>
  f.lashes
    ? [
        k.stroke([[c + s * 0.08, y + top * 0.9], [c + s * 0.14, y + top * 1.05], [c + s * 0.18, y + top * 1.25]], 0.028),
        k.stroke([[c + s * 0.04, y + top * 1.0], [c + s * 0.08, y + top * 1.3]], 0.022),
      ]
    : [];

const openEye = (k, s, c, y, f, { rw = 0.1, rh = 0.16, lo, hi, iris = true, lid = null } = {}) => {
  const out = [k.fill(c, y, rw, rh, k.mats.ink, { lo, hi, offset: 0.016 })];
  if (iris) out.push(k.fill(c, y - rh * 0.25, rw * 0.7, rh * 0.55, k.mats.iris, { offset: 0.02, hi: (x) => Math.min(Math.sqrt(1 - x * x), hi ? hi(x) * 1.6 + 0.3 : 1) }));
  // keep the catch-light inside the visible part of the eye (below a clipped lid)
  const top = hi ? Math.min(0.38, hi(s * 0.25) - 0.3) : 0.38;
  const hs = hi ? 0.7 : 1;
  out.push(k.ellipse(c + s * 0.025 - 0.012, y + rh * top, rw * 0.36 * hs, rh * 0.26 * hs, k.mats.white, 0.026));
  out.push(k.ellipse(c - s * 0.035, y - rh * 0.5, rw * 0.15, rh * 0.1, k.mats.white, 0.026));
  if (lid) out.push(k.stroke(lid, 0.04));
  return out;
};

export const EYES = {
  none: () => [],
  closed: (k, s, c, y, f) => [
    // gentle "U": relaxed, content (reference)
    k.stroke([[c - 0.15, y + 0.035], [c - 0.08, y - 0.02], [c, y - 0.035], [c + 0.08, y - 0.02], [c + 0.15, y + 0.035]], 0.05),
    k.stroke([[c + s * 0.14, y + 0.03], [c + s * 0.185, y + 0.07], [c + s * 0.21, y + 0.085]], 0.03),
    ...(f.lashes ? [k.stroke([[c + s * 0.1, y - 0.01], [c + s * 0.15, y - 0.06]], 0.02)] : []),
  ],
  happy: (k, s, c, y) => [k.stroke([[c - 0.14, y - 0.04], [c - 0.07, y + 0.04], [c, y + 0.06], [c + 0.07, y + 0.04], [c + 0.14, y - 0.04]], 0.05)],
  tight: (k, s, c, y) => [
    // > <  squeezed shut (laughing / crying)
    k.stroke([[c - s * 0.13, y + 0.07], [c + s * 0.06, y], [c - s * 0.13, y - 0.07]], 0.045),
  ],
  open: (k, s, c, y, f) => [...openEye(k, s, c, y, f), ...lashes(k, s, c, y, f)],
  sparkle: (k, s, c, y, f) => {
    const out = openEye(k, s, c, y, f, { rw: 0.125, rh: 0.19 });
    out.push(k.ellipse(c + s * 0.04, y - 0.02, 0.018, 0.022, k.mats.white, 0.028));
    return [...out, ...lashes(k, s, c, y, f, 0.19)];
  },
  surprised: (k, s, c, y, f) => [
    k.ellipse(c, y + 0.01, 0.065, 0.085, k.mats.ink, 0.018),
    k.ellipse(c + 0.012, y + 0.04, 0.02, 0.025, k.mats.white, 0.026),
    ...lashes(k, s, c, y, f, 0.1),
  ],
  sleepy: (k, s, c, y, f) => [
    ...openEye(k, s, c, y, f, { hi: () => 0.05, iris: false, lid: [[c - 0.12, y + 0.005], [c, y + 0.012], [c + 0.12, y + 0.005]] }),
  ],
  angry: (k, s, c, y, f) => {
    // top lid slants down toward the nose (inner side = -s)
    const hi = (x) => Math.min(Math.sqrt(1 - x * x), 0.15 + 0.65 * s * x);
    const lid = [[c - s * 0.12, y + 0.16 * (0.15 - 0.65)], [c + s * 0.12, y + 0.16 * (0.15 + 0.65)]];
    return openEye(k, s, c, y, f, { hi, lid });
  },
  sad: (k, s, c, y, f) => {
    // top lid slants up toward the nose
    const hi = (x) => Math.min(Math.sqrt(1 - x * x), 0.2 - 0.6 * s * x);
    const lid = [[c - s * 0.12, y + 0.16 * (0.2 + 0.6)], [c + s * 0.12, y + 0.16 * (0.2 - 0.6)]];
    return [...openEye(k, s, c, y, f, { hi, lid }), ...lashes(k, s, c, y, f, 0.08)];
  },
  wink: (k, s, c, y, f) => (s > 0 ? EYES.happy(k, s, c, y, f) : EYES.open(k, s, c, y, f)),
  line: (k, s, c, y) => [k.stroke([[c - 0.11, y], [c + 0.11, y]], 0.04)],
  dot: (k, s, c, y) => [k.ellipse(c, y, 0.045, 0.055, k.mats.ink, 0.018)],
  dizzy: (k, s, c, y) => {
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * Math.PI * 4;
      const r = 0.02 + (i / 24) * 0.09;
      pts.push([c + Math.cos(a) * r * s, y + Math.sin(a) * r * 1.2]);
    }
    return [k.stroke(pts, 0.025)];
  },
};

// ---------------------------------------------------------------------------
// BROWS — drawn above each eye, inner end toward the nose
// ---------------------------------------------------------------------------
const brow = (k, s, c, y, f, innerDy, outerDy, arch = 0.02) => {
  const by = y + 0.24;
  const inner = c - s * 0.11;
  const outer = c + s * 0.12;
  return [k.stroke([[inner, by + innerDy], [c, by + (innerDy + outerDy) / 2 + arch], [outer, by + outerDy]], f.browWidth)];
};
export const BROWS = {
  none: () => [],
  neutral: (k, s, c, y, f) => brow(k, s, c, y, f, 0, 0, 0.02),
  raised: (k, s, c, y, f) => brow(k, s, c, y, f, 0.06, 0.05, 0.04),
  angry: (k, s, c, y, f) => brow(k, s, c, y, f, -0.06, 0.05, 0),
  sad: (k, s, c, y, f) => brow(k, s, c, y, f, 0.06, -0.04, 0.01),
  worried: (k, s, c, y, f) => brow(k, s, c, y, f, 0.07, -0.02, -0.02),
  surprised: (k, s, c, y, f) => brow(k, s, c, y, f, 0.1, 0.1, 0.05),
  skeptical: (k, s, c, y, f) => (s > 0 ? brow(k, s, c, y, f, 0.08, 0.1, 0.04) : brow(k, s, c, y, f, -0.02, 0, 0)),
  flat: (k, s, c, y, f) => brow(k, s, c, y, f, 0, 0, 0),
};

// ---------------------------------------------------------------------------
// MOUTHS — centred at (0, my)
// ---------------------------------------------------------------------------
const halfDisc = (x) => -Math.sqrt(1 - x * x);
export const MOUTHS = {
  none: () => [],
  smile: (k, my) => [k.stroke([[-0.08, my + 0.02], [0, my - 0.015], [0.08, my + 0.02]], 0.035)],
  grinLine: (k, my) => [k.stroke([[-0.13, my + 0.04], [-0.06, my - 0.01], [0, my - 0.02], [0.06, my - 0.01], [0.13, my + 0.04]], 0.035)],
  flat: (k, my) => [k.stroke([[-0.06, my], [0.06, my]], 0.03)],
  frown: (k, my) => [k.stroke([[-0.08, my - 0.03], [0, my + 0.01], [0.08, my - 0.03]], 0.035)],
  cat: (k, my) => [k.stroke([[-0.1, my + 0.02], [-0.05, my - 0.02], [0, my + 0.01], [0.05, my - 0.02], [0.1, my + 0.02]], 0.03)],
  smirk: (k, my) => [k.stroke([[-0.06, my - 0.005], [0.02, my - 0.01], [0.08, my + 0.03]], 0.032)],
  wavy: (k, my) => [k.stroke([[-0.1, my], [-0.05, my + 0.02], [0, my - 0.01], [0.05, my + 0.02], [0.1, my]], 0.028)],
  pout: (k, my) => [k.stroke([[-0.03, my + 0.03], [0.01, my + 0.01], [-0.02, my - 0.005], [0.01, my - 0.02], [-0.03, my - 0.035]], 0.028)],
  o: (k, my) => [k.fill(0, my, 0.04, 0.045, k.mats.mouth), k.stroke(circle(0, my, 0.045, 0.05), 0.022)],
  surprised: (k, my) => [k.fill(0, my - 0.01, 0.06, 0.085, k.mats.mouth), k.stroke(circle(0, my - 0.01, 0.065, 0.09), 0.025)],
  open: (k, my) => dMouth(k, my, 0.11, 0.11),
  laugh: (k, my) => dMouth(k, my + 0.02, 0.15, 0.17),
  grin: (k, my) => [
    ...dMouth(k, my, 0.14, 0.12, false),
    k.fill(0, my, 0.125, 0.05, k.mats.white, { lo: (x) => -0.9 * (1 - x * x * 0.5), hi: () => 0, offset: 0.024 }),
  ],
  shout: (k, my) => [
    // inverted D (angry / crying)
    k.fill(0, my, 0.12, 0.11, k.mats.mouth, { lo: () => -0.4, hi: (x) => 0.6 * Math.sqrt(1 - x * x) - 0.4 }),
    k.fill(0, my - 0.03, 0.08, 0.035, k.mats.tongue, { offset: 0.022 }),
  ],
  tongue: (k, my) => [
    ...MOUTHS.cat(k, my),
    k.fill(0.03, my - 0.035, 0.04, 0.05, k.mats.tongue, { lo: (x) => -Math.sqrt(1 - x * x), hi: () => 0.4, offset: 0.024 }),
  ],
};
function circle(az, el, rw, rh) {
  const pts = [];
  for (let i = 0; i <= 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    pts.push([az + Math.cos(a) * rw, el + Math.sin(a) * rh]);
  }
  return pts;
}
function dMouth(k, my, rw, rh, withTongue = true) {
  const out = [k.fill(0, my, rw, rh, k.mats.mouth, { lo: halfDisc, hi: (x) => 0.12 * x * x })];
  if (withTongue) out.push(k.fill(0, my - rh * 0.62, rw * 0.6, rh * 0.32, k.mats.tongue, { offset: 0.022, hi: () => 0.6 }));
  const edge = [];
  for (let i = 0; i <= 16; i++) {
    const x = -1 + (2 * i) / 16;
    edge.push([x * rw, my + halfDisc(x) * rh]);
  }
  out.push(k.stroke([[-rw, my + 0.12 * rh], [0, my], [rw, my + 0.12 * rh]], 0.026));
  out.push(k.stroke(edge, 0.024));
  return out;
}

// ---------------------------------------------------------------------------
// EXPRESSIONS — presets (eyes + brows + mouth + blush + tears)
// ---------------------------------------------------------------------------
export const EXPRESSIONS = {
  tenang: { eyes: 'closed', brows: 'none', mouth: 'smile', blush: 0.55 }, // like the reference
  netral: { eyes: 'open', brows: 'neutral', mouth: 'flat', blush: 0.35 },
  senang: { eyes: 'happy', brows: 'raised', mouth: 'open', blush: 0.6 },
  tertawa: { eyes: 'tight', brows: 'raised', mouth: 'laugh', blush: 0.7 },
  berbinar: { eyes: 'sparkle', brows: 'raised', mouth: 'cat', blush: 0.6 },
  nyengir: { eyes: 'open', brows: 'neutral', mouth: 'grin', blush: 0.45 },
  mengedip: { eyes: 'wink', brows: 'raised', mouth: 'tongue', blush: 0.55 },
  sedih: { eyes: 'sad', brows: 'sad', mouth: 'frown', blush: 0.3 },
  menangis: { eyes: 'tight', brows: 'sad', mouth: 'shout', blush: 0.6, tears: true },
  marah: { eyes: 'angry', brows: 'angry', mouth: 'shout', blush: 0.3 },
  kesal: { eyes: 'sleepy', brows: 'angry', mouth: 'pout', blush: 0.3 },
  terkejut: { eyes: 'surprised', brows: 'surprised', mouth: 'surprised', blush: 0.3 },
  takut: { eyes: 'surprised', brows: 'worried', mouth: 'wavy', blush: 0.2, tears: true },
  khawatir: { eyes: 'open', brows: 'worried', mouth: 'wavy', blush: 0.35 },
  malu: { eyes: 'happy', brows: 'sad', mouth: 'wavy', blush: 1.0 },
  mengantuk: { eyes: 'sleepy', brows: 'flat', mouth: 'o', blush: 0.35 },
  bingung: { eyes: 'dot', brows: 'skeptical', mouth: 'wavy', blush: 0.3 },
  curiga: { eyes: 'line', brows: 'skeptical', mouth: 'smirk', blush: 0.25 },
  pusing: { eyes: 'dizzy', brows: 'worried', mouth: 'wavy', blush: 0.3 },
};

// ---------------------------------------------------------------------------
/** Build face meshes + face texture from base.params.face. */
export function buildFace(base) {
  const f = { ...base.params.face };
  if (f.expression && EXPRESSIONS[f.expression]) Object.assign(f, { blush: 0, tears: false }, EXPRESSIONS[f.expression]);
  const group = new THREE.Group();
  group.name = 'face';
  const k = makeKit(base, f);
  const ex = f.eyeSpacing;
  const ey = f.eyeHeight;
  for (const s of [1, -1]) {
    const c = s * ex;
    for (const m of (EYES[f.eyes] ?? EYES.closed)(k, s, c, ey, f)) group.add(m);
    for (const m of (BROWS[f.brows] ?? BROWS.none)(k, s, c, ey, f)) group.add(m);
    if (f.tears) {
      group.add(k.fill(c + s * 0.03, ey - 0.25, 0.035, 0.14, k.mats.tear, { lo: (x) => -Math.sqrt(1 - x * x), hi: () => 0.9, offset: 0.03 }));
    }
  }
  for (const m of (MOUTHS[f.mouth] ?? MOUTHS.smile)(k, f.mouthHeight)) group.add(m);

  const blush = f.blush === true ? 0.55 : f.blush === false ? 0 : Number(f.blush ?? 0);
  const features = [];
  if (blush > 0) {
    features.push({ type: 'blush', az: ex + 0.22, el: ey - 0.2, radius: 0.045 * (0.9 + 0.3 * blush) });
    features.push({ type: 'blush', az: -ex - 0.22, el: ey - 0.2, radius: 0.045 * (0.9 + 0.3 * blush) });
  }
  if (f.nose) features.push({ type: 'dot', az: 0, el: (ey + f.mouthHeight) / 2, radius: 0.004 });
  const texture = faceTexture({ skin: base.params.skin, blush: f.blushColor, blushAlpha: Math.min(0.95, blush), features });
  return { group, texture, resolved: f };
}
