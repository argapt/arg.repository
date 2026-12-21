// Painterly toon shader + inverted-hull outline.
//
// createToonMaterial() extends MeshToonMaterial so every three.js light, shadow
// and fog keeps working, but replaces the lighting model with:
//   - 3 shading bands whose borders are broken up by object-space noise
//     (looks like brush strokes instead of clean CG steps),
//   - shadows that shift hue toward purple-brown instead of going black,
//   - optional procedural "fabric weave", "dirt" and "brush streak" textures
//     computed in object space, so meshes need no UVs for them,
//   - a soft fresnel rim term driven by a global uniform.
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

// Uniforms shared by every painterly material (tweaked from the GUI).
export const paintGlobals = {
  uBandNoise: { value: 0.12 },
  uRimStrength: { value: 0.35 },
  uRimColor: { value: new THREE.Color('#ffcf8a') },
  uBrushStrength: { value: 1.0 },
};

const DEFAULT_SHADOW = new THREE.Color('#5C3F45');

const PARS_FRAGMENT = /* glsl */ `
varying vec3 vViewPosition;
varying vec3 vPaintPos;
uniform vec3 uShadowColor;
uniform float uShadowMix;
uniform float uBandNoise;
uniform float uNoiseScale;
uniform float uBands;
uniform float uSoft;

float pHash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float pNoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(pHash(i + vec3(0,0,0)), pHash(i + vec3(1,0,0)), f.x),
        mix(pHash(i + vec3(0,1,0)), pHash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(pHash(i + vec3(0,0,1)), pHash(i + vec3(1,0,1)), f.x),
        mix(pHash(i + vec3(0,1,1)), pHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float pFbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * pNoise(p); p *= 2.03; a *= 0.5; }
  return v;
}

struct ToonMaterial { vec3 diffuseColor; };

vec3 paintShadow(vec3 base) {
  return mix(base * 0.55, uShadowColor, uShadowMix);
}

float paintBand(float d) {
  float n = (pFbm(vPaintPos * uNoiseScale) - 0.5) * uBandNoise;
  d += n;
  if (uBands < 2.5) return smoothstep(0.49 - uSoft, 0.49 + uSoft, d);
  return smoothstep(0.43 - uSoft, 0.43 + uSoft, d) * 0.62 + smoothstep(0.74 - uSoft * 0.7, 0.74 + uSoft * 0.7, d) * 0.38;
}

void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
  float d = dot( geometryNormal, directLight.direction ) * 0.5 + 0.5;
  float b = paintBand( d );
  vec3 shade = mix( paintShadow( material.diffuseColor ), material.diffuseColor, b );
  reflectedLight.directDiffuse += shade * directLight.color * RECIPROCAL_PI;
}

void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
  vec3 sc = mix( material.diffuseColor, paintShadow( material.diffuseColor ), 0.45 );
  reflectedLight.indirectDiffuse += irradiance * sc * RECIPROCAL_PI;
}

#define RE_Direct RE_Direct_Toon
#define RE_IndirectDiffuse RE_IndirectDiffuse_Toon

uniform float uFabric;
uniform float uFabricScale;
uniform float uDirt;
uniform float uBrush;
uniform float uRim;
uniform float uRimStrength;
uniform vec3 uRimColor;
uniform float uBrushStrength;
`;

const COLOR_FRAGMENT = /* glsl */ `
#include <color_fragment>
{
  vec3 pp = vPaintPos;
  // Painted brush streaks: anisotropic noise, mostly vertical strokes.
  float streak = pNoise(vec3(pp.x * 3.0, pp.y * 11.0, pp.z * 3.0));
  diffuseColor.rgb *= 1.0 + (streak - 0.5) * uBrush * uBrushStrength;
  // Coarse fabric weave.
  if (uFabric > 0.0) {
    float k = uFabricScale;
    float w1 = abs(sin(pp.y * k));
    float w2 = abs(sin((pp.x + pp.z) * k * 0.92));
    float fiber = pNoise(pp * k * 0.6);
    diffuseColor.rgb *= 1.0 - uFabric * (0.07 * (w1 * w2) + 0.10 * (fiber - 0.5));
  }
  // Low frequency grime / colour variation.
  if (uDirt > 0.0) {
    float g = pFbm(pp * 0.9 + 3.1);
    diffuseColor.rgb *= mix(1.0, 0.72 + 0.4 * g, uDirt);
  }
}
`;

const EMISSIVE_FRAGMENT = /* glsl */ `
#include <emissivemap_fragment>
{
  float fres = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
  totalEmissiveRadiance += uRimColor * pow(fres, 3.5) * uRim * uRimStrength * diffuseColor.rgb;
}
`;

/**
 * @param {object} o
 * @param {THREE.ColorRepresentation} o.color   base (lit) colour
 * @param {THREE.ColorRepresentation} [o.shadow] colour the shadow drifts toward
 * @param {number} [o.shadowMix=0.5]  0 = darker base colour, 1 = exact shadow colour
 * @param {number} [o.fabric=0]       weave strength (0..1)
 * @param {number} [o.fabricScale=38] weave frequency
 * @param {number} [o.dirt=0]         low-frequency grime (0..1)
 * @param {number} [o.brush=0.08]     brush streak strength
 * @param {number} [o.noiseScale=2.2] scale of the band-breaking noise
 * @param {number} [o.bands=3]        2 or 3 shading bands
 * @param {number} [o.soft=0.03]      half width of the band transition (bigger = softer)
 * @param {number} [o.rim=1]          fresnel rim multiplier
 */
export function createToonMaterial(o = {}) {
  const mat = new THREE.MeshToonMaterial({
    color: o.color ?? '#ffffff',
    map: o.map ?? null,
    vertexColors: !!o.vertexColors,
    side: o.side ?? THREE.FrontSide,
    transparent: !!o.transparent,
    alphaTest: o.alphaTest ?? 0,
    emissive: o.emissive ?? '#000000',
    emissiveIntensity: o.emissiveIntensity ?? 1,
  });
  mat.name = o.name ?? 'paint';
  const uniforms = {
    uShadowColor: { value: new THREE.Color(o.shadow ?? DEFAULT_SHADOW) },
    uShadowMix: { value: o.shadowMix ?? 0.5 },
    uNoiseScale: { value: o.noiseScale ?? 2.2 },
    uBands: { value: o.bands ?? 3 },
    uSoft: { value: o.soft ?? 0.03 },
    uFabric: { value: o.fabric ?? 0 },
    uFabricScale: { value: o.fabricScale ?? 38 },
    uDirt: { value: o.dirt ?? 0 },
    uBrush: { value: o.brush ?? 0.08 },
    uRim: { value: o.rim ?? 1 },
  };
  mat.userData.paint = uniforms;
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms, paintGlobals);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vPaintPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPaintPos = transformed;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <lights_toon_pars_fragment>', PARS_FRAGMENT)
      .replace('#include <color_fragment>', COLOR_FRAGMENT)
      .replace('#include <emissivemap_fragment>', EMISSIVE_FRAGMENT);
  };
  mat.customProgramCacheKey = () => 'paint-toon-v1';
  return mat;
}

// ---------------------------------------------------------------------------
// Inverted hull outline
// ---------------------------------------------------------------------------
export const outlineSettings = {
  width: { value: 0.03 },
  color: new THREE.Color('#2E1F18'),
};

let outlineMaterial = null;
function getOutlineMaterial() {
  if (outlineMaterial) return outlineMaterial;
  outlineMaterial = new THREE.MeshBasicMaterial({ color: outlineSettings.color, side: THREE.BackSide });
  outlineMaterial.name = 'outline';
  outlineMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uOutlineWidth = outlineSettings.width;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uOutlineWidth;\nattribute float outlineScale;')
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\ntransformed += normalize(normal) * uOutlineWidth * outlineScale;'
      );
  };
  outlineMaterial.customProgramCacheKey = () => 'outline-hull-v1';
  return outlineMaterial;
}

const hullCache = new Map();
function hullGeometry(geometry, scale) {
  const key = geometry.uuid + ':' + scale.toFixed(3);
  const cached = hullCache.get(key);
  if (cached) return cached;
  const g = geometry.clone();
  for (const name of Object.keys(g.attributes)) if (name !== 'position') g.deleteAttribute(name);
  const merged = mergeVertices(g, 1e-4);
  merged.computeVertexNormals();
  const n = merged.attributes.position.count;
  merged.setAttribute('outlineScale', new THREE.Float32BufferAttribute(new Float32Array(n).fill(1 / scale), 1));
  hullCache.set(key, merged);
  return merged;
}

/**
 * Adds an inverted hull to every mesh under `root` (skips meshes with
 * userData.outline === false, instanced meshes, points and lines).
 * The hull width is expressed in world units and compensates object scale.
 */
export function addOutlines(root) {
  const targets = [];
  root.updateMatrixWorld(true);
  root.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.userData.isOutline || o.userData.outline === false) return;
    targets.push(o);
  });
  const s = new THREE.Vector3();
  for (const mesh of targets) {
    mesh.matrixWorld.decompose(new THREE.Vector3(), new THREE.Quaternion(), s);
    const scale = Math.max(1e-4, (Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.z)) / 3);
    const hull = new THREE.Mesh(hullGeometry(mesh.geometry, scale), getOutlineMaterial());
    hull.name = mesh.name + '_outline';
    hull.userData.isOutline = true;
    hull.castShadow = false;
    hull.receiveShadow = false;
    hull.raycast = () => {};
    mesh.add(hull);
  }
}

export function setOutlinesVisible(root, visible) {
  root.traverse((o) => {
    if (o.userData.isOutline) o.visible = visible;
  });
}
