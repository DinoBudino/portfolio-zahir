/** Contacto · pose de frente — silueta en blanco y negro (codixel, paso de silueta). Sin color todavía.
 *  Chibi sentado en el tronco, de frente a la cámara, con la taza sostenida entre las dos manos a la altura del pecho (sin beber).
 *  Torso SOBRE el tronco; las piernas (cortas, en escorzo) quedan delante: muslos hacia la cámara, rodillas, espinillas y pies en el suelo.
 *  Rejilla 320×128: cabeza en (HX, HY); cara superior del tronco en y = 117; suelo en y = 123. */
const fs = require('fs');
const path = require('path');
const { P, W, H, prevDir } = require('./lib.cjs');
const sprite = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../src/data/sprite.json'), 'utf8'));
const HX = 210, HY = 89, LOG_TOP = 117, GROUND = 123, CX = HX + 12;
const BLACK = P.rgb(15, 15, 20), WHITE = P.rgb(245, 245, 245), GRAY = P.rgb(185, 185, 192), MID = P.rgb(120, 120, 128), BONE = P.rgb(225, 70, 70), ARM = P.rgb(70, 70, 82);
const mk = () => { const b = new P.Buf(W, H); b.rect(0, 0, W - 1, H - 1, WHITE); for (let x = 0; x < W; x++) { b.pset(x, 124, GRAY); b.pset(x, 125, GRAY); } return b; };
const seg = (x, y, a, c) => { const dx = c[0] - a[0], dy = c[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - (a[0] + dx * t), y - (a[1] + dy * t)); };
const capsule = (b, a, c, r, col, y0 = 0, y1 = H) => { for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) if (seg(x + 0.5, y + 0.5, a, c) <= r) b.pset(x, y, col); };

// ---------- rig (esqueleto) en celdas absolutas ----------
const RIG = {
  torso:   { a: [CX, 108.5], c: [CX, 114.5], r: 5.6 },
  shoulderL: { a: [CX - 6, 109.5], c: [CX - 6.3, 113], r: 1.6 },        // brazo (hombro → codo)
  shoulderR: { a: [CX + 6, 109.5], c: [CX + 6.3, 113], r: 1.6 },
  forearmL: { a: [CX - 6.3, 113], c: [CX - 2.2, 111.5], r: 1.5 },          // antebrazo → mano en la taza
  forearmR: { a: [CX + 6.3, 113], c: [CX + 2.2, 111.5], r: 1.5 },
  thighL:  { a: [CX - 2.5, 115.5], c: [CX - 6.2, 118], r: 2.5 },           // muslos en V hacia la cámara: las rodillas quedan más abiertas que la cadera
  thighR:  { a: [CX + 2.5, 115.5], c: [CX + 6.2, 118], r: 2.5 },
  shinL:   { a: [CX - 6.2, 118.5], c: [CX - 6.6, 121.5], r: 1.9 },
  shinR:   { a: [CX + 6.2, 118.5], c: [CX + 6.6, 121.5], r: 1.9 },
  footL:   { a: [CX - 6.6, 122.3], c: [CX - 9.3, 122.3], r: 0.8 },         // pies apuntando hacia afuera
  footR:   { a: [CX + 6.6, 122.3], c: [CX + 9.3, 122.3], r: 0.8 },
};
const MUG = { x: CX - 3, y: 108, w: 6, h: 5 };

function draw(b, withBones) {
  // tronco (gris) detrás del cuerpo: 38 de largo; las piernas quedan delante
  const LOG_X = HX - 9, LOG_W = 38;
  for (let y = LOG_TOP; y <= GROUND; y++) for (let x = LOG_X; x < LOG_X + LOG_W; x++) b.pset(x, y, MID);
  // laptop cerrado sobre el tronco, a la izquierda, y pingüino al otro lado
  for (let y = LOG_TOP - 4; y < LOG_TOP; y++) for (let x = HX - 8; x < HX + 2; x++) b.pset(x, y, BLACK);
  ['..nnn..', '.nnnnn.', '.nnnnn.', 'nnnnnnn', 'nnnnnnn', 'nnnnnnn', '.nnnnn.', '.nn.nn.'].forEach((r, yy) => [...r].forEach((ch, xx) => { if (ch !== '.') b.pset(HX + 32 + xx, GROUND - 7 + yy, BLACK); }));
  // cabeza del chibi del hero (cara completa)
  sprite.grid.slice(0, 19).forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') b.pset(HX + x, HY + y, BLACK); }));
  // cuello y torso
  for (let y = 107; y <= 108; y++) for (let x = CX - 3; x < CX + 3; x++) b.pset(x, y, BLACK);
  const t = RIG.torso; capsule(b, t.a, t.c, t.r, BLACK, 108, 116);
  for (let x = CX - 6; x < CX + 6; x++) for (let y = 109; y <= 115; y++) b.pset(x, y, BLACK);
  // brazos: se ven un poco más claros que el torso para comprobar que se separan; en la silueta final son del mismo negro
  for (const k of ['shoulderL', 'shoulderR', 'forearmL', 'forearmR']) { const r = RIG[k]; capsule(b, r.a, r.c, r.r, withBones ? ARM : BLACK, 108, 116); }
  // taza entre las manos
  for (let y = MUG.y; y < MUG.y + MUG.h; y++) for (let x = MUG.x; x < MUG.x + MUG.w; x++) b.pset(x, y, withBones ? GRAY : BLACK);
  // piernas delante del tronco
  for (const k of ['thighL', 'thighR', 'shinL', 'shinR', 'footL', 'footR']) { const r = RIG[k]; capsule(b, r.a, r.c, r.r, BLACK, 114, 123); }
  if (withBones) for (const r of Object.values(RIG)) { for (let i = 0; i <= 12; i++) b.pset(Math.floor(r.a[0] + (r.c[0] - r.a[0]) * i / 12), Math.floor(r.a[1] + (r.c[1] - r.a[1]) * i / 12), BONE); }
}
const sil = mk(); draw(sil, false);
const bones = mk(); draw(bones, true);
const crop = (b) => P.crop(b, 196, 82, 60, 46);
// medidas
let sw = 0; for (let y = 109; y <= 114; y++) { let n = 0; for (let x = HX - 2; x < HX + 26; x++) if (sil.get(x, y) === BLACK) n++; sw = Math.max(sw, n); }
P.save(P.sheet([
  { buf: crop(sil), label: 'SILUETA DE FRENTE X4 (GRIS = TRONCO Y SUELO)', scale: 4 },
  { buf: P.crop(bones, 204, 84, 40, 42), label: 'RIG X8 (ROJO = HUESOS, GRIS CLARO = TAZA)', scale: 8 },
  { buf: P.crop(sil, 204, 84, 40, 42), label: 'SILUETA X8', scale: 8 },
  { buf: crop(sil), label: 'A 1X', scale: 1 },
], { cols: 1, gap: 10 }), `${prevDir}/frente1-silueta.png`);
console.log({ cuerpoAncho: sw, cabezaAncho: 24, cuerpoSobreTronco: LOG_TOP - 108, cabezaAlto: 19 });
