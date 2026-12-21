// Tekstur yang "dilukis" di canvas: wajah, tambalan, kaca lentera, langit malam.
import * as THREE from 'three';
import { makeRng } from './utils.js';

function canvasTex(w, h, draw, { srgb = true } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Garis kuas sedikit goyah (supaya tidak terlalu "vektor"). */
function brushLine(ctx, pts, width, color, rng) {
  ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let pass = 0; pass < 2; pass++) {
    ctx.lineWidth = width * (pass ? 0.55 : 1);
    ctx.globalAlpha = pass ? 0.5 : 0.95;
    ctx.beginPath();
    pts.forEach(([x, y], i) => {
      const jx = (rng() - 0.5) * width * 0.15, jy = (rng() - 0.5) * width * 0.15;
      i ? ctx.lineTo(x + jx, y + jy) : ctx.moveTo(x + jx, y + jy);
    });
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

const arc = (cx, cy, rx, ry, a0, a1, n = 16) =>
  Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * (i / n); return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });

/**
 * Tekstur wajah (transparan) untuk ditempel di depan kepala.
 * face: { eyes: 'closed'|'open'|'wink', mouth: 'smile'|'small'|'open'|'flat', blush, lineColor, eyeColor, eyeSpacing, eyeY, mouthY, lashes }
 */
export function faceTexture(face = {}) {
  const f = {
    eyes: 'closed', mouth: 'smile', blush: '#f08a8a', blushStrength: 0.55,
    lineColor: '#3b2216', eyeColor: '#2a1a14', eyeSpacing: 0.15, eyeY: 0.47, mouthY: 0.62, eyeSize: 1, lashes: true,
    ...face,
  };
  const rng = makeRng(7);
  return canvasTex(1024, 1024, (ctx, W, H) => {
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, ey = H * f.eyeY, dx = W * f.eyeSpacing, s = f.eyeSize;
    // blush: lingkaran lembut + beberapa garis tipis
    if (f.blush) {
      for (const side of [-1, 1]) {
        const bx = cx + side * dx * 1.18, by = ey + H * 0.075;
        const g = ctx.createRadialGradient(bx, by, 2, bx, by, W * 0.075);
        g.addColorStop(0, f.blush); g.addColorStop(1, 'rgba(240,138,138,0)');
        ctx.globalAlpha = f.blushStrength; ctx.fillStyle = g;
        ctx.beginPath(); ctx.ellipse(bx, by, W * 0.08, W * 0.06, 0, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    for (const side of [-1, 1]) {
      const x = cx + side * dx;
      const kind = f.eyes === 'wink' ? (side < 0 ? 'open' : 'closed') : f.eyes;
      if (kind === 'closed') {
        // lengkung senyum (U) + bulu mata kecil di ujung luar
        brushLine(ctx, arc(x, ey - H * 0.012 * s, W * 0.055 * s, H * 0.03 * s, Math.PI * 0.08, Math.PI * 0.92), 9 * s, f.lineColor, rng);
        if (f.lashes) {
          const ox = x + side * W * 0.052 * s, oy = ey;
          brushLine(ctx, [[ox, oy], [ox + side * W * 0.022 * s, oy - H * 0.012 * s]], 6 * s, f.lineColor, rng);
        }
      } else {
        // mata terbuka: oval gelap + kilau
        ctx.fillStyle = f.eyeColor;
        ctx.beginPath(); ctx.ellipse(x, ey, W * 0.03 * s, H * 0.045 * s, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.beginPath(); ctx.ellipse(x - W * 0.01 * s, ey - H * 0.018 * s, W * 0.011 * s, H * 0.014 * s, 0, 0, Math.PI * 2); ctx.fill();
        if (f.lashes) brushLine(ctx, arc(x, ey + H * 0.005, W * 0.042 * s, H * 0.055 * s, Math.PI * 1.15, Math.PI * 1.85), 6 * s, f.lineColor, rng);
      }
    }
    const my = H * f.mouthY;
    if (f.mouth === 'smile') brushLine(ctx, arc(cx, my - H * 0.02, W * 0.035, H * 0.025, Math.PI * 0.12, Math.PI * 0.88), 8, f.lineColor, rng);
    else if (f.mouth === 'small') brushLine(ctx, arc(cx, my - H * 0.012, W * 0.018, H * 0.012, Math.PI * 0.15, Math.PI * 0.85), 7, f.lineColor, rng);
    else if (f.mouth === 'flat') brushLine(ctx, [[cx - W * 0.02, my], [cx + W * 0.02, my]], 7, f.lineColor, rng);
    else if (f.mouth === 'open') {
      ctx.fillStyle = '#7a2e2a';
      ctx.beginPath(); ctx.ellipse(cx, my, W * 0.03, H * 0.025, 0, 0, Math.PI); ctx.fill();
      brushLine(ctx, [[cx - W * 0.032, my], [cx + W * 0.032, my]], 6, f.lineColor, rng);
    }
  });
}

/** Tambalan kain dengan jahitan gelap di tepi dan noda gelap tipis. */
export function patchTexture({ color = '#d4652f', stitch = '#3a2316', seed = 3 } = {}) {
  const rng = makeRng(seed);
  return canvasTex(256, 256, (ctx, W, H) => {
    ctx.fillStyle = color; ctx.fillRect(0, 0, W, H);
    // variasi warna sapuan
    for (let i = 0; i < 60; i++) {
      ctx.globalAlpha = 0.08 + rng() * 0.08;
      ctx.fillStyle = rng() > 0.5 ? '#8a3a1c' : '#f0904a';
      ctx.fillRect(rng() * W, rng() * H, 20 + rng() * 60, 4 + rng() * 6);
    }
    ctx.globalAlpha = 0.25; ctx.fillStyle = '#7a2a14';
    ctx.beginPath(); ctx.ellipse(W * 0.6, H * 0.62, W * 0.16, H * 0.12, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    // jahitan
    ctx.strokeStyle = stitch; ctx.lineWidth = 6; ctx.lineCap = 'round';
    const m = 16, step = 26;
    const edge = (x0, y0, x1, y1) => {
      const len = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(len / step);
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
        const nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
        ctx.beginPath(); ctx.moveTo(x - nx * 10, y - ny * 10); ctx.lineTo(x + nx * 10 + (rng() - 0.5) * 4, y + ny * 10); ctx.stroke();
      }
    };
    edge(m, m, W - m, m); edge(W - m, m, W - m, H - m); edge(W - m, H - m, m, H - m); edge(m, H - m, m, m);
    ctx.strokeStyle = 'rgba(58,35,22,0.9)'; ctx.lineWidth = 5; ctx.strokeRect(3, 3, W - 6, H - 6);
  });
}

/** Panel kaca lentera: cahaya kuning hangat dengan kisi X gelap. Dipakai sebagai alpha/emissive mask. */
export function lanternGlassTexture({ frame = '#3a2416' } = {}) {
  return canvasTex(256, 256, (ctx, W, H) => {
    const g = ctx.createRadialGradient(W / 2, H * 0.55, 10, W / 2, H / 2, W * 0.7);
    g.addColorStop(0, '#fff6c8'); g.addColorStop(0.6, '#ffd36a'); g.addColorStop(1, '#e89a3a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = frame; ctx.lineWidth = 22; ctx.lineCap = 'square';
    ctx.beginPath(); ctx.moveTo(10, 10); ctx.lineTo(W - 10, H - 10); ctx.moveTo(W - 10, 10); ctx.lineTo(10, H - 10); ctx.stroke();
    ctx.lineWidth = 26; ctx.strokeRect(0, 0, W, H);
  });
}

/** Langit malam biru tua dengan bintang kecil. */
export function nightSkyTexture({ seed = 11, stars = 180 } = {}) {
  const rng = makeRng(seed);
  return canvasTex(1024, 768, (ctx, W, H) => {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0b1636'); g.addColorStop(0.6, '#1b2d5c'); g.addColorStop(1, '#34497a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { // awan/kabut lembut
      ctx.globalAlpha = 0.04; ctx.fillStyle = '#8fa6dc';
      ctx.beginPath(); ctx.ellipse(rng() * W, H * (0.4 + rng() * 0.6), 80 + rng() * 160, 20 + rng() * 40, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < stars; i++) {
      const r = rng() < 0.08 ? 2.4 : 0.6 + rng() * 1.2;
      ctx.fillStyle = `rgba(255,${230 + rng() * 25},${190 + rng() * 60},${0.5 + rng() * 0.5})`;
      ctx.beginPath(); ctx.arc(rng() * W, rng() * H * 0.85, r, 0, Math.PI * 2); ctx.fill();
    }
  });
}

/** Tekstur gradasi radial untuk bayangan kontak di lantai. */
export function blobShadowTexture() {
  return canvasTex(128, 128, (ctx, W, H) => {
    const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W / 2);
    g.addColorStop(0, 'rgba(30,15,8,0.55)'); g.addColorStop(1, 'rgba(30,15,8,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }, { srgb: false });
}
