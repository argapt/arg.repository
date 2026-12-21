import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

/* ------------------------------------------------------------------ *
 *  Penjaga Lentera Ranting — chibi toon character, built procedurally
 * ------------------------------------------------------------------ */

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
camera.position.set(2.2, 3.7, 12.6);

const controls = new OrbitControls(camera, canvas);
controls.target.set(-0.1, 2.4, 0);
controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 5;
controls.maxDistance = 18;
controls.maxPolarAngle = Math.PI * 0.53;
controls.autoRotateSpeed = 1.6;

/* ---------- toon helpers ---------- */
const gradTex = new THREE.DataTexture(new Uint8Array([95, 160, 222, 255]), 4, 1, THREE.RedFormat);
gradTex.minFilter = gradTex.magFilter = THREE.NearestFilter;
gradTex.needsUpdate = true;

const OUT = new THREE.Color(0x2a1b18);
const toon = (c, o = {}) => new THREE.MeshToonMaterial({ color: c, gradientMap: gradTex, ...o });
const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });

const mats = {
  cloak: toon(0xdcb468), cloakIn: toon(0x9a6a38, { side: THREE.BackSide }),
  hood: toon(0xe3be74), hoodIn: toon(0x8e5f33, { side: THREE.BackSide }),
  hair: toon(0x37437a), hairLight: toon(0x5868a8),
  skin: toon(0xf6cdbd), shirt: toon(0xeedfc4),
  pants: toon(0x4b4458), boots: toon(0x5a3a28),
  wood: toon(0x8a5a34), frame: toon(0x5a3a26), rope: toon(0xcf9a3a),
  patch: toon(0xe9803a), patchB: toon(0xefc15a),
  bag: toon(0xe6893f), bagFlap: toon(0xd1702c),
  belt: toon(0x8a5a36), strap: toon(0x9a6a3e),
  leaf: toon(0xd4d85e), hand: toon(0x17151b),
  eye: basic(0x3a2430), stitch: basic(0x3a2418),
  blush: basic(0xff8f9f, { transparent: true, opacity: 0.55, depthWrite: false }),
  glass: basic(0xffcf5a), flame: basic(0xfff3b8),
  floor: toon(0x6a4a32),
};

/* inverted-hull outline (extruded in view space, optional ellipse cut for the hood) */
const outlines = [];
const OUT_VS = `
uniform float thick; varying vec3 vOP;
void main(){ vOP = position; vec4 mv = modelViewMatrix*vec4(position,1.0);
  vec3 n = normalize(normalMatrix*normal); mv.xyz += n*thick; gl_Position = projectionMatrix*mv; }`;
const OUT_FS = `
uniform vec3 col; uniform vec4 ell; uniform float useEll; varying vec3 vOP;
void main(){ if(useEll>0.5 && vOP.z>0.0){ vec2 q=(vOP.xy-ell.xy)/ell.zw; if(dot(q,q)<1.0) discard; }
  gl_FragColor = vec4(col,1.0); }`;

function smooth(g) {
  const c = g.clone();
  c.deleteAttribute('normal'); c.deleteAttribute('uv'); c.clearGroups();
  const m = mergeVertices(c, 1e-4);
  m.computeVertexNormals();
  return m;
}
function addOutline(mesh, t = 0.035, ell = null) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { thick: { value: t }, col: { value: OUT }, ell: { value: ell ? new THREE.Vector4(...ell) : new THREE.Vector4() }, useEll: { value: ell ? 1 : 0 } },
    vertexShader: OUT_VS, fragmentShader: OUT_FS, side: THREE.BackSide,
  });
  const o = new THREE.Mesh(smooth(mesh.geometry), mat);
  mesh.add(o); outlines.push(o); return o;
}
function M(geo, mat, { o = 0.035, p, r, s, cast = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  if (p) m.position.set(...p);
  if (r) m.rotation.set(...r);
  if (s) m.scale.set(...(Array.isArray(s) ? s : [s, s, s]));
  if (o) addOutline(m, o);
  m.castShadow = cast;
  return m;
}
/* hood: hide the front oval so the face shows through (smooth edge, done in the shader) */
function cutEllipse(mat, ell) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.ell = { value: new THREE.Vector4(...ell) };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vOP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP = position;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vOP; uniform vec4 ell;')
      .replace('void main() {', 'void main() {\n if(vOP.z>0.0){ vec2 q=(vOP.xy-ell.xy)/ell.zw; if(dot(q,q)<1.0) discard; }');
  };
}

/* tapered tube with capped ends */
function taperGeo(pts, r0, r1, seg = 28, rad = 8) {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  const fr = curve.computeFrenetFrames(seg, false);
  const pos = [], idx = [];
  const rings = seg + 3;
  for (let i = 0; i < rings; i++) {
    const k = Math.min(Math.max(i - 1, 0), seg);
    const t = k / seg;
    const p = curve.getPointAt(t), N = fr.normals[k], B = fr.binormals[k];
    const r = (i === 0 || i === rings - 1) ? 0 : r0 + (r1 - r0) * t;
    for (let j = 0; j <= rad; j++) {
      const a = (j / rad) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      pos.push(p.x + (N.x * c + B.x * s) * r, p.y + (N.y * c + B.y * s) * r, p.z + (N.z * c + B.z * s) * r);
    }
  }
  for (let i = 0; i < rings - 1; i++) for (let j = 0; j < rad; j++) {
    const a = i * (rad + 1) + j, b = a + rad + 1;
    idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx); g.computeVertexNormals();
  g.userData.curve = curve;
  return g;
}

const UP = new THREE.Vector3(0, 1, 0);
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* a flowing, leaf-like blade of hair: S-curved edges that meet in a sharp, swept tip */
function lockGeo(L, W, curl) {
  const tx = curl * L, s = new THREE.Shape();
  s.moveTo(-W / 2, 0);
  s.bezierCurveTo(-W * 0.95, L * 0.4, tx - W * 0.4, L * 0.8, tx, L);
  s.bezierCurveTo(tx + W * 0.2, L * 0.68, W * 1.05 + tx * 0.3, L * 0.3, W / 2, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 16 });
  g.translate(0, 0, -0.025);
  return g;
}
const _bx = new THREE.Vector3(), _bz = new THREE.Vector3(), _bm = new THREE.Matrix4();
function addLock(parent, bases, base, tipDir, normal, L, W, curl, mat, o = 0.02) {
  const t = tipDir.clone().normalize();
  _bz.copy(normal).addScaledVector(t, -normal.dot(t)).normalize();
  _bx.crossVectors(t, _bz).normalize();
  const pv = new THREE.Group(); pv.position.copy(base); parent.add(pv);
  const m = M(lockGeo(L, W, curl), mat, { o });
  m.quaternion.setFromRotationMatrix(_bm.makeBasis(_bx, t, _bz.clone()));
  pv.add(m); bases.push({ pv, ph: base.x * 3 + base.y * 2 });
  return m;
}
const swayers = []; // {obj, q0, ph, amp}
function leafGeo() {
  const s = new THREE.Shape();
  s.moveTo(0, 0); s.quadraticCurveTo(0.55, 0.45, 0, 1.1); s.quadraticCurveTo(-0.55, 0.45, 0, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 10 });
  g.translate(0, 0, -0.025);
  return g;
}
const LEAF = leafGeo();
function addLeaf(parent, pos, dir, size = 0.3, spin = 0) {
  const m = new THREE.Mesh(LEAF, mats.leaf);
  m.scale.setScalar(size); m.position.copy(pos);
  m.quaternion.setFromUnitVectors(UP, dir.clone().normalize());
  m.rotateY(spin);
  m.castShadow = true;
  addOutline(m, 0.02);
  parent.add(m);
  swayers.push({ obj: m, q0: m.quaternion.clone(), ph: Math.random() * 6, amp: 0.1 });
  return m;
}
/* a twig: tapered wooden branch with leaves at the tip and along it */
function twig(parent, pts, r0, r1, { tipLeaf = 0.38, mid = [], midSize = 0.28 } = {}) {
  const g = taperGeo(pts, r0, r1);
  parent.add(M(g, mats.wood, { o: 0.022 }));
  const c = g.userData.curve;
  if (tipLeaf) addLeaf(parent, c.getPoint(1), c.getTangent(1), tipLeaf, 0.4);
  mid.forEach((t, i) => {
    const tan = c.getTangent(t).applyAxisAngle(new THREE.Vector3(0, 0, 1), (i % 2 ? -1 : 1) * 0.9);
    addLeaf(parent, c.getPoint(t), tan, midSize, i);
  });
  return c;
}

/* ---------- lights ---------- */
const hemi = new THREE.HemisphereLight(0x9db4ff, 0x4a3524, 0.55);
const key = new THREE.DirectionalLight(0xffe3b8, 1.25);
key.position.set(4, 7, 6); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -5, right: 5, top: 7, bottom: -4, near: 1, far: 24 });
key.shadow.bias = -0.0005; key.shadow.normalBias = 0.03;
const rim = new THREE.DirectionalLight(0x7a94ff, 1.4);
rim.position.set(-5, 4, -5);
scene.add(hemi, key, rim);

/* ---------- scene graph ---------- */
const root = new THREE.Group(); scene.add(root);
const bodyG = new THREE.Group(); root.add(bodyG);

/* floor */
{
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d'); g.fillStyle = '#6a4a32'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 ? 'rgba(0,0,0,.10)' : 'rgba(255,220,170,.07)'; g.fillRect(0, i * 64, 512, 64);
    g.fillStyle = 'rgba(30,15,8,.55)'; g.fillRect(0, i * 64, 512, 3);
    for (let k = 0; k < 14; k++) { g.fillStyle = 'rgba(30,15,8,.12)'; g.fillRect(Math.random() * 512, i * 64 + 6 + Math.random() * 52, 30 + Math.random() * 70, 2); }
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  mats.floor.map = tex;
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 2.9, 0.14, 64), mats.floor);
  floor.position.y = -0.07; floor.receiveShadow = true; addOutline(floor, 0.04);
  root.add(floor);
}

/* ---------- LEGS & BOOTS ---------- */
for (const sx of [-1, 1]) {
  bodyG.add(M(new THREE.CylinderGeometry(0.17, 0.2, 0.5, 14), mats.pants, { p: [sx * 0.32, 0.32, 0.05], o: 0.03 }));
  bodyG.add(M(new THREE.SphereGeometry(1, 20, 14), mats.boots, { p: [sx * 0.32, 0.14, 0.1], s: [0.27, 0.19, 0.38], o: 0.03 }));
}

/* ---------- CLOAK ---------- */
const S_TALL = 1.3; // body is stretched upward for a taller silhouette
const prof = [[0.0, 0.36], [1.13, 0.40], [1.10, 0.50], [1.04, 0.72], [0.95, 0.98], [0.80, 1.28], [0.62, 1.50], [0.40, 1.60], [0.0, 1.62]]
  .map(([r, y]) => [r, 0.36 + (y - 0.36) * S_TALL]);
const cloakR = (y) => {
  const pts = prof.slice(1, -1).sort((a, b) => a[1] - b[1]);
  if (y <= pts[0][1]) return pts[0][0];
  for (let i = 0; i < pts.length - 1; i++) if (y <= pts[i + 1][1]) {
    const t = (y - pts[i][1]) / (pts[i + 1][1] - pts[i][1]);
    return pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t;
  }
  return pts[pts.length - 1][0];
};
const yTopCloak = prof[prof.length - 1][1];
const foldK = (th, y) => {
  const t = Math.max(0, (y - 0.36) / (yTopCloak - 0.36)), amp = 0.035 + 0.11 * Math.pow(1 - t, 1.3);
  return 1 + amp * (0.6 * Math.sin(th * 6 + y * 2.2) + 0.35 * Math.sin(th * 11 - y * 3) + 0.3 * Math.sin(th * 3 + y))
    + 0.06 * (1 - t) * Math.sin(th * 2 + 0.6);
};
const polar = (a, y, off = 0) => { const r = cloakR(y) * foldK(a, y) + off; return new THREE.Vector3(r * Math.sin(a), y, r * Math.cos(a)); };

let cloakGeo = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 96, 0, Math.PI * 2);
{ // fabric folds, flared drapes and a ragged hem
  const p = cloakGeo.attributes.position, yTop = prof[prof.length - 1][1];
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const th = Math.atan2(x, z), k = foldK(th, y);
    x *= k; z *= k;
    if (y < 0.56) {
      const s9 = (((th / (Math.PI * 2)) * 9) % 1 + 1) % 1, tri = Math.abs(s9 - 0.5) * 2;
      const jag = (0.05 + 0.26 * (1 - tri)) * (0.75 + 0.25 * Math.sin(th * 4));
      y -= jag * (y < 0.45 ? 1 : 0.3);
    }
    p.setXYZ(i, x, y, z);
  }
  cloakGeo = smooth(cloakGeo);
}
const cloak = M(cloakGeo, mats.cloak, { o: 0.04 });
bodyG.add(cloak);
bodyG.add(new THREE.Mesh(cloakGeo, mats.cloakIn));

/* inner shirt collar + neck */
bodyG.add(M(new THREE.CylinderGeometry(0.22, 0.26, 0.3, 14), mats.skin, { p: [0, 1.95, 0], o: 0.03 }));
bodyG.add(M(new THREE.TorusGeometry(0.4, 0.075, 8, 36), mats.shirt, { p: [0, 1.95, 0], r: [Math.PI / 2, 0, 0], o: 0.03 }));

/* belt */
{
  const y = 1.1;
  bodyG.add(M(new THREE.TorusGeometry(cloakR(y) + 0.04, 0.075, 10, 56), mats.belt, { p: [0, y, 0], r: [Math.PI / 2, 0, 0], o: 0.03 }));
  const kp = polar(-0.62, y, 0.07);
  const knot = M(new THREE.SphereGeometry(0.11, 12, 10), mats.belt, { p: [kp.x, kp.y, kp.z], o: 0.025 }); bodyG.add(knot);
  for (const [sgn, len] of [[-1, 0.34], [1, 0.26]]) {
    const e = M(new THREE.ConeGeometry(0.06, len, 6), mats.belt, { o: 0.02 });
    e.geometry.translate(0, -len / 2, 0);
    e.position.set(kp.x, kp.y - 0.03, kp.z + 0.04); e.rotation.set(0.1, 0, sgn * 0.25 + 0.0);
    e.rotation.y = -0.62; bodyG.add(e);
  }
}

function stitch(g, w, h, d, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats.stitch); m.position.set(x, y, z); g.add(m);
}
/* orange front patch with stitches */
{
  const a = -0.2, y = 0.8, p = polar(a, y, 0.04);
  const g = new THREE.Group(); g.position.copy(p); g.rotation.y = a; g.rotation.x = 0.1;
  g.add(M(new THREE.BoxGeometry(0.42, 0.52, 0.05), mats.patch, { o: 0.025 }));
  const sw = 0.42, sh = 0.52;
  for (let i = -4; i <= 4; i++) {
    stitch(g, 0.035, 0.012, 0.01, i * 0.045, sh / 2 - 0.035, 0.028);
    stitch(g, 0.035, 0.012, 0.01, i * 0.045, -sh / 2 + 0.035, 0.028);
  }
  for (let i = -5; i <= 5; i++) {
    stitch(g, 0.012, 0.035, 0.01, sw / 2 - 0.035, i * 0.045, 0.028);
    stitch(g, 0.012, 0.035, 0.01, -sw / 2 + 0.035, i * 0.045, 0.028);
  }
  bodyG.add(g);
}
/* torn strips at the hem */
for (let i = 0; i < 5; i++) {
  const a = -1.2 + i * 0.7 + (i % 2) * 0.2, p = polar(a, 0.5, 0.01);
  const g = new THREE.ConeGeometry(0.09, 0.38, 4); g.translate(0, -0.19, 0);
  const m = M(g, mats.cloak, { p: [p.x, p.y, p.z], r: [0.25, a, 0], s: [1, 1, 0.35], o: 0.02 }); m.rotation.order = 'YXZ';
  bodyG.add(m);
}

/* crossbody strap + satchel */
{
  const a0 = -0.95, y0 = 1.8, a1 = 0.9, y1 = 1.14, pts = [];
  for (let i = 0; i <= 9; i++) { const t = i / 9; pts.push(polar(a0 + (a1 - a0) * t, y0 + (y1 - y0) * t, 0.05).toArray()); }
  bodyG.add(M(taperGeo(pts, 0.05, 0.05, 40), mats.strap, { o: 0.02 }));
  const bp = polar(a1 + 0.08, 0.84, 0.05);
  const bag = new THREE.Group(); bag.position.copy(bp); bag.rotation.y = a1;
  bag.add(M(new THREE.SphereGeometry(1, 24, 18), mats.bag, { p: [0, 0, 0.13], s: [0.27, 0.24, 0.17], o: 0.03 }));
  bag.add(M(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), mats.bagFlap, { p: [0, 0.05, 0.14], s: [0.29, 0.2, 0.19], o: 0.03 }));
  bag.add(M(new THREE.SphereGeometry(0.045, 10, 8), mats.belt, { p: [0, -0.02, 0.3], o: 0.015 }));
  bodyG.add(bag);
}

/* ---------- ARMS (flared sleeves + black round hands) ---------- */
const handL = new THREE.Vector3(-1.58, 1.32, 0.5);
function sleeve(from, to, handPos) {
  bodyG.add(M(taperGeo([from, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + 0.05, (from[2] + to[2]) / 2 + 0.03], to], 0.3, 0.34, 18, 14), mats.cloak, { o: 0.035 }));
  bodyG.add(M(new THREE.SphereGeometry(0.2, 18, 14), mats.hand, { p: handPos, o: 0.02 }));
}
sleeve([-0.74, 1.68, 0.0], [-1.34, 1.37, 0.46], handL.toArray());
sleeve([0.74, 1.68, 0.0], [1.16, 1.34, 0.1], [1.28, 1.24, 0.1]);
{ // little patch on the right sleeve
  const g = new THREE.Group(); g.position.set(1.0, 1.48, 0.3); g.rotation.set(0.35, 0.9, -0.5);
  g.add(M(new THREE.BoxGeometry(0.2, 0.2, 0.04), mats.patchB, { o: 0.02 }));
  bodyG.add(g);
}
{ // leafy sprig on the left shoulder
  const g = new THREE.Group(); g.position.set(-0.5, 1.88, 0.45); bodyG.add(g);
  addLeaf(g, new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.8, 0.5, 0.4), 0.3, 0.3);
  addLeaf(g, new THREE.Vector3(0.05, -0.04, 0.02), new THREE.Vector3(-0.3, 0.9, 0.5), 0.24, 1.2);
}

/* ---------- HEAD ---------- */
const head = new THREE.Group(); head.position.set(0, 2.68, 0); bodyG.add(head);
const FA = 0.93, FB = 0.85, FC = 0.83;
const faceZ = (x, y) => FC * Math.sqrt(Math.max(0, 1 - (x / FA) ** 2 - (y / FB) ** 2));
function onFace(o, x, y, off = 0.01) {
  const z = faceZ(x, y), n = new THREE.Vector3(x / FA ** 2, y / FB ** 2, z / FC ** 2).normalize();
  o.position.set(x, y, z).addScaledVector(n, off);
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
  return o;
}
head.add(M(new THREE.SphereGeometry(1, 40, 28), mats.skin, { s: [FA, FB, FC], o: 0.03 }));

/* face */
const eyesClosed = new THREE.Group(), eyesOpen = new THREE.Group(); head.add(eyesClosed, eyesOpen);
const blinkers = [];
for (const sx of [-1, 1]) {
  const pv = new THREE.Group(); onFace(pv, sx * 0.34, -0.1, 0.012);
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.028, 8, 22, Math.PI), mats.eye);
  arc.rotation.z = Math.PI; pv.add(arc); eyesClosed.add(pv);

  const po = new THREE.Group(); onFace(po, sx * 0.34, -0.08, 0.0);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 14), mats.eye); eye.scale.set(0.085, 0.125, 0.05);
  const hl = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), basic(0xffffff)); hl.position.set(0.025, 0.05, 0.04);
  po.add(eye, hl); eyesOpen.add(po); blinkers.push(po);

  const bl = new THREE.Mesh(new THREE.CircleGeometry(0.12, 20), mats.blush);
  onFace(bl, sx * 0.58, -0.32, 0.01); bl.scale.set(1.1, 0.75, 1); head.add(bl);
}
eyesOpen.visible = false;
{
  const pv = new THREE.Group(); onFace(pv, 0, -0.38, 0.012);
  const sm = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.023, 8, 18, Math.PI), mats.eye); sm.rotation.z = Math.PI; pv.add(sm); head.add(pv);
}

/* hair: back mass + layered, swept blades that overlap like leaves */
const hairG = new THREE.Group(); head.add(hairG);
hairG.add(M(new THREE.SphereGeometry(1.02, 28, 20), mats.hair, { p: [0, 0.1, -0.42], o: 0 }));
const bangs = [];
{
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  // fringe: three overlapping layers, each blade with a different length / curl
  const layers = [
    { n: 7, e: 1.0, L: 0.86, W: 0.52, rad: 0.99, mat: mats.hair },
    { n: 6, e: 0.82, L: 0.72, W: 0.46, rad: 1.02, mat: mats.hairLight, off: 0.5 },
    { n: 5, e: 0.66, L: 0.6, W: 0.4, rad: 1.05, mat: mats.hair, off: 0.25 },
  ];
  layers.forEach((ly, li) => {
    for (let i = 0; i < ly.n; i++) {
      const a = ((i + (ly.off || 0)) / (ly.n - 1) - 0.5) * 2.4;
      const d = V(Math.sin(a) * Math.cos(ly.e), Math.sin(ly.e), Math.cos(a) * Math.cos(ly.e));
      const wob = Math.sin(i * 12.9 + li * 4.1);
      const curl = Math.sign(a || 1) * (0.18 + 0.12 * wob) * (li === 1 ? -1 : 1);
      const L = ly.L * (0.9 + 0.2 * Math.sin(i * 5.3 + li));
      addLock(head, bangs, d.clone().multiplyScalar(ly.rad), V(Math.sin(a) * 0.55, -1, 0.28), d, L, ly.W, curl,
        (i + li) % 3 === 1 ? mats.hairLight : ly.mat, 0.02);
    }
  });
  for (const sx of [-1, 1]) {
    // long side locks that curl around the cheeks
    addLock(head, bangs, V(sx * 0.8, 0.3, 0.42), V(sx * 0.12, -1, 0.3), V(sx, 0.1, 0.5), 1.05, 0.42, -sx * 0.22, mats.hair);
    addLock(head, bangs, V(sx * 0.7, 0.35, 0.55), V(sx * 0.05, -1, 0.3), V(sx * 0.7, 0.1, 0.7), 0.78, 0.34, sx * 0.2, mats.hairLight);
    // swept tufts that flick out of the hood
    addLock(head, bangs, V(sx * 1.1, 0.45, 0.2), V(sx * 1, 0.25, 0.4), V(0, 0.3, 1), 0.62, 0.3, -sx * 0.28, mats.hair);
    addLock(head, bangs, V(sx * 1.1, 0.2, 0.25), V(sx * 1, -0.25, 0.45), V(0, 0.3, 1), 0.5, 0.26, sx * 0.3, mats.hair);
  }
}

/* hood (open oval at the front, soft liner, rolled rim) */
const HOOD_R = 1.22, ELL = [0, -0.08, 0.84, 0.88];
const hood = new THREE.Group(); hood.position.set(0, 0, -0.08); hood.scale.set(1, 1.06, 1); head.add(hood);
{
  let sg = new THREE.SphereGeometry(HOOD_R, 96, 64, 0, Math.PI * 2, 0, 2.5);
  { // soft cloth: ripples fade out near the face opening, cowl flares + waves at the bottom
    const p = sg.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, y, z);
      let th = Math.acos(Math.max(-1, Math.min(1, y / r)));
      const ph = Math.atan2(z, x), w = 1 - 0.85 * sstep(0.3, 0.9, z / r);
      const fold = 0.12 * (0.6 * Math.sin(ph * 5 + th * 2.2) + 0.3 * Math.sin(ph * 9 - th * 3) + 0.25 * Math.sin(ph * 3 + 1))
        * w * Math.sin(Math.min(th, Math.PI / 2));
      const flare = 0.1 * sstep(1.5, 2.5, th);
      th += 0.1 * Math.sin(ph * 6) * sstep(1.9, 2.5, th) * w;
      const rr = r * (1 + fold + flare);
      p.setXYZ(i, rr * Math.sin(th) * Math.cos(ph), rr * Math.cos(th), rr * Math.sin(th) * Math.sin(ph));
    }
    sg = smooth(sg);
  }
  cutEllipse(mats.hood, ELL); cutEllipse(mats.hoodIn, ELL);
  const outer = new THREE.Mesh(sg, mats.hood); outer.castShadow = true; addOutline(outer, 0.03, ELL);
  hood.add(outer, new THREE.Mesh(sg, mats.hoodIn));
  const pts = [];
  for (let i = 0; i < 64; i++) {
    const t = (i / 64) * Math.PI * 2, x = ELL[0] + ELL[2] * Math.cos(t), y = ELL[1] + ELL[3] * Math.sin(t);
    pts.push(new THREE.Vector3(x, y, Math.sqrt(HOOD_R ** 2 - x * x - y * y)));
  }
  const rim = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 120, 0.065, 8, true), mats.hood);
  rim.castShadow = true; addOutline(rim, 0.022); hood.add(rim);
  // soft point at the back-top of the hood
  const tipG = new THREE.ConeGeometry(0.4, 0.55, 16); tipG.translate(0, 0.275, 0);
  hood.add(M(tipG, mats.hood, { p: [0.05, 0.98, -0.32], r: [-0.5, 0, -0.1], o: 0.02 }));
}

/* antlers (twigs with leaves) */
{
  const A = new THREE.Group(); head.add(A);
  twig(A, [[0.55, 0.95, -0.1], [0.85, 1.3, -0.12], [1.15, 1.68, -0.12], [1.38, 2.08, -0.1]], 0.085, 0.04, { tipLeaf: 0.42, mid: [0.35, 0.62], midSize: 0.3 });
  twig(A, [[0.85, 1.3, -0.12], [0.7, 1.62, -0.05], [0.55, 2.0, 0.0]], 0.05, 0.028, { tipLeaf: 0.36, mid: [0.5], midSize: 0.24 });
  twig(A, [[1.15, 1.68, -0.12], [1.5, 1.74, -0.1], [1.85, 1.98, -0.05]], 0.05, 0.026, { tipLeaf: 0.34, mid: [0.5], midSize: 0.24 });
  twig(A, [[1.28, 1.9, -0.1], [1.12, 2.25, 0.0], [1.0, 2.55, 0.05]], 0.035, 0.02, { tipLeaf: 0.3 });
  // smaller antler on the left
  twig(A, [[-0.55, 0.98, -0.1], [-0.8, 1.28, -0.1], [-0.98, 1.62, -0.08]], 0.07, 0.035, { tipLeaf: 0.38, mid: [0.5], midSize: 0.26 });
  twig(A, [[-0.8, 1.28, -0.1], [-1.15, 1.34, -0.05], [-1.42, 1.56, 0.0]], 0.045, 0.025, { tipLeaf: 0.34, mid: [0.5], midSize: 0.22 });
  twig(A, [[-0.2, 1.12, -0.25], [-0.28, 1.55, -0.3], [-0.2, 1.95, -0.3]], 0.04, 0.022, { tipLeaf: 0.3 });
}

/* ---------- STAFF + LANTERNS ---------- */
const staffG = new THREE.Group(); root.add(staffG);
const hookTip = [-1.15, 4.18, 0.5];
{
  const pts = [[-1.7, 0, 0.5], [-1.7, 1.9, 0.5], [-1.78, 3.3, 0.5], [-1.7, 3.95, 0.5], [-1.45, 4.32, 0.5], hookTip];
  staffG.add(M(taperGeo(pts, 0.085, 0.055, 60, 10), mats.wood, { o: 0.03 }));
  // rope wraps
  for (const y of [1.78, 1.86, 1.94]) staffG.add(M(new THREE.TorusGeometry(0.095, 0.03, 8, 18), mats.rope, { p: [-1.7, y, 0.5], r: [Math.PI / 2 + 0.2, 0, 0], o: 0.015 }));
  // sprouts on the staff
  const sp = new THREE.Group(); staffG.add(sp);
  addLeaf(sp, new THREE.Vector3(-1.76, 3.3, 0.5), new THREE.Vector3(-0.9, 0.6, 0.2), 0.34, 0.5);
  addLeaf(sp, new THREE.Vector3(-1.75, 2.9, 0.5), new THREE.Vector3(0.7, 0.8, 0.3), 0.28, 1.1);
  addLeaf(sp, new THREE.Vector3(-1.72, 3.75, 0.5), new THREE.Vector3(-0.8, 0.9, -0.2), 0.3, 2);
  // little peg for the small lantern
  staffG.add(M(taperGeo([[-1.7, 0.9, 0.5], [-1.8, 0.92, 0.52], [-1.92, 0.86, 0.52]], 0.04, 0.025, 10, 6), mats.wood, { o: 0.02 }));
}

const lamps = []; // {pivot, light, halo, swing, ph}
const haloTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
})();
function makeLantern(pos, scale, intensity) {
  const pivot = new THREE.Group(); pivot.position.set(...pos); staffG.add(pivot);
  const L = new THREE.Group(); L.scale.setScalar(scale); pivot.add(L);
  L.add(M(new THREE.TorusGeometry(0.085, 0.016, 8, 16), mats.frame, { p: [0, -0.02, 0], o: 0.012 }));
  const roof = M(new THREE.ConeGeometry(0.29, 0.17, 4), mats.frame, { p: [0, -0.2, 0], r: [0, Math.PI / 4, 0], o: 0.02 }); L.add(roof);
  L.add(M(new THREE.BoxGeometry(0.3, 0.36, 0.3), mats.glass, { p: [0, -0.46, 0], o: 0, cast: false }));
  L.add(new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), mats.flame)).position.set(0, -0.44, 0);
  L.add(M(new THREE.BoxGeometry(0.34, 0.06, 0.34), mats.frame, { p: [0, -0.7, 0], o: 0.018 }));
  L.add(M(new THREE.BoxGeometry(0.32, 0.04, 0.32), mats.frame, { p: [0, -0.285, 0], o: 0.012 }));
  for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]])
    L.add(M(new THREE.BoxGeometry(0.035, 0.4, 0.035), mats.frame, { p: [x * 0.15, -0.485, z * 0.15], o: 0.012 }));
  const dl = Math.hypot(0.3, 0.36), ang = Math.atan2(0.3, 0.36);
  for (const side of [1, -1]) for (const [axis, sgn] of [['z', 1], ['x', 1]]) for (const k of [1, -1]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.022, dl, 0.022), mats.frame);
    if (axis === 'z') { b.position.set(0, -0.46, side * 0.152); b.rotation.z = k * ang; }
    else { b.position.set(side * 0.152, -0.46, 0); b.rotation.x = k * ang; }
    L.add(b);
  }
  const light = new THREE.PointLight(0xffb347, intensity, 9, 1.6);
  light.position.set(0, -0.45, 0.05); L.add(light);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, color: 0xffb84a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.9 }));
  halo.position.set(0, -0.45, 0); halo.scale.setScalar(1.7); L.add(halo);
  const o = { pivot, light, halo, base: intensity, swing: 0.1, ph: Math.random() * 6 };
  lamps.push(o); return o;
}
makeLantern(hookTip, 1.15, 2.6).swing = 0.07;
makeLantern([-1.92, 0.86, 0.52], 0.55, 0.7).swing = 0.12;

/* fireflies */
const fly = (() => {
  const n = 46, g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), seeds = [];
  for (let i = 0; i < n; i++) seeds.push({ r: 2 + Math.random() * 3.2, th: Math.random() * 6.28, y: 0.6 + Math.random() * 4.2, sp: 0.1 + Math.random() * 0.25, ph: Math.random() * 6 });
  g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ map: haloTex, color: 0xffe9a0, size: 0.28, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  p.frustumCulled = false; scene.add(p); return { p, a, seeds };
})();

/* ------------------------------------------------------------------ *
 *  UI
 * ------------------------------------------------------------------ */
const $ = (id) => document.getElementById(id);
const state = { look: 0, lookNow: 0, jump: -1, open: false, night: true, lamp: true, blink: 0, nextBlink: 2 };

$('tAuto').onchange = (e) => { controls.autoRotate = e.target.checked; };
$('tOutline').onchange = (e) => outlines.forEach((o) => { o.visible = e.target.checked; });
$('tLamp').onchange = (e) => { state.lamp = e.target.checked; };
$('tNight').onchange = (e) => setNight(e.target.checked);
document.querySelectorAll('#look button').forEach((b) => b.onclick = () => {
  state.look = +b.dataset.look;
  document.querySelectorAll('#look button').forEach((x) => x.classList.toggle('on', x === b));
});
const setEyes = (open) => {
  state.open = open; eyesOpen.visible = open; eyesClosed.visible = !open;
  $('eOpen').classList.toggle('on', open); $('eClosed').classList.toggle('on', !open);
};
$('eClosed').onclick = () => setEyes(false);
$('eOpen').onclick = () => setEyes(true);
$('jump').onclick = () => { if (state.jump < 0) state.jump = 0; };

const palettes = {
  cloak: [0xdcb468, 0x9fb86e, 0xc9715a, 0x86a3d1, 0xb89ad6],
  hair: [0x37437a, 0x7a3f6e, 0x2f6b5c, 0x3a3a46, 0xc9733a],
  glow: [0xffb347, 0xff7a5c, 0x8fe3ff, 0xb6ff8a],
  bag: [0xe6893f, 0xc95a5a, 0x5aa6c9, 0x8a6bc9],
};
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
function applyColor(k, c) {
  const col = new THREE.Color(c);
  if (k === 'cloak') {
    mats.cloak.color.copy(col); mats.hood.color.copy(col).offsetHSL(0, 0, 0.03);
    mats.cloakIn.color.copy(col).multiplyScalar(0.62); mats.hoodIn.color.copy(col).multiplyScalar(0.5);
  } else if (k === 'hair') { mats.hair.color.copy(col); mats.hairLight.color.copy(col).offsetHSL(0, -0.05, 0.12); }
  else if (k === 'bag') { mats.bag.color.copy(col); mats.bagFlap.color.copy(col).multiplyScalar(0.85); }
  else if (k === 'glow') {
    mats.glass.color.copy(col).offsetHSL(0, 0.1, 0.1); mats.flame.color.copy(col).lerp(new THREE.Color(0xffffff), 0.7);
    lamps.forEach((l) => { l.light.color.copy(col); l.halo.material.color.copy(col); });
    fly.p.material.color.copy(col).lerp(new THREE.Color(0xffffff), 0.4);
  }
}
document.querySelectorAll('.sw').forEach((row) => {
  const k = row.dataset.k;
  palettes[k].forEach((c, i) => {
    const b = document.createElement('button'); b.style.background = hex(c); b.title = hex(c);
    if (i === 0) b.classList.add('on');
    b.onclick = () => { row.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); applyColor(k, c); };
    row.appendChild(b);
  });
});

function setNight(n) {
  state.night = n; document.body.classList.toggle('day', !n);
  if (n) { hemi.color.set(0x9db4ff); hemi.groundColor.set(0x4a3524); hemi.intensity = 0.55; key.color.set(0xffe3b8); key.intensity = 1.25; rim.color.set(0x7a94ff); rim.intensity = 1.4; }
  else { hemi.color.set(0xfff2d6); hemi.groundColor.set(0xb98a5a); hemi.intensity = 1.0; key.color.set(0xffffff); key.intensity = 1.7; rim.color.set(0xffd9a0); rim.intensity = 0.6; }
  fly.p.visible = n;
}

/* ------------------------------------------------------------------ *
 *  Loop
 * ------------------------------------------------------------------ */
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // keep the whole character in frame on narrow screens
  camera.fov = w / h < 0.8 ? 46 : 32;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

const clock = new THREE.Clock();
const q = new THREE.Quaternion(), qz = new THREE.Quaternion(), zax = new THREE.Vector3(0, 0, 1);
function tick() {
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;

  // idle breathing
  bodyG.position.y = Math.sin(t * 2.2) * 0.018;
  cloak.scale.set(1 + Math.sin(t * 2.2) * 0.006, 1 - Math.sin(t * 2.2) * 0.004, 1 + Math.sin(t * 2.2) * 0.006);
  head.rotation.z = Math.sin(t * 1.3) * 0.03;
  head.position.y = 2.68 + Math.sin(t * 2.2 + 0.6) * 0.02;

  // head turn
  state.lookNow += (state.look - state.lookNow) * Math.min(1, dt * 6);
  head.rotation.y = state.lookNow * 0.55;
  head.rotation.x = Math.abs(state.lookNow) * 0.03;

  // jump
  if (state.jump >= 0) {
    state.jump += dt * 1.8;
    const j = state.jump;
    if (j >= 1) { state.jump = -1; root.position.y = 0; root.scale.set(1, 1, 1); }
    else {
      root.position.y = Math.sin(j * Math.PI) * 0.9;
      const sq = j < 0.18 ? 1 - Math.sin(j / 0.18 * Math.PI / 2) * 0.1 : (j > 0.85 ? 1 - Math.sin((j - 0.85) / 0.15 * Math.PI) * 0.08 : 1 + Math.sin(j * Math.PI) * 0.05);
      root.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
    }
  }

  // blinking (open eyes only)
  if (state.open) {
    state.nextBlink -= dt;
    if (state.nextBlink < 0) { state.blink = 1; state.nextBlink = 2 + Math.random() * 3; }
    state.blink = Math.max(0, state.blink - dt * 7);
    const s = 1 - Math.sin(state.blink * Math.PI) * 0.92;
    blinkers.forEach((b) => b.scale.y = s);
  }

  // hair + leaves sway
  bangs.forEach((b) => { b.pv.rotation.z = Math.sin(t * 1.6 + b.ph) * 0.05; });
  swayers.forEach((s) => {
    qz.setFromAxisAngle(zax, Math.sin(t * 1.5 + s.ph) * s.amp);
    s.obj.quaternion.copy(s.q0).multiply(qz);
  });

  // lanterns: swing + flicker
  lamps.forEach((l) => {
    l.pivot.rotation.z = Math.sin(t * 1.7 + l.ph) * l.swing + Math.sin(t * 0.9) * 0.02;
    l.pivot.rotation.x = Math.cos(t * 1.3 + l.ph) * l.swing * 0.5;
    const fl = 1 + Math.sin(t * 17 + l.ph) * 0.05 + Math.sin(t * 41 + l.ph * 2) * 0.04;
    const on = state.lamp ? 1 : 0;
    const dayK = state.night ? 1 : 0.3;
    l.light.intensity += (l.base * fl * on * dayK - l.light.intensity) * Math.min(1, dt * 8);
    l.halo.material.opacity += ((state.night ? 0.9 : 0.4) * on * fl - l.halo.material.opacity) * Math.min(1, dt * 8);
  });
  applyGlassTint(state.lamp ? 1 : 0.25);

  // fireflies
  if (fly.p.visible) {
    fly.seeds.forEach((s, i) => {
      const a = s.th + t * s.sp;
      fly.a[i * 3] = Math.cos(a) * s.r; fly.a[i * 3 + 1] = s.y + Math.sin(t * 0.8 + s.ph) * 0.35; fly.a[i * 3 + 2] = Math.sin(a) * s.r - 0.5;
    });
    fly.p.geometry.attributes.position.needsUpdate = true;
    fly.p.material.opacity = 0.8;
  }

  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}

/* glass tint follows the chosen glow colour; dims when the lamp is off */
let glowBase = new THREE.Color(0xffcf5a);
function applyGlassTint(k) {
  mats.glass.color.copy(glowBase).multiplyScalar(0.25 + 0.75 * k);
  mats.flame.color.copy(glowBase).lerp(new THREE.Color(0xffffff), 0.7).multiplyScalar(0.2 + 0.8 * k);
}
// keep glowBase in sync with the "Cahaya" swatch
document.querySelectorAll('.sw[data-k="glow"] button').forEach((b, i) => {
  b.addEventListener('click', () => { glowBase = new THREE.Color(palettes.glow[i]).offsetHSL(0, 0.1, 0.1); });
});

setNight(true);
tick();
