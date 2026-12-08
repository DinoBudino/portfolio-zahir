/** Paso 1 — cielo: bandas con dithering en las uniones, estrellas de 1/2/3 px, constelación "ZA", luna y titileo (2 cuadros). */
const fs = require('fs');
const { P, W, H, C, rng, outDir, prevDir, checkPalette } = require('./lib.cjs');

// ---------- bandas ----------
const bands = [C.sky1, C.sky2, C.sky3, C.sky4, C.haze];
const edges = [26, 44, 58, 72]; // filas donde se unen dos bandas
const fOf = (y) => { // posición continua en la rampa: k+0.5 justo en cada unión
  const pts = [[0, 0], [edges[0], 0.5], [edges[1], 1.5], [edges[2], 2.5], [edges[3], 3.5], [H, 4]];
  for (let i = 1; i < pts.length; i++) if (y <= pts[i][0]) { const [y0, f0] = pts[i - 1], [y1, f1] = pts[i]; return f0 + ((y - y0) / (y1 - y0)) * (f1 - f0); }
  return 4;
};
const MOON = { x: 290, y: 28, r: 7 };
const sky = new P.Buf(W, H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  let k = P.band(fOf(y) / 4, bands.length, x, y, 0.2);
  // halo de la luna: un escalón más claro, solo en el borde donde se encuentran los dos tonos
  const d = Math.hypot(x + 0.5 - MOON.x, y + 0.5 - MOON.y);
  if (d > MOON.r + 0.5 && d < MOON.r + 7 && P.bt(x, y) < 0.55 * (1 - (d - MOON.r - 0.5) / 6.5)) k = Math.min(bands.length - 1, k + 1);
  sky.px[y * W + x] = bands[k];
}

// ---------- estrellas ----------
const r = rng(2026);
const zaBox = { x0: -99, y0: -99, x1: -98, y1: -98 }; // la constelación ZA se retiró: ya no hay zona reservada
const inBox = (x, y, pad = 0) => x >= zaBox.x0 - pad && x <= zaBox.x1 + pad && y >= zaBox.y0 - pad && y <= zaBox.y1 + pad;
const stars = []; // {x,y,s:1|2|3, dim}
const free = (x, y, gap) => !inBox(x, y, 3) && Math.hypot(x - MOON.x, y - MOON.y) > MOON.r + 9 && stars.every((q) => Math.hypot(q.x - x, q.y - y) >= gap);
const weight = (x) => { const t = Math.min(1, Math.max(0, (x - 100) / 130)); return 0.1 + 0.9 * t * t * (3 - 2 * t); }; // zona izquierda (texto): muy poca densidad
const place = (n, s, gap, ymax, xmin = 0) => {
  let tries = 0;
  while (n > 0 && tries++ < 4000) {
    const x = 3 + Math.floor(r() * (W - 6)), y = 3 + Math.floor(r() * (ymax - 3));
    if (x < xmin || r() > weight(x) || !free(x, y, gap)) continue;
    stars.push({ x, y, s }); n--;
  }
};
place(3, 3, 24, 40, 225); place(8, 2, 14, 52, 205); place(38, 1, 6, 62); // 2–3 px y cruces solo del centro a la derecha; 1 px en todas partes
stars.filter((q) => q.s === 1).slice(0, 18).forEach((q) => { q.dim = true; }); // polvo lejano en el tono más tenue
// ~20 % titilan: los dos 3 px, 5 de 2 px y 8 de 1 px
const tw = new Set([...stars.filter((q) => q.s === 3).slice(0, 2), ...stars.filter((q) => q.s === 2).slice(0, 5), ...stars.filter((q) => q.s === 1 && !q.dim).slice(0, 8)]);
const col = (q) => (q.s >= 2 ? C.moon : q.dim ? C.haze : C.moonShade);
function drawStar(b, q, frame) {
  const c = col(q);
  if (q.s === 1) return b.pset(q.x, q.y, frame ? C.haze : c);
  if (q.s === 2) { b.pset(q.x, q.y, frame ? C.moonShade : c); if (!frame) { b.pset(q.x + 1, q.y, c); b.pset(q.x, q.y + 1, c); b.pset(q.x + 1, q.y + 1, c); } return; }
  // 3 px: cruz de 5 celdas; en el cuadro 2 queda el centro con brazos atenuados
  b.pset(q.x, q.y, c);
  const arm = frame ? C.moonShade : c;
  [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => b.pset(q.x + dx, q.y + dy, frame ? (dx ? C.haze : C.haze) : arm));
}
const starsLayer = new P.Buf(W, H);
stars.filter((q) => !tw.has(q)).forEach((q) => drawStar(starsLayer, q, 0));
const twin = new P.Buf(W * 2, H); // 2 cuadros lado a lado: [normal | tenue]
[...tw].forEach((q) => { drawStar(twin, q, 0); drawStar(twin, { ...q, x: q.x + W }, 1); });

// ---------- constelación ZA ----------
const con = new P.Buf(W, H);
// líneas de 1 px "pixel-perfect" (las diagonales van de esquina a esquina, sin la L de relleno)
const mask = new Uint8Array(W * H);
const seg = (a, b2) => { const n = Math.max(Math.abs(b2[0] - a[0]), Math.abs(b2[1] - a[1])); for (let i = 0; i <= n; i++) mask[Math.round(a[1] + ((b2[1] - a[1]) * i) / n) * W + Math.round(a[0] + ((b2[0] - a[0]) * i) / n)] = 1; };
const Z = [[246, 31], [254, 31], [246, 43], [254, 43]], A = [[263, 29], [258, 43], [268, 43], [260, 37], [266, 37]];
seg(Z[0], Z[1]); seg(Z[1], Z[2]); seg(Z[2], Z[3]); seg(A[0], A[1]); seg(A[0], A[2]); seg(A[3], A[4]);
const pp = P.pixelPerfect(mask, W, H);
for (let i = 0; i < W * H; i++) if (pp[i]) con.px[i] = C.haze;
// estrellas en los vértices: casi todas de 1 px; la cima de la A es la brillante y la esquina baja de la Z de 2 px
[[Z[0], 1], [Z[1], 1], [Z[2], 1], [Z[3], 2], [A[0], 3], [A[1], 1], [A[2], 1], [A[3], 1], [A[4], 1]].forEach(([p, s2]) => drawStar(con, { x: p[0], y: p[1], s: s2 }, 0));

// ---------- luna (capa propia: las nubes pasarán por delante) ----------
const moon = new P.Buf(16, 16);
const cx = 7.5, cy = 7.5;
for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
  const d = Math.hypot(x + 0.5 - 8, y + 0.5 - 8);
  if (d > MOON.r + 0.35) continue;
  // terminador: la parte baja-derecha queda en el tono sombra
  const shade = (x - 8) * 0.55 + (y - 8) * 0.55 > 2.6 - (7 - d) * 0.35;
  moon.px[y * 16 + x] = shade ? C.moonShade : C.moon;
}
[[4, 5, 2], [8, 3, 1], [6, 9, 2], [10, 7, 1]].forEach(([x, y, n]) => { for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (moon.get(x + i, y + j) === C.moon) moon.pset(x + i, y + j, C.moonShade); });
const moonSm = moon;

// ---------- salida ----------
const out = { 'sky-bands': sky, stars: starsLayer, 'stars-twinkle': twin, moon: moonSm };
for (const [n, b] of Object.entries(out)) { checkPalette(b, n); P.save(b, `${outDir}/${n}.png`); }
fs.writeFileSync(`${outDir}/sky.meta.json`, JSON.stringify({ grid: [W, H], moon: { x: MOON.x - 8, y: MOON.y - 8, w: 16, h: 16 }, twinkleFrames: 2, stars: stars.length, twinkling: tw.size }, null, 1));

// ---------- preview ×4 (escena compuesta) ----------
const compose = (frame) => {
  const s = new P.Buf(W, H); s.sprite(sky, 0, 0); s.sprite(starsLayer, 0, 0);
  const t = new P.Buf(W, H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) t.px[y * W + x] = twin.px[y * twin.w + x + frame * W];
  s.sprite(t, 0, 0); s.sprite(moonSm, MOON.x - 8, MOON.y - 8); return s;
};
const f0 = compose(0), f1 = compose(1);
const crop = (b, x, y, w, h) => P.crop(b, x, y, w, h);
const zoomA = crop(f0, 180, 4, 100, 40), zoomB = crop(f1, 180, 4, 100, 40);
const ref = P.crop(P.load(`${prevDir}/ref-1440.png`), 0, 60, 1440, 360);
const sheet = P.sheet([
  { buf: f0, label: 'ESCENA X4 (320X128): CUADRO 1', scale: 4 },
  { buf: ref, label: 'REFERENCIA ACTUAL', scale: 1, },
  { buf: zoomA, label: 'TITILEO CUADRO 1', scale: 6 }, { buf: zoomB, label: 'TITILEO CUADRO 2', scale: 6 },
], { cols: 1, gap: 10 });
P.save(sheet, `${prevDir}/paso1-cielo.png`);
P.save(f0.scaled(4), `${prevDir}/paso1-escena-x4.png`);
const zaZoom = crop(f0, 236, 20, 70, 36).scaled(12); P.save(zaZoom, `${prevDir}/paso1-za-luna.png`);
console.log('estrellas', stars.length, 'titilan', tw.size, 'colores:', P.colorCount(f0).length, P.edgeCheck(moon));
