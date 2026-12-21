// Background: plank floor (tiling 4x), wooden back wall with a night window
// (stars as particles), and a blurred shelf with boxes, jars and a small lantern.
import * as THREE from 'three';
import { createToonMaterial } from '../core/toon.js';
import { plankTexture, nightSkyTexture, glowSprite } from '../core/textures.js';
import { createLantern, lanternAnimator } from '../parts/lantern.js';
import { createRng } from '../core/rng.js';

export function createRoom() {
  const room = new THREE.Group();
  room.name = 'room';
  const animators = [];

  // floor
  const floorMat = createToonMaterial({ name: 'floor', color: '#ffffff', map: plankTexture({ repeat: [4, 4] }), shadow: '#3A2430', shadowMix: 0.5, brush: 0.05, bands: 2, rim: 0 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  floor.name = 'floor';
  room.add(floor);

  // back wall with a window hole
  const wallZ = -6;
  const win = { x0: 2.2, x1: 7.6, y0: 6.2, y1: 12.6 };
  const shape = new THREE.Shape();
  shape.moveTo(-20, 0);
  shape.lineTo(20, 0);
  shape.lineTo(20, 18);
  shape.lineTo(-20, 18);
  shape.lineTo(-20, 0);
  const hole = new THREE.Path();
  hole.moveTo(win.x0, win.y0);
  hole.lineTo(win.x0, win.y1);
  hole.lineTo(win.x1, win.y1);
  hole.lineTo(win.x1, win.y0);
  hole.lineTo(win.x0, win.y0);
  shape.holes.push(hole);
  const wallGeo = new THREE.ShapeGeometry(shape);
  const uv = wallGeo.attributes.uv;
  const p = wallGeo.attributes.position;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 20) / 40, p.getY(i) / 18);
  const wallTex = plankTexture({ base: '#4F3322', dark: '#2A1A12', light: '#6E4A30', vertical: true, planks: 8, seed: 19, repeat: [5, 2] });
  const wallMat = createToonMaterial({ name: 'wall', color: '#ffffff', map: wallTex, shadow: '#2A1830', shadowMix: 0.5, brush: 0.06, bands: 2, rim: 0 });
  const wall = new THREE.Mesh(wallGeo, wallMat);
  wall.position.z = wallZ;
  wall.receiveShadow = true;
  wall.name = 'wall';
  room.add(wall);

  // window frame
  const frameMat = createToonMaterial({ name: 'windowFrame', color: '#5B3B26', shadow: '#24141E', bands: 2, rim: 0.5 });
  const bar = (w, h, x, y) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.35), frameMat);
    m.position.set(x, y, wallZ + 0.05);
    m.castShadow = true;
    m.receiveShadow = true;
    room.add(m);
  };
  const cx = (win.x0 + win.x1) / 2;
  const cy = (win.y0 + win.y1) / 2;
  bar(win.x1 - win.x0 + 0.5, 0.35, cx, win.y0);
  bar(win.x1 - win.x0 + 0.5, 0.3, cx, win.y1);
  bar(0.3, win.y1 - win.y0, win.x0, cy);
  bar(0.3, win.y1 - win.y0, win.x1, cy);
  bar(0.16, win.y1 - win.y0, cx, cy);
  bar(win.x1 - win.x0, 0.16, cx, cy);
  bar(win.x1 - win.x0 + 0.9, 0.18, cx, win.y0 - 0.25); // sill

  // night sky behind the window
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), new THREE.MeshBasicMaterial({ map: nightSkyTexture(), fog: false }));
  sky.position.set(cx, cy, wallZ - 2.5);
  room.add(sky);
  // star particles
  const rng = createRng(77);
  const N = 160;
  const starPos = new Float32Array(N * 3);
  const phase = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    starPos[i * 3] = cx + rng.range(-6, 6);
    starPos[i * 3 + 1] = cy + rng.range(-5, 5);
    starPos[i * 3 + 2] = wallZ - rng.range(1.0, 2.3);
    phase[i] = rng.range(0, Math.PI * 2);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    size: 0.14,
    map: glowSprite('rgba(255,250,230,1)'),
    color: '#fff6dd',
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  stars.name = 'stars';
  room.add(stars);
  animators.push((t) => {
    starMat.opacity = 0.75 + 0.25 * Math.sin(t * 2.3);
  });

  // shelf on the left (gets blurred by depth of field)
  const shelf = new THREE.Group();
  shelf.name = 'shelf';
  const wood = createToonMaterial({ name: 'shelfWood', color: '#6A4329', shadow: '#2A1622', bands: 2 });
  const boxWood = createToonMaterial({ name: 'crate', color: '#8A5C38', shadow: '#2A1622', bands: 2 });
  const jarMat = createToonMaterial({ name: 'jar', color: '#7FA6B8', shadow: '#2E3550', bands: 2, rim: 2 });
  const lidMat = createToonMaterial({ name: 'lid', color: '#A0603A', shadow: '#3A1E22', bands: 2 });
  for (const y of [3.2, 6.6, 10]) {
    const board = new THREE.Mesh(new THREE.BoxGeometry(5, 0.22, 1.6), wood);
    board.position.set(0, y, 0);
    board.castShadow = board.receiveShadow = true;
    shelf.add(board);
  }
  for (const x of [-2.4, 2.4]) {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.22, 10.5, 1.6), wood);
    side.position.set(x, 5.25, 0);
    shelf.add(side);
  }
  const addBox = (w, h, d, x, y, z, r = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), boxWood);
    m.position.set(x, y + h / 2, z);
    m.rotation.y = r;
    m.castShadow = true;
    shelf.add(m);
  };
  const addJar = (r, h, x, y, z) => {
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.05, h, 16), jarMat);
    jar.position.set(x, y + h / 2, z);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.8, r * 0.85, 0.15, 16), lidMat);
    lid.position.set(x, y + h + 0.07, z);
    shelf.add(jar, lid);
  };
  addBox(1.4, 1.0, 1.0, -1.3, 3.31, 0.1, 0.1);
  addBox(0.9, 0.7, 0.8, 0.2, 3.31, 0.2, -0.2);
  addJar(0.35, 0.9, 1.4, 3.31, 0.1);
  addJar(0.3, 1.2, -1.5, 6.71, 0.1);
  addJar(0.25, 0.7, -0.8, 6.71, 0.3);
  addBox(1.0, 0.8, 0.9, 1.4, 6.71, 0.0, 0.15);
  addJar(0.3, 0.8, 0.6, 10.11, 0.2);
  addBox(1.2, 0.9, 0.9, -1.2, 10.11, 0.1, -0.1);
  const small = createLantern({ scale: 0.55, glow: 2.2, lightIntensity: 3, lightDistance: 4 });
  small.position.set(0.0, 6.71 + 0.75, 0.2);
  shelf.add(small);
  animators.push(lanternAnimator(small, { amount: 0, phase: 4 }));
  shelf.position.set(-10, 0, -4.9);
  shelf.rotation.y = 0.25;
  room.add(shelf);

  // window "fill" light source (blue night), used by main.js
  room.userData.windowCenter = new THREE.Vector3(cx, cy, wallZ);
  room.userData.animators = animators;
  return room;
}
