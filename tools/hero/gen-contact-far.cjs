/** Contacto · capa 5 — la cabaña de la portada, lejos: silueta diminuta sobre la loma con una sola ventana encendida. */
const fs = require('fs');
const { P, W, H, C, cOutDir, prevDir } = require('./lib.cjs');
const { compose } = require('./contact-compose.cjs');
const K = { k: C.sky1, m: C.mtnNear, y: C.fireHi, r: C.fire, e: C.ember };
const rows = [
  '...........kk....',
  '.......kkk.kk....',
  '.....kkkkkkkkk...',
  '...kkkkkkkkkkkk..',
  '.kkkkkkkkkkkkkkk.',
  'kkkkkkkkkkkkkkkkk',
  '.kkkkkkkkkkkkkkk.',
  '.kkkkyykkkkkkkkk.',   // ventana
  '.kkkkyykkkkkkkkk.',
  '.kkkkkkkkkkkkkkk.',
  'mmmmmmmmmmmmmmmmm',   // loma bajo la cabaña, del tono de la montaña cercana
  '.mmmmmmmmmmmmmmm.',
  '..mmmmmmmmmmmmm..',
  '...mmmmmmmmmmm...',
  '....mmmmmmmmm....',
];
const b = new P.Buf(17, rows.length);
rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') b.pset(x, y, K[ch]); }));
const CX = 187, CY = 94; // base sobre la loma de las montañas cercanas, a la izquierda del personaje
P.save(b, `${cOutDir}/far-cabin.png`);
fs.writeFileSync(`${cOutDir}/far.meta.json`, JSON.stringify({ cabin: { x: CX, y: CY, w: b.w, h: b.h } }));

const s = compose(4);
const noCabin = (() => { fs.renameSync(`${cOutDir}/far-cabin.png`, `${cOutDir}/_f.png`); const t = compose(4); fs.renameSync(`${cOutDir}/_f.png`, `${cOutDir}/far-cabin.png`); return t; })();
P.save(P.sheet([
  { buf: P.crop(s, 100, 60, 220, 68), label: 'ESCENA HASTA LA CAPA 5 X5', scale: 5 },
  { buf: P.crop(s, 170, 82, 50, 30), label: 'CABANA LEJANA X14', scale: 14 },
  { buf: P.crop(noCabin, 170, 82, 50, 30), label: 'SIN CABANA (PARA COMPARAR) X14', scale: 14 },
], { cols: 1, gap: 10 }), `${prevDir}/contacto5-cabana.png`);
console.log('bytes', fs.statSync(`${cOutDir}/far-cabin.png`).size);
