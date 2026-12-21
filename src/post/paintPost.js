// Post-process "lukisan": garis tepi cokelat tipis (deteksi tepi depth+normal),
// depth of field untuk latar buram, vignette hangat & grain kertas.
import * as THREE from 'three';

export const PaintPostShader = {
  uniforms: {
    tDiffuse: { value: null }, tNormal: { value: null }, tDepth: { value: null },
    resolution: { value: new THREE.Vector2(1, 1) },
    cameraNear: { value: 0.1 }, cameraFar: { value: 50 },
    outlineColor: { value: new THREE.Color('#2e1a10') },
    outlineStrength: { value: 0.85 }, thickness: { value: 1.0 },
    focusDist: { value: 3.2 }, focusRange: { value: 0.9 }, maxBlur: { value: 7.0 }, dof: { value: 1 },
    vignette: { value: 0.35 }, grain: { value: 0.035 }, time: { value: 0 },
  },
  vertexShader: /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader: /* glsl */`
    #include <packing>
    uniform sampler2D tDiffuse, tNormal, tDepth; uniform vec2 resolution;
    uniform float cameraNear, cameraFar, outlineStrength, thickness, focusDist, focusRange, maxBlur, dof, vignette, grain, time;
    uniform vec3 outlineColor;
    varying vec2 vUv;
    float linD(vec2 uv){ return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, cameraNear, cameraFar); }
    vec3 nrm(vec2 uv){ return texture2D(tNormal, uv).xyz*2.0-1.0; }
    float coc(float d){ return clamp((abs(d-focusDist)-focusRange*0.5)/(focusRange*1.5), 0.0, 1.0); }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
    void main(){
      vec2 px = 1.0/resolution;
      float d0 = linD(vUv); vec3 n0 = nrm(vUv);
      float c0 = coc(d0) * dof;
      // --- depth of field (gather berbobot agar objek tajam di depan tidak "bocor") ---
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      if (c0 > 0.01) {
        vec3 acc = col; float wsum = 1.0;
        float R = c0*maxBlur;
        for (int i=0;i<24;i++){
          float fi = float(i);
          float r = sqrt((fi+0.5)/24.0)*R; float a = fi*2.39996;
          vec2 uv = vUv + vec2(cos(a),sin(a))*r*px;
          float ds = linD(uv);
          float w = ds < d0 - 0.05 ? coc(ds) : 1.0;  // sampel di depan & tajam: diabaikan
          acc += texture2D(tDiffuse, uv).rgb*w; wsum += w;
        }
        col = acc/wsum;
      }
      // --- garis tepi ---
      float e = 0.0;
      vec2 o[4]; o[0]=vec2(1,0); o[1]=vec2(-1,0); o[2]=vec2(0,1); o[3]=vec2(0,-1);
      float de = 0.0, ne = 0.0;
      for (int i=0;i<4;i++){
        vec2 uv = vUv + o[i]*px*thickness;
        float d = linD(uv);
        de = max(de, (d - d0)/d0);           // hanya sisi yang lebih dekat yang digaris (garis di dalam siluet)
        ne = max(ne, 1.0 - dot(n0, nrm(uv)));
      }
      e = max(smoothstep(0.03, 0.08, de), smoothstep(0.35, 0.7, ne)*0.8);
      float far = smoothstep(focusDist+1.5, focusDist+5.0, d0);
      e *= outlineStrength * (1.0 - c0*0.85) * (1.0 - far*0.6);
      if (d0 > cameraFar*0.95) e = 0.0;
      col = mix(col, outlineColor*(0.6+0.4*col), e);
      // --- vignette hangat + grain ---
      vec2 q = vUv-0.5; float v = smoothstep(0.85, 0.2, length(q*vec2(1.0, 1.15)));
      col *= mix(vec3(0.55,0.42,0.38), vec3(1.0), mix(1.0, v, vignette*2.0));
      col += (hash(vUv*resolution + fract(time)*7.0)-0.5)*grain;
      gl_FragColor = vec4(col, 1.0);
    }`,
};
