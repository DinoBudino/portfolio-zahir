/** Contacto · pose nueva — personaje sentado en el tronco en 3/4 mirando a la fogata (derecha).
 *  Paso 1 y 2 de codixel: rig (huesos) y silueta en blanco y negro. Aún sin color.
 *  Coordenadas locales: (0,0) = esquina superior izquierda de la cabeza del chibi (24×19 celdas); el asiento (cara superior del tronco) está en y=29 y el suelo en y=34. */
const fs = require('fs');
const path = require('path');
const { P, prevDir } = require('./lib.cjs');
const sprite = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../src/data/sprite.json'), 'utf8'));

const W = 44, H = 38, SEAT = 29, GROUND = 34;
// huesos: [nombre, padre, x0, y0, x1, y1, grosor]
const BONES = {
  torso:    { from: [10, 28], to: [14, 19], r: 4.3 },   // inclinado hacia la fogata
  upperArm: { from: [14.5, 21], to: [19, 23.5], r: 1.9 },   // el brazo sale por delante del torso: se lee en la silueta
  forearm:  { from: [19, 23.5], to: [24.5, 21.5], r: 1.7 },
  thigh:    { from: [10, 27], to: [25, 27], r: 1.9 },
  shin:     { from: [24, 28], to: [25, 33], r: 1.6 },
  foot:     { from: [25, 33], to: [30, 33], r: 1.1 },
};
const MUG = { x: 24, y: 17, w: 5, h: 5 }; // en las manos, a la altura del pecho

const seg = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - (a[0] + dx * t), y - (a[1] + dy * t)); };
const maskOf = (b) => { const m = new Uint8Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (seg(x + 0.5, y + 0.5, b.from, b.to) <= b.r) m[y * W + x] = 1; return m; };
const masks = Object.fromEntries(Object.entries(BONES).map(([k, b]) => [k, maskOf(b)]));
// torso: un poco más ancho abajo (caderas) que arriba (hombros) y la cabeza del hero encima
const head = new Uint8Array(W * H);
sprite.grid.slice(0, 19).forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') head[y * W + x] = 1; }));
const log = new Uint8Array(W * H);
for (let y = SEAT; y <= GROUND; y++) for (let x = 0; x <= 17; x++) log[y * W + x] = 1;

const draw = (parts, color, b) => parts.forEach((m) => { for (let i = 0; i < W * H; i++) if (m[i]) b.px[i] = color; });
const WHITE = P.rgb(245, 245, 245), BLACK = P.rgb(15, 15, 20), GRAY = P.rgb(190, 190, 195);
const sil = new P.Buf(W, H); sil.rect(0, 0, W - 1, H - 1, WHITE);
for (let x = 0; x < W; x++) sil.pset(x, GROUND + 1, GRAY);              // suelo
draw([log], GRAY, sil);                                                   // tronco (referencia, en gris)
const mug = new Uint8Array(W * H); for (let y = MUG.y; y < MUG.y + MUG.h; y++) for (let x = MUG.x; x < MUG.x + MUG.w; x++) mug[y * W + x] = 1;
draw([head, ...Object.values(masks), mug], BLACK, sil);

// huesos sobre la silueta
const bones = new P.Buf(W, H); bones.px.set(sil.px);
const COL = { torso: P.rgb(230, 60, 60), upperArm: P.rgb(60, 140, 230), forearm: P.rgb(60, 200, 120), thigh: P.rgb(240, 170, 40), shin: P.rgb(180, 80, 220), foot: P.rgb(40, 200, 200) };
const big = bones.scaled(8);
for (const [k, b] of Object.entries(BONES)) {
  const a = [b.from[0] * 8 + 4, b.from[1] * 8 + 4], c = [b.to[0] * 8 + 4, b.to[1] * 8 + 4];
  const n = Math.max(Math.abs(c[0] - a[0]), Math.abs(c[1] - a[1]));
  for (let i = 0; i <= n; i++) { const x = Math.round(a[0] + (c[0] - a[0]) * i / n), y = Math.round(a[1] + (c[1] - a[1]) * i / n); big.rect(x - 1, y - 1, x + 1, y + 1, COL[k]); }
  big.rect(a[0] - 3, a[1] - 3, a[0] + 3, a[1] + 3, P.rgb(255, 255, 0)); // articulación
}
const neck = [12 * 8 + 4, 18 * 8 + 4]; big.rect(neck[0] - 3, neck[1] - 3, neck[0] + 3, neck[1] + 3, P.rgb(255, 255, 0));
// proporciones: altura sentado / cabeza
const total = (() => { let y0 = H, y1 = 0; for (let i = 0; i < W * H; i++) if (head[i] || Object.values(masks).some((m) => m[i])) { const y = Math.floor(i / W); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return y1 - y0 + 1; })();
P.save(P.sheet([
  { buf: sil, label: 'SILUETA B/N X8 (GRIS = TRONCO Y SUELO)', scale: 8 },
  { buf: big, label: 'HUESOS X1 (SOBRE LA SILUETA X8)', scale: 1 },
  { buf: P.crop(sil, 0, 0, W, H), label: 'A 1X (ASI SE VERA EN LA ESCENA)', scale: 1 },
], { cols: 1, gap: 12 }), `${prevDir}/pose1-silueta.png`);
console.log('alto total', total, 'cabeza 19');
for (let y = 14; y < 36; y++) { let r = ''; for (let x = 0; x < 34; x++) r += sil.px[y * W + x] === BLACK ? '#' : log[y * W + x] ? ':' : '.'; console.log(String(y).padStart(2), r); }
