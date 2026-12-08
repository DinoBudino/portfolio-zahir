/** Contacto · capa 4 (pose de frente) — el chibi del hero sentado en el tronco, de frente, con la taza entre las dos manos (sin beber).
 *  El torso va SOBRE el tronco y las piernas (cortas, en V) delante. Laptop cerrado sobre el tronco, pingüino al lado.
 *  Borde de luz naranja en el lado que mira a la fogata (derecha), horneado; el lado izquierdo, más oscuro.
 *  Salidas (orden de pintado): camp-crew-low.png (tronco, laptop, pingüino) → camp-crew-up.png (3 cuadros: reposo A, respira B, parpadeo C) → camp-crew-legs.png (piernas, estático). */
const fs = require('fs');
const path = require('path');
const { P, W, H, C, outDir, cOutDir, prevDir } = require('./lib.cjs');
const sprite = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../src/data/sprite.json'), 'utf8'));
const rgb = (h) => P.rgb(parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16));
const K = Object.fromEntries(Object.entries(sprite.palette).map(([k, v]) => [k, rgb(v)]));
Object.assign(K, { V: rgb('#5c3d27'), Z: rgb('#7d5434'), X: rgb('#4a301d'), O: rgb('#c99a63'), j: rgb('#a8784a'), L: rgb('#94b0c2'), l: rgb('#7a8ea3'), x: rgb('#d4dde6'), W: rgb('#f4f4f4'), R: rgb('#b13e53'), w: rgb('#c9d4dc'), n: rgb('#333c57'), y: rgb('#ffcd75') });
const FX = 270, HX = 210, HY = 89, LOG_TOP = 119, GROUND = 123, SHIFT = 2, CX = HX + 12, LOG_X = HX - 9, LOG_W = 38;
const seg = (x, y, a, c) => { const dx = c[0] - a[0], dy = c[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - (a[0] + dx * t), y - (a[1] + dy * t)); };
const mk = () => new Uint8Array(W * H);
const has = (m, x, y) => x >= 0 && y >= 0 && x < W && y < H && m[y * W + x] === 1;
function rect(x0, x1, y0, y1) { const m = mk(); for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) m[y * W + x] = 1; return m; }
const cap = (a, c, r) => { const m = mk(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (seg(x + 0.5, y + 0.5, a, c) <= r) m[y * W + x] = 1; return m; };
const union = (...ms) => { const m = mk(); ms.forEach((q) => { for (let i = 0; i < m.length; i++) m[i] |= q[i]; }); return m; };
const shift = (m, dy) => { const o = mk(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y * W + x] && y + dy >= 0 && y + dy < H) o[(y + dy) * W + x] = 1; return o; };
const outline = (b, m, col, skip) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (m[y * W + x]) continue; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (has(m, x + dx, y + dy)) { if (!skip || !skip(x, y)) b.pset(x, y, col); break; } } };

// ---------- rig (mismos huesos de la silueta aprobada) ----------
const R = {
  torso: union(cap([CX, 108.5], [CX, 114.5], 5.6), cap([CX, 114.5], [CX, 116.5], 4.2)),
  armL: cap([CX - 6, 109.5], [CX - 6.3, 113], 1.6), armR: cap([CX + 6, 109.5], [CX + 6.3, 113], 1.6),
  foreL: cap([CX - 6.3, 113], [CX - 2.2, 111.5], 1.5), foreR: cap([CX + 6.3, 113], [CX + 2.2, 111.5], 1.5),
  // piernas como las del chibi del hero: anchas y cortas (cada una de 6 celdas, casi el ancho del torso), pantalón `p` y zapatos `o`, juntas (1 celda entre ellas).
  // Se dibujan en coordenadas del personaje (suelo en y = 121) y la salida baja todo 2 filas.
  thighL: rect(CX - 6, CX, 114, 117), thighR: rect(CX + 1, CX + 7, 114, 117),
  shinL: rect(CX - 6, CX, 117, 120), shinR: rect(CX + 1, CX + 7, 117, 120),
  footL: rect(CX - 6, CX, 120, 122), footR: rect(CX + 1, CX + 7, 120, 122),
};
for (const k of ['torso']) for (let y = 117; y < H; y++) for (let x = 0; x < W; x++) R[k][y * W + x] = 0;   // (en coordenadas del personaje)
const MUG = { x: CX - 3, y: 108 };
const rows = (s) => s.split('/').map((r) => [...r]);

// ---------- cabeza del hero, de frente; el parpadeo cierra los ojos ----------
const headGrid = sprite.grid.slice(0, 19).map((r) => [...r]);
const headBlink = headGrid.map((r) => [...r]);
const eyeRow = sprite.meta.eyeRow;
for (let y = eyeRow - 1; y <= eyeRow + 1; y++) for (let x = 0; x < 24; x++) if (headBlink[y][x] === 'e') headBlink[y][x] = y === eyeRow + 1 ? 'k' : 's';

// ---------- parte alta: torso, brazos, taza, manos y cabeza (dy = respiración) ----------
function paintUp(buf, dy, blink) {
  const body = union(shift(R.torso, dy)), arms = union(shift(R.armL, dy), shift(R.armR, dy), shift(R.foreL, dy), shift(R.foreR, dy));
  const put = (x, y, c) => buf.pset(x, y + dy, c);
  outline(buf, body, K.k, (x, y) => has(arms, x, y));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (has(body, x, y)) {
    const yy = y - dy; let c = K.t;
    if (x <= CX - 4) c = K.T;                                   // lado de la sombra (izquierda)
    if (yy >= 114) c = K.p;                                      // cadera: pantalón (el del chibi)
    if (yy <= 109 && Math.abs(x + 0.5 - CX) <= 2.5) c = yy === 108 ? K.d : K.c;   // cuello de la camiseta
    buf.pset(x, y, c);
  }
  // brazos: manga con contorno propio (sombra a la izquierda y abajo)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (has(arms, x, y)) continue; for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (has(arms, x + ox, y + oy)) { buf.pset(x, y, has(body, x, y) ? K.T : K.k); break; } }   // sobre el torso el contorno del brazo es solo la sombra de la camiseta; si fuera negro parecería un chaleco
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (has(arms, x, y)) buf.pset(x, y, (!has(arms, x - 1, y) || !has(arms, x, y + 1)) ? K.T : K.t);
  // taza (6×5): blanca con franja roja y asa a la derecha; las manos la sostienen por los lados
  ['.kkkk.', 'kWWWWk', 'kWRRWk', 'kWWWWk', '.kkkk.'].forEach((r, yy) => [...r].forEach((ch, xx) => { if (ch !== '.') put(MUG.x + xx, MUG.y + yy, K[ch]); }));
  [[MUG.x - 1, MUG.y + 2], [MUG.x - 1, MUG.y + 3], [MUG.x, MUG.y + 3]].forEach(([x, y]) => put(x, y, K.s));
  [[MUG.x + 6, MUG.y + 2], [MUG.x + 6, MUG.y + 3], [MUG.x + 5, MUG.y + 3]].forEach(([x, y]) => put(x, y, K.d));
  // cabeza
  (blink ? headBlink : headGrid).forEach((r, y) => r.forEach((ch, x) => { if (ch !== '.') put(HX + x, HY + y, K[ch]); }));
}

// ---------- piernas (delante del tronco, estáticas) ----------
function paintLegs(buf) {
  const sides = [['L', -1], ['R', 1]];
  const legs = union(R.thighL, R.thighR, R.shinL, R.shinR, R.footL, R.footR);
  outline(buf, legs, K.k);
  for (let y = 114; y <= 121; y++) for (let x = 0; x < W; x++) if (has(legs, x, y)) {
    let c = K.p;                                                                       // pantalón y zapatos con la paleta del chibi: p y o
    if (!has(legs, x, y - 1)) c = K.c;                                                // luz de arriba en las rodillas
    if (y >= 120) c = K.o;                                                            // zapatos
    buf.pset(x, y, c);
  }
}

// ---------- tronco, laptop y pingüino ----------
function paintLow(buf) {
  const mid = LOG_W - 5, grain = (s, a) => [...s].map((ch, i) => (a.includes(i) ? 'Z' : ch)).join('');
  ['.k' + 'k'.repeat(mid) + 'kkkk', '.k' + 'Z'.repeat(mid) + 'kjjk', 'kV' + grain('V'.repeat(mid), [4, 15, 28]) + 'kOjOk', 'kV' + grain('V'.repeat(mid), [9, 20]) + 'kOjOk', 'kV' + grain('V'.repeat(mid), [6, 24]) + 'kOjOk', '.k' + 'V'.repeat(mid) + 'kjjk', '..k' + 'X'.repeat(mid - 1) + 'kkkk'].map((r) => r.slice(0, LOG_W + 1)).filter((_, i) => [0, 1, 2, 4, 6].includes(i))
    .forEach((row, yy) => [...row].forEach((ch, xx) => { if (ch !== '.') buf.pset(LOG_X + xx, LOG_TOP + yy, K[ch]); }));
  ['.kkkkkkkk.', 'kLLLLLLLLk', 'kllllxlllk', 'kkkkkkkkkk'].forEach((row, yy) => [...row].forEach((ch, xx) => { if (ch !== '.') buf.pset(HX - 8 + xx, LOG_TOP - 4 + yy, K[ch]); }));
  ['..nnn..', '.nWnWn.', '.nnynn.', 'nnWWWnn', 'nWWWWWn', '.WWWWW.', '.wWWWw.', '.yy.yy.'].forEach((row, yy) => [...row].forEach((ch, xx) => { if (ch !== '.') buf.pset(HX + 32 + xx, GROUND - 7 + yy, K[ch]); }));
}

const low = new P.Buf(W, H); paintLow(low);
const legs = new P.Buf(W, H); paintLegs(legs);
const FR = [[0, false], [-1, false], [0, true]];
const up = FR.map(([dy, bl]) => { const b = new P.Buf(W, H); paintUp(b, dy, bl); return b; });

// ---------- borde de luz: 1 px naranja en el borde derecho de cada tramo (mira a la fogata); más débil con la distancia ----------
const solid = (b, x, y) => x >= 0 && y >= 0 && x < W && y < H && (b.px[y * W + x] >>> 24) !== 0;
const rimOn = (target, comps) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!(target.px[y * W + x] >>> 24) || comps.some((c) => solid(c, x + 1, y))) continue; const d = FX - x; const c = d < 24 ? C.fire : d < 44 ? ((x + y) % 2 ? C.fire : C.ember) : ((x * 7 + y * 3) % 3 ? C.ember : 0); if (c) target.pset(x, y, c); } };
const copy = (b) => { const o = new P.Buf(W, H); o.px.set(b.px); return o; };
const upR = up.map((u) => { const t = copy(u); rimOn(t, [u, legs, low]); return t; });
const legsR = copy(legs); rimOn(legsR, [legs, up[0], low]);
const lowR = copy(low); rimOn(lowR, [low, up[0], legs]);

// el personaje (cuerpo y piernas) baja SHIFT filas: así los pies tocan el suelo y las rodillas quedan sobre el tronco
const down = (b) => { const o = new P.Buf(W, H); for (let y = H - 1; y >= SHIFT; y--) for (let x = 0; x < W; x++) o.px[y * W + x] = b.px[(y - SHIFT) * W + x]; return o; };
for (let i = 0; i < upR.length; i++) upR[i] = down(upR[i]);
const legsS = down(legsR);

// ---------- salida ----------
const lowBox = P.bounds(lowR), legsBox = P.bounds(legsS);
P.save(P.crop(lowR, lowBox.x, lowBox.y, lowBox.w, lowBox.h), `${cOutDir}/camp-crew-low.png`);
P.save(P.crop(legsS, legsBox.x, legsBox.y, legsBox.w, legsBox.h), `${cOutDir}/camp-crew-legs.png`);
const UP = { x: HX - 1, y: HY - 2, w: 27, h: 33 };
const sheet = new P.Buf(UP.w * upR.length, UP.h);
upR.forEach((u, i) => sheet.sprite(P.crop(u, UP.x, UP.y, UP.w, UP.h), i * UP.w, 0));
P.save(sheet, `${cOutDir}/camp-crew-up.png`);
fs.writeFileSync(`${cOutDir}/crew.meta.json`, JSON.stringify({ low: lowBox, legs: legsBox, up: { ...UP, frames: upR.length }, head: { x: HX, y: HY }, logTop: LOG_TOP }));

// ---------- preview ----------
const bg = () => { const s = new P.Buf(W, H);
  s.sprite(P.load(`${cOutDir}/sky-bands.png`), 0, 0); s.sprite(P.load(`${cOutDir}/stars.png`), 0, 0);
  for (const n of ['mountains-far', 'mountains-mid', 'mountains-near']) s.sprite(P.load(`${outDir}/${n}.png`), 0, 0);
  s.sprite(P.load(`${outDir}/ground-base.png`), 0, 121); s.sprite(P.load(`${cOutDir}/path.png`), 24, 121); s.sprite(P.load(`${cOutDir}/ground-deco.png`), 0, 116); return s; };
const scene = (i, fire) => { const s = bg(); s.sprite(P.load(`${cOutDir}/camp-crew-low.png`), lowBox.x, lowBox.y); s.sprite(P.crop(sheet, i * UP.w, 0, UP.w, UP.h), UP.x, UP.y); s.sprite(P.load(`${cOutDir}/camp-crew-legs.png`), legsBox.x, legsBox.y);
  if (fire) { const f = JSON.parse(fs.readFileSync(`${cOutDir}/fire.meta.json`, 'utf8')); s.sprite(P.load(`${cOutDir}/camp-base.png`), f.base.x, f.base.y); s.sprite(P.crop(P.load(`${cOutDir}/camp-fire.png`), 0, 0, 16, 12), f.fire.x, f.fire.y); s.sprite(P.load(`${cOutDir}/camp-front.png`), f.front.x, f.front.y); } return s; };
const labels = ['REPOSO A', 'RESPIRA B (SUBE 1)', 'PARPADEO C'];
P.save(P.sheet([
  { buf: P.crop(scene(0, true), 190, 76, 120, 52), label: 'ESCENA DE FRENTE X4 (CON FOGATA)', scale: 4 },
  ...[0, 1, 2].map((i) => ({ buf: P.crop(scene(i), 198, 84, 54, 42), label: labels[i] + ' X10', scale: 10 })),
], { cols: 2, gap: 10 }), `${prevDir}/frente2-color.png`);
const sz = (f) => fs.statSync(`${cOutDir}/${f}`).size;
console.log('low', lowBox, 'legs', legsBox, 'bytes', sz('camp-crew-low.png'), sz('camp-crew-up.png'), sz('camp-crew-legs.png'));
