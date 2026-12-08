/** Contacto · capa 1 — cielo: de noche (arriba) a un amanecer suave en el horizonte. Misma rejilla 320×128 que el hero.
 *  7 bandas con dithering solo en las uniones, pocas estrellas que se apagan hacia el horizonte y la luna baja. */
const fs = require('fs');
const { P, W, H, C, rng, cOutDir, outDir, prevDir, checkPalette } = require('./lib.cjs');

const bands = [C.sky1, C.sky2, C.sky3, C.sky4, C.dawn1, C.dawn2, C.dawn3];
const edges = [12, 26, 38, 48, 58, 68]; // filas donde se unen dos bandas (las montañas lejanas tapan el resto)
const fOf = (y) => {
  const pts = [[0, 0], ...edges.map((e, i) => [e, i + 0.5]), [H, bands.length - 1]];
  for (let i = 1; i < pts.length; i++) if (y <= pts[i][0]) { const [y0, f0] = pts[i - 1], [y1, f1] = pts[i]; return f0 + ((y - y0) / (y1 - y0)) * (f1 - f0); }
  return bands.length - 1;
};
const MOON = { x: 268, y: 47, r: 7 }; // en el hero está en (290, 28): aquí más baja y más al centro, cerca del horizonte
const sky = new P.Buf(W, H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const k = P.band(fOf(y) / (bands.length - 1), bands.length, x, y, 0.2);
  sky.px[y * W + x] = bands[k];
}

// estrellas: ~22 (el hero tiene 49), solo arriba y cada vez más raras hacia el horizonte
const r = rng(417);
const stars = [];
const free = (x, y, gap) => Math.hypot(x - MOON.x, y - MOON.y) > MOON.r + 9 && stars.every((q) => Math.hypot(q.x - x, q.y - y) >= gap);
const place = (n, s, gap, ymax, xmin = 0) => {
  let t = 0;
  while (n > 0 && t++ < 5000) {
    const x = 3 + Math.floor(r() * (W - 6)), y = 3 + Math.floor(r() * (ymax - 3));
    if (x < xmin || r() > 1 - y / ymax || !free(x, y, gap)) continue; // probabilidad 1 → 0 al bajar
    stars.push({ x, y, s }); n--;
  }
};
place(1, 3, 40, 34, 200); place(4, 2, 20, 40, 150); place(17, 1, 8, 50);
const starsL = new P.Buf(W, H);
stars.forEach((q) => {
  const c = q.s >= 2 ? C.moon : q.y > 30 ? C.haze : C.moonShade;
  starsL.pset(q.x, q.y, c);
  if (q.s === 2) { starsL.pset(q.x + 1, q.y, c); starsL.pset(q.x, q.y + 1, c); starsL.pset(q.x + 1, q.y + 1, c); }
  if (q.s === 3) [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => starsL.pset(q.x + dx, q.y + dy, c));
});

const moon = P.load(`${outDir}/moon.png`); // la misma luna del hero
for (const [n, b] of Object.entries({ 'sky-bands': sky, stars: starsL })) { checkPalette(b, n); P.save(b, `${cOutDir}/${n}.png`); }
fs.writeFileSync(`${cOutDir}/sky.meta.json`, JSON.stringify({ grid: [W, H], moon: { x: MOON.x - 8, y: MOON.y - 8, w: 16, h: 16 }, stars: stars.length }, null, 1));

// preview ×4: cielo de Contacto arriba, cielo del hero debajo para comparar
const scene = (skyB, starsB, mx, my) => { const s = new P.Buf(W, H); s.sprite(skyB, 0, 0); s.sprite(starsB, 0, 0); s.sprite(moon, mx - 8, my - 8); return s; };
const mtn = (b) => { for (const n of ['far', 'mid', 'near']) b.sprite(P.load(`${outDir}/mountains-${n}.png`), 0, 0); return b; };
const hero = scene(P.load(`${outDir}/sky-bands.png`), P.load(`${outDir}/stars.png`), 290, 28);
const cont = scene(sky, starsL, MOON.x, MOON.y);
P.save(P.sheet([{ buf: cont, label: 'CONTACTO: CIELO X4 (SOLO)', scale: 4 }, { buf: mtn(scene(sky, starsL, MOON.x, MOON.y)), label: 'CONTACTO: CIELO + LAS 3 MONTANAS DEL HERO X4', scale: 4 }, { buf: hero, label: 'HERO (REFERENCIA) X4', scale: 4 }], { cols: 1, gap: 10 }), `${prevDir}/contacto1-cielo.png`);
console.log('estrellas', stars.length, 'colores', P.colorCount(cont).length);
