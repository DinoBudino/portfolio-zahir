/**
 * Paso 7 — exterior: farol encendido (llama de 2 frames + halo), cartel de madera "ZAHIR" con el estilo de los letreros de Experiencia
 * (tablón #6e4630, borde #4a2e1f, clavos #d8cfa8, sombra dura) y camino de piedras desde la cabaña hasta el borde inferior.
 */
const fs = require('fs');
const { P, W, H, C, rng, outDir, prevDir } = require('./lib.cjs');
const { scene, skyLayers, load } = require('./compose.cjs');
const rgb = (h) => P.rgb(parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16));
const K = { k: rgb('#1a1c2c'), e: C.ember, f: C.fire, h: C.fireHi, w: rgb('#6e4630'), b: rgb('#4a2e1f'), n: rgb('#d8cfa8'), t: C.moon, s: rgb('#0c0b12'), S: rgb('#80808f'), C: rgb('#5b5b6b'), E: rgb('#a4a4b4') };
const CX = 218, CY = 63, GROUND = 121;

// ---------- 1) cartel "ZAHIR": letras de 3×4 (la I de 1 px de ancho), ~25 % menos área de texto que antes (3×5) ----------
const FONT = { Z: ['111', '011', '110', '111'], A: ['010', '101', '111', '101'], H: ['101', '111', '101', '101'], I: ['1', '1', '1', '1'], R: ['110', '101', '110', '101'] };
const SW = 23, SH = 8, POST = 7;
const sign = new P.Buf(SW + 1, SH + 1 + POST);
sign.rect(1, 1, SW, SH, K.s);                                   // sombra dura de 1 celda
for (const px of [4, 18]) { sign.rect(px, SH - 1, px + 1, SH + POST - 1, K.b); sign.rect(px, SH, px, SH + POST - 1, K.w); } // postes
sign.rect(0, 0, SW - 1, SH - 1, K.b); sign.rect(1, 1, SW - 2, SH - 2, K.w); // borde y tablón
sign.pset(1, 1, K.n); sign.pset(SW - 2, 1, K.n);                  // clavos arriba
let tx = 3; [...'ZAHIR'].forEach((ch) => { const g = FONT[ch]; g.forEach((r, y) => [...r].forEach((v, x) => { if (v === '1') sign.pset(tx + x, 2 + y, K.t); })); tx += g[0].length + 1; });
P.save(sign, `${outDir}/sign.png`);
const SIGN_AT = [190, 111];                                       // el tablón queda en filas 111–118 y los postes entran al suelo hasta la 125

// ---------- 2) farol colgado de un poste: 2 frames de llama + halo ----------
const LAMP = [
  ['.kkk.', 'kkkkk', 'kfffk', 'kfhfk', 'kfhfk', 'kfffk', 'kkkkk', '.kkk.'],
  ['.kkk.', 'kkkkk', 'keeek', 'kfffk', 'kfhfk', 'kfffk', 'kkkkk', '.kkk.'],
];
const lampFrames = LAMP.map((g) => { const b = new P.Buf(5, 8); g.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') b.pset(x, y, K[ch]); })); return b; });
const lampSheet = new P.Buf(10, 8); lampFrames.forEach((f, i) => lampSheet.sprite(f, i * 5, 0));
P.save(lampSheet, `${outDir}/lantern.png`);
const LAMP_AT = [303, 107];                                       // cuerpo del farol (5×8)
const post = new P.Buf(9, 19);                                    // poste con brazo y cadena (static)
post.rect(0, 2, 1, 18, K.b); post.rect(0, 2, 0, 18, K.w);         // poste de 2 px
post.rect(0, 0, 5, 1, K.b); post.pset(5, 2, K.b);                 // brazo (hacia la derecha) y cadena
P.save(post, `${outDir}/lantern-post.png`);
const POST_AT = [300, 104];
const halo = new P.Buf(17, 17);                                   // halo: damero de ember alrededor de la llama (centro del farol = (8,8))
for (let y = 0; y < 17; y++) for (let x = 0; x < 17; x++) {
  const d = Math.hypot(x - 8, y - 8);
  if (x >= 6 && x <= 10 && y >= 4 && y <= 11) continue;          // el cuerpo del farol va encima
  if (d < 5 && (x + y) % 2 === 0) halo.pset(x, y, C.ember);
  else if (d < 7.5 && x % 2 === 0 && y % 2 === 0) halo.pset(x, y, C.ember);
}
P.save(halo, `${outDir}/lantern-halo.png`);
const HALO_AT = [LAMP_AT[0] + 2 - 8, LAMP_AT[1] + 3 - 8];

// ---------- 3) camino de losetas irregulares (3 tamaños, huecos de pasto) bajo el frente de la cabaña, de izquierda al hogar ----------
const PW = 86, PH = 7, PATH_AT = [214, GROUND];
const path = new P.Buf(PW, PH), r = rng(58);
const SIZES = [[7, 3], [5, 2], [4, 2], [6, 3], [3, 2], [5, 3]]; // [ancho, alto]
const slab = (w, h) => {
  const b = new P.Buf(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (w >= 4 && (x === 0 || x === w - 1) && (y === 0 || y === h - 1)) continue; // esquinas redondeadas
    b.pset(x, y, y === 0 ? K.S : K.C);
  }
  if (w >= 5 && r() < 0.7) b.pset(1 + Math.floor(r() * (w - 3)), 0, K.E);       // brillo suelto en la cara de arriba
  return b;
};
let x = 1, last = -1, i = 0;
while (x < PW - 3) {
  let k; do { k = Math.floor(r() * SIZES.length); } while (k === last); last = k;
  const [w, h] = SIZES[k], wiggle = Math.round(1.1 * Math.sin(x / 8) + (r() - 0.5) * 1.6);
  const y = Math.max(1, Math.min(PH - h, 2 + wiggle));
  path.sprite(slab(w, h), x, y);
  x += w + 1 + (r() < 0.4 ? 1 : 0); i++;
}
P.save(path, `${outDir}/path.png`);

const allowed = new Set([...Object.values(K), ...Object.values(C)]);
[sign, lampSheet, post, halo, path].forEach((b, i) => { for (const v of b.px) if (v >>> 24 && !allowed.has(v)) throw new Error('color fuera de paleta en capa ' + i); });
fs.writeFileSync(`${outDir}/exterior.meta.json`, JSON.stringify({ sign: { x: SIGN_AT[0], y: SIGN_AT[1], w: SW + 1, h: SH + 1 + POST }, lantern: { x: LAMP_AT[0], y: LAMP_AT[1], w: 5, h: 8, frames: 2 }, lanternPost: { x: POST_AT[0], y: POST_AT[1], w: 9, h: 19 }, halo: { x: HALO_AT[0], y: HALO_AT[1], w: 17, h: 17 }, path: { x: PATH_AT[0], y: PATH_AT[1], w: PW, h: PH } }));

// ---------- preview ----------
const lm = JSON.parse(fs.readFileSync(`${outDir}/light.meta.json`, 'utf8')), im = JSON.parse(fs.readFileSync(`${outDir}/interior.meta.json`, 'utf8')), cl = JSON.parse(fs.readFileSync(`${outDir}/clouds.meta.json`, 'utf8'));
const frame = (sheet, i, w, h) => P.crop(sheet, i * w, 0, w, h);
const cabRef = P.load(`${prevDir}/cabin-ref.png`);
const base = new P.Buf(82, 58); base.sprite(cabRef, 0, 0);
for (let y = 37; y <= 40; y++) for (let x = 44; x <= 47; x++) { const p = base.get(x, y), rr = p & 255, g = (p >> 8) & 255, bb = (p >> 16) & 255; if (rr > 140 && Math.abs(rr - g) < 25 && Math.abs(g - bb) < 25) base.pset(x, y, base.get(x + 4, y)); }
const ground = new P.Buf(W, H);
for (let y = GROUND; y < H; y++) for (let x = 0; x < W; x++) ground.pset(x, y, y === GROUND && (x * 7 % 5 < 2) ? C.grass2 : C.grass1);
const fireSh = load('fire'), poolSh = load('light-pool'), rimL = load('light-rim'), glow = load('laptop-glow'), steam = load('steam'), plant = load('plant');
function cabin(f) {
  const c = new P.Buf(82, 58); c.sprite(base, 0, 0);
  const hearth = new P.Buf(9, 10); hearth.rect(0, 0, 8, 9, rgb('#120c0a'));
  c.sprite(hearth, 66, 44); c.sprite(frame(fireSh, f % 3, 9, 7), 66, 46);
  c.sprite(glow, im.glow.x, im.glow.y); c.sprite(frame(steam, f % 3, 4, 6), im.steam.x, im.steam.y); c.sprite(plant, im.plant.x, im.plant.y);
  return c;
}
function full(f) {
  return scene([...skyLayers(0), [load('cloud-b'), cl.b.x, cl.b.y], [load('cloud-a'), cl.a.x, cl.a.y], [load('mountains-far')], [load('mountains-mid')], [load('mountains-near')], [load('pines')],
    [halo, HALO_AT[0], HALO_AT[1]], [cabin(f), CX, CY], [ground], [frame(poolSh, f % 3, 124, 7), lm.pool.x, lm.pool.y], [path, PATH_AT[0], PATH_AT[1]], [rimL],
    [post, POST_AT[0], POST_AT[1]], [lampFrames[f % 2], LAMP_AT[0], LAMP_AT[1]], [sign, SIGN_AT[0], SIGN_AT[1]]]);
}
const s = [0, 1].map(full);
const win = P.crop(s[0], 80, 0, 240, H);
for (let y = 0; y < H; y++) for (let x = 0; x < 240; x++) { const t = Math.min(1, Math.max(0, 1 - (x - 80) / 70)), a = 0.92 * t; if (a > 0) { const p = win.px[y * 240 + x], mx = (c, d) => Math.round(c * (1 - a) + d * a); win.px[y * 240 + x] = P.rgb(mx(p & 255, 20), mx((p >> 8) & 255, 18), mx((p >> 16) & 255, 28)); } }
const sheet = P.sheet([
  { buf: s[0], label: 'ESCENA X4 (SUELO PROVISIONAL)', scale: 4 },
  { buf: win, label: 'VENTANA DEL HERO A 1440 (X5)', scale: 5 },
  { buf: P.crop(s[0], 184, 100, 44, 28), label: 'CARTEL X12', scale: 12 },
  { buf: P.crop(s[0], 292, 98, 28, 30), label: 'FAROL FRAME 1 X12', scale: 12 }, { buf: P.crop(s[1], 292, 98, 28, 30), label: 'FAROL FRAME 2 X12', scale: 12 },
  { buf: P.crop(s[0], 232, 112, 50, 16), label: 'CAMINO X12', scale: 12 },
  { buf: lampSheet, label: 'FAROL X16', scale: 16 },
], { cols: 3, gap: 10 });
P.save(sheet, `${prevDir}/paso7-exterior.png`);
const sz = (f) => fs.statSync(`${outDir}/${f}`).size;
console.log('sign', sz('sign.png'), 'lantern', sz('lantern.png'), 'post', sz('lantern-post.png'), 'halo', sz('lantern-halo.png'), 'path', sz('path.png'));
