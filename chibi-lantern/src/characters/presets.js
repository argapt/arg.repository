// Character presets. Each preset = ChibiBase(params) + parts. Copy one of these
// functions to start a new character: change base params (proportions, skin,
// face, pose) and pick / configure parts.
import * as THREE from 'three';
import { ChibiBase } from '../base/ChibiBase.js';
import { addOutlines } from '../core/toon.js';
import { sweep, mesh } from '../core/geometry.js';
import { createHair } from '../parts/hair.js';
import { createHood } from '../parts/hood.js';
import { createRobe, createPatch, createKnot } from '../parts/robe.js';
import { createBelt, createStrap, createBag } from '../parts/accessories.js';
import { createStaff } from '../parts/staff.js';
import { createLantern, lanternAnimator } from '../parts/lantern.js';
import { createToonMaterial } from '../core/toon.js';
import { createTop, createBottom } from '../parts/clothes.js';

function hangLantern(socket, opts, cordLength = 0.22) {
  const cordMat = createToonMaterial({ name: 'cord', color: '#3B2618', shadow: '#1A1016' });
  const cord = mesh(
    sweep([new THREE.Vector3(0, 0.05, 0), new THREE.Vector3(0, -cordLength / 2, 0.01), new THREE.Vector3(0, -cordLength, 0)], {
      radius: 0.025,
      segments: 6,
      radial: 6,
      capStart: true,
    }),
    cordMat,
    'cord'
  );
  const pivot = new THREE.Group();
  pivot.name = 'lanternPivot';
  pivot.add(cord);
  const lantern = createLantern(opts);
  lantern.position.y = -cordLength;
  pivot.add(lantern);
  socket.add(pivot);
  return { pivot, lantern };
}

// ---------------------------------------------------------------------------
// 1. Penjelajah Hutan Lentera (reference character)
// ---------------------------------------------------------------------------
export function buildLanternWanderer() {
  const handR = [-2.3, 4.55, 1.05]; // holds the staff (screen left)
  const handL = [1.78, 3.85, 1.5]; // rests on the bag strap (screen right)
  const base = new ChibiBase({
    pose: {
      handR,
      handL,
      handRotR: [0.1, 0.25, 0.35],
      handRotL: [0.2, -0.4, -0.5],
      headTilt: [0.07, 0.1, 0.06],
    },
    arms: { color: '#2A211D' },
  });
  base.name = 'PenjelajahHutanLentera';

  createHair(base, { bangs: 5, layers: 2, sweepDir: 1, sideLocks: 3, wisps: 3 });
  const hood = createHood(base, { color: '#C9A24A', shadow: '#7A5A2B', capeLength: 0.62 });
  const robe = createRobe(base, { color: '#C9A24A', shadow: '#7A5A2B' });
  createBelt(base, { color: '#5A3A22' });
  base.updateMatrixWorld(true);
  createKnot(base, robe.body, { y: 5.42 });
  createPatch(base, robe.body, { from: [-1.6, 2.65, 6], at: [-1.6, 2.65, 0], size: 1.0, rotation: 0.1, color: '#D8733C', seed: 3 });
  createPatch(base, robe.group, { from: [2.6, 5.35, 3], at: [1.7, 5.0, 0.2], size: 0.5, rotation: -0.3, color: '#D06A36', seed: 9 });
  createStrap(base, [hood.shell, robe.group, base.torso], {
    points: [
      [-1.35, 5.85],
      [-0.85, 5.3],
      [-0.05, 4.55],
      [0.75, 3.8],
      [1.35, 3.45],
      [1.72, 3.15],
    ],
    width: 0.15,
    thickness: 0.025,
    color: '#7B4B2A',
  });
  createBag(base, robe.body, { at: [1.85, 2.6], color: '#C98B5E' });

  // staff + lanterns
  const staff = createStaff({ length: 9 });
  staff.position.set(handR[0] + 0.02, 0.0, handR[2]);
  staff.rotation.z = -0.06;
  staff.position.x -= 4.55 * Math.sin(-0.06) * -1; // keep the shaft inside the hand after tilting
  base.attach('body', staff);

  const top = hangLantern(staff.userData.hookTop, { glow: 5, lightIntensity: 2.5, lightDistance: 3 });
  const key = new THREE.PointLight('#FFB86B', 9, 0, 0.9);
  key.name = 'keyLight';
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.002;
  key.shadow.normalBias = 0.04;
  key.shadow.camera.near = 0.3;
  // key light sits in the lantern, nudged toward the character so the staff
  // right above it does not burn out
  key.position.copy(top.lantern.userData.center).add(new THREE.Vector3(0.7, -0.2, 0.9));
  top.lantern.add(key);
  const low = hangLantern(staff.userData.hookLow, { scale: 0.7, glow: 1.6, lightIntensity: 1.6, lightDistance: 2.5 }, 0.3);

  const swingTop = lanternAnimator(top.lantern, { extraLights: [key] });
  const swingLow = lanternAnimator(low.lantern, { amount: 0.7, phase: 2 });
  base.addAnimator((t) => {
    swingTop(t);
    swingLow(t);
    top.pivot.rotation.z = Math.sin(t * 1.3) * 0.05;
    low.pivot.rotation.z = Math.sin(t * 1.5 + 2) * 0.06;
  });

  addOutlines(base);
  base.userData.keyLight = key;
  base.userData.focus = new THREE.Vector3(0, 5.8, 0);
  return base;
}

// ---------------------------------------------------------------------------
// 2. Base polos: the reusable template without any parts.
// ---------------------------------------------------------------------------
export function buildBaseTemplate() {
  const base = new ChibiBase({
    face: { eyes: 'closed', mouth: 'smile' },
    pose: { handL: [1.75, 3.4, 0.7], handR: [-1.75, 3.4, 0.7] },
  });
  base.name = 'ChibiBaseTemplate';
  addOutlines(base);
  base.userData.focus = new THREE.Vector3(0, 5, 0);
  return base;
}

// ---------------------------------------------------------------------------
// 3. Example variation built from the same base: Pengembara Salju
// ---------------------------------------------------------------------------
export function buildSnowWanderer() {
  const handR = [-2.15, 4.2, 1.1];
  const base = new ChibiBase({
    skin: '#F6E6DA',
    face: { eyes: 'open', mouth: 'cat', blushColor: '#F48FA0', eyeSpacing: 0.4 },
    head: { width: 3.6, height: 3.3, chin: 0.2 },
    hands: { color: '#E9E4DA' },
    body: { shirtColor: '#5E7FA8', pantsColor: '#3A3F55' },
    pose: { handR, handL: [1.9, 3.5, 0.8], handRotL: [0, -0.2, -0.3], headTilt: [0.03, -0.12, -0.05] },
  });
  base.name = 'PengembaraSalju';
  createHair(base, { color: '#E8E6F2', highlight: '#FFFFFF', shadow: '#8E8AB8', bangs: 4, sweepDir: -1, seed: 9 });
  createHood(base, {
    color: '#B8433F',
    shadow: '#5A2440',
    tip: 0.6,
    antlers: true,
    antlerOptions: { length: 1.4, leaves: 0, buds: 3, budSize: 0.14, budColor: '#FFFFFF', woodColor: '#E9E2D8', subBranches: 1 },
  });
  const robe = createRobe(base, { color: '#3E6D8C', shadow: '#2A2A55', frontOpening: 0.2, tabs: 12, tabDepth: [0.05, 0.15], seed: 12 });
  base.updateMatrixWorld(true);
  createKnot(base, robe.body, { y: 5.42, color: '#E9E2D8' });
  createBelt(base, { color: '#E9E2D8', buckleColor: '#C9B27A' });
  createBag(base, robe.body, { at: [1.75, 2.75], color: '#D9C9A6', flapColor: '#B8A27A', yaw: 0.2 });
  const staff = createStaff({ length: 7.5, crook: false, colorBottom: '#5A6A7A', colorTop: '#C8D2DC', bindings: 2, bindingColor: '#B8433F', leafColor: '#BFE3E8' });
  staff.position.set(handR[0], 0, handR[2]);
  base.attach('body', staff);
  const lamp = hangLantern(staff.userData.hookTop, { scale: 0.6, glow: 4, glassColor: '#A9E3FF', lightColor: '#9FD8FF', lightIntensity: 1.5 });
  const key = new THREE.PointLight('#CFE8FF', 4.5, 0, 0.9);
  key.position.copy(lamp.lantern.userData.center).add(new THREE.Vector3(0.8, -0.4, 1.0));
  lamp.lantern.add(key);
  const swing = lanternAnimator(lamp.lantern, { extraLights: [key] });
  base.addAnimator((t) => swing(t));
  addOutlines(base);
  base.userData.keyLight = key;
  base.userData.focus = new THREE.Vector3(0, 5, 0);
  return base;
}

// ---------------------------------------------------------------------------
// Everyday outfits without a hood (same base, different parts)
// ---------------------------------------------------------------------------
function addFillKey(base, color = '#FFC98A', intensity = 9) {
  // no lantern in hand: a warm key light from the front-left (like a lamp off screen)
  const key = new THREE.PointLight(color, intensity, 0, 0.9);
  key.name = 'keyLight';
  key.position.set(-3.8, 8.5, 4.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.002;
  key.shadow.normalBias = 0.04;
  base.attach('root', key);
  base.userData.keyLight = key;
}

// 4. Pria kasual: short spiky hair, jacket over a tee, long pants, sneakers
export function buildCasualMan() {
  const base = new ChibiBase({
    skin: '#F1D9C0',
    face: { expression: 'netral', browWidth: 0.05, eyeColor: '#4A3A30' },
    hands: { color: '#F1D9C0', thumb: true },
    body: { width: 1.06, shirtColor: '#EDE6D6', pantsColor: '#3E5A86', shoeColor: '#EDE9E0' },
    pose: { handL: [1.8, 3.55, 0.45], handR: [-1.8, 3.55, 0.45], handRotL: [0, -0.2, -0.3], handRotR: [0, 0.2, 0.3], headTilt: [0.02, 0.08, -0.03] },
  });
  base.name = 'PriaKasual';
  createHair(base, {
    color: '#33261F',
    highlight: '#A07E64',
    shadow: '#1A0F12',
    bangs: 5,
    layers: 2,
    bangLength: 0.62,
    sideLocks: 2,
    sideLockLength: 0.45,
    wisps: 0,
    cheekSpikes: 0,
    crownStrands: 28,
    crownLift: 1,
    hairlineBack: -0.3,
    sweepDir: -1,
    seed: 21,
  });
  createBottom(base, { style: 'pants', color: '#3E5A86', shadow: '#1E2440', accent: '#4A3020', cuffs: true });
  createTop(base, { style: 'jacket', color: '#6E8F5E', shadow: '#2A3A34', accent: '#E8DCC4', innerColor: '#EDE6D6', pocket: true });
  addOutlines(base);
  addFillKey(base);
  base.userData.focus = new THREE.Vector3(0, 5.2, 0);
  return base;
}

// 5. Wanita kasual: long hair with a flower clip, blouse with a bow, pleated skirt
export function buildCasualWoman() {
  const base = new ChibiBase({
    skin: '#F6E2D3',
    face: { expression: 'berbinar', lashes: true, eyeColor: '#8A4E3A', blushColor: '#F48C96' },
    hands: { color: '#F6E2D3', thumb: true },
    arms: { color: '#F6E2D3' }, // bare arms under the short puff sleeves
    body: { width: 0.96, shirtColor: '#F4EEE2', pantsColor: '#F3DCCB', shoeColor: '#7A3A2A' },
    legs: { radius: 0.38, spread: 0.5 },
    pose: { handL: [1.7, 3.6, 0.5], handR: [-1.7, 3.6, 0.5], handRotL: [0, -0.2, -0.3], handRotR: [0, 0.2, 0.3], headTilt: [0.04, -0.1, 0.08] },
  });
  base.name = 'WanitaKasual';
  createHair(base, {
    color: '#5A3A2E',
    highlight: '#D8AA84',
    shadow: '#2A1620',
    bangs: 5,
    layers: 2,
    bangLength: 0.85,
    sideLocks: 2,
    sideLockLength: 0.9,
    wisps: 1,
    cheekSpikes: 0,
    crownStrands: 14,
    longStrands: 16,
    frontLocks: true,
    clip: '#E86A7A',
    seed: 33,
  });
  createBottom(base, { style: 'skirt', color: '#3E4A7A', shadow: '#1E1C3A', accent: '#F4EEE2', stripe: true, hemY: 1.35 });
  createTop(base, { style: 'blouse', color: '#F4EEE2', shadow: '#8A6A78', accent: '#C8434F' });
  addOutlines(base);
  addFillKey(base, '#FFD1A0', 9);
  base.userData.focus = new THREE.Vector3(0, 5.2, 0);
  return base;
}

export const PRESETS = {
  'Penjelajah Hutan Lentera': buildLanternWanderer,
  'Base polos (template)': buildBaseTemplate,
  'Contoh variasi: Pengembara Salju': buildSnowWanderer,
  'Pria kasual (atasan + celana)': buildCasualMan,
  'Wanita kasual (blus + rok)': buildCasualWoman,
};
