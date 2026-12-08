/** Contacto · pose de espaldas — silueta en blanco y negro (codixel, paso de silueta). Sin color todavía.
 *  Vista trasera: nuca (cabeza del chibi del hero), hombros y espalda; el tronco tapa de la cintura para abajo (sin piernas ni cadera).
 *  Coordenadas absolutas de la rejilla 320×128: cabeza en (HX, HY); la cara superior del tronco en y = 117. */
const fs = require('fs');
const path = require('path');
const { P, W, H, prevDir } = require('./lib.cjs');
const sprite = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../src/data/sprite.json'), 'utf8'));
const HX = 210, HY = 89, LOG_TOP = 117, GROUND = 123;
const BLACK = P.rgb(15, 15, 20), WHITE = P.rgb(245, 245, 245), GRAY = P.rgb(185, 185, 192), MID = P.rgb(120, 120, 128);
const b = new P.Buf(W, H); b.rect(0, 0, W - 1, H - 1, WHITE);
for (let x = 0; x < W; x++) { b.pset(x, 124, GRAY); b.pset(x, 125, GRAY); }
const px = (x, y, c) => b.pset(x, y, c);
const seg = (x, y, a, c) => { const dx = c[0] - a[0], dy = c[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - (a[0] + dx * t), y - (a[1] + dy * t)); };
const stats = {};

// ---------- tronco: más largo que el personaje; lo de abajo del cuerpo queda detrás ----------
const LOG_X = HX - 9, LOG_W = 38;
for (let y = LOG_TOP; y <= GROUND; y++) for (let x = LOG_X; x < LOG_X + LOG_W; x++) px(x, y, MID);

// ---------- cuerpo visible: hombros y espalda (de la nuca al tronco) ----------
const SH_Y0 = HY + 19, SH_Y1 = LOG_TOP - 1;       // filas 108–116
const cx = HX + 11.5;                               // el cuerpo cae bajo el centro de la cabeza (ligeramente a la izquierda)
let sw = 0;
for (let y = SH_Y0; y <= SH_Y1; y++) {
  const t = (y - SH_Y0) / (SH_Y1 - SH_Y0);          // 0 = nuca, 1 = cintura
  const half = y === SH_Y0 ? 3 : y === SH_Y0 + 1 ? 6.5 : y === SH_Y0 + 2 ? 7.5 : 8 - 0.7 * t; // cuello estrecho, hombros que caen y espalda que se afina un poco
  for (let x = Math.round(cx - half); x < Math.round(cx + half); x++) px(x, y, BLACK);
  sw = Math.max(sw, Math.round(cx + half) - Math.round(cx - half));
}
stats.hombros = sw;
// ---------- cabeza: la silueta del chibi del hero (de espaldas es toda pelo) ----------
sprite.grid.slice(0, 19).forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') px(HX + x, HY + y, BLACK); }));
// patillas de los lentes: asoman 2 celdas a cada lado a la altura de los ojos (en gris para distinguirlas del pelo en este paso)
const eyeY = HY + sprite.meta.eyeRow;
for (const [x, y] of [[HX + 1, eyeY], [HX + 0, eyeY], [HX + 22, eyeY], [HX + 23, eyeY]]) px(x, y, BLACK);
// ---------- mano levantada con la taza: asoma a la derecha de la cabeza (lado de la fogata) ----------
const hand = [HX + 21.5, HY + 17.5], shoulder = [cx + 6, SH_Y0 + 2.5];
for (let y = HY + 10; y < LOG_TOP; y++) for (let x = HX + 14; x < HX + 32; x++) if (seg(x + 0.5, y + 0.5, shoulder, hand) <= 1.6 && !(b.get(x, y) === BLACK)) px(x, y, BLACK);
const MUG = { x: HX + 24, y: HY + 12, w: 5, h: 5 };
for (let y = MUG.y; y < MUG.y + MUG.h; y++) for (let x = MUG.x; x < MUG.x + MUG.w; x++) px(x, y, BLACK);
for (let y = MUG.y + MUG.h; y < MUG.y + MUG.h + 3; y++) for (let x = MUG.x; x < MUG.x + 3; x++) px(x, y, BLACK);   // mano bajo la taza
// brazo: del hombro al codo y a la mano (por el costado, junto a la cabeza)
for (let y = HY + 18; y < LOG_TOP; y++) for (let x = HX + 15; x < HX + 30; x++) if (seg(x + 0.5, y + 0.5, [cx + 7, SH_Y0 + 4], [HX + 25.5, MUG.y + MUG.h + 1]) <= 1.7) px(x, y, BLACK);

// ---------- laptop cerrado sobre el tronco, a la izquierda, y pingüino de perfil mirando a la fogata ----------
const LAP = { x: HX - 8, y: LOG_TOP - 4, w: 10, h: 4 };
for (let y = LAP.y; y < LAP.y + LAP.h; y++) for (let x = LAP.x; x < LAP.x + LAP.w; x++) px(x, y, BLACK);
const PENG = ['..nnn..', '.nnnnn.', '.nnnnn>', 'nnnnnn.', 'nnnnnn.', 'nnnnnn.', '.nnnn..', '.nn.nn.'];  // de perfil, pico a la derecha
const PX = HX + 32, PY = GROUND - 8 + 1;   // sentado sobre el suelo junto al extremo del tronco
PENG.forEach((r, yy) => [...r].forEach((ch, xx) => { if (ch !== '.') px(PX + xx, PY + yy, BLACK); }));

// ---------- medidas ----------
let top = H, bot = 0; for (let y = 0; y < H; y++) for (let x = HX - 2; x < HX + 32; x++) if (b.get(x, y) === BLACK) { top = Math.min(top, y); }
stats.cabeza = 24; stats.cuerpoVisible = SH_Y1 - SH_Y0 + 1; stats.cabezaAlto = 19;
const crop = P.crop(b, 196, 82, 60, 46);
P.save(P.sheet([{ buf: crop, label: 'SILUETA DE ESPALDAS X4 (GRIS = TRONCO Y SUELO)', scale: 4 }, { buf: P.crop(b, 204, 84, 40, 42), label: 'ZOOM X8', scale: 8 }, { buf: crop, label: 'A 1X', scale: 1 }], { cols: 1, gap: 10 }), `${prevDir}/espalda1-silueta.png`);
console.log(stats);
