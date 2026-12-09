/**
 * Íconos a color del panel de la laptop (codixel): 16×16 celdas + 1 de contorno por lado (lienzo 18×18). Luz arriba a la izquierda.
 *   node tools/ui/gen-dock-icons.cjs prev    → hoja de vista previa (×6 y tamaño de uso ×2)
 *   node tools/ui/gen-dock-icons.cjs write   → src/assets/ui/dock/*.png
 */
const path = require('path');
const fs = require('fs');
const { P, prevDir } = require('../hero/lib.cjs');
const N = 16, S = 18, O = 1;
const hex = (h) => { const n = parseInt(h.slice(1), 16); return P.rgb(n >> 16, (n >> 8) & 255, n & 255); };
const OUT = hex('#0f0d18');
const R = {
  lav: [hex('#4b4287'), hex('#7d6fc9'), hex('#b4a8ee')],
  lavL: [hex('#8a7fc4'), hex('#cfc6f5'), hex('#f3f0ff')],
  fire: [hex('#a8453f'), hex('#f28a5e'), hex('#ffb48f')],
  gold: [hex('#b8703a'), hex('#f2b55a'), hex('#ffe29a')],
  moon: [hex('#8f8aaa'), hex('#e3e0ee'), hex('#ffffff')],
  ink: [hex('#1a1736'), hex('#2a2650'), hex('#3d3873')],
  green: [hex('#257179'), hex('#38b764'), hex('#a7f070')],
  red: [hex('#8e2b2e'), hex('#e04a3d'), hex('#ff7a68')],
  sky: [hex('#3b5dc9'), hex('#5a8ae6'), hex('#8ec1ff')],
};
class Mask {
  constructor() { this.m = new Uint8Array(S * S); }
  get(x, y) { x += O; y += O; return x >= 0 && y >= 0 && x < S && y < S && this.m[y * S + x] === 1; }
  set(x, y, v = 1) { x += O; y += O; if (x >= 0 && y >= 0 && x < S && y < S) this.m[y * S + x] = v; return this; }
  box(x0, y0, x1, y1, v = 1) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) this.set(x, y, v); return this; }
  rrect(x0, y0, x1, y1, k = 1) { this.box(x0 + k, y0, x1 - k, y1); this.box(x0, y0 + k, x1, y1 - k); return this; }
  poly(pts) {
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      let ins = false; const px = x + 0.5, py = y + 0.5;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if (((yi > py) !== (yj > py)) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) ins = !ins; }
      if (ins) this.set(x, y);
    }
    return this;
  }
  cells(l) { l.forEach(([x, y]) => this.set(x, y)); return this; }
}
const M = () => new Mask();
function paint(b, mask, ramp, { outline = true, bevel = true } = {}) {
  if (outline) for (let y = -1; y <= N; y++) for (let x = -1; x <= N; x++) {
    if (mask.get(x, y)) continue;
    if (mask.get(x - 1, y) || mask.get(x + 1, y) || mask.get(x, y - 1) || mask.get(x, y + 1)) b.pset(x + O, y + O, OUT);
  }
  for (let y = -1; y <= N; y++) for (let x = -1; x <= N; x++) {
    if (!mask.get(x, y)) continue;
    let c = ramp[1];
    if (bevel) { if (!mask.get(x - 1, y) || !mask.get(x, y - 1)) c = ramp[2]; if (!mask.get(x + 1, y) || !mask.get(x, y + 1)) c = ramp[0]; }
    b.pset(x + O, y + O, c);
  }
}
const px = (b, x, y, c) => b.pset(x + O, y + O, c);
const pxs = (b, l, c) => l.forEach(([x, y]) => px(b, x, y, c));
const bx = (b, x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) px(b, x, y, c); };

const I = {};
// Inicio: casa con chimenea, puerta y dos ventanas encendidas
I.inicio = (b) => {
  paint(b, M().box(11, 1, 12, 5), R.fire);
  paint(b, M().box(3, 7, 12, 14), R.lavL);
  paint(b, M().poly([[0.5, 8.5], [8, 1], [15.5, 8.5]]).box(1, 8, 14, 8), R.fire);
  bx(b, 7, 10, 9, 14, R.ink[1]); bx(b, 7, 10, 9, 10, R.ink[2]); px(b, 9, 12, R.gold[1]);
  bx(b, 4, 9, 5, 10, R.gold[1]); px(b, 4, 9, R.gold[2]); bx(b, 10, 9, 11, 10, R.gold[1]); px(b, 10, 9, R.gold[2]);
};
// Demo: ventana de navegador con botón de reproducir
I.demo = (b) => {
  paint(b, M().rrect(1, 2, 14, 13, 1), R.lavL);
  bx(b, 2, 3, 13, 4, R.lav[1]); bx(b, 2, 3, 13, 3, R.lav[2]); bx(b, 2, 4, 13, 4, R.lav[0]);
  px(b, 3, 3, R.fire[1]); px(b, 5, 3, R.gold[1]); px(b, 7, 3, R.green[1]);
  [[5, 7, 12], [6, 7, 12], [7, 8, 11], [8, 8, 11], [9, 9, 10]].forEach(([x, y0, y1]) => bx(b, x, y0, x, y1, R.fire[1]));
  bx(b, 5, 7, 6, 7, R.fire[2]); bx(b, 5, 12, 6, 12, R.fire[0]); bx(b, 7, 11, 8, 11, R.fire[0]);
};
// Código: terminal oscura con el prompt verde
I.codigo = (b) => {
  paint(b, M().rrect(1, 2, 14, 13, 1), R.ink);
  bx(b, 2, 3, 13, 4, R.lav[1]); bx(b, 2, 3, 13, 3, R.lav[2]);
  px(b, 3, 3, R.fire[1]); px(b, 5, 3, R.gold[1]);
  pxs(b, [[4, 7], [5, 8], [6, 9], [5, 10], [4, 11]], R.green[2]);
  bx(b, 8, 11, 11, 11, R.moon[1]); bx(b, 8, 7, 12, 7, R.lav[2]); bx(b, 8, 9, 10, 9, R.lav[1]);
};
// Descargar: flecha naranja hacia una bandeja lavanda
I.descargar = (b) => {
  paint(b, M().box(2, 10, 3, 14).box(12, 10, 13, 14).box(2, 13, 13, 14), R.lav);
  paint(b, M().box(7, 1, 8, 6).box(4, 7, 11, 7).box(5, 8, 10, 8).box(6, 9, 9, 9).box(7, 10, 8, 10), R.fire);
  bx(b, 4, 11, 4, 12, R.lav[2]);
};
// Video: pantalla oscura con la píldora roja de reproducir
I.video = (b) => {
  paint(b, M().rrect(1, 2, 14, 13, 2), R.ink);
  paint(b, M().rrect(4, 4, 11, 10, 1), R.red);
  bx(b, 7, 6, 7, 9, R.moon[2]); bx(b, 8, 7, 8, 8, R.moon[2]); px(b, 9, 7, R.moon[1]);
  bx(b, 3, 12, 8, 12, R.fire[1]); bx(b, 9, 12, 12, 12, R.lav[0]);
};
// Galería: marco con cielo, sol y montañas
I.galeria = (b) => {
  paint(b, M().rrect(1, 2, 14, 13, 1), R.moon);
  bx(b, 3, 4, 12, 11, R.sky[1]); bx(b, 3, 4, 12, 4, R.sky[2]);
  bx(b, 10, 5, 11, 6, R.gold[1]); px(b, 10, 5, R.gold[2]);
  paint(b, M().poly([[2.5, 11.5], [6.5, 6.5], [10.5, 11.5]]), R.lav, { outline: false });
  bx(b, 3, 10, 12, 11, R.green[1]); bx(b, 3, 10, 12, 10, R.green[2]);
  px(b, 6, 7, R.lavL[2]); px(b, 6, 8, R.lavL[1]);
};
// Técnico: chip con patillas y núcleo dorado
I.tecnico = (b) => {
  const pins = M(); [4, 7, 10].forEach((v) => { pins.box(v, 1, v, 2).box(v, 13, v, 14).box(1, v, 2, v).box(13, v, 14, v); });
  paint(b, pins, R.moon, { outline: true, bevel: false });
  paint(b, M().box(3, 3, 12, 12), R.lav);
  bx(b, 5, 5, 10, 10, R.ink[1]); bx(b, 5, 5, 10, 5, R.ink[0]);
  bx(b, 6, 6, 9, 9, R.gold[1]); bx(b, 6, 6, 9, 6, R.gold[2]); bx(b, 6, 9, 9, 9, R.gold[0]);
};

const ORDER = ['inicio', 'demo', 'codigo', 'descargar', 'video', 'galeria', 'tecnico'];
const render = (k) => { const b = new P.Buf(S, S); I[k](b); return b; };
if (require.main === module) {
  const stage = process.argv[2] || 'prev';
  const BG = hex('#232629'), BG2 = hex('#31363b');
  if (stage === 'prev') {
    const gap = 8, big = new P.Buf(ORDER.length * (S * 6 + gap) + gap, S * 6 + 2 * gap); big.rect(0, 0, big.w, big.h, BG);
    ORDER.forEach((k, i) => big.sprite(render(k).scaled(6), gap + i * (S * 6 + gap), gap));
    const row = new P.Buf(big.w, S * 2 + 24); row.rect(0, 0, row.w, row.h, BG2);
    ORDER.forEach((k, i) => row.sprite(render(k).scaled(2), 12 + i * (S * 2 + 18), 12));
    const out = new P.Buf(big.w, big.h + row.h); out.sprite(big, 0, 0); out.sprite(row, 0, big.h);
    P.save(out, path.join(prevDir, 'ui-dock.png')); console.log('ok');
  }
  if (stage === 'write') {
    const dir = path.resolve(__dirname, '../../src/assets/ui/dock'); fs.mkdirSync(dir, { recursive: true });
    ORDER.forEach((k) => P.save(render(k), path.join(dir, `${k}.png`))); console.log('escrito', dir);
  }
}
module.exports = { render, ORDER };
