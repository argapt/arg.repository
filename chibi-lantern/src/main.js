// Viewer: scene, lights, painterly post-processing, GUI and glTF export.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import GUI from 'three/addons/libs/lil-gui.module.min.js';
import { PRESETS } from './characters/presets.js';
import { EYES, BROWS, MOUTHS, EXPRESSIONS } from './base/Face.js';
import { createRoom } from './scene/room.js';
import { paintGlobals, outlineSettings, setOutlinesVisible } from './core/toon.js';

const params = new URLSearchParams(location.search);
const app = document.getElementById('app');

// renderer ---------------------------------------------------------------------
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: params.has('capture') });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(app.clientWidth, app.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;
app.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const fogColor = new THREE.Color('#2A1C16');
scene.background = fogColor.clone();
scene.fog = new THREE.Fog(fogColor, 18, 46);

// camera: 35 mm, facing the front, rotated ~15 degrees to the right
const camera = new THREE.PerspectiveCamera(40, app.clientWidth / app.clientHeight, 0.1, 200);
camera.filmGauge = 35;
camera.setFocalLength(35);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.minDistance = 4;
controls.maxDistance = 40;
controls.maxPolarAngle = Math.PI * 0.53;

function setView(deg, dist = null, h = 6.6) {
  const target = character?.userData.focus ?? new THREE.Vector3(0, 5, 0);
  // fit ~13 units of height in view whatever the aspect ratio
  dist ??= 7.6 / Math.tan(THREE.MathUtils.degToRad(camera.getEffectiveFOV()) / 2);
  const a = THREE.MathUtils.degToRad(deg);
  camera.position.set(target.x + Math.sin(a) * dist, h, target.z + Math.cos(a) * dist);
  controls.target.copy(target);
  controls.update();
}

// lights -----------------------------------------------------------------------
const ambient = new THREE.AmbientLight('#5E4638', 0.8);
const fill = new THREE.DirectionalLight('#4A5A8A', 1.8); // window, blue night
const rim = new THREE.DirectionalLight('#FFD08A', 1.8); // back-top warm rim
fill.position.set(6, 10, -10);
rim.position.set(-3, 14, -12);
scene.add(ambient, fill, rim);

// room -------------------------------------------------------------------------
const room = createRoom();
scene.add(room);

// reference plane --------------------------------------------------------------
const refTex = new THREE.TextureLoader().load('./assets/reference.png');
refTex.colorSpace = THREE.SRGBColorSpace;
const refPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(10 * (472 / 637) * 1.35, 10 * 1.35),
  new THREE.MeshBasicMaterial({ map: refTex, transparent: true, opacity: 0.5, fog: false, toneMapped: false })
);
refPlane.position.set(0, 5.6, -3);
refPlane.visible = false;
scene.add(refPlane);

// character --------------------------------------------------------------------
let character = null;
function loadCharacter(name) {
  if (character) {
    scene.remove(character);
    character.traverse((o) => o.geometry?.dispose?.());
  }
  character = PRESETS[name]();
  scene.add(character);
  setOutlinesVisible(character, settings.outline);
  if (params.get('expr')) character.setFace({ expression: params.get('expr') });
  syncFace();
}

// face controls (filled once the GUI exists)
const faceState = { ekspresi: '(kustom)', mata: 'closed', alis: 'none', mulut: 'smile', blush: 0.55, airMata: false, bulumata: false };
let faceCtrls = [];
function syncFace() {
  if (!character?.face) return;
  const f = character.face;
  Object.assign(faceState, { mata: f.eyes, alis: f.brows, mulut: f.mouth, blush: Number(f.blush === true ? 0.55 : f.blush || 0), airMata: !!f.tears, bulumata: !!f.lashes });
  faceCtrls.forEach((c) => c.updateDisplay());
}

// post processing --------------------------------------------------------------
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bokeh = new BokehPass(scene, camera, { focus: 17.5, aperture: 0.0012, maxblur: 0.008 });
composer.addPass(bokeh);
const bloom = new UnrealBloomPass(new THREE.Vector2(app.clientWidth, app.clientHeight), 0.55, 0.6, 1.0);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const grain = new ShaderPass({
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uAmount: { value: 0.065 },
    uVignette: { value: 0.45 },
  },
  vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse; uniform float uTime; uniform float uAmount; uniform float uVignette; varying vec2 vUv;
    float rand(vec2 co){ return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float n = rand(vUv * 1000.0 + fract(uTime) * 61.0) - 0.5;
      c.rgb += n * uAmount;
      float d = distance(vUv, vec2(0.5));
      c.rgb *= mix(1.0, smoothstep(0.95, 0.3, d), uVignette);
      gl_FragColor = c;
    }`,
});
composer.addPass(grain);

// GUI ----------------------------------------------------------------------------
const settings = {
  karakter: params.get('preset') ?? Object.keys(PRESETS)[0],
  outline: true,
  outlineWidth: outlineSettings.width.value,
  bandNoise: paintGlobals.uBandNoise.value,
  rimStrength: paintGlobals.uRimStrength.value,
  bloom: bloom.strength,
  dof: true,
  grain: grain.uniforms.uAmount.value,
  fog: true,
  latar: true,
  referensi: false,
  animasi: true,
  putar: false,
  exportScale: 1,
  depan: () => setView(0),
  'tiga per empat (15°)': () => setView(15),
  'tiga per empat (45°)': () => setView(45),
  samping: () => setView(90),
  belakang: () => setView(180),
  'ekspor glTF (.glb)': () => exportGLB(),
};

const gui = new GUI({ title: 'Chibi Lentera' });
gui.add(settings, 'karakter', Object.keys(PRESETS)).name('Karakter').onChange((v) => loadCharacter(v));
const faceF = gui.addFolder('Ekspresi wajah');
faceCtrls = [
  faceF.add(faceState, 'ekspresi', ['(kustom)', ...Object.keys(EXPRESSIONS)]).name('Preset ekspresi').onChange((v) => {
    if (v !== '(kustom)') character.setFace({ expression: v });
    syncFace();
  }),
  faceF.add(faceState, 'mata', Object.keys(EYES)).name('Mata').onChange((v) => setPart({ eyes: v })),
  faceF.add(faceState, 'alis', Object.keys(BROWS)).name('Alis').onChange((v) => setPart({ brows: v })),
  faceF.add(faceState, 'mulut', Object.keys(MOUTHS)).name('Mulut').onChange((v) => setPart({ mouth: v })),
  faceF.add(faceState, 'blush', 0, 1, 0.05).name('Blush').onFinishChange((v) => setPart({ blush: v })),
  faceF.add(faceState, 'airMata').name('Air mata').onChange((v) => setPart({ tears: v })),
  faceF.add(faceState, 'bulumata').name('Bulu mata').onChange((v) => setPart({ lashes: v })),
];
function setPart(patch) {
  character.setFace(patch);
  faceState.ekspresi = '(kustom)';
  syncFace();
}
const look = gui.addFolder('Gaya lukisan');
look.add(settings, 'outline').name('Outline').onChange((v) => setOutlinesVisible(character, v));
look.add(settings, 'outlineWidth', 0, 0.08, 0.001).name('Tebal outline').onChange((v) => (outlineSettings.width.value = v));
look.add(settings, 'bandNoise', 0, 0.4, 0.01).name('Noise batas band').onChange((v) => (paintGlobals.uBandNoise.value = v));
look.add(settings, 'rimStrength', 0, 1.5, 0.01).name('Rim').onChange((v) => (paintGlobals.uRimStrength.value = v));
look.add(settings, 'bloom', 0, 2, 0.01).name('Bloom').onChange((v) => (bloom.strength = v));
look.add(settings, 'dof').name('Depth of field').onChange((v) => (bokeh.enabled = v));
look.add(settings, 'grain', 0, 0.2, 0.005).name('Film grain').onChange((v) => (grain.uniforms.uAmount.value = v));
look.add(settings, 'fog').name('Kabut').onChange((v) => (scene.fog = v ? new THREE.Fog(fogColor, 18, 46) : null));
const sceneF = gui.addFolder('Scene');
sceneF.add(settings, 'latar').name('Latar ruangan').onChange((v) => (room.visible = v));
sceneF.add(settings, 'referensi').name('Gambar referensi').onChange((v) => (refPlane.visible = v));
sceneF.add(settings, 'animasi').name('Animasi idle');
sceneF.add(settings, 'putar').name('Putar otomatis').onChange((v) => (controls.autoRotate = v));
const cam = gui.addFolder('Kamera');
['depan', 'tiga per empat (15°)', 'tiga per empat (45°)', 'samping', 'belakang'].forEach((k) => cam.add(settings, k));
const exp = gui.addFolder('Ekspor');
exp.add(settings, 'exportScale', 0.01, 1, 0.01).name('Skala (1 unit = 1 m)');
exp.add(settings, 'ekspor glTF (.glb)');
if (params.has('nogui')) gui.hide();

// export -----------------------------------------------------------------------
function exportGLB() {
  const clone = character.clone(true);
  const drop = [];
  clone.traverse((o) => {
    if (o.userData.isOutline || o.isLight) drop.push(o);
  });
  drop.forEach((o) => o.parent.remove(o));
  // glTF has no toon model: convert painterly materials to PBR (colour, map,
  // vertex colours and a roughness that matches the spec) so the export stays
  // usable in Blender / Unity / Unreal. The lantern glass is exported as emissive.
  const ROUGH = { leather: 0.5, bagStrap: 0.5, copper: 0.45, lanternFrame: 0.6, hand: 0.7, robe: 0.9, hood: 0.9 };
  const converted = new Map();
  clone.traverse((o) => {
    if (!o.isMesh) return;
    const m = o.material;
    if (converted.has(m)) return (o.material = converted.get(m));
    let out;
    if (m.isMeshBasicMaterial) {
      const c = m.color.clone();
      const k = Math.max(c.r, c.g, c.b, 1);
      out = new THREE.MeshStandardMaterial({ name: m.name, color: c.clone().multiplyScalar(1 / k), emissive: c.clone().multiplyScalar(1 / k), emissiveIntensity: k });
    } else {
      out = new THREE.MeshStandardMaterial({
        name: m.name,
        color: m.color,
        map: m.map,
        vertexColors: m.vertexColors,
        side: m.side,
        roughness: ROUGH[m.name] ?? 0.9,
        metalness: m.name === 'copper' ? 0.6 : 0,
      });
    }
    converted.set(m, out);
    o.material = out;
  });
  clone.scale.setScalar(settings.exportScale);
  new GLTFExporter().parse(
    clone,
    (glb) => {
      const blob = new Blob([glb], { type: 'model/gltf-binary' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${character.name || 'chibi'}.glb`;
      a.click();
      URL.revokeObjectURL(a.href);
    },
    (err) => console.error(err),
    { binary: true }
  );
}

// loop -----------------------------------------------------------------------------
loadCharacter(settings.karakter);
setView(Number(params.get('view') ?? 15));
bokeh.enabled = !params.has('nodof');

const timer = new THREE.Timer();
timer.connect(document);
let time = Number(params.get('t') ?? 0);
function frame() {
  timer.update();
  const dt = Math.min(timer.getDelta(), 0.05);
  if (settings.animasi) time += dt;
  character.update(time, dt);
  for (const fn of room.userData.animators) fn(time);
  grain.uniforms.uTime.value = time;
  bokeh.uniforms.focus.value = camera.position.distanceTo(controls.target);
  controls.update();
  composer.render();
}
renderer.setAnimationLoop(frame);

window.addEventListener('resize', () => {
  const w = app.clientWidth;
  const h = app.clientHeight;
  camera.aspect = w / h;
  camera.setFocalLength(35);
  renderer.setSize(w, h);
  composer.setSize(w, h);
});
window.__viewer = { scene, camera, controls, character: () => character, setView, settings, exportGLB };
