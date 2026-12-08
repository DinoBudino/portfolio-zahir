/**
 * Paso 9 — efectos: luciérnagas (punto de 1 px + halo de 1 px, 2 frames de pulso), estrella fugaz (6 frames) y chispas de la chimenea (4 frames).
 * Las luciérnagas se mueven por CSS (translate suave); aquí solo se dibuja el sprite y se fijan sus posiciones.
 */
const fs = require('fs');
const { P, W, H, C, outDir, prevDir } = require('./lib.cjs');
const { scene, skyLayers, load } = require('./compose.cjs');
const rgb = (h) => P.rgb(parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16));
const E = rgb('#a4a4b4'); // gris medio de la piedra de la cabaña: escalón intermedio de la cola

// ---------- 1) luciérnaga: 2 frames de 3×3 (brillante con halo / apagada) ----------
const fly = (on) => { const b = new P.Buf(3, 3); if (on) { b.pset(1, 1, C.fireHi); for (const [x, y] of [[1, 0], [0, 1], [2, 1], [1, 2]]) b.pset(x, y, C.ember); } else b.pset(1, 1, C.fire); return b; };
const flySheet = new P.Buf(6, 3); flySheet.sprite(fly(true), 0, 0); flySheet.sprite(fly(false), 3, 0);
P.save(flySheet, `${outDir}/firefly.png`);
// anclas (centro del punto) y rutas de ida y vuelta [dx, dy] para el CSS; las del centro se quedan lejos de la cabaña y del cartel
const FLIES = [
  { x: 132, y: 113, dx: 10, dy: -4, t: 9 }, { x: 156, y: 107, dx: -8, dy: 5, t: 11 }, { x: 177, y: 115, dx: 9, dy: -6, t: 8 }, { x: 197, y: 101, dx: -7, dy: 4, t: 12 },
  { x: 307, y: 99, dx: 6, dy: 5, t: 10 }, { x: 314, y: 113, dx: -6, dy: -5, t: 9 }, { x: 238, y: 125, dx: 8, dy: -3, t: 13 },
];

// ---------- 2) estrella fugaz: 6 frames de 60×30, baja a la izquierda con pendiente 1:2 ----------
const FW = 60, FH = 30;
const TAIL = [2, 7, 12, 12, 8, 4];
const star = (i) => {
  const b = new P.Buf(FW, FH), hx = 54 - 10 * i, hy = 2 + 5 * i;
  for (let j = 0; j <= TAIL[i]; j++) {
    const x = hx + j, y = hy - Math.floor(j / 2); if (x >= FW || y < 0) continue;
    const dim = i >= 4; // al final se apaga
    const c = j < 2 ? (dim ? C.moonShade : C.moon) : j < 5 ? (dim ? E : C.moonShade) : j < 9 ? E : C.haze;
    b.pset(x, y, c);
  }
  return b;
};
const starFrames = [0, 1, 2, 3, 4, 5].map(star);
const starSheet = new P.Buf(FW * 6, FH); starFrames.forEach((f, i) => starSheet.sprite(f, i * FW, 0));
P.save(starSheet, `${outDir}/shooting-star.png`);
const STAR_AT = [196, 6];

// ---------- 3) chispas de la chimenea: 4 frames de 16×22, 3 chispas desfasadas que suben y se apagan ----------
const SW = 16, SH = 22;
const SPK = [{ x: 7, ph: 0 }, { x: 10, ph: 2 }, { x: 4, ph: 1 }];
const spark = (f) => { const b = new P.Buf(SW, SH); for (const s of SPK) { const st = (f + s.ph) % 4, y = 20 - 5 * st, x = s.x + [0, 0, 1, 1][st]; b.pset(x, y, st < 2 ? C.fireHi : st === 2 ? C.fire : C.ember); } return b; };
const sparkFrames = [0, 1, 2, 3].map(spark);
const sparkSheet = new P.Buf(SW * 4, SH); sparkFrames.forEach((f, i) => sparkSheet.sprite(f, i * SW, 0));
P.save(sparkSheet, `${outDir}/sparks.png`);
const SPARK_AT = [282, 46]; // el borde de la chimenea (abs y 67) queda en la fila 21 del sprite

const allowed = new Set([...Object.values(C), E]);
[flySheet, starSheet, sparkSheet].forEach((b, i) => { for (const v of b.px) if (v >>> 24 && !allowed.has(v)) throw new Error('color fuera de paleta en ' + i); });
fs.writeFileSync(`${outDir}/effects.meta.json`, JSON.stringify({ fireflies: { w: 3, h: 3, frames: 2, list: FLIES }, shootingStar: { x: STAR_AT[0], y: STAR_AT[1], w: FW, h: FH, frames: 6 }, sparks: { x: SPARK_AT[0], y: SPARK_AT[1], w: SW, h: SH, frames: 4 } }));

// ---------- preview ----------
const lm = JSON.parse(fs.readFileSync(`${outDir}/light.meta.json`, 'utf8')), im = JSON.parse(fs.readFileSync(`${outDir}/interior.meta.json`, 'utf8')), ex = JSON.parse(fs.readFileSync(`${outDir}/exterior.meta.json`, 'utf8')), gm = JSON.parse(fs.readFileSync(`${outDir}/ground.meta.json`, 'utf8')), cl = JSON.parse(fs.readFileSync(`${outDir}/clouds.meta.json`, 'utf8'));
const frame = (sheet, i, w, h) => P.crop(sheet, i * w, 0, w, h);
const CX = 218, CY = 63;
const cabRef = P.load(`${prevDir}/cabin-ref.png`);
const bs = new P.Buf(82, 58); bs.sprite(cabRef, 0, 0);
for (let y = 37; y <= 40; y++) for (let xx = 44; xx <= 47; xx++) { const p = bs.get(xx, y), rr = p & 255, g = (p >> 8) & 255, bb = (p >> 16) & 255; if (rr > 140 && Math.abs(rr - g) < 25 && Math.abs(g - bb) < 25) bs.pset(xx, y, bs.get(xx + 4, y)); }
const fireSh = load('fire'), poolSh = load('light-pool'), rimL = load('light-rim'), glow = load('laptop-glow'), steam = load('steam'), plant = load('plant'), lamp = load('lantern');
const cabin = (f) => { const c = new P.Buf(82, 58); c.sprite(bs, 0, 0); const h = new P.Buf(9, 10); h.rect(0, 0, 8, 9, rgb('#120c0a')); c.sprite(h, 66, 44); c.sprite(frame(fireSh, f % 3, 9, 7), 66, 46); c.sprite(glow, im.glow.x, im.glow.y); c.sprite(frame(steam, f % 3, 4, 6), im.steam.x, im.steam.y); c.sprite(plant, im.plant.x, im.plant.y); return c; };
const L = (n, k) => [load(n), ex[k].x, ex[k].y];
function full(f, withStar = null) {
  const list = [...skyLayers(0), [load('cloud-b'), cl.b.x, cl.b.y], [load('cloud-a'), cl.a.x, cl.a.y], [load('mountains-far')], [load('mountains-mid')], [load('mountains-near')], [load('pines')],
    L('lantern-halo', 'halo'), [cabin(f), CX, CY], [load('ground-base'), 0, gm.base.y], [frame(poolSh, f % 3, 124, 7), lm.pool.x, lm.pool.y], L('path', 'path'), [load('ground-deco'), 0, gm.deco.y], [rimL], L('lantern-post', 'lanternPost'), [frame(lamp, f % 2, 5, 8), ex.lantern.x, ex.lantern.y], L('sign', 'sign')];
  FLIES.forEach((fl, i) => list.push([frame(flySheet, (i + f) % 2, 3, 3), fl.x - 1, fl.y - 1]));
  list.push([sparkFrames[f % 4], SPARK_AT[0], SPARK_AT[1]]);
  if (withStar !== null) list.push([starFrames[withStar], STAR_AT[0], STAR_AT[1]]);
  return scene(list);
}
const s = full(1, 2);
const win = P.crop(s, 80, 0, 240, H);
for (let y = 0; y < H; y++) for (let xx = 0; xx < 240; xx++) { const t = Math.min(1, Math.max(0, 1 - (xx - 80) / 70)), a = 0.92 * t; if (a > 0) { const p = win.px[y * 240 + xx], mx = (c, d) => Math.round(c * (1 - a) + d * a); win.px[y * 240 + xx] = P.rgb(mx(p & 255, 20), mx((p >> 8) & 255, 18), mx((p >> 16) & 255, 28)); } }
const skyOnly = (i) => { const b = scene([...skyLayers(0), [load('cloud-b'), cl.b.x, cl.b.y], [load('cloud-a'), cl.a.x, cl.a.y], [load('mountains-far')], [starFrames[i], STAR_AT[0], STAR_AT[1]]]); return P.crop(b, STAR_AT[0] - 6, STAR_AT[1] - 2, FW + 12, FH + 14); };
const items = [{ buf: s, label: 'ESCENA COMPLETA X4 (FRAME 2, ESTRELLA EN FRAME 3)', scale: 4 }, { buf: win, label: 'VENTANA DEL HERO A 1440 (X5)', scale: 5 }];
for (let i = 0; i < 6; i++) items.push({ buf: skyOnly(i), label: 'ESTRELLA FUGAZ FRAME ' + (i + 1) + ' X6', scale: 6 });
for (let i = 0; i < 4; i++) items.push({ buf: P.crop(full(i), 276, 40, 26, 32), label: 'CHISPAS FRAME ' + (i + 1) + ' X10', scale: 10 });
items.push({ buf: P.crop(full(0), 120, 94, 100, 34), label: 'LUCIERNAGAS (BRILLANTES Y APAGADAS) X8', scale: 8 }, { buf: flySheet, label: 'LUCIERNAGA 2 FRAMES X24', scale: 24 });
P.save(P.sheet(items, { cols: 4, gap: 10 }), `${prevDir}/paso9-efectos.png`);
const sz = (f) => fs.statSync(`${outDir}/${f}`).size;
console.log('firefly', sz('firefly.png'), 'star', sz('shooting-star.png'), 'sparks', sz('sparks.png'));
