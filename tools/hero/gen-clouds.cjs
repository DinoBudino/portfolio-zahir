/** Paso 2 — nubes: dos sprites finos (sin animar todavía) que cruzan por delante de la luna. */
const { P, W, H, C, rng, outDir, prevDir, checkPalette } = require('./lib.cjs');
const { scene, skyLayers } = require('./compose.cjs');

/**
 * Nube fina: una capa larga con la base casi plana y lóbulos arriba, más una tira más delgada por debajo (con una fila de aire).
 * layers = [{ x0, len, bottom, base, lumps:[[pos 0-1, alto, ancho]] }]; la altura de cada columna sale de base + lóbulos, afinada en los extremos.
 */
function cloud(len, rows, layers) {
  const m = new Uint8Array(len * rows);
  layers.forEach(({ x0, n, bottom, base, lumps, drop = [] }) => {
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1), taper = 1 - Math.pow(Math.abs(2 * u - 1), 5);
      const h = Math.max(i < 2 || i > n - 3 ? 1 : 2, Math.round(taper * (base + lumps.reduce((acc, [c, a, w]) => acc + a * Math.exp(-(((u - c) / w) ** 2)), 0))));
      const b0 = bottom + (drop.some(([a, z]) => u >= a && u <= z) ? 1 : 0); // la base baja una fila en tramos
      for (let k = 0; k < h; k++) { const y = b0 - k; if (y >= 0) m[y * len + x0 + i] = 1; }
    }
  });
  const clean = m; // son finas a propósito: la silueta se construye ya limpia (smoothMask borraría las tiras)
  const out = new P.Buf(len, rows);
  const g = (x, y) => x >= 0 && y >= 0 && x < len && y < rows && clean[y * len + x];
  for (let y = 0; y < rows; y++) for (let x = 0; x < len; x++) {
    if (!g(x, y)) continue;
    let c = C.mtnFar; // cuerpo
    if (!g(x, y + 1)) c = C.mtnMid; // base en sombra
    if (!g(x, y - 1) || (!g(x + 1, y) && !g(x + 1, y - 1))) c = C.haze; // borde que mira a la luna (arriba y derecha)
    out.px[y * len + x] = c;
  }
  return out;
}
const cloudA = cloud(50, 11, [
  { x0: 2, n: 44, bottom: 7, base: 1.8, lumps: [[0.22, 1.0, 0.1], [0.42, 2.0, 0.09], [0.62, 3.0, 0.1], [0.82, 1.4, 0.08]], drop: [[0.3, 0.46], [0.72, 0.86]] },
  { x0: 16, n: 24, bottom: 10, base: 2.4, lumps: [], drop: [] },
]);
const cloudB = cloud(40, 9, [
  { x0: 2, n: 34, bottom: 5, base: 1.8, lumps: [[0.3, 1.7, 0.1], [0.64, 2.2, 0.1]], drop: [[0.5, 0.72]] },
  { x0: 12, n: 16, bottom: 8, base: 2.4, lumps: [], drop: [] },
]);

const MOON = { x: 290, y: 28 };
const place = { a: [272, 28], b: [279, 15] }; // A cruza el tercio bajo de la luna; B apenas roza su borde superior
const trimmed = {};
for (const [n, b] of [['cloud-a', cloudA], ['cloud-b', cloudB]]) { checkPalette(b, n); trimmed[n] = P.trim(b, 0); P.save(trimmed[n], `${outDir}/${n}.png`); }
// w y h son los del PNG recortado: así la portada no lo estira (los composites horneados ya lo colocan recortado en x, y)
require('fs').writeFileSync(`${outDir}/clouds.meta.json`, JSON.stringify({ a: { x: place.a[0], y: place.a[1], w: trimmed['cloud-a'].w, h: trimmed['cloud-a'].h }, b: { x: place.b[0], y: place.b[1], w: trimmed['cloud-b'].w, h: trimmed['cloud-b'].h } }));

const full = scene([...skyLayers(0), [cloudB, ...place.b], [cloudA, ...place.a]]);
const sheet = P.sheet([
  { buf: full, label: 'ESCENA X4 CON NUBES', scale: 4 },
  { buf: P.crop(full, 236, 8, 84, 44), label: 'LUNA + NUBES X12', scale: 12 },
  { buf: cloudA, label: 'NUBE A X10', scale: 10 }, { buf: cloudB, label: 'NUBE B X10', scale: 10 },
], { cols: 1, gap: 10 });
P.save(sheet, `${prevDir}/paso2-nubes.png`);
console.log('A', cloudA.w, cloudA.h, 'B', cloudB.w, cloudB.h, 'edgeA', JSON.stringify(P.edgeCheck(cloudA)), 'colores', P.colorCount(cloudA).length);
