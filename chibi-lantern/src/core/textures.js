// Hand-painted looking textures generated on <canvas> (no external image files).
import * as THREE from 'three';
import { createRng } from './rng.js';

function canvas(w, h = w) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function toTexture(c, { repeat = null, srgb = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
}

/** Scatter soft translucent dabs, mimics a painted brush layer. */
function dabs(ctx, w, h, rng, { count, colors, size, alpha }) {
  for (let i = 0; i < count; i++) {
    ctx.globalAlpha = rng.range(alpha[0], alpha[1]);
    ctx.fillStyle = rng.pick(colors);
    const x = rng.range(0, w);
    const y = rng.range(0, h);
    const rx = rng.range(size[0], size[1]);
    ctx.beginPath();
    ctx.ellipse(x, y, rx, rx * rng.range(0.3, 0.8), rng.range(0, Math.PI), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------------------
// Face texture: sphere UV (equirectangular). Blush + optional nose dot + soft
// skin variation. Eyes and mouth are real geometry strokes (see Face.js), but
// can also be painted here when `paintFeatures` is set.
// ---------------------------------------------------------------------------
export function faceTexture({ skin = '#F3E3CF', blush = '#F2A0A0', blushAlpha = 0.55, features = [], size = 1024 } = {}) {
  const [c, ctx] = canvas(size, size / 2);
  const W = c.width;
  const H = c.height;
  ctx.fillStyle = skin;
  ctx.fillRect(0, 0, W, H);
  const rng = createRng(11);
  dabs(ctx, W, H, rng, { count: 160, colors: ['#ffffff', '#f6d9c4', '#ead0b8'], size: [10, 40], alpha: [0.03, 0.08] });
  // (az, el) -> canvas coords, matching THREE.SphereGeometry's UV layout.
  const toXY = (az, el) => [((az + Math.PI / 2) / (Math.PI * 2)) * W, ((Math.PI / 2 - el) / Math.PI) * H];
  for (const f of features) {
    if (f.type === 'blush') {
      const [x, y] = toXY(f.az, f.el);
      const r = f.radius * W;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      const col = new THREE.Color(blush);
      const rgb = `${(col.r * 255) | 0},${(col.g * 255) | 0},${(col.b * 255) | 0}`;
      g.addColorStop(0, `rgba(${rgb},${blushAlpha})`);
      g.addColorStop(0.55, `rgba(${rgb},${blushAlpha * 0.5})`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = g;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1.25, 0.8);
      ctx.translate(-x, -y);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (f.type === 'dot') {
      const [x, y] = toXY(f.az, f.el);
      ctx.fillStyle = f.color ?? '#d79a86';
      ctx.globalAlpha = f.alpha ?? 0.7;
      ctx.beginPath();
      ctx.ellipse(x, y, f.radius * W, f.radius * W * 0.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  return toTexture(c);
}

// ---------------------------------------------------------------------------
// Leaf with dark painted border and midrib (used on ShapeGeometry UVs 0..1).
// ---------------------------------------------------------------------------
export function leafTexture({ color = '#D8CB5C', edge = '#5A4A1C', vein = '#8F8A3A', highlight = '#F3EBA0' } = {}) {
  const [c, ctx] = canvas(128, 256);
  const W = 128;
  const H = 256;
  const shape = () => {
    ctx.beginPath();
    ctx.moveTo(W / 2, H - 4);
    ctx.bezierCurveTo(W * 1.02, H * 0.72, W * 0.92, H * 0.2, W / 2, 4);
    ctx.bezierCurveTo(W * 0.08, H * 0.2, -W * 0.02, H * 0.72, W / 2, H - 4);
    ctx.closePath();
  };
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, W, H);
  shape();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.save();
  shape();
  ctx.clip();
  const g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.35, highlight + '88');
  g.addColorStop(0.5, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
  ctx.lineWidth = 9;
  ctx.strokeStyle = edge;
  shape();
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.strokeStyle = vein;
  ctx.beginPath();
  ctx.moveTo(W / 2, H - 6);
  ctx.quadraticCurveTo(W * 0.55, H * 0.5, W / 2, 20);
  ctx.stroke();
  return toTexture(c);
}

// ---------------------------------------------------------------------------
// Patch: brick-orange cloth with mottling, darker frayed edge and stitches.
// ---------------------------------------------------------------------------
export function patchTexture({ color = '#D8733C', dark = '#9A4526', stitch = '#F1DDB6', seed = 3 } = {}) {
  const [c, ctx] = canvas(512);
  const S = 512;
  const rng = createRng(seed);
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, S, S);
  dabs(ctx, S, S, rng, { count: 90, colors: [dark, '#e98a4c', '#c0552c'], size: [20, 90], alpha: [0.08, 0.25] });
  // grime blotch
  const g = ctx.createRadialGradient(S * 0.45, S * 0.6, 10, S * 0.45, S * 0.6, S * 0.35);
  g.addColorStop(0, 'rgba(120,40,30,0.45)');
  g.addColorStop(1, 'rgba(120,40,30,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  // darker edge band
  ctx.strokeStyle = dark;
  ctx.globalAlpha = 0.7;
  ctx.lineWidth = 26;
  ctx.strokeRect(0, 0, S, S);
  ctx.globalAlpha = 1;
  // weave lines
  ctx.globalAlpha = 0.08;
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2;
  for (let i = 0; i < S; i += 9) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, S);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(S, i);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // dashed stitches, slightly wobbly
  ctx.strokeStyle = stitch;
  ctx.lineCap = 'round';
  ctx.lineWidth = 9;
  const m = 44;
  const dash = (x0, y0, x1, y1) => {
    const n = 9;
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.15) / n;
      const t1 = (i + 0.65) / n;
      const j = rng.range(-5, 5);
      ctx.beginPath();
      ctx.moveTo(x0 + (x1 - x0) * t0 + j, y0 + (y1 - y0) * t0 + j);
      ctx.lineTo(x0 + (x1 - x0) * t1 - j, y0 + (y1 - y0) * t1 + j);
      ctx.stroke();
    }
  };
  dash(m, m, S - m, m);
  dash(S - m, m, S - m, S - m);
  dash(S - m, S - m, m, S - m);
  dash(m, S - m, m, m);
  return toTexture(c);
}

// ---------------------------------------------------------------------------
// Wooden planks (floor and wall).
// ---------------------------------------------------------------------------
export function plankTexture({
  base = '#6B4429',
  dark = '#3E2617',
  light = '#8A5C38',
  planks = 6,
  vertical = false,
  seed = 7,
  repeat = [4, 4],
} = {}) {
  const [c, ctx] = canvas(1024);
  const S = 1024;
  const rng = createRng(seed);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, S, S);
  const ph = S / planks;
  for (let p = 0; p < planks; p++) {
    const y0 = p * ph;
    ctx.fillStyle = rng.pick([base, light, '#5E3B24', '#74492B']);
    ctx.globalAlpha = 0.55;
    if (vertical) ctx.fillRect(y0, 0, ph, S);
    else ctx.fillRect(0, y0, S, ph);
    ctx.globalAlpha = 1;
    // grain
    for (let k = 0; k < 26; k++) {
      ctx.strokeStyle = rng.pick([dark, light, '#4b2f1c']);
      ctx.globalAlpha = rng.range(0.08, 0.22);
      ctx.lineWidth = rng.range(1, 4);
      const off = y0 + rng.range(4, ph - 4);
      ctx.beginPath();
      for (let x = 0; x <= S; x += 32) {
        const yy = off + Math.sin(x * 0.01 + k) * rng.range(1, 4);
        if (vertical) {
          if (x === 0) ctx.moveTo(yy, x);
          else ctx.lineTo(yy, x);
        } else if (x === 0) ctx.moveTo(x, yy);
        else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // seams and butt joints
    ctx.fillStyle = dark;
    if (vertical) ctx.fillRect(y0, 0, 5, S);
    else ctx.fillRect(0, y0, S, 5);
    const jx = rng.range(0.15, 0.85) * S;
    if (vertical) ctx.fillRect(y0, jx, ph, 4);
    else ctx.fillRect(jx, y0, 4, ph);
    // knots
    if (rng.next() < 0.6) {
      ctx.fillStyle = dark;
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      const kx = rng.range(0, S);
      const ky = y0 + ph / 2;
      if (vertical) ctx.ellipse(ky, kx, 6, 14, 0, 0, Math.PI * 2);
      else ctx.ellipse(kx, ky, 14, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  dabs(ctx, S, S, rng, { count: 120, colors: [dark, light], size: [20, 80], alpha: [0.03, 0.08] });
  return toTexture(c, { repeat });
}

// ---------------------------------------------------------------------------
// Night sky for the window.
// ---------------------------------------------------------------------------
export function nightSkyTexture() {
  const [c, ctx] = canvas(512, 512);
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#0B1230');
  g.addColorStop(0.6, '#1A2B5E');
  g.addColorStop(1, '#2C4380');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const rng = createRng(21);
  for (let i = 0; i < 140; i++) {
    ctx.globalAlpha = rng.range(0.2, 0.9);
    ctx.fillStyle = '#ffffff';
    const r = rng.range(0.5, 1.6);
    ctx.beginPath();
    ctx.arc(rng.range(0, 512), rng.range(0, 512), r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return toTexture(c);
}

/** Soft round sprite (stars, glow cards). */
export function glowSprite(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const [c, ctx] = canvas(64);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, inner);
  g.addColorStop(0.35, inner.replace(/[\d.]+\)$/, '0.5)'));
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return toTexture(c);
}
