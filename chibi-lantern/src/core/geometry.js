// Procedural geometry toolkit used by the base body and all parts.
//   gridGeometry  - generic (rows x cols) parametric surface
//   latheSurface  - surface of revolution with per-row front opening + deformers
//   sweep         - tube / ribbon along a curve (branches, hair clumps, straps, rope)
//   solidify      - gives an open shell a real thickness (like Blender's Solidify)
//   finalize      - weld vertices and compute smooth normals
//   projectOnto   - raycast helper to stick details on top of another surface
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2;

/** Weld coincident vertices (drops every attribute in `drop`) and recompute normals. */
export function finalize(geometry, { drop = ['normal', 'uv'], tolerance = 1e-4 } = {}) {
  for (const name of drop) if (geometry.attributes[name]) geometry.deleteAttribute(name);
  const merged = mergeVertices(geometry, tolerance);
  merged.computeVertexNormals();
  merged.computeBoundingSphere();
  return merged;
}

/**
 * Build a grid surface. posFn(i, j, u, v) -> THREE.Vector3 (u = row 0..1, v = col 0..1).
 * colorFn(i, j, u, v) -> THREE.Color (optional, stored as vertex colours).
 * Winding is chosen so that the normal points along (d/du x d/dv) when flip=false.
 */
export function gridGeometry(rows, cols, posFn, { colorFn = null, flip = false, uv = true } = {}) {
  const positions = [];
  const colors = [];
  const uvs = [];
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j <= cols; j++) {
      const u = i / rows;
      const v = j / cols;
      const p = posFn(i, j, u, v);
      positions.push(p.x, p.y, p.z);
      uvs.push(v, 1 - u);
      if (colorFn) {
        const c = colorFn(i, j, u, v);
        colors.push(c.r, c.g, c.b);
      }
    }
  }
  const index = [];
  const w = cols + 1;
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const a = i * w + j;
      const b = (i + 1) * w + j;
      const c = i * w + j + 1;
      const d = (i + 1) * w + j + 1;
      if (flip) index.push(a, c, b, b, c, d);
      else index.push(a, b, c, b, d, c);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  if (uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  if (colorFn) g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  g.setIndex(index);
  return g;
}

/**
 * Surface of revolution around +Y, azimuth measured from +Z (front) toward +X.
 * profile(s)   -> {r, y}   s = 0 (top) .. 1 (bottom)
 * open(s, y)   -> half angle (radians) of a gap centred on the front (0 = closed ring)
 * shape(az, s, base) -> THREE.Vector3   optional deformer; base = default point
 */
export function latheSurface({ rows = 48, cols = 64, profile, open = () => 0, shape = null, colorFn = null }) {
  return gridGeometry(
    rows,
    cols,
    (i, j, s, v) => {
      const p = profile(s);
      const h = Math.max(0, open(s, p.y));
      const az = h + (TAU - 2 * h) * v;
      const base = new THREE.Vector3(Math.sin(az) * p.r, p.y, Math.cos(az) * p.r);
      return shape ? shape(az, s, base, p) : base;
    },
    {
      colorFn: colorFn
        ? (i, j, s, v) => {
            const p = profile(s);
            const h = Math.max(0, open(s, p.y));
            return colorFn(h + (TAU - 2 * h) * v, s);
          }
        : null,
    }
  );
}

/** 2D Catmull-Rom profile helper: points [[r, y], ...] -> fn(s) -> {r, y}. */
export function profileCurve(points) {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([r, y]) => new THREE.Vector3(r, y, 0)),
    false,
    'centripetal'
  );
  const cache = new Map();
  return (s) => {
    const k = Math.round(s * 4096);
    let v = cache.get(k);
    if (!v) {
      const p = curve.getPointAt(Math.min(1, Math.max(0, s)));
      v = { r: p.x, y: p.y };
      cache.set(k, v);
    }
    return v;
  };
}

/**
 * Sweep a cross-section along a curve.
 * @param {THREE.Vector3[]|THREE.Curve} path
 * @param {object} o
 *   segments, radial
 *   radius(t) | width(t) + thickness(t)   cross-section half extents
 *   up(t) -> Vector3                       orientation of the "thickness" axis (default: parallel transport)
 *   displace(t, a) -> number               radial offset (bark, wrinkles)
 *   color(t, a) -> THREE.Color             vertex colours
 *   capStart, capEnd                       close the ends
 */
export function sweep(path, o = {}) {
  let curve = path;
  if (!(path instanceof THREE.Curve)) {
    // drop (near) duplicate consecutive points, they break arc-length sampling
    const pts = path.filter((p, i) => p && (i === 0 || p.distanceToSquared(path[i - 1]) > 1e-8));
    curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.5);
  }
  const segments = o.segments ?? 24;
  const radial = o.radial ?? 8;
  const width = o.width ?? o.radius ?? (() => 0.1);
  const thickness = o.thickness ?? o.radius ?? width;
  const W = typeof width === 'function' ? width : () => width;
  const Tk = typeof thickness === 'function' ? thickness : () => thickness;

  let frames = null;
  if (!o.up) frames = curve.computeFrenetFrames(segments, false);

  const positions = [];
  const colors = [];
  const uvs = [];
  const T = new THREE.Vector3();
  const N = new THREE.Vector3();
  const B = new THREE.Vector3();
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const P = curve.getPointAt(t);
    if (o.up) {
      curve.getTangentAt(t, T);
      const up = o.up(t, P).clone();
      N.copy(up).addScaledVector(T, -up.dot(T)).normalize();
      B.crossVectors(T, N).normalize();
    } else {
      N.copy(frames.normals[i]);
      B.copy(frames.binormals[i]);
    }
    const w = W(t);
    const th = Tk(t);
    for (let j = 0; j < radial; j++) {
      const a = (j / radial) * TAU;
      const d = o.displace ? o.displace(t, a) : 0;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      positions.push(
        P.x + N.x * ca * (th + d) + B.x * sa * (w + d),
        P.y + N.y * ca * (th + d) + B.y * sa * (w + d),
        P.z + N.z * ca * (th + d) + B.z * sa * (w + d)
      );
      uvs.push(j / radial, t);
      if (o.color) {
        const c = o.color(t, a);
        colors.push(c.r, c.g, c.b);
      }
    }
  }
  const index = [];
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * radial + j;
      const b = i * radial + ((j + 1) % radial);
      const c = (i + 1) * radial + j;
      const d = (i + 1) * radial + ((j + 1) % radial);
      index.push(a, b, c, b, d, c);
    }
  }
  const addCap = (ring, t, reverse) => {
    const P = curve.getPointAt(t);
    const centre = positions.length / 3;
    positions.push(P.x, P.y, P.z);
    uvs.push(0.5, t);
    if (o.color) {
      const c = o.color(t, 0);
      colors.push(c.r, c.g, c.b);
    }
    for (let j = 0; j < radial; j++) {
      const a = ring * radial + j;
      const b = ring * radial + ((j + 1) % radial);
      if (reverse) index.push(centre, b, a);
      else index.push(centre, a, b);
    }
  };
  if (o.capStart) addCap(0, 0, false);
  if (o.capEnd !== false) addCap(segments, 1, true);

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  if (o.color) g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  g.setIndex(index);
  orientOutward(g, curve);
  g.computeVertexNormals();
  return g;
}

// Make sure a sweep's faces point away from its spine (handedness of frames may vary).
function orientOutward(g, curve) {
  const pos = g.attributes.position;
  const idx = g.index.array;
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const n = new THREE.Vector3();
  let score = 0;
  const tris = Math.min(idx.length / 3, 60);
  for (let k = 0; k < tris; k++) {
    a.fromBufferAttribute(pos, idx[k * 3]);
    b.fromBufferAttribute(pos, idx[k * 3 + 1]);
    c.fromBufferAttribute(pos, idx[k * 3 + 2]);
    n.subVectors(b, a).cross(c.clone().sub(a));
    const centre = a.clone().add(b).add(c).divideScalar(3);
    const spine = curve.getPointAt(0.0);
    // nearest spine sample (cheap: test a few)
    let best = spine;
    let bd = Infinity;
    for (let s = 0; s <= 8; s++) {
      const p = curve.getPointAt(s / 8);
      const d = p.distanceToSquared(centre);
      if (d < bd) {
        bd = d;
        best = p;
      }
    }
    score += Math.sign(n.dot(centre.sub(best)));
  }
  if (score < 0) {
    for (let k = 0; k < idx.length; k += 3) {
      const t = idx[k + 1];
      idx[k + 1] = idx[k + 2];
      idx[k + 2] = t;
    }
  }
}

/**
 * Give an open shell a thickness. The input should be welded (finalize()).
 * Inner layer is offset along -normal; boundary edges get a rim.
 */
export function solidify(geometry, thickness = 0.05, { keepColor = true } = {}) {
  const g = geometry.index ? geometry : mergeVertices(geometry);
  if (!g.attributes.normal) g.computeVertexNormals();
  const pos = g.attributes.position;
  const nrm = g.attributes.normal;
  const col = keepColor ? g.attributes.color : null;
  const idx = g.index.array;
  const n = pos.count;

  const P = [];
  const C = [];
  const pushV = (x, y, z, ci) => {
    P.push(x, y, z);
    if (col) C.push(col.getX(ci), col.getY(ci), col.getZ(ci));
    return P.length / 3 - 1;
  };
  for (let i = 0; i < n; i++) pushV(pos.getX(i), pos.getY(i), pos.getZ(i), i);
  for (let i = 0; i < n; i++)
    pushV(
      pos.getX(i) - nrm.getX(i) * thickness,
      pos.getY(i) - nrm.getY(i) * thickness,
      pos.getZ(i) - nrm.getZ(i) * thickness,
      i
    );

  const I = [];
  const edges = new Map();
  for (let k = 0; k < idx.length; k += 3) {
    const a = idx[k];
    const b = idx[k + 1];
    const c = idx[k + 2];
    I.push(a, b, c);
    I.push(a + n, c + n, b + n);
    for (const [u, v] of [
      [a, b],
      [b, c],
      [c, a],
    ]) {
      const key = u < v ? u + '_' + v : v + '_' + u;
      const e = edges.get(key);
      if (e) e.count++;
      else edges.set(key, { u, v, count: 1 });
    }
  }
  // rim vertices (duplicated so the rim gets its own normals)
  const rimOuter = new Map();
  const rimInner = new Map();
  const rimV = (map, i, inner) => {
    let r = map.get(i);
    if (r === undefined) {
      const s = inner ? thickness : 0;
      r = pushV(pos.getX(i) - nrm.getX(i) * s, pos.getY(i) - nrm.getY(i) * s, pos.getZ(i) - nrm.getZ(i) * s, i);
      map.set(i, r);
    }
    return r;
  };
  for (const { u: a, v: b, count } of edges.values()) {
    if (count !== 1) continue;
    const ao = rimV(rimOuter, a, false);
    const bo = rimV(rimOuter, b, false);
    const ai = rimV(rimInner, a, true);
    const bi = rimV(rimInner, b, true);
    I.push(bo, ao, ai, bo, ai, bi);
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  if (col) out.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  out.setIndex(I);
  out.computeVertexNormals();
  out.computeBoundingSphere();
  return out;
}

/** Bake a transform into a geometry copy. */
export function transformed(geometry, { position, rotation, scale } = {}) {
  const g = geometry.clone();
  const m = new THREE.Matrix4().compose(
    position ?? new THREE.Vector3(),
    rotation instanceof THREE.Quaternion
      ? rotation
      : new THREE.Quaternion().setFromEuler(rotation ?? new THREE.Euler()),
    scale ?? new THREE.Vector3(1, 1, 1)
  );
  g.applyMatrix4(m);
  return g;
}

const _ray = new THREE.Raycaster();
/**
 * Raycast `origin -> dir` against `target` (Object3D, world space).
 * Returns { point, normal } in world space, or null.
 */
export function projectOnto(target, origin, dir) {
  _ray.set(origin, dir.clone().normalize());
  _ray.far = 100;
  const list = Array.isArray(target) ? target : [target];
  const hits = _ray.intersectObjects(list, true).filter((h) => !h.object.userData.isOutline && h.face && h.object.isMesh);
  if (!hits.length) return null;
  const h = hits[0];
  const normal = h.face.normal.clone().transformDirection(h.object.matrixWorld).normalize();
  return { point: h.point.clone(), normal, object: h.object };
}

/** Wrap a geometry in a mesh with sensible defaults. */
export function mesh(geometry, material, name, { shadow = true, outline = true } = {}) {
  const m = new THREE.Mesh(geometry, material);
  m.name = name ?? '';
  m.castShadow = shadow;
  m.receiveShadow = true;
  if (!outline) m.userData.outline = false;
  return m;
}
