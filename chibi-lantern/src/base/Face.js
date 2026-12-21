// Face features. Strokes (eyes, mouth) are thin tapered tubes laid on the head
// surface (extruded ~0.02 like an ink line); blush and nose are painted into
// the 1024 face texture. Swap styles via base params: face.eyes / face.mouth.
import * as THREE from 'three';
import { sweep } from '../core/geometry.js';
import { faceTexture } from '../core/textures.js';

function stroke(base, pts, width, mat, offset = 0.02) {
  const points = pts.map(([az, el]) => base.headPoint(az, el, offset));
  const geo = sweep(points, {
    segments: 20,
    radial: 6,
    width: (t) => width * (0.35 + 0.65 * Math.pow(Math.sin(Math.PI * t), 0.5)),
    thickness: (t) => width * 0.45 * (0.35 + 0.65 * Math.pow(Math.sin(Math.PI * t), 0.5)),
    up: (t) => {
      const i = Math.min(pts.length - 1, Math.round(t * (pts.length - 1)));
      return base.headNormal(pts[i][0], pts[i][1]);
    },
    capStart: true,
  });
  const m = new THREE.Mesh(geo, mat);
  m.userData.outline = false;
  m.name = 'stroke';
  return m;
}

function blob(base, az, el, size, mat, offset = 0.0) {
  const g = new THREE.SphereGeometry(1, 20, 14);
  g.scale(size[0], size[1], size[2]);
  const m = new THREE.Mesh(g, mat);
  m.position.copy(base.headPoint(az, el, offset));
  const n = base.headNormal(az, el);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
  m.userData.outline = false;
  return m;
}

export function buildFace(base) {
  const f = base.params.face;
  const group = new THREE.Group();
  group.name = 'face';
  const ink = new THREE.MeshBasicMaterial({ color: f.lineColor });
  ink.name = 'ink';
  const white = new THREE.MeshBasicMaterial({ color: '#ffffff' });

  const ex = f.eyeSpacing;
  const ey = f.eyeHeight;
  for (const s of [1, -1]) {
    const c = s * ex;
    if (f.eyes === 'closed') {
      // gentle "U" arc, ends curl upward + small lash flick on the outer end
      group.add(
        stroke(
          base,
          [
            [c - 0.15, ey + 0.035],
            [c - 0.08, ey - 0.02],
            [c, ey - 0.035],
            [c + 0.08, ey - 0.02],
            [c + 0.15, ey + 0.035],
          ],
          0.05,
          ink
        )
      );
      const outer = c + s * 0.15;
      group.add(
        stroke(
          base,
          [
            [outer - s * 0.01, ey + 0.03],
            [outer + s * 0.035, ey + 0.07],
            [outer + s * 0.06, ey + 0.085],
          ],
          0.03,
          ink
        )
      );
    } else if (f.eyes === 'sleepy') {
      group.add(stroke(base, [[c - 0.14, ey], [c, ey - 0.01], [c + 0.14, ey]], 0.045, ink));
      group.add(stroke(base, [[c - 0.12, ey - 0.05], [c, ey - 0.07], [c + 0.12, ey - 0.05]], 0.025, ink));
    } else if (f.eyes === 'open') {
      group.add(blob(base, c, ey, [0.13, 0.19, 0.05], ink, 0.0));
      group.add(blob(base, c + 0.03, ey + 0.05, [0.045, 0.05, 0.03], white, 0.04));
    }
  }

  const my = f.mouthHeight;
  if (f.mouth === 'smile') group.add(stroke(base, [[-0.08, my + 0.02], [0, my - 0.015], [0.08, my + 0.02]], 0.035, ink));
  else if (f.mouth === 'flat') group.add(stroke(base, [[-0.06, my], [0.06, my]], 0.03, ink));
  else if (f.mouth === 'cat')
    group.add(stroke(base, [[-0.1, my + 0.02], [-0.05, my - 0.02], [0, my + 0.01], [0.05, my - 0.02], [0.1, my + 0.02]], 0.03, ink));
  else if (f.mouth === 'open') {
    const m = blob(base, 0, my, [0.08, 0.06, 0.03], new THREE.MeshBasicMaterial({ color: '#7a3434' }), 0.0);
    group.add(m);
  }

  const features = [];
  if (f.blush) {
    features.push({ type: 'blush', az: ex + 0.22, el: ey - 0.2, radius: 0.045 });
    features.push({ type: 'blush', az: -ex - 0.22, el: ey - 0.2, radius: 0.045 });
  }
  if (f.nose) features.push({ type: 'dot', az: 0, el: (ey + my) / 2, radius: 0.004 });
  const texture = faceTexture({ skin: base.params.skin, blush: f.blushColor, features });
  return { group, texture };
}
