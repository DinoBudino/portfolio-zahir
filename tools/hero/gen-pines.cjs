/**
 * Paso 4 — pinos: dos tamaños (16×32 y 24×48) en silueta, por pisos con muescas, tronco visible y un borde de luz de 1 px a la derecha.
 * Van a los lados de la cabaña (x 209–300, suelo en la fila 120) y asomando por detrás del techo. La izquierda (texto) queda casi sin pinos.
 */
const fs = require('fs');
const { P, W, H, C, rng, outDir, prevDir, checkPalette } = require('./lib.cjs');
const { scene, skyLayers, load } = require('./compose.cjs');

function pine(w, h, tiers, seed, body, rim) {
  const r = rng(seed);
  const trunkH = Math.round(h * 0.12), trunkW = w >= 24 ? 4 : 2, fol = h - trunkH;
  const m = new Uint8Array(w * h);
  const set = (x, y) => { if (x >= 0 && x < w && y >= 0 && y < h) m[y * w + x] = 1; };
  const rows = fol / tiers;
  let prevBot = 0.5;
  for (let k = 0; k < tiers; k++) {
    const y0 = Math.round(k * rows - (k ? 2 : 0)), y1 = Math.round((k + 1) * rows) - 1; // cada piso se mete 2 filas bajo el anterior
    const bot = ((k + 1) / tiers) * (w / 2) + 0.2, top = Math.max(0.5, prevBot - (w >= 24 ? 3.6 : 2.7)); // muesca marcada entre pisos
    const jl = k ? Math.round(r() * 2 - 0.5) : 0, jr = k ? Math.round(r() * 2 - 0.5) : 0; // irregularidad: un lado más largo que el otro
    for (let y = y0; y <= y1; y++) {
      const t = (y - y0) / Math.max(1, y1 - y0), hw = top + (bot - top) * t;
      const left = Math.round(w / 2 - hw) - (y === y1 ? jl : 0), right = Math.round(w / 2 + hw) - 1 + (y === y1 ? jr : 0);
      for (let x = left; x <= right; x++) set(x, y);
    }
    prevBot = bot;
  }
  for (let y = fol; y < h; y++) for (let x = (w - trunkW) / 2; x < (w + trunkW) / 2; x++) set(x, y);
  const mm = P.smoothMask(m, w, h);
  const b = new P.Buf(w, h);
  for (let i = 0; i < w * h; i++) if (mm[i]) b.px[i] = body;
  // borde de luz (la luna está arriba a la derecha): 1 px continuo en el borde derecho de todo el follaje
  for (let y = 0; y < h - trunkH; y++) { let xr = -1; for (let x = 0; x < w; x++) if (b.get(x, y) === body) xr = x; if (xr >= 0) b.pset(xr, y, rim); }
  return b;
}
const L = pine(24, 48, 7, 11, C.sky1, C.mtnMid), S = pine(16, 32, 5, 5, C.sky1, C.mtnMid);
const Lb = pine(24, 48, 7, 29, C.sky2, C.mtnMid), Sb = pine(16, 32, 5, 31, C.sky2, C.mtnMid); // los de atrás, un escalón más claros
for (const [n, b] of [['pine-l', L], ['pine-s', S]]) { checkPalette(b, n); P.save(b, `${outDir}/${n}.png`); }

// instancias [sprite, x, y de la base]. Los de la cabaña (x 209–300) asoman por detrás del techo; el resto, a los lados.
const base = 121; // fila del suelo
const spots = [
  [Lb, 211, 111], [Sb, 291, 109],     // detrás de la cabaña (asoman por encima del techo / junto a la chimenea)
  [L, 184, base - 1], [S, 168, base], // izquierda de la cabaña
  [S, 304, base - 1], [L, 150, base + 1], // borde derecho y uno suelto a la izquierda (zona tranquila)
];
const pines = new P.Buf(W, H);
spots.forEach(([sp, x, yb]) => pines.sprite(sp, x, yb - sp.h));
checkPalette(pines, 'pines'); P.save(pines, `${outDir}/pines.png`);
fs.writeFileSync(`${outDir}/pines.meta.json`, JSON.stringify({ spots: spots.map(([sp, x, yb]) => ({ w: sp.w, h: sp.h, x, base: yb })) }));

// ---------- preview con una cabaña provisional (solo guía de tamaño y posición) ----------
const cabin = new P.Buf(W, H);
const wood = P.rgb(0x5c, 0x3d, 0x27), roof = P.rgb(0x4a, 0x2f, 0x1e), ink = P.rgb(0x1a, 0x1c, 0x2c);
cabin.rect(212, 80, 297, 120, wood); for (let y = 0; y < 22; y++) cabin.rect(209 + Math.floor(y * 0.5), 62 + y, 300 - Math.floor(y * 0.5), 62 + y, roof);
cabin.rect(275, 60, 283, 100, P.rgb(0x5b, 0x5b, 0x6b)); cabin.rect(224, 92, 236, 106, ink); cabin.rect(260, 96, 262, 120, ink);
const cl = JSON.parse(fs.readFileSync(`${outDir}/clouds.meta.json`, 'utf8'));
const stack = [...skyLayers(0), [load('cloud-b'), cl.b.x, cl.b.y], [load('cloud-a'), cl.a.x, cl.a.y], [load('mountains-far')], [load('mountains-mid')], [load('mountains-near')], [pines], [cabin]];
const full = scene(stack);
// ventana del hero a 1440 con oscurecido a la izquierda
const win = P.crop(full, 80, 0, 240, H);
for (let y = 0; y < H; y++) for (let x = 0; x < 240; x++) { const t = Math.min(1, Math.max(0, 1 - (x - 80) / 70)), a = 0.92 * t; if (a > 0) { const p = win.px[y * 240 + x], mx = (c, d) => Math.round(c * (1 - a) + d * a); win.px[y * 240 + x] = P.rgb(mx(p & 255, 20), mx((p >> 8) & 255, 18), mx((p >> 16) & 255, 28)); } }
const sheet = P.sheet([
  { buf: full, label: 'ESCENA X4 (CABANA PROVISIONAL)', scale: 4 },
  { buf: win, label: 'VENTANA DEL HERO A 1440 (X5)', scale: 5 },
  { buf: P.crop(full, 140, 56, 180, 70), label: 'PINOS DE CERCA X7', scale: 7 },
  { buf: L, label: 'PINO L 24X48 X8', scale: 8 }, { buf: S, label: 'PINO S 16X32 X8', scale: 8 },
], { cols: 2, gap: 10 });
P.save(sheet, `${prevDir}/paso4-pinos.png`);
console.log('pinos', spots.length, 'edge L', JSON.stringify(P.edgeCheck(L)), 'edge S', JSON.stringify(P.edgeCheck(S)));
