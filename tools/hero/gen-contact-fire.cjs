/** Contacto · capa 6 — la fogata: claro de tierra quemada, anillo de piedras (mitad detrás, mitad delante), leños y el fuego de 3 cuadros del hero.
 *  Las chispas son las del hero. La luz cálida sobre el suelo y los personajes va en la capa 7. */
const fs = require('fs');
const { P, W, H, C, rng, outDir, cOutDir, prevDir } = require('./lib.cjs');
const { compose } = require('./contact-compose.cjs');
const rgb = (h) => P.rgb(parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16));
const K = { k: rgb('#1a1c2c'), V: rgb('#5c3d27'), Z: rgb('#7d5434'), X: rgb('#4a301d'), O: rgb('#c99a63'), S: rgb('#80808f'), c: rgb('#5b5b6b'), E: rgb('#a4a4b4'), e: C.ember, d: C.dirt, f: C.fire, h: C.fireHi };
const FX = 270, GROUND = 121;
const r = rng(5);
const hsh = (x, y) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

// el lienzo de la base cubre x 244–280, y 118–127
const BX = 252, BY = 118, BW = 37, BH = 10;
const base = new P.Buf(BW, BH), front = new P.Buf(BW, BH);
const px = (b, x, y, c) => b.pset(x - BX, y - BY, c);
// ---------- tierra quemada: elipse irregular; centro de ceniza oscura y borde de brasa, con dithering irregular ----------
for (let y = 119; y <= 126; y++) for (let x = BX; x < BX + BW; x++) {
  const u = (x - FX) / 15.5, v = (y - 123) / 3.6, d = u * u + v * v;
  if (d < 0.45) px(base, x, y, K.d);
  else if (d < 1.0 && hsh(x, y) < (1.0 - d) / 0.55 * 0.95 + 0.05) px(base, x, y, d < 0.75 ? K.d : K.e);
}
// ---------- piedras del anillo: 10 sobre una elipse; las de atrás (arriba) van en la base, las de delante tapan el borde del fuego ----------
const stone = (b, x, y, big) => {
  const w = big ? 4 : 3;
  for (let j = 0; j < 2; j++) for (let i = 0; i < w; i++) { if (i === 0 && j === 0) continue; px(b, x + i, y + j, j === 0 ? K.S : K.c); }
  if (big) px(b, x + 1, y, K.E);
};
const N = 12;
for (let i = 0; i < N; i++) {
  const a = (i / N) * Math.PI * 2 + 0.2, sx = Math.round(FX + Math.cos(a) * 14.5 - 1.5), sy = Math.round(123 + Math.sin(a) * 3.6 - 1);
  stone(Math.sin(a) < 0 ? base : front, sx, sy, i % 3 === 0);
}
// ---------- leños: tres troncos cruzados bajo el fuego, con las puntas encendidas ----------
const logs = [
  '..kkkkkkkkkkkkkk..',
  '.kZZZZZZZZZZZZZZk.',
  'kOVVXVVVVVVXVVVVOk',
  '.kXXXXXXXXXXXXXXk.',
  '..kkkkkkkkkkkkkk..',
];
logs.forEach((row, yy) => [...row].forEach((ch, xx) => { if (ch !== '.') px(base, FX - 9 + xx, 120 + yy, K[ch]); }));
[[FX - 8, 122], [FX + 7, 122]].forEach(([x, y]) => px(base, x, y, K.f)); // las puntas brillan
P.save(base, `${cOutDir}/camp-base.png`); P.save(front, `${cOutDir}/camp-front.png`);
// el fuego: se arma con los 3 cuadros del hero (9×7) solapados para que la llama sea más grande (16×12), manteniendo su animación
const hf = P.load(`${outDir}/fire.png`), fr = (i, rows) => P.crop(hf, i * 9, 0, 9, rows);
const sheet = new P.Buf(16 * 3, 12);
for (let f = 0; f < 3; f++) {
  const t = new P.Buf(16, 12);
  t.sprite(fr((f + 1) % 3, 6), 0, 6);   // lengua izquierda
  t.sprite(fr((f + 2) % 3, 6), 7, 6);   // lengua derecha
  t.sprite(fr((f + 2) % 3, 5), 4, 1);   // punta alta
  t.sprite(fr(f, 7), 3, 5);             // llama principal con su base de brasa
  sheet.sprite(t, f * 16, 0);
}
P.save(sheet, `${cOutDir}/camp-fire.png`);
const FIRE = { x: FX - 8, y: 108 };
fs.writeFileSync(`${cOutDir}/fire.meta.json`, JSON.stringify({ base: { x: BX, y: BY, w: BW, h: BH }, front: { x: BX, y: BY, w: BW, h: BH }, fire: { x: FIRE.x, y: FIRE.y, w: 16, h: 12, frames: 3 }, sparks: { x: FX - 8, y: 86, w: 16, h: 22, frames: 4 } }));

// ---------- preview ----------
const A = compose(6, { frame: 0, sparks: 2 }), B = compose(6, { frame: 1 }), Cc = compose(6, { frame: 2, sparks: 4 });
P.save(P.sheet([
  { buf: P.crop(compose(6, { frame: 0, sparks: 2 }), 150, 56, 170, 72), label: 'ESCENA HASTA LA CAPA 6, CUADRO 1 + CHISPAS X6', scale: 6 },
  { buf: P.crop(A, 244, 90, 52, 38), label: 'FOGATA CUADRO 1 X14', scale: 14 }, { buf: P.crop(B, 244, 90, 52, 38), label: 'CUADRO 2 X14', scale: 14 }, { buf: P.crop(Cc, 244, 90, 52, 38), label: 'CUADRO 3 + CHISPAS X14', scale: 14 },
], { cols: 1, gap: 10 }), `${prevDir}/contacto6-fogata.png`);
const sz = (f) => fs.statSync(`${cOutDir}/${f}`).size;
console.log('base', sz('camp-base.png'), 'front', sz('camp-front.png'));
