// @ts-check
// HUTAN — a top-down pixel-art forest walk on the pixelcore engine.
//
// One baked world layer (1280 × 960 px) holds the forest floor and everything standing on it. Depth does the
// sorting: the floor lies at Z.WALL, and every tree, bush and rock is baked at a z that follows the row its foot
// stands on (nearer the bottom of the world = nearer the camera). The hero is drawn each frame at the z of its own
// feet, so it passes behind a crown it walks north of and in front of a trunk it walks south of: a three-quarter
// top-down view with no sprite sorting code. The sun is a computed key from the upper left; crowns and bushes are
// occluders, so their shadows fall on the floor down and to the right.
//
// Controls: arrows / WASD, or a virtual joystick (touch anywhere on the left half of the screen on a phone).
// ?demo=1 walks the hero along the forest path on its own (for recordings).
import {
  createApp, STEP, setFrame, bakeScene, Z, rampFrom, buildPalette, registerPalette, hexToLinear, mixRamps,
  keyLight, createBiped, VIEWS, stridePhase, treeTrunk, crownMass, bladeFan, valueNoise, hash2, bakeOcclusion,
  createWind, createLife, createBlades,
} from './engine/pixelcore.js';

// ---- 0. The frame: fills the screen at a whole-number scale, short side about 180 px ------------------------------
const qs = new URLSearchParams(globalThis.location?.search ?? '');
function pickFrame() {
  const fixed = qs.get('size');
  if (fixed && /^\d+x\d+$/.test(fixed)) return fixed.split('x').map(Number);
  const iw = globalThis.innerWidth || 320, ih = globalThis.innerHeight || 180;
  const s = Math.max(1, Math.floor(Math.min(iw, ih) / 180));
  const even = (/** @type {number} */ n) => Math.max(160, Math.min(480, Math.floor(n / s) & ~1));
  return [even(iw), even(ih)];
}
const [W, H] = pickFrame();
const S = setFrame(W, H);

// ---- 1. Palette: dark → light ramps of the materials -------------------------------------------------------------
// Look: an overgrown ruin in a forest. Sunlit yellow-green grass over teal-green shade, slate-blue stone with pale
// worn tops, a toska water channel, deep green crowns and a few trees gone gold, fallen leaves everywhere.
const GRASS = rampFrom([0x1c3428, 0x2e5236, 0x4a7a3c, 0x74a046, 0x9cbe5c, 0xc8d886], 10);
const TALL = rampFrom([0x0e2226, 0x1a3a36, 0x2a5a40, 0x447a46, 0x6a9a50], 8);
const MOSS = rampFrom([0x10221a, 0x1e3e26, 0x3a6430, 0x5e8a3a, 0x8cae4c], 8);
const LEAF = rampFrom([0x0c1e1e, 0x183e2e, 0x2a6038, 0x45823e, 0x6ea24c, 0xa8cc68], 10);
const AUTUMN = rampFrom([0x3a1a08, 0x7a3a10, 0xc0661a, 0xe49c2a, 0xf2c844, 0xfae880], 10);
const BARK = rampFrom([0x1a0e08, 0x341e10, 0x563418, 0x7a5028, 0x9e7440], 8);
const SLATE = rampFrom([0x14161e, 0x262a38, 0x3a4052, 0x52596c, 0x6e7688, 0x9098a6], 9);
const PALE = rampFrom([0x4a4a3a, 0x77745c, 0xa29c7c, 0xc4bc96, 0xdcd4ae, 0xeee8c8], 9);
const WATER = rampFrom([0x0e2a2e, 0x1c4a4a, 0x2e6e66, 0x4a9488, 0x78bcaa, 0xb4e0cc], 9);
const BERRY = rampFrom([0x3a0a14, 0x8a1a28, 0xd84050, 0xff9a9a], 5);
const WHITE = rampFrom([0x5a5a7a, 0xb8b8d4, 0xf4f4ff], 4);
const VIOLET = rampFrom([0x2a1a40, 0x6a4a9a, 0xb08ae0, 0xe8dcff], 5);
// the hero: a value plan (dark legs, a mid tunic, light skin, dark hair)
const SKIN = rampFrom([0x2c1810, 0x6e4030, 0xb07858, 0xdcaa84, 0xf6dcc0], 6);
const TUNIC = rampFrom([0x2a1010, 0x5a2020, 0x9a3a2a, 0xd0644a, 0xf0a888], 6);
const LEGS = rampFrom([0x100c0a, 0x2a2018, 0x4a3a2a, 0x6a5440], 5);
const HAIR = rampFrom([0x1a0c06, 0x4a2410, 0x7a4018, 0xa86428], 5);

// The key: afternoon sun from the upper left; a cool teal fill, so the shade is blue-green like the reference.
const SUN = [1.0, 0.88, 0.66];
const KEY = keyLight({ azimuth: 135, elevation: 56, color: SUN, intensity: 1.35, caster: 16, throw: 0.75, length: 22 });
const FILL = [0.15, 0.23, 0.26];
const LIT = mixRamps([GRASS.slice(3, 9), LEAF.slice(3, 9), AUTUMN.slice(3, 9), PALE.slice(3, 8)], [SUN.map((c) => c * 1.35)], { fill: FILL, steps: 5, from: 0, to: 1 });
registerPalette('forest', buildPalette({ ramps: [GRASS, TALL, MOSS, LEAF, AUTUMN, BARK, SLATE, PALE, WATER, BERRY, WHITE, VIOLET, SKIN, TUNIC, LEGS, HAIR, ...LIT] }));

const ENV = {
  palette: 'forest',
  sky: { top: [0.05, 0.08, 0.08], bottom: [0.05, 0.08, 0.08] },
  ambient: { near: FILL, far: FILL },
  sun: { intensity: 1.35, color: SUN, ...KEY.sun },
  gi: { sky: [0.1, 0.15, 0.15] },
  occlusion: { fill: 0.6, key: 0.3 },
  bloom: { halo: 0 },
  lights: { dither: 0.02 },
  litClamp: 1,
  toe: [0.03, 0.05, 0.055],
  actorLight: 0.55,
};

// ---- 2. The world: a seeded layout -------------------------------------------------------------------------------
const WW = 1280, WH = 960, SEED = 7;
/** seeded rng (mulberry32) @param {number} seed */
function rng(seed) {
  let a = seed >>> 0;
  const f = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return Object.assign(f, { range: (/** @type {number} */ lo, /** @type {number} */ hi) => lo + (hi - lo) * f() });
}
/** z for a thing whose foot stands on world row y: the bottom of the world is nearest */
const Z_FAR = 0.52, Z_NEAR = 0.33;
const zAt = (/** @type {number} */ y) => Z_FAR - (Math.max(0, Math.min(WH, y)) / WH) * (Z_FAR - Z_NEAR);
const Z_FLOOR = Z.WALL, Z_ONFLOOR = Z.WALL - 0.008;   // the floor, and what lies flat on it (stairs, leaves, paving)
const at = (/** @type {ArrayLike<number>} */ r, /** @type {number} */ i) => r[Math.max(0, Math.min(r.length - 1, Math.round(i)))];

// the trail: from the south glade up the shrine stairs, past the statue, over the bridge, to the stone circle
const PATH = [[300, 900], [300, 700], [300, 612], [334, 580], [352, 516], [460, 504], [600, 510], [700, 515], [800, 515], [880, 522], [930, 470], [980, 380], [1040, 300], [1080, 250]];
const START = (qs.get('spawn') ?? '').match(/^\d+_\d+$/) ? /** @type {string} */ (qs.get('spawn')).split('_').map(Number) : [300, 800];
/** distance from (x, y) to the trail @param {number} x @param {number} y */
function pathDist(x, y) {
  let best = 1e9;
  for (let i = 0; i < PATH.length - 1; i++) {
    const [ax, ay] = PATH[i], [bx, by] = PATH[i + 1], dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
    best = Math.min(best, Math.hypot(x - ax - t * dx, y - ay - t * dy));
  }
  return best;
}
const PATH_W = 12;

// ruins. A block stands on its FRONT edge row y: footprint x..x+w by y-d..y, a pale top d deep and a slate face h tall
/** @typedef {{ x: number, y: number, w: number, d: number, h: number, broken?: boolean, cap?: boolean, z?: number, bare?: boolean }} Block */
/** @type {Block[]} */
const BLOCKS = [
  // the shrine: two terrace walls flanking the stairs, pillars at the stair head, a broken wall behind the statue
  { x: 186, y: 600, w: 52, d: 44, h: 22 }, { x: 362, y: 600, w: 52, d: 44, h: 22 },
  { x: 238, y: 606, w: 12, d: 10, h: 30, cap: true }, { x: 350, y: 606, w: 12, d: 10, h: 30, cap: true },
  { x: 214, y: 470, w: 44, d: 10, h: 18, broken: true }, { x: 330, y: 466, w: 54, d: 10, h: 16, broken: true },
  // the channel: two monuments by the bridge, a spring basin at its head, a broken wall on the east bank
  { x: 680, y: 470, w: 56, d: 34, h: 28, cap: true }, { x: 786, y: 470, w: 56, d: 34, h: 28, cap: true },
  { x: 734, y: 192, w: 52, d: 10, h: 14 }, { x: 802, y: 660, w: 46, d: 12, h: 16, broken: true },
  { x: 690, y: 720, w: 30, d: 10, h: 12, broken: true },
  // the stone circle: walls at the head of its stairs and a low wall to the south-east
  { x: 994, y: 186, w: 42, d: 26, h: 20 }, { x: 1124, y: 186, w: 46, d: 26, h: 20 },
  { x: 1140, y: 340, w: 60, d: 14, h: 18, broken: true }, { x: 960, y: 300, w: 10, d: 8, h: 26, cap: true },
];
/** @type {{ x: number, y: number, w: number, h: number }[]} stairs lie on the floor: (x, y) is the top-left */
const STAIRS = [{ x: 250, y: 600, w: 100, h: 42 }, { x: 690, y: 560, w: 40, h: 48 }, { x: 1036, y: 150, w: 88, h: 36 }];
const PLAZA = { x: 1080, y: 250, r: 58 };
const CH = { x: 760, y0: 192, hw: 18 };                 // the water channel, north-south from the spring to the edge
const BRIDGE = { y: 498, h: 32 };
const STEPPING = [[754, 812], [768, 822], [756, 834]];
const STATUE = { x: 300, y: 540 };
const CLEARINGS = [[START[0], START[1], 56], [300, 545, 105], [PLAZA.x, PLAZA.y, 86]];
{ // a few fallen blocks and stumps of wall in the wood
  const R = rng(SEED + 91);
  for (let i = 0; i < 400 && BLOCKS.length < 44; i++) {
    const w = Math.round(R.range(8, 18)), d = Math.round(R.range(5, 9)), h = Math.round(R.range(5, 10));
    const x = Math.round(R.range(20, WW - 40)), y = Math.round(R.range(60, WH - 10));
    if (pathDist(x + w / 2, y - d / 2) < PATH_W + 14 || Math.abs(x + w / 2 - CH.x) < CH.hw + 24) continue;
    if (BLOCKS.some((b) => x < b.x + b.w + 30 && x + w > b.x - 30 && y - d < b.y + 30 && y > b.y - b.d - 30)) continue;
    BLOCKS.push({ x, y, w, d, h, broken: true });
  }
}
/** the inflated footprint test for placing trees @param {number} x @param {number} y @param {number} pad */
function nearBuilt(x, y, pad) {
  if (BLOCKS.some((b) => x > b.x - pad && x < b.x + b.w + pad && y > b.y - b.d - pad && y < b.y + pad * 1.6)) return true;
  if (STAIRS.some((s) => x > s.x - pad && x < s.x + s.w + pad && y > s.y - pad && y < s.y + s.h + pad)) return true;
  if (Math.abs(x - CH.x) < CH.hw + pad && y > CH.y0 - pad) return true;
  return CLEARINGS.some(([cx, cy, r]) => Math.hypot(x - cx, y - cy) < r + pad);
}

/** @typedef {{ kind: 'tree'|'bush', x: number, y: number, r: number, size: number, seed: number, hue: number }} Thing */
/** @type {Thing[]} */
const THINGS = [];
{
  const R = rng(SEED);
  const free = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ d) => THINGS.every((t) => Math.hypot(t.x - x, (t.y - y) * 1.3) > d + t.r * 1.6);
  for (let i = 0; i < 3000; i++) {
    const x = R.range(16, WW - 16), y = R.range(44, WH - 8), p = pathDist(x, y);
    const kind = R() < 0.55 ? 'tree' : 'bush', tall = kind === 'tree';
    if (p < PATH_W + (tall ? 22 : 9)) continue;
    if (nearBuilt(x, y, tall ? 18 : 6)) continue;
    if (tall && p < 56 && R() < 0.5) continue;
    if (!tall && p > 90 && R() < 0.55) continue;
    const size = tall ? R.range(0.85, 1.3) : R.range(0.75, 1.3);
    const r = tall ? 7 * size : 9 * size;
    if (!free(x, y, tall ? 24 * size : 12 * size)) continue;
    THINGS.push({ kind, x: Math.round(x), y: Math.round(y), r, size, seed: (SEED * 977 + i * 131) | 0, hue: R() });
  }
}
const isAutumn = (/** @type {Thing} */ t) => t.kind === 'tree' && t.hue < 0.28;
/** solid circles (trunks, bushes, the statue) and rects (blocks, water) the hero cannot enter */
const SOLIDS = [...THINGS.map((t) => ({ x: t.x, y: t.y - (t.kind === 'bush' ? 2 : 1), r: t.kind === 'bush' ? t.r * 0.9 : 4 + t.size * 1.5 })), { x: STATUE.x, y: STATUE.y - 3, r: 15 }];
const RECTS = [
  ...BLOCKS.map((b) => ({ x: b.x, y: b.y - b.d, w: b.w, h: b.d })),
  { x: CH.x - CH.hw, y: CH.y0 - 4, w: CH.hw * 2, h: BRIDGE.y - CH.y0 + 4 },
  { x: CH.x - CH.hw, y: BRIDGE.y + BRIDGE.h + 3, w: CH.hw * 2, h: 806 - BRIDGE.y - BRIDGE.h - 3 },
  { x: CH.x - CH.hw, y: 840, w: CH.hw * 2, h: WH - 840 },
];

// ---- 3. The bake -------------------------------------------------------------------------------------------------
/** the forest floor: sunlit grass, tall teal grass in the shade, the trail, paving, water, flowers, fallen leaves */
const floor = {
  name: 'floor', paint(/** @type {any} */ ctx) {
    const P = ctx.layers.world;
    for (let y = 0; y < WH; y++) for (let x = 0; x < WW; x++) {
      const tilt = (valueNoise(x * 0.03, y * 0.03, SEED + 5) - 0.5) * 0.5, tiltY = (valueNoise(x * 0.03 + 9, y * 0.03, SEED + 5) - 0.5) * 0.5;
      const stroke = hash2(x, Math.floor(y / 3), SEED + 9), stroke2 = hash2(x, Math.floor((y + 1) / 3), SEED + 19);
      const mid = valueNoise(x * 0.06, y * 0.06, SEED + 1);
      // the channel: pale coping, a dark lip, then water shaded under its west bank
      const cx = Math.abs(x + 0.5 - CH.x);
      if (cx <= CH.hw && y >= CH.y0 && !(y >= BRIDGE.y && y < BRIDGE.y + BRIDGE.h)) {
        if (cx > CH.hw - 3) { P.brush({ z: Z_FLOOR, occ: 0, nx: 0, ny: -0.6 }).put(x, y, at(PALE, 3 + (hash2(x, y >> 3, 4) < 0.3 ? -1 : 0) + ((y % 9) === 0 ? -1 : 0))); continue; }
        if (cx > CH.hw - 4) { P.brush({ z: Z_FLOOR, occ: 0, nx: 0, ny: 0 }).put(x, y, SLATE[2]); continue; }
        const west = x < CH.x - CH.hw + 9, ripple = ((y + Math.floor(x / 6)) % 11 === 0) && hash2(x >> 2, y, 7) < 0.6;
        const weed = valueNoise(x * 0.15, y * 0.05, SEED + 33) > 0.74;
        P.brush({ z: Z_FLOOR, occ: 0, nx: 0, ny: 0 }).put(x, y, weed ? at(MOSS, 3 + (stroke < 0.3 ? 1 : 0)) : at(WATER, (west ? 2 : 3) + (ripple ? 2 : 0) + (mid > 0.65 ? 1 : 0)));
        continue;
      }
      // the stone circle: rings of slabs with grass in the joints, slabs missing toward the rim
      const pd = Math.hypot(x + 0.5 - PLAZA.x, y + 0.5 - PLAZA.y);
      if (pd < PLAZA.r) {
        const ring = Math.floor(pd / 11), segs = Math.max(1, ring * 6), a = (Math.atan2(y - PLAZA.y, x - PLAZA.x) / (2 * Math.PI) + 1 + ring * 0.37) % 1;
        const seg = Math.floor(a * segs), arc = (a * segs - seg) * (2 * Math.PI * pd / segs);
        const joint = pd % 11 < 1.2 || (ring > 0 && arc < 1.2), gone = hash2(ring, seg, SEED + 3) < 0.06 + Math.max(0, pd / PLAZA.r - 0.75);
        if (!joint && !gone) { P.brush({ z: Z_FLOOR, occ: 0, nx: 0, ny: -0.5 }).put(x, y, at(PALE, 4 + (hash2(ring, seg, 9) < 0.3 ? -1 : 0) + (stroke < 0.06 ? -1 : 0))); continue; }
      }
      const p = pathDist(x, y) + (valueNoise(x * 0.08, y * 0.08, SEED + 3) - 0.5) * 6;
      if (p < PATH_W) {
        // the trail: short worn grass, with old paving slabs half sunk in it
        const row = Math.floor(y / 7), col = Math.floor((x + row * 5) / 10), slab = hash2(col, row, SEED + 13) < 0.5 && p < PATH_W - 2;
        const jx = (x + row * 5) % 10 === 0, jy = y % 7 === 0;
        if (slab && !jx && !jy) { P.brush({ z: Z_FLOOR, occ: 0, nx: 0, ny: -0.5 }).put(x, y, at(PALE, 3 + (hash2(col, row, 5) < 0.4 ? 1 : 0))); continue; }
        P.brush({ z: Z_FLOOR, occ: 0, nx: tilt * 0.3, ny: tiltY * 0.3 }).put(x, y, at(GRASS, 6 + (stroke < 0.2 ? -1 : stroke > 0.9 ? 1 : 0)));
        continue;
      }
      // grass: sunlit meadow, broken by tall teal grass whose edge is a fringe of blades
      const tallN = valueNoise(x * 0.018, y * 0.018, SEED) + (stroke - 0.5) * 0.08 + (valueNoise(x * 0.07, y * 0.07, SEED + 8) - 0.5) * 0.12;
      if (tallN < 0.4) {
        P.brush({ z: Z_FLOOR, occ: 0, nx: tilt, ny: tiltY }).put(x, y, at(TALL, 3 + (stroke < 0.22 ? -1 : stroke > 0.82 ? 1 : 0) + (mid > 0.66 ? 1 : 0)));
      } else {
        const lit = mid > 0.58 ? 1 : mid < 0.3 ? -1 : 0;
        P.brush({ z: Z_FLOOR, occ: 0, nx: tilt, ny: tiltY }).put(x, y, at(GRASS, 5 + lit + (stroke < 0.14 && stroke2 < 0.5 ? -1 : stroke > 0.93 ? 1 : 0)));
      }
    }
    // the bridge: a deck of slabs across the water and its slate face over the water to the south
    for (let x = CH.x - CH.hw - 3; x < CH.x + CH.hw + 3; x++) {
      for (let y = BRIDGE.y; y < BRIDGE.y + BRIDGE.h; y++) {
        const j = (x - CH.x + 40) % 11 === 0 || (y - BRIDGE.y) % 8 === 0;
        P.brush({ z: Z_FLOOR, occ: 0, nx: 0, ny: -0.5 }).put(x, y, at(PALE, j ? 2 : 4 + (hash2(x >> 3, y >> 3, 6) < 0.3 ? -1 : 0)));
      }
      for (let y = BRIDGE.y + BRIDGE.h; y < BRIDGE.y + BRIDGE.h + 4; y++) P.brush({ z: Z_FLOOR, occ: 0, nx: 0, ny: 0 }).put(x, y, y === BRIDGE.y + BRIDGE.h ? SLATE[6] : SLATE[3]);
    }
    for (const [sx, sy] of STEPPING) {
      for (let y = -5; y <= 6; y++) for (let x = -7; x <= 7; x++) {
        const top = (x * x) / 49 + (y * y) / 20 < 1, face = (x * x) / 49 + ((y - 2) * (y - 2)) / 20 < 1;
        if (top) P.brush({ z: Z_ONFLOOR, occ: 0, nx: x / 14, ny: -0.5 }).put(sx + x, sy + y, at(PALE, 3 + (x + y < -3 ? 1 : 0)));
        else if (face) P.brush({ z: Z_ONFLOOR, occ: 0, nx: 0, ny: 0 }).put(sx + x, sy + y, SLATE[3]);
      }
    }
    // stairs: treads of pale stone and dark risers, grass breaking through at the ends
    for (const s of STAIRS) {
      for (let y = s.y; y < s.y + s.h; y++) for (let x = s.x; x < s.x + s.w; x++) {
        const v = (y - s.y) % 6, tread = v < 4, end = Math.min(x - s.x, s.x + s.w - 1 - x);
        const weed = end < 2 + hash2(x >> 1, y >> 1, 3) * 7 && hash2(x, y, 4) < 0.6;
        if (weed) { P.brush({ z: Z_ONFLOOR, occ: 0, nx: 0, ny: 0 }).put(x, y, at(MOSS, 3 + (hash2(x, y, 5) < 0.4 ? 1 : 0))); continue; }
        if (tread) P.brush({ z: Z_ONFLOOR, occ: 0, nx: 0, ny: -0.75 }).put(x, y, at(PALE, (v === 0 ? 5 : 4) + ((x + (y >> 3) * 7) % 23 === 0 ? -2 : 0)));
        else P.brush({ z: Z_ONFLOOR, occ: 0, nx: 0, ny: 0.2 }).put(x, y, at(SLATE, v === 4 ? 3 : 2));
      }
    }
    const R = rng(SEED + 40);
    // small flowers: white and violet four-point stars on the open grass
    for (let i = 0; i < 700; i++) {
      const cx = Math.round(R.range(10, WW - 10)), cy = Math.round(R.range(10, WH - 10));
      if (pathDist(cx, cy) < PATH_W + 2 || nearBuilt(cx, cy, 2) && !CLEARINGS.some(([qx, qy, r]) => Math.hypot(cx - qx, cy - qy) < r)) continue;
      if (Math.abs(cx - CH.x) < CH.hw + 2) continue;
      const F = R() < 0.65 ? WHITE : VIOLET, B = P.brush({ z: Z_ONFLOOR, occ: 0, nx: 0, ny: 0 });
      B.put(cx, cy, F[3]); B.put(cx - 1, cy, F[2]); B.put(cx + 1, cy, F[2]); B.put(cx, cy - 1, F[2]); B.put(cx, cy + 1, F[1]);
    }
    // fallen leaves: everywhere a few, in drifts under every golden tree
    /** @param {number} x @param {number} y */
    const leaf = (x, y) => {
      if (Math.abs(x - CH.x) < CH.hw - 3 && y > CH.y0 && !(y >= BRIDGE.y && y < BRIDGE.y + BRIDGE.h)) return;
      const c = at(AUTUMN, 2 + Math.floor(R() * 4)), B = P.brush({ z: Z_ONFLOOR - 0.002, occ: 0, nx: 0, ny: 0 });
      B.put(x, y, c); if (R() < 0.6) B.put(x + 1, y, c); if (R() < 0.3) B.put(x, y + 1, at(AUTUMN, 2));
    };
    for (let i = 0; i < 2600; i++) leaf(Math.round(R.range(4, WW - 4)), Math.round(R.range(4, WH - 4)));
    for (const t of THINGS) if (isAutumn(t)) for (let i = 0; i < 160; i++) {
      const a = R() * Math.PI * 2, d = Math.sqrt(R()) * 44 * t.size;
      leaf(Math.round(t.x + 8 + Math.cos(a) * d), Math.round(t.y - 8 + Math.sin(a) * d * 0.7));
    }
    // grass tufts
    for (let i = 0; i < 1100; i++) {
      const x = R.range(6, WW - 6), y = R.range(6, WH - 6);
      if (pathDist(x, y) < PATH_W + 1 || nearBuilt(x, y, 0) && !CLEARINGS.some(([qx, qy, r]) => Math.hypot(x - qx, y - qy) < r)) continue;
      if (Math.hypot(x - PLAZA.x, y - PLAZA.y) < PLAZA.r - 8) continue;
      P.brush({ z: zAt(y) + 0.02, occ: 0 });
      bladeFan(P, Math.round(x), Math.round(y), { n: 3 + Math.floor(R() * 3), len: [3, 6], width: 1.6, spread: 1.4, droop: 0.15, ramp: R() < 0.5 ? TALL : GRASS, body: 4, lightX: -1, seed: i });
    }
  },
};

/** a ruin block in three-quarter view: a pale top with slab joints, moss and leaves; a slate face of courses
 * @param {any} P @param {Block} b */
function paintBlock(P, b) {
  const z = b.z ?? zAt(b.y), R = rng(b.x * 31 + b.y * 7), top = b.y - b.h - b.d, front = b.y - b.h;
  /** @type {number[]} */ const drop = [];
  let d = 0;
  for (let i = 0; i < b.w; i++) { if (b.broken && R() < 0.3) d = Math.max(0, Math.min(Math.floor(b.h * 0.5), d + Math.round(R.range(-3, 3)))); drop.push(b.broken ? d : 0); }
  for (let i = 0; i < b.w; i++) {
    const x = b.x + i, dr = drop[i], edge = i === 0 ? -0.6 : i === b.w - 1 ? 0.6 : 0;
    for (let y = top + dr; y < front + dr; y++) {
      const u = i, v = y - top - dr, row = Math.floor(v / 9), joint = v > 0 && v % 9 === 0 || u > 0 && (u + row * 6) % 13 === 0;
      const moss = !b.bare && valueNoise(x * 0.12, y * 0.12, b.x) > 0.64, leafy = !b.bare && R() < 0.03;
      const c = leafy ? at(AUTUMN, 3 + Math.floor(R() * 2)) : moss ? at(MOSS, 3 + (hash2(x, y, 2) < 0.4 ? 1 : 0)) : at(PALE, joint ? 2 : 4 + (hash2(u >> 2, row, b.y) < 0.3 ? -1 : 0) + (v === 0 && !b.broken ? 1 : 0));
      P.brush({ z, occ: 255, nx: edge, ny: -0.8 }).put(x, y, c);
    }
    const hang = b.bare ? 0 : Math.max(0, Math.round((valueNoise(i * 0.3, b.y, b.x) - 0.45) * 10));
    for (let y = front + dr; y < b.y; y++) {
      const v = y - front, course = Math.floor(v / 5), jRow = v % 5 === 4, jCol = (i + course * 5) % 10 === 0;
      let c = at(SLATE, jRow || jCol ? 3 : 5 + (hash2(Math.floor((i + course * 5) / 10), course, b.x) < 0.35 ? -1 : 0));
      if (y === front + dr) c = SLATE[6];
      if (y - front - dr < hang) c = at(MOSS, 2 + (hash2(x, y, 3) < 0.5 ? 1 : 0));
      if (!b.bare && b.y - y <= 1 + Math.floor(hash2(x, 1, b.y) * 3)) c = at(MOSS, 3);
      P.brush({ z, occ: 255, nx: edge, ny: 0 }).put(x, y, c);
    }
  }
  if (b.cap) paintBlock(P, { x: b.x - 2, y: front + 3, w: b.w + 4, d: b.d + 1, h: 4, z: z - 0.004, bare: true });
}

/** a weathered stone statue on a round base: a robed figure under a wide hat */
function paintStatue(/** @type {any} */ P) {
  const { x: sx, y: sy } = STATUE, z = zAt(sy);
  /** a round lump with per-px normals @param {number} cx @param {number} cy @param {number} rx @param {number} ry @param {ArrayLike<number>} ramp @param {number} body @param {number} zz */
  const lump = (cx, cy, rx, ry, ramp, body, zz) => {
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry;
      if (u * u + v * v > 1) continue;
      const moss = valueNoise(x * 0.3, y * 0.3, 77) > 0.7;
      P.brush({ z: zz, occ: 255, nx: u * 0.75, ny: v * 0.6 - 0.15 }).put(x, y, moss ? at(MOSS, 3) : at(ramp, body + (hash2(x, y, 9) < 0.08 ? -1 : 0)));
    }
  };
  // base: a slate drum with a pale top
  for (let y = sy - 8; y < sy; y++) for (let x = sx - 17; x <= sx + 17; x++) {
    const u = (x + 0.5 - sx) / 17, inTop = u * u + ((y - (sy - 8)) / 6) ** 2 < 1;
    if (u * u > 1) continue;
    P.brush({ z, occ: 255, nx: u * 0.7, ny: 0 }).put(x, y, y === sy - 1 ? at(MOSS, 3) : SLATE[4]);
    if (inTop) P.brush({ z: z - 0.002, occ: 255, nx: u * 0.3, ny: -0.8 }).put(x, y, at(PALE, 4));
  }
  for (let y = sy - 16; y < sy - 8; y++) for (let x = sx - 17; x <= sx + 17; x++) {
    const u = (x + 0.5 - sx) / 17, v = (y + 0.5 - (sy - 9)) / 7;
    if (u * u + v * v < 1) P.brush({ z: z - 0.002, occ: 255, nx: u * 0.3, ny: -0.8 }).put(x, y, at(PALE, 4 + (hash2(x >> 1, y, 3) < 0.15 ? -1 : 0)));
  }
  lump(sx, sy - 20, 7, 10, SLATE, 4, z - 0.006);        // robe
  lump(sx - 4, sy - 22, 2, 2, SLATE, 5, z - 0.008);     // folded hands
  lump(sx + 4, sy - 22, 2, 2, SLATE, 5, z - 0.008);
  lump(sx, sy - 32, 4, 4, SLATE, 5, z - 0.008);         // head
  lump(sx, sy - 36, 10, 3, SLATE, 4, z - 0.01);         // the wide hat
  lump(sx, sy - 39, 4, 3, SLATE, 4, z - 0.01);
}

/** everything standing on the floor, each at the z of its own foot row */
const standing = {
  name: 'standing', paint(/** @type {any} */ ctx) {
    const P = ctx.layers.world;
    for (const b of BLOCKS) paintBlock(P, b);
    paintStatue(P);
    for (const t of THINGS) {
      const z = zAt(t.y), s = t.size;
      if (t.kind === 'tree') {
        // a broadleaf: a flared trunk with roots and a big crown of clumps; a few gone gold
        const ramp = isAutumn(t) ? AUTUMN : LEAF;
        P.brush({ z: z + 0.004, occ: 255 });
        treeTrunk(P, { x: t.x, y: t.y, h: Math.round(36 * s), w: Math.round(7 * s), lean: Math.round((hash2(t.x, t.y, 3) - 0.5) * 4), flare: 4, knees: 3, limbs: 2, ramp: BARK, body: 3, seed: t.seed });
        P.brush({ z, occ: 255 });
        crownMass(P, { x: t.x + (hash2(t.x, 1, 5) - 0.5) * 4, y: t.y - 38 * s, rx: Math.round(24 * s), ry: Math.round(18 * s), clumps: 6, gaps: 0.25, droop: 0.3, marks: 0.3, ramp, body: isAutumn(t) ? 6 : 6, seed: t.seed + 1 });
      } else {
        P.brush({ z, occ: 255 });
        crownMass(P, { x: t.x, y: t.y - 6 * s, rx: Math.round(11 * s), ry: Math.round(8 * s), clumps: 3, gaps: 0.15, droop: 0.2, ramp: t.hue < 0.5 ? LEAF : MOSS, body: 5, seed: t.seed });
        if (t.hue < 0.25) {                                         // berries: the bush's few red points
          const R = rng(t.seed);
          for (let k = 0; k < 5; k++) P.brush({ z: z - 0.004, occ: 255, nx: 0, ny: 0 }).rect(Math.round(t.x + R.range(-8, 7) * s), Math.round(t.y - 6 * s + R.range(-6, 4) * s), 2, 2, BERRY[2]);
        }
      }
    }
    bakeOcclusion(P, {});                                            // contact: things touch the floor
  },
};


// ---- 4. The hero -------------------------------------------------------------------------------------------------
const HERO_H = 24;
const HERO = createBiped({ H: HERO_H, head: 0.34, skin: SKIN, top: TUNIC, legs: LEGS, hair: HAIR, brow: HAIR[0], outline: 0x0a0c0a, face: true, belt: true, hem: 0.34, z: Z.HERO, name: 'hero' });
const SPEED = 62;           // px / s
const HR = 4;               // the hero's footprint radius

// ---- 5. The virtual joystick (touch) -----------------------------------------------------------------------------
/** a floating stick on the left half of the screen; returns its vector in -1..1 */
const STICK = { x: 0, y: 0, active: false };
function setupJoystick() {
  if (typeof document === 'undefined' || typeof matchMedia === 'undefined') return;
  const base = document.getElementById('stick'), knob = document.getElementById('knob');
  if (!base || !knob) return;
  const R = 56;
  let id = -1, ox = 0, oy = 0;
  const touch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in globalThis;
  const rest = () => { base.style.left = '96px'; base.style.top = 'calc(100% - 96px)'; knob.style.transform = 'translate(-50%, -50%)'; base.classList.toggle('idle', true); };
  if (touch) { base.style.display = 'block'; rest(); }
  /** @param {PointerEvent} e */
  const move = (e) => {
    let dx = e.clientX - ox, dy = e.clientY - oy;
    const d = Math.hypot(dx, dy);
    if (d > R) { dx = (dx / d) * R; dy = (dy / d) * R; }
    knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    const m = Math.min(1, d / R), dead = 0.15;
    const k = m < dead ? 0 : (m - dead) / (1 - dead) / Math.max(1e-6, d / R > 1 ? 1 : d / R);
    STICK.x = (dx / R) * k; STICK.y = (dy / R) * k;
  };
  addEventListener('pointerdown', (e) => {
    if (id !== -1 || e.clientX > innerWidth * 0.6 || e.pointerType === 'mouse') return;
    id = e.pointerId; ox = e.clientX; oy = e.clientY; STICK.active = true;
    base.style.display = 'block'; base.classList.toggle('idle', false);
    base.style.left = ox + 'px'; base.style.top = oy + 'px';
    move(e); e.preventDefault();
  }, { passive: false });
  addEventListener('pointermove', (e) => { if (e.pointerId === id) { move(e); e.preventDefault(); } }, { passive: false });
  const up = (/** @type {PointerEvent} */ e) => { if (e.pointerId !== id) return; id = -1; STICK.x = STICK.y = 0; STICK.active = false; rest(); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
}

// ---- 6. The scene ------------------------------------------------------------------------------------------------
/** @param {any} app */
function forest(app) {
  const demo = !!app.param('demo', false);
  const cam = { x: 0, y: 0 };
  const hero = { x: START[0], y: START[1], vx: 0, vy: 0, face: 'down', stride: 0, moving: false, wp: 1, t: 0 };
  /** @type {any} */ let life = null, wind = null;

  /** push the footprint out of every solid it overlaps (circles, y flattened) */
  function collide() {
    for (const s of SOLIDS) {
      const dx = hero.x - s.x, dy = (hero.y - s.y) / 0.6, d = Math.hypot(dx, dy), min = s.r + HR;
      if (d < min && d > 1e-6) { hero.x = s.x + (dx / d) * min; hero.y = s.y + (dy / d) * min * 0.6; }
      else if (d <= 1e-6) hero.y = s.y + min * 0.6;
    }
    for (const q of RECTS) {
      const nx = Math.max(q.x, Math.min(q.x + q.w, hero.x)), ny = Math.max(q.y, Math.min(q.y + q.h, hero.y));
      const dx = hero.x - nx, dy = hero.y - ny, d = Math.hypot(dx, dy);
      if (d >= HR) continue;
      if (d > 1e-6) { hero.x = nx + (dx / d) * HR; hero.y = ny + (dy / d) * HR; continue; }
      const l = hero.x - q.x, r = q.x + q.w - hero.x, u = hero.y - q.y, b = q.y + q.h - hero.y, m = Math.min(l, r, u, b);
      if (m === l) hero.x = q.x - HR; else if (m === r) hero.x = q.x + q.w + HR; else if (m === u) hero.y = q.y - HR; else hero.y = q.y + q.h + HR;
    }
    hero.x = Math.max(8, Math.min(WW - 8, hero.x)); hero.y = Math.max(HERO_H + 2, Math.min(WH - 2, hero.y));
  }
  function follow() {
    cam.x = Math.round(Math.max(0, Math.min(WW - W, hero.x - W / 2)));
    cam.y = Math.round(Math.max(0, Math.min(WH - H, hero.y - HERO_H / 2 - H / 2)));
  }
  function reset() {
    Object.assign(hero, { x: START[0], y: START[1], vx: 0, vy: 0, face: 'down', stride: 0, moving: false, wp: 1, t: 0 });
    wind = createWind({ x: S.len(10), gust: S.len(16), seed: SEED });
    life = createLife({ wind, events: app.events, view: [W, H], seed: SEED });
    // living grass along the path: blades that lean away from the hero and spring back
    const R = rng(SEED + 70);
    for (let i = 0; i < PATH.length - 1; i++) {
      const [ax, ay] = PATH[i], [bx, by] = PATH[i + 1];
      for (let k = 0; k < 3; k++) {
        const t = R(), side = R() < 0.5 ? -1 : 1, nx = -(by - ay), ny = bx - ax, nl = Math.hypot(nx, ny);
        const x = ax + (bx - ax) * t + (nx / nl) * side * (PATH_W + 5), y = ay + (by - ay) * t + (ny / nl) * side * (PATH_W + 5);
        life.add(createBlades({ x: Math.round(x - 10), y: Math.round(y), w: 20, count: 9, height: 6, colors: GRASS.slice(3, 9), preset: 'grass' }));
      }
    }
    follow();
  }

  /** @param {number} dt */
  function step(dt) {
    hero.t += dt;
    let ax = 0, ay = 0;
    if (demo) {
      // the autopilot: walk the path's waypoints, a short pause at each clearing
      const [tx, ty] = PATH[Math.min(PATH.length - 1, hero.wp)], dx = tx - hero.x, dy = ty - hero.y, d = Math.hypot(dx, dy);
      if (d < 6) { if (hero.wp < PATH.length - 1) hero.wp++; } else { ax = dx / d; ay = dy / d; }
    } else {
      const inp = app.input;
      ax = inp.axisX() + STICK.x; ay = inp.axisY() + STICK.y;
      const m = Math.hypot(ax, ay);
      if (m > 1) { ax /= m; ay /= m; }
    }
    const m = Math.hypot(ax, ay);
    hero.vx = ax * SPEED; hero.vy = ay * SPEED;
    const ox = hero.x, oy = hero.y;
    hero.x += hero.vx * dt; hero.y += hero.vy * dt;
    collide();
    const moved = Math.hypot(hero.x - ox, hero.y - oy);
    hero.moving = m > 0.1 && moved > 0.05;
    if (m > 0.1) hero.face = Math.abs(ax) > Math.abs(ay) * 0.9 ? (ax < 0 ? 'left' : 'right') : ay < 0 ? 'up' : 'down';
    hero.stride = hero.moving ? stridePhase(hero.stride, moved, HERO_H * 0.62) : 0;
    life.actor({ x: hero.x - 4, y: hero.y - 10, w: 8, h: 10 }, hero.vx, hero.vy * 0);
    life.update(dt, cam);
    follow();
  }

  return {
    camera: cam,
    enter() {
      const baked = bakeScene({
        seed: SEED, view: [W, H], size: [WW, WH],
        layers: [{ name: 'world', z: Z.WALL, parallax: 1, size: [WW, WH] }],
        stages: [floor, standing],
      });
      app.renderer.setEnvironment(ENV);
      app.renderer.preloadPalette('forest');
      app.setLayers(baked);
      reset();
    },
    update(/** @type {number} */ dt) { step(dt); },
    time(/** @type {number} */ t) { reset(); for (let i = 0, n = Math.round(t / STEP); i < n; i++) step(STEP); },
    render(/** @type {any} */ r) {
      life.draw(r.batch, 0, r.camera);
      const p = HERO.pose;
      p.legs = hero.moving ? 'walk' : 'stand';
      p.stride = hero.stride;
      p.yaw = hero.face === 'down' ? VIEWS.front : hero.face === 'up' ? VIEWS.back : hero.face === 'left' ? VIEWS.sideLeft : VIEWS.side;
      p.breath = hero.moving ? 0 : (Math.floor(hero.t * 1.2) & 1);
      p.blink = (hero.t % 3.7) < 0.12 ? 1 : 0;
      HERO.build();
      HERO.draw(r, Math.round(hero.x), Math.round(hero.y), zAt(hero.y) - 0.006, 'hero');
      life.draw(r.batch, 1);
      life.drawFx(r.fx);
    },
    inspect() {
      return { x: Math.round(hero.x), y: Math.round(hero.y), face: hero.face, moving: hero.moving, camX: cam.x, camY: cam.y, things: THINGS.length, wp: hero.wp, life: life ? { ...life.stats } : null };
    },
    boxes() { return [{ name: 'hero', role: 'hero', x: hero.x - 8, y: hero.y - HERO_H - 2, w: 16, h: HERO_H + 2 }]; },
  };
}

const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('view'));
const app = await createApp({ canvas, width: W, height: H, seed: SEED, scenes: { forest }, initial: 'forest',
  input: { preset: 'topdown' }, rendererOptions: {}, audio: { manifest: {}, storageKey: 'forest.audio' } });
setupJoystick();
app.renderer.setAutoQuality(true);
app.start();
canvas.focus();
