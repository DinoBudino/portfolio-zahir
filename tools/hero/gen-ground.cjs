/**
 * Paso 8 — suelo: base de pasto en 2 tonos (+ tierra en el borde), y una capa de detalles encima (matas, piedras, hongos, florecitas).
 * El suelo no se mueve con el parallax. Los detalles evitan la cabaña, el cartel, el camino y el farol.
 */
const fs = require('fs');
const { P, W, H, C, rng, outDir, prevDir } = require('./lib.cjs');
const { scene, skyLayers, load } = require('./compose.cjs');
const rgb = (h) => P.rgb(parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16));
const K = { R: rgb('#b13e53'), t: C.moonShade, w: C.moon, y: C.fireHi, r: C.fire, b: rgb('#73eff7'), p: rgb('#c4a0ff'), S: rgb('#80808f'), c: rgb('#5b5b6b') };
const GROUND = 121, GH = H - GROUND; // 7 filas
const r = rng(77);

// ---------- 1) base: pasto claro arriba, pasto oscuro en medio, tierra en el borde inferior (dither solo en las uniones) ----------
const base = new P.Buf(W, GH);
for (let y = 0; y < GH; y++) for (let x = 0; x < W; x++) {
  const v = (y + 0.5) / GH + (r() - 0.5) * 0.06;
  const st = P.band(v, 3, x, y, 0.2); // 0 = pasto claro, 1 = pasto oscuro, 2 = tierra
  base.pset(x, y, st === 0 ? C.grass2 : st === 1 ? C.grass1 : C.dirt);
}
for (let i = 0; i < 70; i++) { // briznas sueltas de 2 px en la zona oscura
  const x = Math.floor(r() * W), y = 2 + Math.floor(r() * 3);
  if (base.get(x, y) === C.grass1) { base.pset(x, y, C.grass2); if (r() < 0.5) base.pset(x, y + 1, C.grass2); }
}
P.save(base, `${outDir}/ground-base.png`);

// ---------- 2) detalles (320×12 desde la fila 116) ----------
const DY = 116, DH = 12;
const deco = new P.Buf(W, DH);
const at = (x, y, c) => deco.pset(x, y - DY, c);
const blocked = (x, w) => (x + w > 186 && x < 316) && !(x > 316); // zona de cartel + cabaña + farol: sin matas altas
const tuft = (x, h) => { for (let i = -1; i <= 1; i++) { const hh = i === 0 ? h : h - 1 - (r() < 0.4 ? 1 : 0); for (let k = 0; k < hh; k++) at(x + i, 120 - k, i === 0 ? C.grass2 : (k % 2 ? C.grass2 : C.grass1)); } };
let x = 4; const tufts = [];
while (x < W - 4) { if (!(x > 184 && x < 318)) { tuft(x, 2 + Math.floor(r() * 2)); tufts.push(x); } x += 7 + Math.floor(r() * 8); }
const spr = (g, x0, yBottom) => g.forEach((row, yy) => [...row].forEach((ch, xx) => { if (ch !== '.') at(x0 + xx, yBottom - (g.length - 1) + yy, K[ch]); }));
const MUSH = ['.RRR.', 'RRwRR', '..t..', '..t..'], MUSH_S = ['.R.', 'RRR', '.t.'];
const mush = [[MUSH, 179], [MUSH_S, 243], [MUSH, 150], [MUSH_S, 313]];
mush.forEach(([g, x0]) => spr(g, x0, 122));
const FLOW = { daisy: ['.w.', 'wyw', '.w.', '.g.', '.g.', '.g.', '.g.'], poppy: ['.r.', 'ryr', '.r.', '.g.', '.g.', '.g.', '.g.'], bell: ['.b.', 'bwb', '.b.', '.g.', '.g.', '.g.', '.g.'], violet: ['p.p', '.y.', 'p.p', '.g.', '.g.', '.g.', '.g.'] };
K.g = C.grass2; // tallo: pasto claro; sobre el suelo contrasta con el cielo, así que sube 2 filas por encima de la línea
const flowers = [['daisy', 97], ['violet', 118], ['poppy', 134], ['bell', 161], ['daisy', 172], ['poppy', 203?0:0]].filter(([, fx]) => fx);
flowers.forEach(([n, fx]) => spr(FLOW[n], fx, 122));
for (const sx of [58, 111, 143, 192 > 0 ? 183 : 0, 235, 297]) { // piedras de 3×2 (las de la cabaña y el camino quedan fuera)
  if (sx > 186 && sx < 318) continue;
  at(sx + 1, 123, K.S); at(sx, 124, K.c); at(sx + 1, 124, K.c); at(sx + 2, 124, K.c);
}
at(313 - 0, 123, K.S); at(312, 124, K.c); at(313, 124, K.c); at(314, 124, K.c); // una piedra a la derecha del farol, en el suelo
P.save(deco, `${outDir}/ground-deco.png`);

const allowed = new Set([...Object.values(K), ...Object.values(C)]);
[base, deco].forEach((b, i) => { for (const v of b.px) if (v >>> 24 && !allowed.has(v)) throw new Error('color fuera de paleta en ' + i); });
fs.writeFileSync(`${outDir}/ground.meta.json`, JSON.stringify({ base: { x: 0, y: GROUND, w: W, h: GH }, deco: { x: 0, y: DY, w: W, h: DH } }));

// ---------- preview ----------
const lm = JSON.parse(fs.readFileSync(`${outDir}/light.meta.json`, 'utf8')), im = JSON.parse(fs.readFileSync(`${outDir}/interior.meta.json`, 'utf8')), ex = JSON.parse(fs.readFileSync(`${outDir}/exterior.meta.json`, 'utf8')), cl = JSON.parse(fs.readFileSync(`${outDir}/clouds.meta.json`, 'utf8'));
const frame = (sheet, i, w, h) => P.crop(sheet, i * w, 0, w, h);
const CX = 218, CY = 63;
const cabRef = P.load(`${prevDir}/cabin-ref.png`);
const bs = new P.Buf(82, 58); bs.sprite(cabRef, 0, 0);
for (let y = 37; y <= 40; y++) for (let xx = 44; xx <= 47; xx++) { const p = bs.get(xx, y), rr = p & 255, g = (p >> 8) & 255, bb = (p >> 16) & 255; if (rr > 140 && Math.abs(rr - g) < 25 && Math.abs(g - bb) < 25) bs.pset(xx, y, bs.get(xx + 4, y)); }
const fireSh = load('fire'), poolSh = load('light-pool'), rimL = load('light-rim'), glow = load('laptop-glow'), steam = load('steam'), plant = load('plant'), lamp = load('lantern');
const cabin = (f) => { const c = new P.Buf(82, 58); c.sprite(bs, 0, 0); const h = new P.Buf(9, 10); h.rect(0, 0, 8, 9, rgb('#120c0a')); c.sprite(h, 66, 44); c.sprite(frame(fireSh, f % 3, 9, 7), 66, 46); c.sprite(glow, im.glow.x, im.glow.y); c.sprite(frame(steam, f % 3, 4, 6), im.steam.x, im.steam.y); c.sprite(plant, im.plant.x, im.plant.y); return c; };
const L = (n, k) => [load(n), ex[k].x, ex[k].y];
const full = (f) => scene([...skyLayers(0), [load('cloud-b'), cl.b.x, cl.b.y], [load('cloud-a'), cl.a.x, cl.a.y], [load('mountains-far')], [load('mountains-mid')], [load('mountains-near')], [load('pines')],
  L('lantern-halo', 'halo'), [cabin(f), CX, CY], [base, 0, GROUND], [frame(poolSh, f % 3, 124, 7), lm.pool.x, lm.pool.y], L('path', 'path'), [deco, 0, DY], [rimL], L('lantern-post', 'lanternPost'), [frame(lamp, f % 2, 5, 8), ex.lantern.x, ex.lantern.y], L('sign', 'sign')]);
const s = full(0);
const win = P.crop(s, 80, 0, 240, H);
for (let y = 0; y < H; y++) for (let xx = 0; xx < 240; xx++) { const t = Math.min(1, Math.max(0, 1 - (xx - 80) / 70)), a = 0.92 * t; if (a > 0) { const p = win.px[y * 240 + xx], mx = (c, d) => Math.round(c * (1 - a) + d * a); win.px[y * 240 + xx] = P.rgb(mx(p & 255, 20), mx((p >> 8) & 255, 18), mx((p >> 16) & 255, 28)); } }
const sheet = P.sheet([
  { buf: s, label: 'ESCENA COMPLETA X4', scale: 4 }, { buf: win, label: 'VENTANA DEL HERO A 1440 (X5)', scale: 5 },
  { buf: P.crop(s, 90, 108, 100, 20), label: 'SUELO IZQUIERDO X10', scale: 10 }, { buf: P.crop(s, 180, 108, 100, 20), label: 'SUELO CENTRO X10', scale: 10 }, { buf: P.crop(s, 240, 108, 80, 20), label: 'SUELO DERECHO X10', scale: 10 },
  { buf: deco, label: 'CAPA DE DETALLES X4', scale: 4 },
], { cols: 2, gap: 10 });
P.save(sheet, `${prevDir}/paso8-suelo.png`);
const sz = (f) => fs.statSync(`${outDir}/${f}`).size;
console.log('base', sz('ground-base.png'), 'deco', sz('ground-deco.png'), 'tufts', tufts.length);
