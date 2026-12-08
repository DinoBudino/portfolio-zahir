/** Contacto · capa 7 — luz cálida de la fogata: charco en el suelo (3 cuadros que respiran), luciérnagas (las del hero). */
const fs = require('fs');
const { P, W, H, C, outDir, cOutDir, prevDir } = require('./lib.cjs');
const { compose } = require('./contact-compose.cjs');
const FX = 270, GROUND = 121;
const hsh = (x, y) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

// ---------- charco de luz sobre el suelo: núcleo sólido de brasa con motas de fuego y borde de dispersión irregular ----------
const RX = 228, RW = 80, RY = GROUND, RH = H - GROUND;
function pool(k) {
  const b = new P.Buf(RW, RH);
  for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) {
    const ax = RX + x, dx = ax - FX;
    const reach = dx < 0 ? 34 : 30;                       // más largo hacia el personaje (a la izquierda), que es a quien alumbra
    const hw = (reach + 2.5 * y) * (0.92 + 0.08 * k), u = Math.abs(dx) / hw;
    const v = u < 1 ? 1.25 * k * (1 - u * u) * (1 - 0.55 * y / RH) : 0;
    if (v > 0.85) b.pset(x, y, hsh(ax * 3, y + GROUND) < 0.08 ? C.fire : C.ember);
    else if (v > 0.18 && hsh(ax, y + GROUND) < (v - 0.18) / 0.62) b.pset(x, y, C.ember);
  }
  return b;
}
const frames = [1, 0.86, 1.12].map(pool);
const sheet = new P.Buf(RW * 3, RH); frames.forEach((f, i) => sheet.sprite(f, i * RW, 0));
P.save(sheet, `${cOutDir}/camp-pool.png`);

// (el borde de luz de 1 px del personaje y el pingüino ya va horneado en gen-contact-crew.cjs)

// ---------- luciérnagas: las 2 posturas del hero, repartidas por la loma, los pinos, el sendero y la fogata (lejos del texto) ----------
const fireflies = [
  { x: 24, y: 104, dx: 9, dy: -4, t: 10 }, { x: 70, y: 112, dx: -8, dy: 5, t: 12 }, { x: 126, y: 100, dx: 8, dy: -5, t: 9 },
  { x: 176, y: 112, dx: -9, dy: -4, t: 11 }, { x: 238, y: 100, dx: 7, dy: 5, t: 13 }, { x: 292, y: 100, dx: -6, dy: -6, t: 10 }, { x: 306, y: 112, dx: -5, dy: -4, t: 8 },
];
const allowed = new Set(Object.values(C));
for (const [n, b] of Object.entries({ sheet })) for (const v of b.px) if (v >>> 24 && !allowed.has(v)) throw new Error('color fuera de paleta en ' + n);
fs.writeFileSync(`${cOutDir}/light.meta.json`, JSON.stringify({ pool: { x: RX, y: RY, w: RW, h: RH, frames: 3 }, fireflies }));

// ---------- preview ----------
const A = compose(6, { frame: 0, sparks: 2 }), B0 = compose(7, { light: true, frame: 0, sparks: 2 }), B1 = compose(7, { light: true, frame: 1 }), B2 = compose(7, { light: true, frame: 2 });
P.save(P.sheet([
  { buf: P.crop(B0, 150, 56, 170, 72), label: 'ESCENA COMPLETA HASTA LA CAPA 7 X6', scale: 6 },
  { buf: P.crop(A, 196, 84, 110, 44), label: 'ANTES (CAPA 6) X9', scale: 9 }, { buf: P.crop(B0, 196, 84, 110, 44), label: 'DESPUES: LUZ CUADRO 1 X9', scale: 9 },
  { buf: P.crop(B1, 196, 84, 110, 44), label: 'LUZ CUADRO 2 X9', scale: 9 }, { buf: P.crop(B2, 196, 84, 110, 44), label: 'LUZ CUADRO 3 X9', scale: 9 },
], { cols: 1, gap: 10 }), `${prevDir}/contacto7-luz.png`);
const sz = (f) => fs.statSync(`${cOutDir}/${f}`).size;
console.log('pool', sz('camp-pool.png'));
