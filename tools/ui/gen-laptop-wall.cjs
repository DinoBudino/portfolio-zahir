/**
 * Fondo de pantalla de la laptop del modal (codixel): la noche del hero en pequeño.
 * 240×120 celdas, paleta del hero. Cielo en bandas planas con una franja de tramado entre ellas, luna, estrellas,
 * dos filas de montañas, pinos y una cabaña lejana con la ventana encendida.
 *   node tools/ui/gen-laptop-wall.cjs prev    → hoja de vista previa (silueta + color + tamaño real)
 *   node tools/ui/gen-laptop-wall.cjs write   → src/assets/ui/laptop-wall.png
 */
const path = require('path');
const fs = require('fs');
const { P, HEX, C, rng, prevDir } = require('../hero/lib.cjs');
const W = 240, H = 120;
const hx = (h) => { const n = parseInt(h.slice(1), 16); return P.rgb(n >> 16, (n >> 8) & 255, n & 255); };

function draw(mode) {
  const sil = mode === 'sil';
  const col = (c, v) => (sil ? hx(v) : c); // en silueta: solo valores de gris
  const b = new P.Buf(W, H);
  const R = rng(20261209);
  // cielo: 5 bandas planas, el cambio entre dos bandas es una franja de 3 filas con tramado
  const bands = sil ? ['#0a0a0a', '#1a1a1a', '#2a2a2a', '#3a3a3a', '#4a4a4a'].map(hx) : [C.sky1, C.sky2, C.sky3, C.sky4, C.haze];
  const edge = [22, 44, 62, 76];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let k = 0; while (k < edge.length && y >= edge[k]) k++;
    let c = bands[k];
    if (k > 0 && y < edge[k - 1] + 3) { const m = (x + y) & 1; if (y === edge[k - 1] + 1 ? m === 0 : (y === edge[k - 1] ? m === 0 : false)) c = bands[k - 1]; if (y === edge[k - 1] + 2 && m === 1) c = bands[k]; }
    b.pset(x, y, c);
  }
  // estrellas: pocas, casi todas arriba; unas pocas más claras con forma de "+"
  const star = col(hx('#c9cde6'), '#bbbbbb'), star2 = col(hx('#8a8fb8'), '#777777');
  for (let i = 0; i < 70; i++) {
    const x = (R() * W) | 0, y = (R() * 58) | 0;
    b.pset(x, y, y < 30 && R() < 0.35 ? star : star2);
  }
  [[28, 12], [96, 9], [150, 30], [206, 20], [70, 40]].forEach(([x, y]) => { b.pset(x, y, star); b.pset(x - 1, y, star2); b.pset(x + 1, y, star2); b.pset(x, y - 1, star2); b.pset(x, y + 1, star2); });
  // luna: disco con sombra a la derecha-abajo y halo de dos anillos
  const mx = 188, my = 22;
  const halo1 = col(C.sky4, '#3a3a3a'), halo2 = col(C.haze, '#444444');
  for (let y = -14; y <= 14; y++) for (let x = -14; x <= 14; x++) {
    const d = x * x + y * y;
    if (d <= 100) continue;
    if (d <= 144 && ((x + y) & 1) === 0) b.pset(mx + x, my + y, halo2);
    else if (d <= 196 && ((x + y) & 1) === 0 && R() < 0.5) b.pset(mx + x, my + y, halo1);
  }
  for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) {
    if (x * x + y * y > 85) continue;
    const lit = (x + y) < 6;
    b.pset(mx + x, my + y, lit ? col(C.moon, '#f0f0f0') : col(C.moonShade, '#c8c8c8'));
  }
  [[-3, -3], [2, 1], [-1, 4], [4, -4]].forEach(([x, y]) => b.pset(mx + x, my + y, col(hx('#c3cad4'), '#b4b4b4')));
  // montañas: dos filas con relieve de ruido; la más lejana más clara por la neblina
  const ridge = (base, amp, f, seed, c, hi) => {
    for (let x = 0; x < W; x++) {
      const n = P.fbm ? P.fbm(x * f, seed) : Math.sin(x * f + seed);
      const top = Math.round(base - amp * n);
      for (let y = top; y < H; y++) b.pset(x, y, c);
      if (hi) b.pset(x, top, hi);
    }
  };
  ridge(72, 18, 0.018, 3.1, col(C.mtnFar, '#242424'), col(hx('#3c3270'), '#444444'));
  ridge(86, 14, 0.026, 7.7, col(C.mtnMid, '#161616'), col(hx('#2a2358'), '#2c2c2c'));
  // cabaña lejana con ventana y humo, sobre la segunda fila
  const cx = 52, cy = 80;
  const wood = col(hx('#2a1f2c'), '#1a1a1a'), roof = col(hx('#3a2a38'), '#101010');
  b.rect(cx, cy, cx + 14, cy + 9, wood);
  b.poly([[cx - 2, cy], [cx + 7, cy - 6], [cx + 16, cy]], roof);
  b.rect(cx + 10, cy - 8, cx + 12, cy - 3, roof);
  b.rect(cx + 4, cy + 3, cx + 7, cy + 6, col(C.fireHi, '#e6e6e6'));
  b.pset(cx + 5, cy + 4, col(C.fire, '#d0d0d0')); b.pset(cx + 6, cy + 4, col(C.fire, '#d0d0d0'));
  // pinos: cada uno es un tronco y tres pisos de triángulos; los de adelante, más oscuros y altos
  const pine = (x, base, h, c, c2) => {
    b.rect(x, base - 3, x + 1, base, c2);
    const tiers = 3;
    for (let t = 0; t < tiers; t++) {
      const tb = base - 3 - t * Math.round(h / 4), tt = tb - Math.round(h / 2.2), hw = Math.round(h / 5) + (tiers - t) * 1 + 1;
      b.poly([[x + 0.5 - hw, tb], [x + 0.5, tt], [x + 0.5 + hw, tb]], c);
    }
  };
  const pc = col(C.mtnNear, '#0c0c0c'), pc2 = col(hx('#0a0818'), '#080808');
  [[10, 96, 28], [26, 98, 22], [40, 97, 18], [88, 96, 20], [112, 98, 16], [170, 97, 22], [206, 98, 26], [226, 96, 30], [150, 98, 14]].forEach(([x, bs, h]) => pine(x, bs, h, pc, pc2));
  // suelo: la franja de abajo, donde queda el dock
  b.rect(0, 98, W, H, col(C.mtnNear, '#0c0c0c'));
  for (let x = 0; x < W; x++) { b.pset(x, 98, col(C.grass1, '#1e1e1e')); if (x % 3 === 0) b.pset(x, 99, col(C.grass1, '#1e1e1e')); }
  for (let i = 0; i < 40; i++) { const x = (R() * W) | 0, y = 101 + ((R() * 18) | 0); b.pset(x, y, col(C.grass1, '#1e1e1e')); }
  // luciérnagas
  [[120, 90], [134, 94], [198, 88], [14, 90]].forEach(([x, y]) => { b.pset(x, y, col(C.fireHi, '#e6e6e6')); });
  return b;
}

if (require.main === module) {
  const stage = process.argv[2] || 'prev';
  const color = draw('color'), sil = draw('sil');
  if (stage === 'prev') {
    const BG = P.rgb(38, 35, 54);
    const big = (b) => b.scaled(3);
    const real = new P.Buf(W * 1, H * 1); real.sprite(color, 0, 0);
    const cw = W * 3, out = new P.Buf(cw * 2 + 30, H * 3 + 30 + H * 2 + 20); out.rect(0, 0, out.w, out.h, BG);
    out.sprite(big(sil), 10, 10); out.sprite(big(color), cw + 20, 10);
    out.sprite(color.scaled(2), 10, H * 3 + 20);
    P.save(out, path.join(prevDir, 'ui-wall.png')); console.log('ok');
  }
  if (stage === 'write') { P.save(color, path.resolve(__dirname, '../../src/assets/ui/laptop-wall.png')); console.log('escrito'); }
}
module.exports = { draw };
