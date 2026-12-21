// Material "hand-painted": toon ber-band lembut, bayangan cokelat hangat (bukan hitam),
// tepi bayangan bergerigi mengikuti noise sapuan kuas, rim light, highlight kuning, dan grain.
import * as THREE from 'three';

const MAX_POINT_LIGHTS = 4;

/** Uniform global yang dibagi oleh SEMUA PaintMaterial (satu set pencahayaan untuk seluruh scene). */
export const paintLights = {
  uKeyDir: { value: new THREE.Vector3(0.35, 0.8, 0.7).normalize() },
  uKeyColor: { value: new THREE.Color('#ffe6c8') },
  uAmbient: { value: new THREE.Color('#3a2a22') },
  uRimDir: { value: new THREE.Vector3(-0.3, 0.5, -1).normalize() },
  uRimColor: { value: new THREE.Color('#a9c4ff') },
  uHighlight: { value: new THREE.Color('#fff1a8') },
  uPLPos: { value: Array.from({ length: MAX_POINT_LIGHTS }, () => new THREE.Vector3(0, -100, 0)) },
  uPLColor: { value: Array.from({ length: MAX_POINT_LIGHTS }, () => new THREE.Color(0, 0, 0)) },
  uPLRange: { value: new Array(MAX_POINT_LIGHTS).fill(1) },
  uTime: { value: 0 },
};

const NOISE = /* glsl */ `
float h3(vec3 p){ p = fract(p*0.3183099+.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){
  vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*vnoise(p); p*=2.03; a*=.5; } return s; }
`;

const vert = /* glsl */ `
varying vec3 vWorldPos; varying vec3 vWorldNormal; varying vec3 vObjPos; varying vec2 vUv;
#include <common>
#include <logdepthbuf_pars_vertex>
void main(){
  vUv = uv;
  vObjPos = position;
  vec4 wp = modelMatrix * vec4(position,1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}`;

const frag = /* glsl */ `
#define MAX_PL ${MAX_POINT_LIGHTS}
uniform vec3 uColor; uniform vec3 uShade; uniform vec3 uInner; uniform vec3 uEmissive;
uniform float uEmissiveStrength; uniform float uRimStrength; uniform float uGrain; uniform float uStroke;
uniform float uHighlightStrength; uniform float uOpacity; uniform float uBrushScale; uniform float uSoft;
uniform sampler2D uMap; uniform float uUseMap; uniform float uMapIsAlpha;
uniform vec3 uKeyDir; uniform vec3 uKeyColor; uniform vec3 uAmbient; uniform vec3 uRimDir; uniform vec3 uRimColor; uniform vec3 uHighlight;
uniform vec3 uPLPos[MAX_PL]; uniform vec3 uPLColor[MAX_PL]; uniform float uPLRange[MAX_PL];
varying vec3 vWorldPos; varying vec3 vWorldNormal; varying vec3 vObjPos; varying vec2 vUv;
#include <common>
#include <logdepthbuf_pars_fragment>
${NOISE}
void main(){
  #include <logdepthbuf_fragment>
  vec3 n = normalize(vWorldNormal);
  float back = gl_FrontFacing ? 0.0 : 1.0;
  if (back > 0.5) n = -n;
  vec3 V = normalize(cameraPosition - vWorldPos);

  vec4 tex = vec4(1.0);
  if (uUseMap > 0.5) tex = texture2D(uMap, vUv);
  vec3 albedo = uColor;
  vec3 shade = uShade;
  if (uUseMap > 0.5 && uMapIsAlpha < 0.5) { albedo *= tex.rgb; shade *= tex.rgb; }
  float alpha = uOpacity * (uUseMap > 0.5 ? tex.a : 1.0);
  if (alpha < 0.02) discard;
  // sisi dalam kain lebih gelap
  albedo = mix(albedo, uInner, back); shade = mix(shade, uInner*0.7, back);

  // sapuan kuas: noise memanjang + grain halus (di ruang objek agar menempel di permukaan)
  vec3 bp = vObjPos * uBrushScale;
  float stroke = fbm(vec3(bp.x*1.0, bp.y*3.5, bp.z*1.0));
  float stroke2 = fbm(vec3(bp.x*4.0+3.1, bp.y*0.9, bp.z*4.0));
  float grain = vnoise(vObjPos * 160.0);

  // key light: half-lambert -> 3 band lembut, ambang digeser noise sapuan kuas
  float ndl = dot(n, uKeyDir)*0.5+0.5;
  float jag = (stroke-0.5)*0.22;
  float soft = uSoft;
  float l1 = smoothstep(0.5-soft, 0.5+soft, ndl + jag);
  float l2 = smoothstep(0.78-soft, 0.78+soft, ndl + jag*0.8);
  float light = l1*0.75 + l2*0.25;
  vec3 col = mix(shade, albedo, light) * mix(vec3(1.0), uKeyColor, 0.35*light);
  col += uAmbient * albedo * 0.35;

  // lampu titik (lentera): hangat, juga diberi band
  for (int i=0;i<MAX_PL;i++){
    vec3 Lv = uPLPos[i]-vWorldPos; float d = length(Lv); vec3 L = Lv/max(d,1e-4);
    float att = 1.0/(1.0+pow(d/uPLRange[i],2.0)*4.0);
    float lam = smoothstep(-0.05, 0.35, dot(n,L) + jag*0.5);
    col += uPLColor[i] * albedo * att * lam;
  }

  // rim light dari jendela (belakang) + fresnel umum tipis
  float fres = pow(1.0-max(dot(n,V),0.0), 3.0);
  float rimSide = smoothstep(-0.2, 0.6, dot(n, uRimDir));
  col += uRimColor * fres * rimSide * uRimStrength * (0.7+0.6*stroke2);

  // highlight: sapuan terang kekuningan pada area paling terang
  float hl = smoothstep(0.88, 0.97, ndl + (stroke2-0.5)*0.25) * smoothstep(0.5, 0.75, stroke2);
  col += uHighlight * albedo * hl * uHighlightStrength * 0.45;

  // modulasi tekstur kuas & grain
  col *= 1.0 + (stroke-0.5)*uStroke + (grain-0.5)*uGrain;
  col += uEmissive * uEmissiveStrength * (uUseMap > 0.5 && uMapIsAlpha > 0.5 ? tex.r : 1.0);

  gl_FragColor = vec4(max(col, 0.0), alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const BROWN = new THREE.Color('#4a2c1c');

/**
 * Buat PaintMaterial.
 * opts: color, shade (otomatis cokelat hangat bila kosong), inner, map, mapIsAlpha,
 * emissive, emissiveStrength, rim, grain, stroke, highlight, opacity, side, soft, brushScale
 */
export function paintMaterial(opts = {}) {
  const color = new THREE.Color(opts.color ?? '#cccccc');
  const shade = opts.shade ? new THREE.Color(opts.shade)
    : color.clone().multiplyScalar(0.48).lerp(BROWN, 0.35);
  const inner = opts.inner ? new THREE.Color(opts.inner) : shade.clone().multiplyScalar(0.75);
  const uniforms = {
    ...paintLights,
    uColor: { value: color },
    uShade: { value: shade },
    uInner: { value: inner },
    uEmissive: { value: new THREE.Color(opts.emissive ?? '#000000') },
    uEmissiveStrength: { value: opts.emissiveStrength ?? 0 },
    uRimStrength: { value: opts.rim ?? 0.45 },
    uGrain: { value: opts.grain ?? 0.08 },
    uStroke: { value: opts.stroke ?? 0.18 },
    uHighlightStrength: { value: opts.highlight ?? 0.5 },
    uOpacity: { value: opts.opacity ?? 1 },
    uBrushScale: { value: opts.brushScale ?? 9 },
    uSoft: { value: opts.soft ?? 0.05 },
    uMap: { value: opts.map ?? null },
    uUseMap: { value: opts.map ? 1 : 0 },
    uMapIsAlpha: { value: opts.mapIsAlpha ? 1 : 0 },
  };
  const m = new THREE.ShaderMaterial({
    uniforms, vertexShader: vert, fragmentShader: frag,
    side: opts.side ?? THREE.FrontSide,
    transparent: !!opts.transparent || (opts.opacity ?? 1) < 1,
    depthWrite: opts.depthWrite ?? true,
  });
  m.name = opts.name ?? 'paint';
  m.userData.paint = true;
  return m;
}

/** Material tanpa pencahayaan (langit, cahaya lentera, bintang). */
export function glowMaterial({ color = '#ffd27a', strength = 2.5, map = null, transparent = false, side = THREE.FrontSide } = {}) {
  const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(strength), map, transparent, side, toneMapped: true });
  return m;
}

export const MAX_PAINT_POINT_LIGHTS = MAX_POINT_LIGHTS;
