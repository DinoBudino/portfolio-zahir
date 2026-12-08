/**
 * Paso 3 — montañas: tres siluetas (lejana, media, cercana), cada una más oscura/saturada hacia el frente y más clara y desaturada hacia el horizonte.
 * Reglas de composición: la zona de la luna (x≥255, filas <46) queda libre; la izquierda (texto) tiene relieve bajo; el rico va del centro a la derecha.
 * El borde que mira a la luna (arriba/derecha) lleva 1 px del tono de la capa de atrás (perspectiva aérea).
 */
const fs = require('fs');
const { P, W, H, C, rng, outDir, prevDir, checkPalette } = require('./lib.cjs');
const { scene, skyLayers, load } = require('./compose.cjs');

const noise1 = (seed) => { const r = rng(seed), v = Array.from({ length: 512 }, () => r()); return (x) => { const i = Math.floor(x), f = x - i, a = v[((i % 512) + 512) % 512], b = v[(((i + 1) % 512) + 512) % 512]; const u = f * f * (3 - 2 * f); return a + (b - a) * u; }; };
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** devuelve las alturas (fila de la cima por columna) de una cordillera */
function ridge({ seed, base, amp, lam, minTop = () => 0, env = () => 1, maxStep = 2 }) {
  const n = lam.map((l, i) => [noise1(seed + i * 17), l, 1 / (i + 1.4)]);
  const norm = n.reduce((s, [, , w]) => s + w, 0);
  let h = Array.from({ length: W }, (_, x) => {
    const v = n.reduce((s, [f, l, w]) => s + (1 - Math.abs(2 * f(x / l) - 1)) * w, 0) / norm; // 0-1, ruido "ridged": cimas en pico, valles suaves
    return Math.round(base - amp * env(x) * (v - 0.4) * 2.0);
  });
  h = h.map((y, x) => Math.max(y, minTop(x)));
  for (let pass = 0; pass < 3; pass++) { // pendientes de como mucho maxStep filas por columna: diagonales limpias
    for (let x = 1; x < W; x++) h[x] = Math.min(h[x], h[x - 1] + maxStep);
    for (let x = W - 2; x >= 0; x--) h[x] = Math.min(h[x], h[x + 1] + maxStep);
  }
  for (let x = 1; x < W - 1; x++) { // sin picos ni valles de una sola columna
    if (h[x] < h[x - 1] && h[x] < h[x + 1] && Math.min(h[x - 1], h[x + 1]) - h[x] <= 1) h[x] = Math.min(h[x - 1], h[x + 1]);
    if (h[x] > h[x - 1] && h[x] > h[x + 1]) h[x] = Math.max(h[x - 1], h[x + 1]);
  }
  return h;
}
const left = (x) => (0.38 + 0.62 * smooth(90, 200, x)) * (1 - 0.5 * smooth(215, 285, x)); // relieve bajo y calmo detrás del texto, y que baja bajo la luna (sin cortes planos)
const clear = (top, x0 = 255) => (x) => (x >= x0 ? top : 0); // zona de la luna

const far = ridge({ seed: 7, base: 82, amp: 40, lam: [52, 24, 10], minTop: clear(52, 252), env: left, maxStep: 3 });
const mid = ridge({ seed: 23, base: 96, amp: 30, lam: [40, 19, 9], minTop: clear(66, 250), env: left, maxStep: 3 });
const near = ridge({ seed: 91, base: 108, amp: 20, lam: [32, 15, 7], minTop: clear(86, 250), env: (x) => (0.5 + 0.5 * smooth(70, 190, x)) * (1 - 0.4 * smooth(215, 285, x)), maxStep: 2 });

function layer(h, body, rim) {
  const b = new P.Buf(W, H);
  for (let x = 0; x < W; x++) for (let y = h[x]; y < H; y++) b.px[y * W + x] = body;
  const out = P.smoothEdge(b);
  // borde iluminado: 1 px en las cimas de las pendientes que miran a la derecha (hacia la luna) y en las cimas planas
  for (let x = 0; x < W; x++) {
    const y = h[x];
    const faces = x === W - 1 || h[x + 1] >= y; // desciende o es plano hacia la derecha
    if (faces && y < H && out.get(x, y) === body) out.pset(x, y, rim);
  }
  return out;
}
const L = { far: layer(far, C.mtnFar, C.haze), mid: layer(mid, C.mtnMid, C.mtnFar), near: layer(near, C.mtnNear, C.mtnMid) };
for (const [n, b] of Object.entries(L)) { checkPalette(b, n); P.save(b, `${outDir}/mountains-${n}.png`); }

// ---------- preview ----------
const cl = JSON.parse(fs.readFileSync(`${outDir}/clouds.meta.json`, 'utf8'));
const stack = [...skyLayers(0), [load('cloud-b'), cl.b.x, cl.b.y], [load('cloud-a'), cl.a.x, cl.a.y], [L.far], [L.mid], [L.near]];
const full = scene(stack);
// ventana del hero a 1440 px: las celdas 80–320, con el oscurecido de la izquierda (donde va el texto) y las guías de la cabaña
const win = P.crop(full, 80, 0, 240, H);
const shade = new P.Buf(240, H); shade.px.set(win.px);
for (let y = 0; y < H; y++) for (let x = 0; x < 240; x++) { const t = Math.min(1, Math.max(0, 1 - (x - 80) / 70)); const a = 0.92 * t; if (a > 0) { const p = shade.px[y * 240 + x]; const mixc = (c, d) => Math.round(c * (1 - a) + d * a); shade.px[y * 240 + x] = P.rgb(mixc(p & 255, 20), mixc((p >> 8) & 255, 18), mixc((p >> 16) & 255, 28)); } }
// recuadro de la cabaña (x 209–300, filas 62–120) y de la luna, solo como guía
const guide = new P.Buf(240, H); guide.px.set(shade.px);
const box = (b, x0, y0, x1, y1, c) => { for (let x = x0; x <= x1; x++) { b.pset(x, y0, c); b.pset(x, y1, c); } for (let y = y0; y <= y1; y++) { b.pset(x0, y, c); b.pset(x1, y, c); } };
box(guide, 209 - 80, 62, 300 - 80, 120, P.rgb(239, 125, 87));
const sheet = P.sheet([
  { buf: full, label: 'ESCENA X4', scale: 4 },
  { buf: guide, label: 'VENTANA DEL HERO A 1440 (X5) CON GUIA DE LA CABANA', scale: 5 },
  { buf: new P.Buf(1, 1), label: '' },
], { cols: 1, gap: 10 });
P.save(sheet, `${prevDir}/paso3-montanas.png`);
console.log('far min', Math.min(...far), 'mid min', Math.min(...mid), 'near min', Math.min(...near), P.edgeCheck(L.far).nubs.length, P.edgeCheck(L.mid).nubs.length, P.edgeCheck(L.near).nubs.length);
