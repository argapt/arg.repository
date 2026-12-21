// ChibiBase: reusable parametric chibi body (rasio kepala:badan ~1:3).
//
// Everything that is specific to one character (hair, hood, clothes, props)
// lives in /parts and is attached to the sockets this class exposes. To make a
// new character: create a ChibiBase with your own params, then attach parts.
//
// Units: total height ~10, pivot at the middle of the soles (y = 0), +Y up,
// character faces +Z. Character's LEFT is +X (screen right when seen from front).
//
// Joint hierarchy ("rig"):
//   root
//    └ body (breathing / bob)
//       ├ hips ── leg.L / leg.R
//       ├ torso (shirt, pants)
//       ├ chest ── arm.L / arm.R ── hand.L / hand.R
//       └ neck ── head (origin = head centre; face, hair, hood go here)
import * as THREE from 'three';
import { createToonMaterial } from '../core/toon.js';
import { latheSurface, profileCurve, finalize, sweep, mesh } from '../core/geometry.js';
import { smoothstep } from '../core/rng.js';
import { buildFace, EXPRESSIONS } from './Face.js';

export const BASE_DEFAULTS = {
  head: {
    width: 3.5, // lebar
    height: 3.3, // tinggi
    depth: 3.4, // kedalaman
    centerY: 7.6, // dagu ~5.95, puncak ~9.25
    chin: 0.16, // seberapa kuat dagu ditarik ke bawah & ke dalam
    cheek: 0.05, // pipi chibi sedikit menggembung
  },
  skin: '#F3E3CF',
  skinShadow: '#C98F86',
  face: {
    // see Face.js: EYES, BROWS, MOUTHS, EXPRESSIONS
    expression: null, // preset name (e.g. 'senang'); null = use eyes/brows/mouth below
    eyes: 'closed',
    brows: 'none',
    mouth: 'smile',
    blush: 0.55, // 0..1 (true/false also accepted)
    tears: false,
    nose: false,
    lashes: false,
    lineColor: '#3B2621',
    eyeColor: '#6B4A6E',
    mouthColor: '#7A2F35',
    browWidth: 0.035,
    blushColor: '#F29B95',
    eyeSpacing: 0.36, // azimuth (rad) of each eye from the centre line
    eyeHeight: -0.06, // elevation (rad) of the eyes
    mouthHeight: -0.34,
  },
  body: {
    neckY: 5.95,
    shoulderY: 5.35,
    waistY: 3.95, // pinggang tinggi -> badan pendek, kaki panjang
    hipY: 2.95,
    width: 1.0, // multiplier for torso radius
    depth: 0.82, // z scale of the torso
    shirtColor: '#E8DCC4',
    pantsColor: '#4A4038',
    shoeColor: '#2B211C',
  },
  legs: { length: 2.0, radius: 0.44, spread: 0.54 }, // outer edge ~ hip width: straight silhouette
  arms: { radius: 0.24, color: null /* default: shirt */ },
  hands: { size: [1.0, 0.9, 0.8], color: '#1A1A1A', thumb: true },
  pose: {
    // hand centres in root space
    handL: [1.95, 3.7, 0.95],
    handR: [-1.95, 3.7, 0.95],
    // hand orientation (euler, radians)
    handRotL: [0, -0.3, -0.4],
    handRotR: [0, 0.3, 0.4],
    headTilt: [0.04, 0.0, 0.05], // x (nod), y (turn), z (tilt)
  },
  idle: { breath: 1, sway: 1 },
};

function deepMerge(base, over) {
  if (!over) return structuredClone(base);
  const out = Array.isArray(base) ? [...base] : { ...base };
  for (const k of Object.keys(over)) {
    const v = over[k];
    if (v && typeof v === 'object' && !Array.isArray(v) && base[k] && typeof base[k] === 'object')
      out[k] = deepMerge(base[k], v);
    else out[k] = v;
  }
  return out;
}

export class ChibiBase extends THREE.Group {
  constructor(params = {}) {
    super();
    this.name = 'ChibiBase';
    this.params = deepMerge(BASE_DEFAULTS, params);
    this.animators = [];
    this.sockets = {};
    this.materials = {};
    this._buildRig();
    this._buildHead();
    this._buildBody();
    this._buildArms();
  }

  // -- public API ------------------------------------------------------------

  /** Get an attachment socket (Object3D). */
  socket(name) {
    const s = this.sockets[name];
    if (!s) throw new Error(`ChibiBase: unknown socket "${name}" (${Object.keys(this.sockets).join(', ')})`);
    return s;
  }

  /** Attach a part to a socket. The part is authored in that socket's local space. */
  attach(socketName, object) {
    this.socket(socketName).add(object);
    return object;
  }

  /**
   * Change the face at runtime.
   *   setFace({ expression: 'marah' })                       -> preset
   *   setFace({ eyes: 'sparkle', brows: 'raised', mouth: 'o' }) -> individual parts
   */
  setFace(patch = {}) {
    const f = this.params.face;
    if (patch.expression) {
      Object.assign(f, { blush: 0, tears: false }, EXPRESSIONS[patch.expression] ?? {}, { expression: null }, patch, { expression: null });
    } else Object.assign(f, patch, { expression: null });
    const old = this.faceGroup;
    if (old) {
      this.head.remove(old);
      old.traverse((o) => o.geometry?.dispose());
    }
    const face = buildFace(this);
    const skin = this.materials.skin;
    skin.map?.dispose();
    skin.map = face.texture;
    skin.needsUpdate = true;
    this.head.add(face.group);
    this.faceGroup = face.group;
    this.sockets.face = face.group;
    return face.resolved;
  }

  /** Current face settings (eyes, brows, mouth, blush...). */
  get face() {
    return { ...this.params.face };
  }

  /** Register an idle animation callback: fn(time, dt). */
  addAnimator(fn) {
    this.animators.push(fn);
  }

  update(time, dt) {
    const { breath, sway } = this.params.idle;
    const b = Math.sin(time * 1.6);
    this.body.position.y = b * 0.03 * breath;
    this.chest.scale.set(1 + b * 0.008 * breath, 1, 1 + b * 0.01 * breath);
    const t = this.params.pose.headTilt;
    this.neck.rotation.set(
      t[0] + Math.sin(time * 0.8) * 0.02 * sway,
      t[1] + Math.sin(time * 0.45) * 0.035 * sway,
      t[2] + Math.sin(time * 0.6 + 1) * 0.025 * sway
    );
    for (const fn of this.animators) fn(time, dt);
  }

  /**
   * Point on the (deformed) head surface in head-local space.
   * az: radians from the front (+Z) toward the character's left (+X)
   * el: radians above the head's horizontal centre plane
   * offset: distance pushed out along the surface normal
   */
  headPoint(az, el, offset = 0) {
    const p = this._headDeform(this._unitDir(az, el));
    if (!offset) return p;
    return p.add(this.headNormal(az, el).multiplyScalar(offset));
  }

  headNormal(az, el) {
    const e = 1e-3;
    const p0 = this._headDeform(this._unitDir(az, el));
    const pa = this._headDeform(this._unitDir(az + e, el));
    const pe = this._headDeform(this._unitDir(az, el + e));
    const n = new THREE.Vector3().subVectors(pa, p0).cross(new THREE.Vector3().subVectors(pe, p0)).normalize();
    // make sure it points outward
    if (n.dot(p0) < 0) n.negate();
    return n;
  }

  /** Head radii (half width, half height, half depth). */
  get headRadii() {
    const h = this.params.head;
    return new THREE.Vector3(h.width / 2, h.height / 2, h.depth / 2);
  }

  /** Root-space position of the head centre (rest pose). */
  get headCenter() {
    return new THREE.Vector3(0, this.params.head.centerY, 0);
  }

  // -- construction ------------------------------------------------------------

  _mat(key, opts) {
    if (!this.materials[key]) this.materials[key] = createToonMaterial({ name: key, ...opts });
    return this.materials[key];
  }

  _buildRig() {
    const p = this.params;
    const j = (name, parent, pos) => {
      const o = new THREE.Group();
      o.name = name;
      o.position.set(...pos);
      parent.add(o);
      return o;
    };
    this.root = j('root', this, [0, 0, 0]);
    this.body = j('body', this.root, [0, 0, 0]);
    this.hips = j('hips', this.body, [0, p.body.hipY, 0]);
    this.torso = j('torso', this.body, [0, 0, 0]);
    this.chest = j('chest', this.body, [0, p.body.waistY, 0]);
    this.neck = j('neck', this.body, [0, p.body.neckY, 0]);
    this.head = j('head', this.neck, [0, p.head.centerY - p.body.neckY, 0]);
    this.sockets = {
      root: this.root,
      body: this.body,
      hips: this.hips,
      torso: this.torso,
      chest: this.chest,
      neck: this.neck,
      head: this.head,
    };
  }

  _unitDir(az, el) {
    return new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
  }

  /** unit sphere direction -> deformed head point (head-local). */
  _headDeform(u) {
    const h = this.params.head;
    const r = this.headRadii;
    const p = new THREE.Vector3(u.x * r.x, u.y * r.y, u.z * r.z);
    if (u.y < 0) {
      // chin: pull bottom down a bit and in
      const t = Math.pow(-u.y, 1.6);
      const front = smoothstep(-0.2, 1, u.z);
      p.x *= 1 - h.chin * 0.9 * t;
      p.z *= 1 - h.chin * 0.5 * t * (1 - front * 0.4);
      p.y *= 1 + h.chin * 0.25 * t * front;
    }
    // chubby cheeks at the lower front sides
    const cheek = Math.exp(-Math.pow((u.y + 0.35) / 0.3, 2)) * smoothstep(0, 0.8, u.z);
    p.x *= 1 + h.cheek * cheek;
    return p;
  }

  _buildHead() {
    const geo = new THREE.SphereGeometry(1, 72, 54);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).normalize();
      const d = this._headDeform(v);
      pos.setXYZ(i, d.x, d.y, d.z);
    }
    geo.computeVertexNormals();
    const face = buildFace(this);
    const skin = this._mat('skin', {
      color: '#ffffff',
      map: face.texture,
      shadow: this.params.skinShadow,
      shadowMix: 0.45,
      bands: 2,
      soft: 0.14,
      brush: 0.03,
      rim: 0.6,
    });
    this.headMesh = mesh(geo, skin, 'head');
    this.headMesh.receiveShadow = false; // keep the face clean (no hard cast shadows)
    this.head.add(this.headMesh);
    this.head.add(face.group);
    this.faceGroup = face.group;
    this.sockets.face = face.group;
    // expand a preset into concrete parts so later partial changes start from it
    if (this.params.face.expression) Object.assign(this.params.face, face.resolved, { expression: null });
  }

  _buildBody() {
    const b = this.params.body;
    const W = b.width;
    const shirt = this._mat('shirt', { color: b.shirtColor, shadow: '#9C7E78', fabric: 0.6, fabricScale: 40, brush: 0.05 });
    const pants = this._mat('pants', { color: b.pantsColor, shadow: '#2C2230', fabric: 0.5, brush: 0.05 });
    const shoe = this._mat('shoe', { color: b.shoeColor, shadow: '#1d1420', bands: 2 });

    // Torso: simple lathe from neck to hips (diameter ~2).
    // Control points are kept on the instance so clothes can follow the body.
    const top = profileCurve(this.torsoPoints = [
      [0.42 * W, b.neckY + 0.15],
      [0.55 * W, b.neckY - 0.2],
      [1.05 * W, b.shoulderY],
      [1.1 * W, b.waistY + 0.6],
      [1.12 * W, b.waistY],
      [1.08 * W, b.hipY + 0.25],
    ]);
    const torsoGeo = finalize(
      latheSurface({
        rows: 28,
        cols: 40,
        profile: top,
        shape: (az, s, p) => p.set(p.x, p.y, p.z * b.depth),
      })
    );
    const torso = mesh(torsoGeo, shirt, 'shirt');
    // collar fold
    const collar = mesh(
      new THREE.TorusGeometry(0.5 * W, 0.09, 8, 28).rotateX(Math.PI / 2).scale(1, 1, b.depth + 0.05),
      shirt,
      'collar'
    );
    collar.position.y = b.neckY - 0.08;
    const neckGeo = new THREE.CylinderGeometry(0.42, 0.5, 0.6, 16, 1, true);
    const neck = mesh(neckGeo, this._mat('skin2', { color: this.params.skin, shadow: this.params.skinShadow, bands: 2 }), 'neck');
    neck.position.y = b.neckY + 0.15;
    neck.userData.outline = false;

    // Pants / lower body: hips -> top of legs.
    const lower = profileCurve(this.lowerPoints = [
      // straight line from the hips down to the legs (no bulge)
      [1.08 * W, b.hipY + 0.3],
      [1.07 * W, b.hipY],
      [1.04 * W, this.params.legs.length + 0.25],
      [0.98 * W, this.params.legs.length + 0.02],
      [0.3 * W, this.params.legs.length - 0.08],
    ]);
    const pantsGeo = finalize(
      latheSurface({ rows: 14, cols: 40, profile: lower, shape: (az, s, p) => p.set(p.x, p.y, p.z * b.depth) })
    );
    this.torso.add(torso, collar, neck, mesh(pantsGeo, pants, 'pants'));

    // Legs: short capsules + block shoes.
    const L = this.params.legs;
    for (const side of [1, -1]) {
      const leg = new THREE.Group();
      leg.name = side > 0 ? 'leg.L' : 'leg.R';
      leg.position.set(side * L.spread, 0, 0);
      const len = Math.max(0.1, L.length - L.radius);
      const capsule = mesh(new THREE.CapsuleGeometry(L.radius, len, 6, 14), pants, 'leg');
      capsule.position.y = L.radius + len / 2 + 0.1;
      const shoeGeo = new THREE.SphereGeometry(1, 20, 14);
      shoeGeo.scale(L.radius * 1.25, L.radius * 0.75, L.radius * 1.6);
      const shoeMesh = mesh(shoeGeo, shoe, 'shoe');
      shoeMesh.position.set(0, L.radius * 0.6, 0.12);
      leg.add(capsule, shoeMesh);
      this.hips.parent.add(leg);
      this.sockets[side > 0 ? 'leg.L' : 'leg.R'] = leg;
    }
    this.sockets.waist = this.chest;
  }

  _buildArms() {
    const p = this.params;
    const armMat = p.arms.color
      ? this._mat('arm', { color: p.arms.color })
      : this.materials.shirt;
    const handMat = this._mat('hand', { color: p.hands.color, shadow: '#120d14', shadowMix: 0.7, bands: 2, rim: 1.6, brush: 0.02 });
    for (const side of ['L', 'R']) {
      const s = side === 'L' ? 1 : -1;
      const shoulder = new THREE.Vector3(s * 1.0 * p.body.width, p.body.shoulderY - 0.15, 0);
      const handPos = new THREE.Vector3(...p.pose['hand' + side]);
      // arm socket sits at the shoulder (root space), arm tube runs to the wrist
      const arm = new THREE.Group();
      arm.name = 'arm.' + side;
      this.body.add(arm);
      const dir = handPos.clone().sub(shoulder);
      const wrist = shoulder.clone().addScaledVector(dir, 1 - 0.35 / dir.length());
      const mid = shoulder.clone().lerp(wrist, 0.5).add(new THREE.Vector3(s * 0.25, -0.1, -0.05));
      this['armPath' + side] = [shoulder, mid, wrist];
      const armGeo = sweep([shoulder, mid, wrist], {
        radius: (t) => p.arms.radius * (1.15 - 0.3 * t),
        segments: 12,
        radial: 10,
        capStart: true,
      });
      arm.add(mesh(armGeo, armMat, 'arm'));

      const hand = new THREE.Group();
      hand.name = 'hand.' + side;
      hand.position.copy(handPos);
      hand.rotation.set(...p.pose['handRot' + side]);
      arm.add(hand);
      const [hx, hy, hz] = p.hands.size;
      const palm = new THREE.SphereGeometry(1, 28, 20);
      palm.scale(hx / 2, hy / 2, hz / 2);
      hand.add(mesh(palm, handMat, 'mitten'));
      if (p.hands.thumb) {
        const thumb = new THREE.SphereGeometry(1, 16, 12);
        thumb.scale(hx * 0.2, hy * 0.24, hz * 0.2);
        const tm = mesh(thumb, handMat, 'thumb');
        tm.position.set(-s * hx * 0.18, hy * 0.28, hz * 0.28);
        hand.add(tm);
      }
      this.sockets['arm.' + side] = arm;
      this.sockets['hand.' + side] = hand;
      this['hand' + side] = hand;
      this['shoulder' + side] = shoulder;
    }
  }
}
