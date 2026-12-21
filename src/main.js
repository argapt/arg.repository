import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createChibi, paintLights, chibiUtils } from './chibi/index.js';
import { MAX_PAINT_POINT_LIGHTS } from './chibi/paintMaterial.js';
import { PRESETS } from './characters/presets.js';
import { buildRoom } from './scene/room.js';
import { PaintPostShader } from './post/paintPost.js';

const params = new URLSearchParams(location.search);
const app = document.getElementById('app');
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: params.has('capture') });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.05;
app.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#1a120d');
const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 0.1, 30);
camera.position.set(0.9, 1.35, 4.6);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.98, 0);
controls.enableDamping = true;
controls.minDistance = 1.2; controls.maxDistance = 9;
controls.maxPolarAngle = Math.PI * 0.55;

const { room } = buildRoom();
scene.add(room);

// ---- karakter ----------------------------------------------------------------
let character = null;
function setCharacter(key) {
  if (character) { scene.remove(character.object); disposeTree(character.object); }
  character = createChibi(PRESETS[key]);
  character.object.rotation.y = -0.32;    // sudut tiga per empat ringan
  scene.add(character.object);
  window.character = character;
}
function disposeTree(o) {
  o.traverse((c) => { c.geometry?.dispose?.(); const m = c.material; if (m) (Array.isArray(m) ? m : [m]).forEach((x) => { x.uniforms?.uMap?.value?.dispose?.(); x.map?.dispose?.(); x.dispose(); }); });
}

// ---- post-processing -----------------------------------------------------------
const size = new THREE.Vector2();
renderer.getDrawingBufferSize(size);
const normalTarget = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType });
normalTarget.depthTexture = new THREE.DepthTexture(size.x, size.y);
const normalMat = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide });

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const post = new ShaderPass(PaintPostShader);
composer.addPass(post);
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.55, 0.6, 0.9);
composer.addPass(bloom);
composer.addPass(new OutputPass());

function resize() {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  composer.setSize(innerWidth, innerHeight);
  renderer.getDrawingBufferSize(size);
  normalTarget.setSize(size.x, size.y);
  post.uniforms.resolution.value.copy(size);
  post.uniforms.thickness.value = Math.max(1, renderer.getPixelRatio() * 0.9);
}
addEventListener('resize', resize);

// ---- UI ------------------------------------------------------------------------
const ui = {
  preset: document.getElementById('preset'), outline: document.getElementById('outline'), dof: document.getElementById('dof'),
  bloom: document.getElementById('bloom'), rotate: document.getElementById('rotate'), anim: document.getElementById('anim'),
};
for (const [k, v] of Object.entries(PRESETS)) ui.preset.add(new Option(v.name, k));
ui.preset.value = params.get('c') && PRESETS[params.get('c')] ? params.get('c') : 'forestWanderer';
ui.preset.onchange = () => setCharacter(ui.preset.value);
setCharacter(ui.preset.value);
if (params.has('nodof')) ui.dof.checked = false;

// ---- lampu lentera -> uniform global PaintMaterial ----------------------------
const tmp = new THREE.Vector3();
function updateLights(t) {
  const L = character?.lights ?? [];
  for (let i = 0; i < MAX_PAINT_POINT_LIGHTS; i++) {
    const l = L[i];
    if (!l) { paintLights.uPLColor.value[i].setRGB(0, 0, 0); continue; }
    l.anchor.getWorldPosition(tmp);
    paintLights.uPLPos.value[i].copy(tmp);
    const flick = 1 + (Math.sin(t * 13.0 + i) * 0.5 + Math.sin(t * 7.3 + i * 2) * 0.5) * l.flicker;
    paintLights.uPLColor.value[i].copy(l.color).multiplyScalar(l.intensity * flick);
    paintLights.uPLRange.value[i] = l.range;
  }
}

// ---- loop ---------------------------------------------------------------------
const clock = new THREE.Clock();
let t = params.has('t') ? parseFloat(params.get('t')) : 0;
resize();
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (ui.anim.checked) t += dt;
  if (ui.rotate.checked && character) character.object.rotation.y += dt * 0.4;
  controls.update();
  character?.update(t);
  updateLights(t);
  paintLights.uTime.value = t;

  // pass normal+depth untuk outline & DoF
  scene.overrideMaterial = normalMat;
  renderer.setRenderTarget(normalTarget);
  renderer.render(scene, camera);
  renderer.setRenderTarget(null);
  scene.overrideMaterial = null;

  const u = post.uniforms;
  u.tNormal.value = normalTarget.texture; u.tDepth.value = normalTarget.depthTexture;
  u.cameraNear.value = camera.near; u.cameraFar.value = camera.far;
  u.focusDist.value = camera.position.distanceTo(controls.target);
  u.outlineStrength.value = ui.outline.checked ? 0.85 : 0;
  u.dof.value = ui.dof.checked ? 1 : 0;
  u.time.value = t;
  bloom.enabled = ui.bloom.checked;
  composer.render();
  requestAnimationFrame(frame);
}
frame();
window.__ready = true;
export { scene, camera, renderer, chibiUtils };
