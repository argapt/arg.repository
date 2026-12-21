// Everyday outfits that follow the ChibiBase body: tops (atasan) and bottoms
// (bawahan). Shells are built from the base's own torso / leg profiles plus an
// offset, so they fit any base proportions.
//
//   createTop(base, { style: 'tshirt' | 'shirt' | 'blouse' | 'sweater' | 'jacket', ... })
//   createBottom(base, { style: 'pants' | 'shorts' | 'skirt', ... })
import * as THREE from 'three';
import { createToonMaterial } from '../core/toon.js';
import { latheSurface, profileCurve, finalize, solidify, gridGeometry, sweep, mesh } from '../core/geometry.js';
import { smoothstep, lerp } from '../core/rng.js';

// radius of the base torso at height y (body space)
function torsoRadiusAt(base, y) {
  const pts = [...base.torsoPoints, ...base.lowerPoints];
  const sorted = pts.slice().sort((a, b) => b[1] - a[1]);
  for (let i = 0; i < sorted.length - 1; i++) {
    const [r0, y0] = sorted[i];
    const [r1, y1] = sorted[i + 1];
    if (y <= y0 && y >= y1) return lerp(r0, r1, (y0 - y) / (y0 - y1 || 1));
  }
  return y > sorted[0][1] ? sorted[0][0] : sorted[sorted.length - 1][0];
}

const TOP_STYLES = {
  tshirt: { sleeves: 'short', collar: 'crew', length: 0.35, open: 0, buttons: 0, puff: 0, flare: 0.05 },
  shirt: { sleeves: 'long', collar: 'shirt', length: 0.45, open: 0, buttons: 4, puff: 0, flare: 0.05 },
  blouse: { sleeves: 'short', collar: 'bow', length: 0.3, open: 0, buttons: 0, puff: 0.18, flare: 0.25 },
  sweater: { sleeves: 'long', collar: 'crew', length: 0.45, open: 0, buttons: 0, puff: 0.04, flare: 0.0, cuffs: true },
  jacket: { sleeves: 'long', collar: 'shirt', length: 0.6, open: 0.32, buttons: 0, puff: 0.02, flare: 0.12, cuffs: true },
};

export function createTop(base, opts = {}) {
  const o = { color: '#6E9E6A', shadow: '#2E3E40', accent: '#E8DCC4', offset: 0.13, thickness: 0.035, ...TOP_STYLES[opts.style ?? 'tshirt'], ...opts };
  const b = base.params.body;
  const group = new THREE.Group();
  group.name = 'top.' + (o.style ?? 'tshirt');
  const col = new THREE.Color(o.color);
  const mat = createToonMaterial({ name: 'top', color: '#ffffff', vertexColors: true, shadow: o.shadow, shadowMix: 0.5, fabric: 0.8, fabricScale: 38, brush: 0.08, dirt: 0.1 });
  const accentMat = createToonMaterial({ name: 'topAccent', color: o.accent, shadow: o.shadow, shadowMix: 0.4, fabric: 0.5, brush: 0.06 });

  // --- body shell -----------------------------------------------------------
  const hemY = b.hipY + 0.25 - o.length;
  const pts = base.torsoPoints.slice(1).map(([r, y]) => [r + o.offset, y]);
  pts.unshift([0.55 * b.width + o.offset, b.neckY - 0.08]);
  pts.push([torsoRadiusAt(base, hemY) + o.offset + o.flare, hemY]);
  const profile = profileCurve(pts);
  const open = (s) => (o.open > 0 ? lerp(0.08, o.open, smoothstep(0, 0.4, s)) : 0);
  const shape = (az, s, p) => {
    const fold = 0.025 * (0.5 + 0.5 * Math.sin(az * 6 + 1)) * smoothstep(0.3, 1, s);
    const r = (p.r ?? Math.hypot(p.x, p.z)) * (1 + fold);
    return new THREE.Vector3(Math.sin(az) * r, p.y, Math.cos(az) * r * (b.depth + 0.04));
  };
  const geo = latheSurface({
    rows: 40,
    cols: 72,
    profile,
    open,
    shape,
    colorFn: (az, s) => col.clone().multiplyScalar(lerp(1.03, 0.9, smoothstep(0.75, 1, s))),
  });
  const shell = mesh(solidify(finalize(geo, { drop: ['normal', 'uv'] }), o.thickness), mat, 'topBody');
  group.add(shell);
  const surf = (az, y, lift = 0) => {
    const r = torsoRadiusAt(base, y) + o.offset + lift;
    return new THREE.Vector3(Math.sin(az) * r, y, Math.cos(az) * r * (b.depth + 0.04));
  };

  // --- sleeves ----------------------------------------------------------------
  if (o.sleeves !== 'none') {
    const reach = { short: 0.42, three: 0.7, long: 0.93 }[o.sleeves] ?? 0.42;
    for (const side of ['L', 'R']) {
      const [sh, mid, wr] = base['armPath' + side];
      const arm = new THREE.CatmullRomCurve3([sh, mid, wr]);
      const inside = sh.clone().add(new THREE.Vector3(-Math.sign(sh.x) * 0.35, 0.05, 0));
      const pts2 = [inside];
      for (let i = 0; i <= 6; i++) pts2.push(arm.getPointAt((i / 6) * reach));
      const ar = base.params.arms.radius;
      const sgeo = sweep(pts2, {
        segments: 24,
        radial: 14,
        radius: (t) => ar * (1.2 - 0.25 * t) + 0.08 + o.puff * Math.sin(Math.PI * Math.min(1, t * 1.1)) + (o.sleeves === 'short' ? 0.05 * t : 0),
        color: (t) => col.clone().multiplyScalar(lerp(1, 0.92, t)),
        capEnd: false,
      });
      group.add(mesh(solidify(sgeo, 0.03), mat, 'sleeve.' + side));
      if (o.cuffs || o.sleeves === 'long') {
        const end = arm.getPointAt(reach);
        const tan = arm.getTangentAt(reach);
        const cuff = mesh(new THREE.TorusGeometry(ar * 0.95 + 0.08, 0.05, 8, 20), o.cuffs ? accentMat : mat, 'cuff');
        cuff.position.copy(end);
        cuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
        group.add(cuff);
      }
    }
  }

  // --- collar -------------------------------------------------------------------
  const ny = b.neckY - 0.08;
  if (o.collar === 'crew') {
    const ring = mesh(new THREE.TorusGeometry(0.55 * b.width + o.offset, 0.07, 8, 32).rotateX(Math.PI / 2).scale(1, 1, b.depth + 0.04), accentMat, 'collar');
    ring.position.y = ny;
    group.add(ring);
  } else if (o.collar === 'shirt') {
    for (const sd of [1, -1]) {
      const a0 = sd * (o.open > 0 ? 0.12 : 0.04);
      const a1 = sd * 1.0;
      const tipAz = sd * (o.open > 0 ? 0.32 : 0.22);
      const yTip = ny - 0.62;
      const flap = gridGeometry(6, 10, (i, j, u, v) => {
        const az = lerp(lerp(a0, a1, v), tipAz, u * (1 - v * 0.3));
        const y = lerp(ny + 0.06 + 0.04 * Math.sin(Math.PI * v), lerp(yTip, ny - 0.25, v), u);
        return surf(az, y, 0.06 + 0.06 * (1 - u));
      });
      group.add(mesh(solidify(finalize(flap, { drop: ['uv'] }), 0.03), o.open > 0 ? mat : accentMat, 'collarFlap'));
    }
  } else if (o.collar === 'bow') {
    const front = surf(0, ny - 0.15, 0.08);
    const bow = new THREE.Group();
    bow.position.copy(front);
    for (const sd of [1, -1]) {
      const loop = sweep(
        [
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(sd * 0.2, 0.14, 0.02),
          new THREE.Vector3(sd * 0.36, 0.05, 0.0),
          new THREE.Vector3(sd * 0.34, -0.12, 0.0),
          new THREE.Vector3(sd * 0.16, -0.08, 0.03),
          new THREE.Vector3(0.0, 0.0, 0.04),
        ],
        { width: (t) => 0.035 + 0.06 * Math.sin(Math.PI * t), thickness: 0.025, up: () => new THREE.Vector3(0, 0, 1), segments: 30, radial: 8 }
      );
      bow.add(mesh(loop, accentMat, 'bowLoop'));
      const tail = sweep([new THREE.Vector3(sd * 0.02, -0.03, 0.03), new THREE.Vector3(sd * 0.1, -0.2, 0.05), new THREE.Vector3(sd * 0.16, -0.42, 0.04)], {
        width: (t) => 0.05 + 0.02 * t,
        thickness: 0.02,
        up: () => new THREE.Vector3(0, 0, 1),
        segments: 12,
        radial: 6,
      });
      bow.add(mesh(tail, accentMat, 'bowTail'));
    }
    const knot = mesh(new THREE.SphereGeometry(0.07, 12, 8).scale(1, 0.9, 0.7), accentMat, 'bowKnot');
    knot.position.z = 0.04;
    bow.add(knot);
    group.add(bow);
    const ring = mesh(new THREE.TorusGeometry(0.55 * b.width + o.offset, 0.05, 8, 32).rotateX(Math.PI / 2).scale(1, 1, b.depth + 0.04), mat, 'collar');
    ring.position.y = ny;
    group.add(ring);
  }

  // --- buttons / zipper ----------------------------------------------------------
  const btnMat = createToonMaterial({ name: 'button', color: o.buttonColor ?? '#F1E6CF', shadow: '#5A4A50', bands: 2 });
  for (let i = 0; i < o.buttons; i++) {
    const y = lerp(ny - 0.55, hemY + 0.35, i / Math.max(1, o.buttons - 1));
    const btn = mesh(new THREE.SphereGeometry(0.06, 10, 8).scale(1, 1, 0.5), btnMat, 'button');
    btn.position.copy(surf(0, y, o.thickness * 0.2 + 0.02));
    group.add(btn);
  }
  if (o.open > 0) {
    // inner shirt visible in the opening: tint the base shirt
    base.materials.shirt?.color.set(o.innerColor ?? '#EDE6D6');
  }
  if (o.pocket) {
    const p = mesh(new THREE.BoxGeometry(0.42, 0.4, 0.04), accentMat, 'pocket');
    p.position.copy(surf(-0.45, b.shoulderY - 0.9, 0.04));
    p.rotation.y = -0.45;
    group.add(p);
  }

  base.attach('body', group);
  return group;
}

// -----------------------------------------------------------------------------
export function createBottom(base, opts = {}) {
  const o = { style: 'pants', color: '#3E5A86', shadow: '#22243E', accent: '#5A3A22', offset: 0.04, thickness: 0.035, pleats: 14, ...opts };
  const b = base.params.body;
  const L = base.params.legs;
  const group = new THREE.Group();
  group.name = 'bottom.' + o.style;
  const col = new THREE.Color(o.color);
  const mat = createToonMaterial({ name: 'bottom', color: '#ffffff', vertexColors: true, shadow: o.shadow, shadowMix: 0.5, fabric: 0.9, fabricScale: 42, brush: 0.08, dirt: 0.15 });
  const accent = createToonMaterial({ name: 'waistband', color: o.accent, shadow: '#2A1620', brush: 0.06 });
  const topY = b.waistY + 0.1;

  if (o.style === 'skirt') {
    const hemY = o.hemY ?? L.length * 0.62;
    const rw = torsoRadiusAt(base, topY) + o.offset;
    const rh = o.hemRadius ?? rw + 0.75;
    const profile = profileCurve([
      [rw, topY],
      [rw + 0.1, topY - 0.4],
      [lerp(rw, rh, 0.6), lerp(topY, hemY, 0.55)],
      [rh, hemY],
    ]);
    const n = o.pleats;
    const geo = latheSurface({
      rows: 24,
      cols: n * 8,
      profile,
      shape: (az, s, p) => {
        const tri = Math.abs(((az / (Math.PI * 2)) * n) % 1 - 0.5) * 2; // 0..1 sawtooth -> pleats
        const r = (p.r ?? Math.hypot(p.x, p.z)) + tri * 0.09 * smoothstep(0.1, 1, s);
        return new THREE.Vector3(Math.sin(az) * r, p.y, Math.cos(az) * r * (b.depth + 0.08));
      },
      colorFn: (az, s) => {
        const tri = Math.abs(((az / (Math.PI * 2)) * n) % 1 - 0.5) * 2;
        return col.clone().multiplyScalar(0.88 + 0.12 * tri).multiplyScalar(lerp(1, 0.92, s));
      },
    });
    group.add(mesh(solidify(finalize(geo, { drop: ['normal', 'uv'] }), o.thickness), mat, 'skirt'));
    if (o.stripe) {
      const stripe = mesh(new THREE.TorusGeometry(rh + 0.09, 0.035, 6, 64).rotateX(Math.PI / 2).scale(1, 1, b.depth + 0.08), accent, 'skirtStripe');
      stripe.position.y = hemY + 0.12;
      group.add(stripe);
    }
  } else {
    // seat: from the waist to the crotch following the base lower body
    const crotchY = L.length + 0.1;
    const pts = [[torsoRadiusAt(base, topY) + o.offset, topY], ...base.lowerPoints.slice(0, -1).map(([r, y]) => [r + o.offset, y])];
    pts[pts.length - 1] = [pts[pts.length - 1][0], Math.min(pts[pts.length - 1][1], crotchY)];
    const seat = latheSurface({
      rows: 16,
      cols: 56,
      profile: profileCurve(pts),
      shape: (az, s, p) => new THREE.Vector3(p.x, p.y, p.z * (b.depth + 0.05)),
      colorFn: () => col,
    });
    group.add(mesh(solidify(finalize(seat, { drop: ['normal', 'uv'] }), o.thickness), mat, 'seat'));
    // legs
    const bottomY = o.style === 'shorts' ? L.length * 0.6 : 0.38;
    const flare = o.flare ?? (o.style === 'shorts' ? 0.08 : 0.04);
    for (const sd of [1, -1]) {
      const x = sd * L.spread;
      const legPts = [new THREE.Vector3(x * 0.85, crotchY + 0.35, 0), new THREE.Vector3(x, crotchY - 0.2, 0), new THREE.Vector3(x, (crotchY + bottomY) / 2, 0.01), new THREE.Vector3(x, bottomY, 0.02)];
      const lg = sweep(legPts, {
        segments: 16,
        radial: 20,
        radius: (t) => L.radius + o.offset + 0.05 + flare * t + 0.08 * (1 - smoothstep(0, 0.3, t)),
        displace: (t, a) => 0.015 * Math.sin(a * 3 + t * 9) * t,
        color: (t) => col.clone().multiplyScalar(lerp(1, 0.9, t)),
        capStart: false,
        capEnd: false,
      });
      group.add(mesh(solidify(lg, 0.03), mat, 'pantLeg'));
      if (o.cuffs) {
        const cuff = mesh(new THREE.TorusGeometry(L.radius + o.offset + 0.06 + flare, 0.055, 8, 24).rotateX(Math.PI / 2), mat, 'pantCuff');
        cuff.position.set(x, bottomY + 0.04, 0.02);
        group.add(cuff);
      }
    }
  }
  // waistband (hidden under longer tops, visible with tucked/short tops)
  if (o.waistband !== false) {
    const wb = mesh(new THREE.TorusGeometry(torsoRadiusAt(base, topY) + o.offset + 0.01, 0.05, 8, 40).rotateX(Math.PI / 2).scale(1, 1, b.depth + 0.06), o.style === 'skirt' ? mat : accent, 'waistband');
    wb.position.y = topY;
    group.add(wb);
  }
  base.attach('body', group);
  return group;
}
