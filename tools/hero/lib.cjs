/**
 * Utilidades compartidas para generar las capas pixel del hero (codixel).
 *  * Rejilla única de la escena: 320×128 celdas (se muestra a 6 px por celda en escritorio y 3 px en móvil).
 */
const path = require('path');
const fs = require('fs');
// el núcleo de codixel está escrito como CommonJS pero el proyecto es "type": "module": se evalúa aquí con su propio `module` y `require`
const mod = { exports: {} };
new Function('module', 'require', fs.readFileSync(path.resolve(__dirname, '../../.claude/skills/codixel/core/pixel.js'), 'utf8'))(mod, require);
const P = mod.exports;

const W = 320, H = 128;
// Paleta aprobada (16 colores). Los índices se usan por nombre.
const HEX = {
  sky1: '#05050c', sky2: '#0b0a1c', sky3: '#13102e', sky4: '#1e1844', haze: '#2b2550',
  mtnFar: '#241d4a', mtnMid: '#1a1538', mtnNear: '#110e27',
  moonShade: '#dce2e9', moon: '#f4f4f4',
  grass1: '#1b4f55', grass2: '#236660', dirt: '#241a1f', ember: '#4a2f1e',
  fire: '#ef7d57', fireHi: '#ffcd75',
  // solo la escena de Contacto (amanecer): violeta, rosa apagado y un naranja muy tenue
  dawn1: '#34265e', dawn2: '#58386e', dawn3: '#8a5160',
};
const C = Object.fromEntries(Object.entries(HEX).map(([k, h]) => { const n = parseInt(h.slice(1), 16); return [k, P.rgb(n >> 16, (n >> 8) & 255, n & 255)]; }));
const PALETTE = new Set(Object.values(C));

const rng = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
const outDir = path.resolve(__dirname, '../../src/assets/hero/layers');
const cOutDir = path.resolve(__dirname, '../../src/assets/contact/layers');
fs.mkdirSync(cOutDir, { recursive: true });
const prevDir = '/tmp/claude-1000/s/426374934609/scratchpad/hero';
/** comprueba que el buffer solo usa colores de la paleta (o transparente) */
const checkPalette = (b, name) => {
  const bad = new Set();
  for (const v of b.px) if (v >>> 24 && !PALETTE.has(v)) bad.add(v.toString(16));
  if (bad.size) throw new Error(`${name}: colores fuera de paleta ${[...bad].join(',')}`);
};
module.exports = { P, W, H, HEX, C, rng, outDir, cOutDir, prevDir, checkPalette };
