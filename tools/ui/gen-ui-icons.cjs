/**
 * Ilustraciones pixel de la interfaz (codixel): "Cómo trabajo" (4 pasos) y "Reconocimientos" (2 medallas).
 * Lienzo de 34×34 celdas (32 + 1 de contorno por lado). Luz arriba a la izquierda; paleta del sitio con hue shifting.
 *   node tools/ui/gen-ui-icons.cjs sil     → siluetas en blanco y negro (aprobadas)
 *   node tools/ui/gen-ui-icons.cjs color   → vista previa en color (×4 y tamaño real)
 *   node tools/ui/gen-ui-icons.cjs write   → escribe los PNG en src/assets/ui/
 */
const path = require('path');
const fs = require('fs');
const { P, prevDir } = require('../hero/lib.cjs');
const S = 34, O = 1; // lienzo y desplazamiento del dibujo de 32×32
const hex = (h) => { const n = parseInt(h.slice(1), 16); return P.rgb(n >> 16, (n >> 8) & 255, n & 255); };

// ---- paleta (rampa = [sombra, base, luz]) ----
const OUT = hex('#0f0d18');
const R = {
  lav: [hex('#4b4287'), hex('#7d6fc9'), hex('#b4a8ee')],
  lavL: [hex('#8a7fc4'), hex('#cfc6f5'), hex('#f3f0ff')],
  fire: [hex('#a8453f'), hex('#f28a5e'), hex('#ffb48f')],
  gold: [hex('#b8703a'), hex('#f2b55a'), hex('#ffe29a')],
  moon: [hex('#8f8aaa'), hex('#e3e0ee'), hex('#ffffff')],
  ink: [hex('#1a1736'), hex('#2a2650'), hex('#3d3873')],
  green: [hex('#257179'), hex('#38b764'), hex('#a7f070')],
};
const WHITE = hex('#ffffff'), YEL = hex('#ffcd75');

// ---- máscaras ----
class Mask {
  constructor() { this.m = new Uint8Array(S * S); }
  get(x, y) { x += O; y += O; return x >= 0 && y >= 0 && x < S && y < S && this.m[y * S + x] === 1; }
  set(x, y, v = 1) { x += O; y += O; if (x >= 0 && y >= 0 && x < S && y < S) this.m[y * S + x] = v; return this; }
  box(x0, y0, x1, y1, v = 1) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) this.set(x, y, v); return this; }
  rrect(x0, y0, x1, y1, k = 2) { this.box(x0 + k, y0, x1 - k, y1); this.box(x0, y0 + k, x1, y1 - k); for (let i = 1; i < k; i++) this.box(x0 + k - i, y0 + i, x1 - k + i, y1 - i); return this; }
  disc(cx, cy, r) { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) this.set(cx + x, cy + y); return this; }
  poly(pts) { // relleno por centros de celda
    for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) {
      let ins = false; const px = x + 0.5, py = y + 0.5;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if (((yi > py) !== (yj > py)) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) ins = !ins; }
      if (ins) this.set(x, y);
    }
    return this;
  }
  cells(list) { list.forEach(([x, y]) => this.set(x, y)); return this; }
  minus(o) { for (let i = 0; i < this.m.length; i++) if (o.m[i]) this.m[i] = 0; return this; }
}
const M = () => new Mask();

/** pinta una parte con bisel de 3 tonos (luz arriba/izquierda, sombra abajo/derecha) y su contorno */
function paint(b, mask, ramp, { outline = true, bevel = true } = {}) {
  if (outline) for (let y = -1; y < 33; y++) for (let x = -1; x < 33; x++) {
    if (mask.get(x, y)) continue;
    if (mask.get(x - 1, y) || mask.get(x + 1, y) || mask.get(x, y - 1) || mask.get(x, y + 1)) b.pset(x + O, y + O, OUT);
  }
  for (let y = -1; y < 33; y++) for (let x = -1; x < 33; x++) {
    if (!mask.get(x, y)) continue;
    let c = ramp[1];
    if (bevel) {
      if (!mask.get(x - 1, y) || !mask.get(x, y - 1)) c = ramp[2];
      if (!mask.get(x + 1, y) || !mask.get(x, y + 1)) c = ramp[0];
    }
    b.pset(x + O, y + O, c);
  }
}
const px = (b, x, y, c) => b.pset(x + O, y + O, c);
const pxs = (b, list, c) => list.forEach(([x, y]) => px(b, x, y, c));

const PIECES = {};

// 1 · Entiendo: dos globos
PIECES.entiendo = (b) => {
  const A = M().rrect(2, 3, 20, 15, 2).cells([[5, 16], [6, 16], [7, 16], [8, 16], [9, 16], [5, 17], [6, 17], [7, 17], [5, 18], [6, 18], [5, 19]]);
  paint(b, A, R.lav);
  pxs(b, [[7, 9], [8, 9], [11, 9], [12, 9], [15, 9], [16, 9]], R.lavL[2]); pxs(b, [[7, 10], [8, 10], [11, 10], [12, 10], [15, 10], [16, 10]], R.lavL[1]);
  const B = M().rrect(12, 13, 29, 24, 2).cells([[24, 25], [23, 25], [22, 25], [21, 25], [20, 25], [24, 26], [23, 26], [22, 26], [24, 27], [23, 27], [24, 28]]);
  paint(b, B, R.fire);
  box2(b, 15, 17, 25, 18, R.gold[2]); box2(b, 15, 21, 21, 22, R.gold[1]);
};
const box2 = (b, x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) px(b, x, y, c); };

// 2 · Diseño: base de datos + flujo
PIECES.diseno = (b) => {
  const C = M().box(5, 4, 12, 4).box(3, 5, 14, 5).box(2, 6, 15, 25).box(3, 26, 14, 26).box(5, 27, 12, 27);
  paint(b, C, R.lav);
  // tapa clara y bandas de unión
  box2(b, 5, 5, 12, 7, R.lavL[1]); box2(b, 6, 5, 10, 5, R.lavL[2]); pxs(b, [[3, 8], [14, 8]], R.lav[0]); box2(b, 4, 8, 13, 8, R.lav[0]);
  box2(b, 4, 15, 13, 15, R.lav[0]); pxs(b, [[3, 15], [14, 15]], R.lav[0]);
  box2(b, 4, 22, 13, 22, R.lav[0]);
  pxs(b, [[10, 11], [11, 11], [10, 18], [11, 18], [10, 25], [11, 25]], R.lavL[1]); pxs(b, [[5, 11], [6, 11], [5, 18], [6, 18], [5, 25], [6, 25]], R.lavL[2]);
  // conectores
  const L = M().box(16, 14, 19, 15).box(24, 10, 25, 11).box(24, 19, 25, 20);
  paint(b, L, R.fire, { outline: false, bevel: false });
  // nodos
  for (const y0 of [3, 12, 21]) {
    const N = M().box(20, y0, 29, y0 + 6);
    paint(b, N, R.moon);
    box2(b, 22, y0 + 2, 24, y0 + 4, R.lav[1]); pxs(b, [[26, y0 + 2], [27, y0 + 2], [26, y0 + 4], [27, y0 + 4]], R.lav[0]); pxs(b, [[26, y0 + 3], [27, y0 + 3]], R.fire[1]);
  }
};

// 3 · Construyo y pruebo: ventana de código con check
PIECES.construyo = (b) => {
  const W = M().rrect(1, 3, 26, 22, 1);
  paint(b, W, R.ink);
  box2(b, 2, 4, 25, 7, R.lav[1]); box2(b, 2, 4, 25, 4, R.lav[2]); box2(b, 2, 7, 25, 7, R.lav[0]);
  pxs(b, [[4, 5], [4, 6], [7, 5], [7, 6], [10, 5], [10, 6]], YEL); px(b, 4, 5, R.fire[1]); px(b, 4, 6, R.fire[1]); pxs(b, [[10, 5], [10, 6]], R.lavL[2]);
  // < / >
  pxs(b, [[8, 14], [7, 15], [6, 16], [7, 17], [8, 18]], R.lavL[1]); pxs(b, [[8, 15], [7, 16], [8, 16]], R.lavL[2]);
  pxs(b, [[16, 12], [15, 13], [15, 14], [14, 15], [14, 16], [13, 17], [13, 18]], R.fire[1]);
  pxs(b, [[19, 14], [20, 15], [21, 16], [20, 17], [19, 18]], R.lavL[1]);
  box2(b, 4, 10, 10, 10, R.lav[1]); box2(b, 12, 10, 15, 10, R.fire[0]);
  const K = M().disc(24, 22, 7);
  paint(b, K, R.green);
  pxs(b, [[20, 22], [21, 23], [22, 24], [23, 23], [24, 22], [25, 21], [26, 20]], WHITE); pxs(b, [[20, 23], [21, 24], [22, 25], [23, 24], [24, 23], [25, 22], [26, 21]], WHITE);
};

// 4 · Entrego y acompaño: cohete
PIECES.entrego = (b) => {
  const cloud = M().box(6, 29, 26, 30).box(8, 27, 24, 28).disc(9, 28, 2).disc(22, 28, 2).disc(16, 27, 3);
  paint(b, cloud, R.lavL);
  const flame = M().box(13, 19, 18, 20).box(14, 21, 17, 22).box(15, 23, 16, 24);
  paint(b, flame, R.fire, { bevel: false }); box2(b, 14, 19, 17, 20, YEL); box2(b, 15, 21, 16, 22, WHITE);
  const fins = M().poly([[11, 9], [5, 16], [5, 20], [11, 16]]).poly([[20, 9], [26, 16], [26, 20], [20, 16]]);
  paint(b, fins, R.fire);
  const body = M().box(15, 0, 16, 0).box(14, 1, 17, 1).box(13, 2, 18, 2).box(12, 3, 19, 5).box(11, 6, 20, 15).box(12, 16, 19, 16).box(13, 17, 18, 18);
  paint(b, body, R.moon);
  // punta y franja
  box2(b, 15, 0, 16, 0, R.fire[1]); box2(b, 14, 1, 17, 2, R.fire[1]); box2(b, 13, 3, 18, 3, R.fire[1]); px(b, 14, 1, R.fire[2]); px(b, 13, 3, R.fire[2]);
  box2(b, 12, 4, 19, 4, R.fire[0]);
  box2(b, 11, 13, 20, 14, R.lav[1]); box2(b, 11, 13, 20, 13, R.lav[2]);
  // ventana
  const V = M().disc(15, 9, 3); V.set(16, 9);
  paint(b, V, R.lav); box2(b, 15, 8, 16, 9, R.lavL[2]); px(b, 14, 7, WHITE);
};

// 5 · Medalla NASA: cinta, disco dorado y planeta con anillo
PIECES.nasa = (b) => {
  const rib = M().poly([[7, 0], [12, 0], [18, 15], [13, 15]]).poly([[25, 0], [20, 0], [14, 15], [19, 15]]);
  paint(b, rib, R.fire);
  box2(b, 9, 0, 10, 0, R.fire[2]); box2(b, 22, 0, 23, 0, R.fire[2]);
  const disc = M().disc(16, 21, 9);
  paint(b, disc, R.gold);
  const inner = M().disc(16, 21, 6);
  paint(b, inner, R.ink, { outline: true, bevel: false });
  // planeta con anillo
  pxs(b, [[11, 24], [12, 23], [13, 23], [14, 22], [17, 20], [18, 19], [19, 19], [20, 18]], R.lavL[1]);
  const pl = M().disc(16, 21, 3); paint(b, pl, R.fire, { outline: false });
  pxs(b, [[11, 23], [12, 24], [13, 24], [14, 24], [15, 25], [16, 25], [17, 25], [18, 24], [19, 23], [20, 22]], R.lavL[2]);
  pxs(b, [[12, 17], [20, 25], [21, 21]], WHITE); pxs(b, [[11, 20]], R.lavL[1]);
};

// 6 · Trofeo con el "3"
PIECES.trofeo = (b) => {
  const base = M().box(10, 23, 21, 25).box(7, 26, 24, 29);
  paint(b, base, R.lav);
  box2(b, 9, 27, 22, 27, R.lav[0]); box2(b, 9, 28, 22, 28, R.lav[0]); box2(b, 12, 27, 19, 27, R.gold[1]); box2(b, 12, 27, 19, 27, R.lavL[1]);
  const stem = M().box(14, 17, 17, 22);
  paint(b, stem, R.gold);
  const hole = M().box(3, 5, 5, 9).box(26, 5, 28, 9);
  const cup = M().box(7, 2, 24, 11).box(8, 12, 23, 12).box(9, 13, 22, 13).box(10, 14, 21, 14).box(11, 15, 20, 15).box(12, 16, 19, 16).box(1, 3, 7, 11).box(24, 3, 30, 11).minus(hole);
  paint(b, cup, R.gold);
  const digit = [' ### ', '#   #', '    #', '  ## ', '    #', '#   #', ' ### '];
  digit.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '#') px(b, 13 + i, 3 + j, R.lav[0]); }));
  pxs(b, [[9, 4], [9, 5], [10, 4]], WHITE);
};

const ORDER = ['entiendo', 'diseno', 'construyo', 'entrego', 'nasa', 'trofeo'];
const LABEL = { entiendo: '1 ENTIENDO', diseno: '2 DISENO', construyo: '3 CONSTRUYO', entrego: '4 ENTREGO', nasa: 'MEDALLA NASA', trofeo: 'TROFEO' };
const render = (k) => { const b = new P.Buf(S, S); PIECES[k](b); return b; };

if (require.main === module) {
  const stage = process.argv[2] || 'color';
  const BG = hex('#262336');
  if (stage === 'color') {
    const gap = 6, cols = 3, rows = 2;
    const sheet = new P.Buf(cols * (S + gap) + gap, rows * (S + gap + 6) + gap); sheet.rect(0, 0, sheet.w, sheet.h, BG);
    ORDER.forEach((k, i) => { sheet.sprite(render(k), gap + (i % cols) * (S + gap), gap + 6 + Math.floor(i / cols) * (S + gap + 6)); });
    const big = sheet.scaled(4);
    // fila a tamaño real de uso: ×3 y ×2 (iguales a como se verán en la página)
    const real = new P.Buf(ORDER.length * (S * 3 + 10) + 10, S * 3 + 20); real.rect(0, 0, real.w, real.h, BG);
    ORDER.forEach((k, i) => real.sprite(render(k).scaled(i < 4 ? 3 : 2), 10 + i * (S * 3 + 10), 10));
    const out = new P.Buf(Math.max(big.w, real.w), big.h + real.h + 8); out.rect(0, 0, out.w, out.h, BG);
    out.sprite(big, 0, 0); out.sprite(real, 0, big.h + 8);
    P.save(out, path.join(prevDir, 'ui-color.png')); console.log('ok', path.join(prevDir, 'ui-color.png'));
  }
  if (stage === 'write') {
    const dir = path.resolve(__dirname, '../../src/assets/ui'); fs.mkdirSync(dir, { recursive: true });
    ORDER.forEach((k) => P.save(render(k), path.join(dir, `${k}.png`)));
    console.log('escrito en', dir);
  }
}
module.exports = { PIECES, ORDER, S, render };
