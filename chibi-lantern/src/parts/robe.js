// Robe (jubah): bell shape from the shoulders (lebar 4.2) to the hem (lebar 5.5,
// y ~ 1) with 4-6 flowing folds (deeper at the sides), a torn hem with 8-12
// tabs, a front opening below the chest, wide ragged sleeves, solidify 0.05.
// Also: conformed patches (tambalan) and the chest knot (tali & simpul).
import * as THREE from 'three';
import { createToonMaterial } from '../core/toon.js';
import { latheSurface, profileCurve, finalize, solidify, gridGeometry, sweep, mesh, projectOnto } from '../core/geometry.js';
import { createRng, smoothstep, lerp } from '../core/rng.js';
import { patchTexture } from '../core/textures.js';

export const ROBE_DEFAULTS = {
  color: '#C9A24A',
  shadow: '#7A5A2B',
  shoulderWidth: 4.2,
  hemWidth: 5.5,
  topY: 5.95,
  shoulderY: 5.3,
  hemY: 1.55, // dinaikkan agar kaki yang lebih panjang terlihat
  depth: 0.76, // front-back squash
  folds: 5,
  foldDepth: 0.13,
  tabs: 10,
  tabDepth: [0.12, 0.42],
  frontOpening: 0.42, // half angle at the hem (0 = closed robe)
  openFrom: 0.38, // where (0 top .. 1 hem) the front starts to open
  thickness: 0.05,
  sleeves: true,
  sleeveRadius: [0.55, 0.8],
  seed: 5,
};

export function createRobe(base, opts = {}) {
  const o = { ...ROBE_DEFAULTS, ...opts };
  const rng = createRng(o.seed);
  const group = new THREE.Group();
  group.name = 'robe';
  const col = new THREE.Color(o.color);

  const mat = createToonMaterial({
    name: 'robe',
    color: '#ffffff',
    vertexColors: true,
    shadow: o.shadow,
    shadowMix: 0.55,
    fabric: 1,
    fabricScale: 36,
    dirt: 0.45,
    brush: 0.12,
  });

  const rs = o.shoulderWidth / 2;
  const rh = o.hemWidth / 2;
  const profile = profileCurve([
    [rs * 0.62, o.topY],
    [rs * 0.8, o.topY - 0.22],
    [rs * 0.98, o.shoulderY],
    [rs * 1.02, lerp(o.shoulderY, o.hemY, 0.3)],
    [lerp(rs, rh, 0.45), lerp(o.shoulderY, o.hemY, 0.62)],
    [rh, o.hemY],
  ]);

  // ragged hem: per-tab random notch depth (cut upward)
  const tabs = [];
  for (let i = 0; i < o.tabs; i++) tabs.push({ depth: rng.range(o.tabDepth[0], o.tabDepth[1]), phase: rng.range(-0.2, 0.2) });
  const hemCut = (az) => {
    const x = ((az / (Math.PI * 2)) * o.tabs + 10) % o.tabs;
    const i = Math.floor(x);
    const f = x - i + tabs[i].phase;
    const tri = Math.pow(Math.abs(Math.sin(Math.PI * f)), 0.6); // 1 at tab centre, 0 at the cut
    return (1 - tri) * tabs[i].depth;
  };
  const open = (s) => (s < o.openFrom ? 0.02 : lerp(0.02, o.frontOpening, smoothstep(o.openFrom, 1, s)));
  const shape = (az, s, p) => {
    const side = 0.45 + 0.55 * Math.abs(Math.sin(az));
    const fold = Math.sin(az * o.folds + 0.8 * Math.sin(az * 3)) + 0.35 * Math.sin(az * 11 + 2);
    const amp = o.foldDepth * smoothstep(0.12, 1, s) * side;
    const r = Math.hypot(p.x, p.z) * (1 + amp * fold * 0.5) + amp * 0.2;
    const zs = lerp(o.depth, o.depth + 0.06, s);
    const hem = smoothstep(0.86, 1, s);
    return new THREE.Vector3(Math.sin(az) * r, p.y + hem * hemCut(az) + hem * 0.04 * fold, Math.cos(az) * r * zs);
  };
  const geo = latheSurface({
    rows: 64,
    cols: 120,
    profile,
    open,
    shape,
    colorFn: (az, s) => col.clone().multiplyScalar(lerp(1.03, 0.8, smoothstep(0.7, 1, s))),
  });
  const body = mesh(solidify(finalize(geo, { drop: ['normal', 'uv'] }), o.thickness), mat, 'robeBody');
  group.add(body);

  // --- sleeves ---------------------------------------------------------------
  if (o.sleeves) {
    for (const sideName of ['L', 'R']) {
      const sgn = sideName === 'L' ? 1 : -1;
      const shoulder = new THREE.Vector3(sgn * (rs * 0.72), o.shoulderY + 0.1, 0);
      const hand = base.socket('hand.' + sideName).position.clone();
      const axis = hand.clone().sub(shoulder);
      const len = axis.length() - 0.22;
      axis.normalize();
      const U = new THREE.Vector3(0, 1, 0).addScaledVector(axis, -axis.y).normalize();
      const V = new THREE.Vector3().crossVectors(axis, U);
      const jag = [];
      for (let i = 0; i < 7; i++) jag.push(rng.range(0.05, 0.25));
      const sgeo = gridGeometry(
        16,
        40,
        (i, j, t, v) => {
          const a = v * Math.PI * 2;
          const r = lerp(o.sleeveRadius[0], o.sleeveRadius[1], Math.pow(t, 1.4)) * (1 + 0.06 * Math.sin(a * 5 + t * 3));
          const end = smoothstep(0.85, 1, t);
          const k = Math.floor((v * 7) % 7);
          const cut = end * jag[k] * Math.abs(Math.sin(v * 7 * Math.PI));
          const along = len * t - cut;
          // let the sleeve droop: lower half hangs further down at the cuff
          const droop = end * 0.12 * Math.max(0, -Math.cos(a));
          return shoulder
            .clone()
            .addScaledVector(axis, along)
            .addScaledVector(U, Math.cos(a) * r - droop)
            .addScaledVector(V, Math.sin(a) * r);
        },
        {
          flip: true,
          colorFn: (i, j, t) => col.clone().multiplyScalar(lerp(1.0, 0.84, smoothstep(0.6, 1, t))),
        }
      );
      const sleeve = mesh(solidify(finalize(sgeo, { drop: ['normal', 'uv'] }), o.thickness), mat, 'sleeve.' + sideName);
      group.add(sleeve);
    }
  }

  base.attach('body', group);
  return { group, body, mat };
}

// ---------------------------------------------------------------------------
// Patch: a plane conformed onto any surface by raycasting, offset 0.02, thin
// solidify (bevel-like edge) and its own material with painted stitches.
// ---------------------------------------------------------------------------
export function createPatch(base, target, { at, from, size = 1.0, rotation = 0, color = '#D8733C', seed = 3, offset = 0.02, parent = 'body' }) {
  base.updateMatrixWorld(true);
  const toWorld = (v) => base.socket(parent).localToWorld(v.clone());
  const origin = toWorld(new THREE.Vector3(...from));
  const aim = toWorld(new THREE.Vector3(...at));
  const hit = projectOnto(target, origin, aim.clone().sub(origin));
  if (!hit) return null;
  const n = hit.normal;
  const up = new THREE.Vector3(0, 1, 0);
  const tu = new THREE.Vector3().crossVectors(up, n).normalize().applyAxisAngle(n, rotation);
  const tv = new THREE.Vector3().crossVectors(n, tu).normalize();
  const rng = createRng(seed);
  const N = 10;
  const wob = () => rng.range(-0.025, 0.025) * size;
  const edgeWobble = [];
  for (let i = 0; i <= N; i++) edgeWobble.push(wob());
  const geo = gridGeometry(
    N,
    N,
    (i, j, u, v) => {
      const su = (v - 0.5) * size + (i === 0 || i === N ? edgeWobble[j] : 0);
      const sv = (0.5 - u) * size + (j === 0 || j === N ? edgeWobble[i] : 0);
      const probe = hit.point.clone().addScaledVector(tu, su).addScaledVector(tv, sv);
      const h = projectOnto(target, probe.clone().addScaledVector(n, 0.6), n.clone().negate());
      const p = h ? h.point.addScaledVector(h.normal, offset) : probe.addScaledVector(n, offset);
      return base.socket(parent).worldToLocal(p);
    },
    { flip: false }
  );
  geo.computeVertexNormals();
  // UVs survive because we do not weld; solidify needs an index + normals only
  const uv = geo.attributes.uv;
  const solid = solidify(geo, 0.012, { keepColor: false });
  // re-attach UVs for the outer layer (first vertices of solidify output)
  const uvs = new Float32Array(solid.attributes.position.count * 2);
  for (let i = 0; i < uv.count; i++) {
    uvs[i * 2] = uv.getX(i);
    uvs[i * 2 + 1] = uv.getY(i);
  }
  solid.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  const mat = createToonMaterial({
    name: 'patch',
    color: '#ffffff',
    map: patchTexture({ color, seed }),
    shadow: '#6E2E2E',
    shadowMix: 0.5,
    brush: 0.06,
  });
  const m = mesh(solid, mat, 'patch');
  base.socket(parent).add(m);
  return m;
}

// ---------------------------------------------------------------------------
// Chest knot: rope across the opening + two short tori (simpul).
// ---------------------------------------------------------------------------
export function createKnot(base, target, { y = 5.45, color = '#6A4428', ropeRadius = 0.03, parent = 'body' } = {}) {
  base.updateMatrixWorld(true);
  const sock = base.socket(parent);
  const hitAt = (x) => {
    const o = sock.localToWorld(new THREE.Vector3(x, y, 6));
    const h = projectOnto(target, o, new THREE.Vector3(0, 0, -1));
    return h ? sock.worldToLocal(h.point.addScaledVector(h.normal, 0.04)) : new THREE.Vector3(x, y, 1.5);
  };
  const mat = createToonMaterial({ name: 'rope', color, shadow: '#2E1A1E', brush: 0.1 });
  const group = new THREE.Group();
  group.name = 'knot';
  const a = hitAt(-0.4);
  const b = hitAt(0.4);
  const c = hitAt(0).add(new THREE.Vector3(0, 0, 0.06));
  group.add(mesh(sweep([a, c, b], { radius: ropeRadius, segments: 16, radial: 8, capStart: true }), mat, 'rope'));
  for (const s of [-1, 1]) {
    const loop = mesh(new THREE.TorusGeometry(0.12, ropeRadius * 1.2, 8, 18, Math.PI * 1.6), mat, 'knotLoop');
    loop.position.copy(c).add(new THREE.Vector3(s * 0.11, 0.02, 0.02));
    loop.rotation.set(0, 0, s > 0 ? -0.6 : Math.PI + 0.6);
    loop.scale.set(1, 0.75, 1);
    group.add(loop);
  }
  // little wooden toggle
  const toggle = mesh(new THREE.CapsuleGeometry(0.05, 0.22, 4, 8), createToonMaterial({ name: 'toggle', color: '#8A5A34', shadow: '#3A2230' }), 'toggle');
  toggle.position.copy(c).add(new THREE.Vector3(0, -0.12, 0.05));
  toggle.rotation.z = Math.PI / 2 + 0.2;
  group.add(toggle);
  for (const s of [-1, 1]) {
    const tail = sweep(
      [c.clone().add(new THREE.Vector3(s * 0.05, -0.02, 0.04)), c.clone().add(new THREE.Vector3(s * 0.12, -0.25, 0.08)), c.clone().add(new THREE.Vector3(s * 0.08, -0.45, 0.1))],
      { radius: (t) => ropeRadius * (1 - 0.4 * t), segments: 10, radial: 6, capStart: true }
    );
    group.add(mesh(tail, mat, 'knotTail'));
  }
  sock.add(group);
  return group;
}
