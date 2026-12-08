/**
 * Paso 5 — luz cálida: charco de luz en el suelo (3 frames, dither solo en las uniones), rim light de 1 px en los bordes
 * que miran al fuego/lámpara, y el fuego del hogar en 3 frames. La cabaña real es DeskScene (82×58 celdas); aquí se usa una copia de referencia solo para el preview.
 * Coordenadas absolutas de la rejilla 320×128: cabaña en (CX, CY), suelo desde la fila 121.
 */
const fs = require('fs');
const { P, W, H, HEX, C, outDir, prevDir } = require('./lib.cjs');
const { scene, skyLayers, load } = require('./compose.cjs');
const CX = 218, CY = 63, GROUND = 121;
const rgb = (h) => P.rgb(parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16));
const cab = { R: rgb('#b13e53'), J: rgb('#8a5a34'), k: rgb('#1a1c2c'), K: rgb('#120c0a'), u: C.fire, y: C.fireHi };

// ---------- 1) fuego del hogar: 3 frames de 9×7 (las 7 filas incluyen los leños de abajo) ----------
const FIRE = [
  ['...R.....', '..RuR....', '..uyuR.R.', '.RuyyuRuR', '.uyyyyuuR', '.uyyyyyu.', 'JJkJJJkJJ'],
  ['......R..', '..R..RuR.', '.RuR.uyuR', '.RuyRuyyu', 'RuyyuyyyR', '.uyyyyyu.', 'JJkJJJkJJ'],
  ['....R....', '...RuR...', '..RuyuR.R', '.RuyyyuRu', 'RuyyyyyuR', '.uyyyyyu.', 'JJkJJJkJJ'],
];
FIRE.forEach((f, i) => f.forEach((r) => { if (r.length !== 9) throw new Error('fuego ' + i + ' fila ancha ' + r); }));
const fireFrames = FIRE.map((g) => { const b = new P.Buf(9, 7); g.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') b.pset(x, y, cab[ch]); })); return b; });
const fireSheet = new P.Buf(27, 7); fireFrames.forEach((f, i) => fireSheet.sprite(f, i * 9, 0));
P.save(fireSheet, `${outDir}/fire.png`);

// ---------- 2) charco de luz en el suelo (7 filas bajo la cabaña), 3 frames con la intensidad que respira ----------
const RX = 196, RW = 124, RY = GROUND, RH = H - GROUND; // región que ocupa el charco
const hsh = (x, y) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }; // ruido determinista
function pool(k) {
  const b = new P.Buf(RW, RH);
  const lobes = [{ x: CX + 70, w0: 16, s: 3.2, a: 1.25 * k }, { x: CX + 15, w0: 7, s: 1.6, a: 0.7 * k }]; // hogar y lámpara
  for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) {
    const ax = RX + x, ay = RY + y;
    let v = 0;
    for (const l of lobes) { const hw = (l.w0 + l.s * y) * (0.9 + 0.1 * k), u = Math.abs(ax - l.x) / hw; if (u < 1) v = Math.max(v, l.a * (1 - u * u) * (1 - 0.7 * y / RH)); }
    if (v > 0.85) b.pset(x, y, hsh(ax * 3, ay) < 0.1 ? C.fire : C.ember);   // núcleo sólido con motas de fuego
    else if (v > 0.2 && hsh(ax, ay) < (v - 0.2) / 0.65) b.pset(x, y, C.ember);            // borde: dispersión irregular (sin patrón de tablero)
  }
  return b;
}
const poolFrames = [1, 0.88, 1.1].map(pool);
const poolSheet = new P.Buf(RW * 3, RH); poolFrames.forEach((f, i) => poolSheet.sprite(f, i * RW, 0));
P.save(poolSheet, `${outDir}/light-pool.png`);

// ---------- 3) rim light de 1 px (capa 320×128 alineada con la cabaña) ----------
const rim = new P.Buf(W, H);
const R = (cx, cy, c) => rim.pset(CX + cx, CY + cy, c);
for (let y = 45; y <= 53; y++) { const c = y >= 49 ? C.fire : C.ember; R(65, y, c); R(75, y, c); } // marco de piedra junto a la boca del hogar
for (let x = 66; x <= 74; x++) R(x, 44, x % 2 ? C.ember : C.fire);                                  // dintel del hogar
for (let x = 48; x <= 79; x++) { // tablones del piso: más luz cerca del hogar, se apaga hacia la izquierda
  const d = Math.abs(x - 70), c = d < 6 ? C.fire : d < 14 ? (x % 2 ? C.fire : C.ember) : x % 3 ? 0 : C.ember;
  if (c) R(x, 55, c);
}
for (let x = 56; x <= 60; x++) R(x, 49, x % 2 ? C.fire : C.ember); // leños: tope iluminado hacia el hogar
for (let x = 66; x <= 74; x++) R(x, 5, x % 2 ? C.ember : C.fire); // boca de la chimenea
for (let x = 12; x <= 33; x++) { const d = Math.abs(x - 15); const c = d < 5 ? C.fireHi : d < 12 ? C.fire : x % 2 ? C.ember : 0; if (c) R(x, 47, c); } // escritorio: luz de la lámpara
P.save(rim, `${outDir}/light-rim.png`);

// ---------- comprobaciones ----------
const allowed = new Set(Object.values(C).concat(Object.values(cab)));
const bad = (buf, n) => { for (const v of buf.px) if (v >>> 24 && !allowed.has(v)) throw new Error(n + ' color fuera de paleta: ' + (v >>> 0).toString(16)); };
[fireSheet, poolSheet, rim].forEach((b, i) => bad(b, ['fire', 'pool', 'rim'][i]));
fs.writeFileSync(`${outDir}/light.meta.json`, JSON.stringify({ cabin: { x: CX, y: CY, w: 82, h: 58 }, fire: { x: CX + 66, y: CY + 46, w: 9, h: 7, frames: 3 }, pool: { x: RX, y: RY, w: RW, h: RH, frames: 3 } }));

// ---------- preview ----------
const cabRef = P.load(`${prevDir}/cabin-ref.png`);
const cl = JSON.parse(fs.readFileSync(`${outDir}/clouds.meta.json`, 'utf8'));
const ground = new P.Buf(W, H); // suelo PROVISIONAL (paso 8 lo hace de verdad)
for (let y = GROUND; y < H; y++) for (let x = 0; x < W; x++) ground.pset(x, y, y === GROUND && (x * 7 % 5 < 2) ? C.grass2 : C.grass1);
function full(f) {
  const hearth = new P.Buf(9, 10); hearth.rect(0, 0, 8, 9, cab.K); // repinta la boca del hogar para quitar el fuego y el brillo de la referencia
  return scene([...skyLayers(0), [load('cloud-b'), cl.b.x, cl.b.y], [load('cloud-a'), cl.a.x, cl.a.y], [load('mountains-far')], [load('mountains-mid')], [load('mountains-near')], [load('pines')],
    [cabRef, CX, CY], [hearth, CX + 66, CY + 44], [fireFrames[f], CX + 66, CY + 46], [ground], [poolFrames[f], RX, RY], [rim]]);
}
const scenes = [0, 1, 2].map(full);
const win = P.crop(scenes[0], 80, 0, 240, H);
for (let y = 0; y < H; y++) for (let x = 0; x < 240; x++) { const t = Math.min(1, Math.max(0, 1 - (x - 80) / 70)), a = 0.92 * t; if (a > 0) { const p = win.px[y * 240 + x], mx = (c, d) => Math.round(c * (1 - a) + d * a); win.px[y * 240 + x] = P.rgb(mx(p & 255, 20), mx((p >> 8) & 255, 18), mx((p >> 16) & 255, 28)); } }
const zoom = (s) => P.crop(s, CX + 40, CY + 30, 46, H - (CY + 30));
const sheet = P.sheet([
  { buf: scenes[0], label: 'ESCENA X4 (SUELO Y CABANA PROVISIONALES)', scale: 4 },
  { buf: win, label: 'VENTANA DEL HERO A 1440 (X5)', scale: 5 },
  { buf: zoom(scenes[0]), label: 'FRAME 1 X8', scale: 8 }, { buf: zoom(scenes[1]), label: 'FRAME 2 X8', scale: 8 }, { buf: zoom(scenes[2]), label: 'FRAME 3 X8', scale: 8 },
  { buf: fireSheet, label: 'FUEGO 3 FRAMES X16', scale: 16 }, { buf: poolSheet, label: 'CHARCO DE LUZ 3 FRAMES X4', scale: 4 },
], { cols: 3, gap: 10 });
P.save(sheet, `${prevDir}/paso5-luz.png`);
const sz = (f) => fs.statSync(`${outDir}/${f}`).size;
console.log('fire', sz('fire.png'), 'pool', sz('light-pool.png'), 'rim', sz('light-rim.png'));
