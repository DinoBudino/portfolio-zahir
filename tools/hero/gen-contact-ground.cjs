/** Contacto · capa 3 — suelo: el pasto de dos tonos del hero (se reutiliza ground-base.png), el sendero de losas que llega desde la izquierda
 *  hasta la fogata y los detalles (matas, flores, hongos, piedritas) en todo el ancho salvo el claro de la fogata. */
const fs = require('fs');
const { P, W, H, C, rng, outDir, cOutDir, prevDir, checkPalette } = require('./lib.cjs');
const rgb = (h) => P.rgb(parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16));
const K = { R: rgb('#b13e53'), t: C.moonShade, w: C.moon, y: C.fireHi, r: C.fire, b: rgb('#73eff7'), p: rgb('#c4a0ff'), S: rgb('#80808f'), c: rgb('#5b5b6b'), E: rgb('#a4a4b4'), g: C.grass2 };
const GROUND = 121, GH = H - GROUND, DY = 116, DH = 12;
const FIRE_X = 270, CLEAR = [254, 300]; // la fogata (capa 6) ocupa este claro: sin matas, flores ni piedritas

// ---------- sendero: losas irregulares de 3 tamaños con huecos de pasto, que arrancan sueltas y se juntan al llegar a la fogata ----------
const PX0 = 24, PX1 = 254, PW = PX1 - PX0, PH = GH;
const path = new P.Buf(PW, PH), r = rng(91);
const SIZES = [[7, 3], [5, 2], [4, 2], [6, 3], [3, 2], [5, 3]];
const slab = (w, h) => {
  const b = new P.Buf(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (w >= 4 && (x === 0 || x === w - 1) && (y === 0 || y === h - 1)) continue;
    b.pset(x, y, y === 0 ? K.S : K.c);
  }
  if (w >= 5 && r() < 0.7) b.pset(1 + Math.floor(r() * (w - 3)), 0, K.E);
  return b;
};
let x = 0, last = -1;
while (x < PW - 3) {
  const t = x / PW; // 0 = inicio (pocas losas chicas, más separadas) → 1 = fogata (losas completas y juntas)
  let k; do { k = Math.floor(r() * SIZES.length); } while (k === last); last = k;
  let [w, h] = SIZES[k];
  if (t < 0.25 && w > 5) { w = 4; h = 2; }
  const wiggle = Math.round(1.2 * Math.sin(x / 14) + (r() - 0.5) * 1.6);
  const y = Math.max(1, Math.min(PH - h, 2 + wiggle));
  if (t > 0.04 || r() < 0.6) path.sprite(slab(w, h), x, y);
  x += w + 1 + (r() < 0.4 ? 1 : 0) + (t < 0.25 && r() < 0.6 ? 3 : 0);
}
const onPath = (xx, w) => { for (let i = xx - 1; i < xx + w + 1; i++) for (let y = 0; y < 3; y++) if (path.get(i - PX0, y) & 0xff000000) return true; return false; };

// ---------- detalles ----------
const rr = rng(33);
const deco = new P.Buf(W, DH);
const at = (xx, y, c) => deco.pset(xx, y - DY, c);
const inClear = (xx, w = 1) => xx + w > CLEAR[0] && xx < CLEAR[1];
const tuft = (xx, h) => { for (let i = -1; i <= 1; i++) { const hh = i === 0 ? h : h - 1 - (rr() < 0.4 ? 1 : 0); for (let k = 0; k < hh; k++) at(xx + i, 120 - k, i === 0 ? C.grass2 : (k % 2 ? C.grass2 : C.grass1)); } };
for (let xx = 4; xx < W - 4; xx += 7 + Math.floor(rr() * 8)) if (!inClear(xx - 1, 3)) tuft(xx, 2 + Math.floor(rr() * 2));
const spr = (g, x0, yb) => g.forEach((row, yy) => [...row].forEach((ch, xx) => { if (ch !== '.') at(x0 + xx, yb - (g.length - 1) + yy, K[ch]); }));
const FLOW = { daisy: ['.w.', 'wyw', '.w.', '.g.', '.g.', '.g.', '.g.'], poppy: ['.r.', 'ryr', '.r.', '.g.', '.g.', '.g.', '.g.'], bell: ['.b.', 'bwb', '.b.', '.g.', '.g.', '.g.', '.g.'], violet: ['p.p', '.y.', 'p.p', '.g.', '.g.', '.g.', '.g.'] };
const MUSH = ['.RRR.', 'RRwRR', '..t..', '..t..'], MUSH_S = ['.R.', 'RRR', '.t.'];
const used = [];
const spot = (w) => { for (let t = 0; t < 400; t++) { const xx = 4 + Math.floor(rr() * (W - 8 - w)); if (!inClear(xx, w) && !onPath(xx, w) && used.every((u) => Math.abs(u - xx) > 11)) { used.push(xx); return xx; } } return -1; };
['daisy', 'violet', 'poppy', 'bell', 'daisy', 'poppy', 'bell', 'violet', 'daisy'].forEach((n) => { const sx = spot(3); if (sx >= 0) spr(FLOW[n], sx, 122); });
[MUSH, MUSH_S, MUSH, MUSH_S].forEach((g) => { const sx = spot(g[0].length); if (sx >= 0) spr(g, sx, 122); });
for (let i = 0; i < 9; i++) { const sx = spot(3); if (sx < 0) continue; at(sx + 1, 123, K.S); at(sx, 124, K.c); at(sx + 1, 124, K.c); at(sx + 2, 124, K.c); }

// sin flores ni matas detrás ni junto al personaje y su tronco (x 199–251): se verían como puntos sueltos junto a sus rodillas
for (let y = 0; y < DH; y++) for (let xx = 199; xx <= 251; xx++) if (y + DY < 121) deco.pset(xx, y, 0);

const allowed = new Set([...Object.values(K), ...Object.values(C)]);
for (const [n, b] of Object.entries({ path, 'ground-deco': deco })) { for (const v of b.px) if (v >>> 24 && !allowed.has(v)) throw new Error('color fuera de paleta en ' + n); P.save(b, `${cOutDir}/${n}.png`); }
fs.writeFileSync(`${cOutDir}/ground.meta.json`, JSON.stringify({ base: { x: 0, y: GROUND, w: W, h: GH }, path: { x: PX0, y: GROUND, w: PW, h: PH }, deco: { x: 0, y: DY, w: W, h: DH }, fire: { x: FIRE_X } }));

// ---------- preview ----------
const flipX = (b) => { const f = new P.Buf(b.w, b.h); for (let y = 0; y < b.h; y++) for (let xx = 0; xx < b.w; xx++) f.px[y * b.w + xx] = b.px[y * b.w + (b.w - 1 - xx)]; return f; };
const s = new P.Buf(W, H);
s.sprite(P.load(`${cOutDir}/sky-bands.png`), 0, 0); s.sprite(P.load(`${cOutDir}/stars.png`), 0, 0); s.sprite(P.load(`${outDir}/moon.png`), 260, 39);
for (const n of ['mountains-far', 'mountains-mid', 'mountains-near']) s.sprite(P.load(`${outDir}/${n}.png`), 0, 0);
s.sprite(flipX(P.load(`${outDir}/pines.png`)), 0, 0);
s.sprite(P.load(`${outDir}/ground-base.png`), 0, GROUND); s.sprite(path, PX0, GROUND); s.sprite(deco, 0, DY);
for (let y = DY; y < H; y++) s.pset(FIRE_X, y, y < GROUND ? C.fire : C.fireHi); // marca provisional de la fogata (capa 6)
P.save(P.sheet([
  { buf: s, label: 'ESCENA HASTA LA CAPA 3 X4 (LINEA NARANJA = DONDE IRA LA FOGATA)', scale: 4 },
  { buf: P.crop(s, 0, 108, 110, 20), label: 'INICIO DEL SENDERO X10', scale: 10 }, { buf: P.crop(s, 100, 108, 110, 20), label: 'TRAMO CENTRAL X10', scale: 10 },
  { buf: P.crop(s, 210, 108, 110, 20), label: 'LLEGADA A LA FOGATA X10', scale: 10 },
], { cols: 1, gap: 10 }), `${prevDir}/contacto3-suelo.png`);
const sz = (f) => fs.statSync(`${cOutDir}/${f}`).size;
console.log('path', sz('path.png'), 'deco', sz('ground-deco.png'), 'flores/hongos/piedras', used.length);
