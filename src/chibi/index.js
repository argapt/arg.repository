// Titik masuk library chibi: impor ini sekali, semua part bawaan otomatis terdaftar.
import './parts/body.js';
import './parts/hair.js';
import './parts/headwear.js';
import './parts/outfit.js';
import './parts/props.js';

export { createChibi, registerPart, listParts } from './character.js';
export { buildRig, DEFAULT_PROPORTIONS, DEFAULT_POSE } from './rig.js';
export { paintMaterial, paintLights, glowMaterial } from './paintMaterial.js';
export { buildBranch } from './parts/headwear.js';
export { buildLantern } from './parts/props.js';
export * as chibiUtils from './utils.js';
