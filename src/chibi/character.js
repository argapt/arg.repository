// Inti sistem karakter: registry part + createChibi(definisi) -> karakter siap pakai.
import * as THREE from 'three';
import { buildRig } from './rig.js';
import { paintMaterial } from './paintMaterial.js';
import { makeRng } from './utils.js';

const registry = new Map();

/**
 * Daftarkan builder part baru. builder(ctx, opts) membuat mesh dan menempelkannya ke ctx.joints / ctx.sockets.
 * Dengan ini part baru (topi, sayap, pedang, dll.) bisa ditambah tanpa mengubah inti.
 */
export function registerPart(type, builder) { registry.set(type, builder); }
export function listParts() { return [...registry.keys()]; }

/**
 * Buat karakter dari definisi:
 * { name, seed, proportions, pose, palette, parts: [{ type, ...opsi }] }
 * Kembalian: { name, object, update(t), lights, sockets, surfaces, rig }
 */
export function createChibi(def) {
  const rig = buildRig(def.proportions, def.pose);
  const ctx = {
    def,
    rig,
    P: rig.P,
    joints: rig.joints,
    sockets: {},          // titik tempel bernama (hoodL, hoodR, handR, ...)
    surfaces: {},         // permukaan yang bisa ditempeli (cloak, sleeveL, ...) -> { parent, point(u, y, off), normal(u, y) }
    lights: [],           // { anchor, color, intensity, range, flicker }
    animators: [],        // (t) => void
    palette: def.palette || {},
    rng: makeRng(def.seed ?? 1),
    /** Material dengan warna dari palet (string nama palet atau hex). */
    mat(opts) {
      const o = typeof opts === 'string' ? { color: opts } : { ...opts };
      if (o.color && ctx.palette[o.color]) o.color = ctx.palette[o.color];
      if (o.shade && ctx.palette[o.shade]) o.shade = ctx.palette[o.shade];
      if (o.inner && ctx.palette[o.inner]) o.inner = ctx.palette[o.inner];
      return paintMaterial(o);
    },
    color(c) { return ctx.palette[c] ?? c; },
    mesh(geo, material, parent, name) {
      const m = new THREE.Mesh(geo, material);
      if (name) m.name = name;
      if (parent) parent.add(m);
      return m;
    },
    socket(name, parent, pos = [0, 0, 0]) {
      const s = new THREE.Group(); s.name = 'socket:' + name; s.position.set(...pos);
      parent.add(s); ctx.sockets[name] = s; return s;
    },
  };
  ctx.sockets.handR = rig.joints.handR;
  ctx.sockets.handL = rig.joints.handL;
  ctx.sockets.head = rig.joints.headSpace;

  for (const part of def.parts || []) {
    if (part.enabled === false) continue;
    const builder = registry.get(part.type);
    if (!builder) { console.warn('[chibi] part tidak dikenal:', part.type); continue; }
    builder(ctx, part);
  }

  const root = rig.joints.root;
  root.name = def.name || 'chibi';
  root.userData.chibi = true;

  // animasi idle dasar: napas, kepala bergoyang pelan
  const base = { bodyY: rig.joints.body.position.y, headZ: rig.joints.head.rotation.z, headX: rig.joints.head.rotation.x };
  const idle = def.idle ?? { breathe: 0.006, headSway: 0.03, speed: 1 };
  function update(t) {
    const s = t * (idle.speed ?? 1);
    rig.joints.body.position.y = base.bodyY + Math.sin(s * 2.0) * idle.breathe;
    rig.joints.head.rotation.z = base.headZ + Math.sin(s * 0.9) * idle.headSway;
    rig.joints.head.rotation.x = base.headX + Math.sin(s * 1.3 + 1) * idle.headSway * 0.4;
    for (const a of ctx.animators) a(t);
  }

  return { name: def.name, object: root, update, lights: ctx.lights, sockets: ctx.sockets, surfaces: ctx.surfaces, rig, ctx };
}
