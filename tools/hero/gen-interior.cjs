/**
 * Paso 6 — interior: brillo azul de la laptop en cara y lentes, vapor de la taza (3 frames), planta en el escritorio y 2.º monitor con código que sube (4 frames, opcional).
 * Coordenadas en el espacio de la cabaña (82×58); el preview la coloca en (218,63) de la rejilla 320×128.
 */
const fs = require('fs');
const { P, W, H, C, outDir, prevDir } = require('./lib.cjs');
const { scene, skyLayers, load } = require('./compose.cjs');
const CX = 218, CY = 63, GROUND = 121;
const rgb = (h) => P.rgb(parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16));
const K = { L: rgb('#94b0c2'), M: rgb('#9fd8f7'), E: rgb('#a4a4b4'), g: rgb('#38b764'), u: rgb('#ef7d57'), y: rgb('#ffcd75'), k: rgb('#1a1c2c'), N: rgb('#141a3a'), O: rgb('#c99a63'), J: rgb('#8a5a34'), S: C.moonShade, G: C.grass2, D: C.grass1 };
const cabRef = P.load(`${prevDir}/cabin-ref.png`);
const ref = (x, y) => cabRef.get(x, y);

// ---------- 1) brillo azul de la laptop: la pantalla está delante del pecho, así que ilumina de abajo hacia arriba ----------
const glow = new P.Buf(14, 10); // región x 25–38, y 28–37 de la cabaña
const GX = 25, GY = 28;
const G = (x, y, c) => glow.pset(x - GX, y - GY, c);
for (const x of [28, 29, 30, 35, 36, 37]) G(x, 32, K.L);          // borde inferior de los lentes
G(28, 31, K.M); G(35, 31, K.M);                                    // 2 px de reflejo de pantalla en cada lente (1 por lente)
G(30, 31, K.M); G(37, 31, K.M);
for (let x = 29; x <= 37; x++) G(x, 36, K.L);                // luz fría bajo la mandíbula (la pantalla ilumina de abajo): 1 px continuo
G(28, 35, K.L); G(38, 35, K.L);                                    // y en las esquinas del mentón
P.save(glow, `${outDir}/laptop-glow.png`);

// ---------- 2) vapor de la taza: 3 frames de 4×6 sobre la taza (x 44–47, sube desde y 40) ----------
const STEAM = [
  [[1, 5, 'S'], [2, 4, 'S'], [1, 3, 'E'], [2, 1, 'E']],
  [[2, 5, 'S'], [1, 4, 'S'], [2, 3, 'E'], [1, 2, 'E'], [2, 0, 'E']],
  [[1, 5, 'S'], [1, 4, 'S'], [2, 3, 'S'], [2, 2, 'E'], [1, 1, 'E']],
];
const steamFrames = STEAM.map((f) => { const b = new P.Buf(4, 6); f.forEach(([x, y, c]) => b.pset(x, y, K[c])); return b; });
const steamSheet = new P.Buf(12, 6); steamFrames.forEach((f, i) => steamSheet.sprite(f, i * 4, 0));
P.save(steamSheet, `${outDir}/steam.png`);
const STEAM_AT = [44, 35];

// ---------- 3) planta en maceta sobre el escritorio (5×7, apoya en y 46) ----------
const PLANT = ['..g..', '.gDg.', 'gDgDg', '.gDg.', '.OOO.', '.JOJ.', '..J..'];
const plant = new P.Buf(5, 7);
PLANT.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') plant.pset(x, y, K[ch]); }));
P.save(plant, `${outDir}/plant.png`);
const PLANT_AT = [49, 40];

// ---------- 4) 2.º monitor en la pared (9×6), código que sube: 4 frames ----------
const LINES = ['uu.MMM.', '.MMMMM.', '.MM.MM.', 'u..MMMM', '.MMM...', '.MM.MMM', 'uu.MM..', '.MMMM..'];
const monitor = (f) => {
  const b = new P.Buf(9, 6);
  b.rect(0, 0, 8, 5, K.k); b.rect(1, 1, 7, 4, K.N);
  for (let i = 0; i < 4; i++) [...LINES[(f + i * 1) % 8]].forEach((ch, x) => { if (ch !== '.') b.pset(1 + x, 1 + i, K[ch]); });
  return b;
};
const monFrames = [0, 1, 2, 3].map(monitor);
const monSheet = new P.Buf(36, 6); monFrames.forEach((f, i) => monSheet.sprite(f, i * 9, 0));
P.save(monSheet, `${outDir}/monitor.png`);
const MON_AT = [50, 34];

const allowed = new Set([...Object.values(K), ...Object.values(C)]);
[glow, steamSheet, plant, monSheet].forEach((b, i) => { for (const v of b.px) if (v >>> 24 && !allowed.has(v)) throw new Error('color fuera de paleta en ' + i); });
fs.writeFileSync(`${outDir}/interior.meta.json`, JSON.stringify({ glow: { x: GX, y: GY, w: 14, h: 10 }, steam: { x: STEAM_AT[0], y: STEAM_AT[1], w: 4, h: 6, frames: 3 }, plant: { x: PLANT_AT[0], y: PLANT_AT[1], w: 5, h: 7 }, monitor: { x: MON_AT[0], y: MON_AT[1], w: 9, h: 6, frames: 4 } }));

// ---------- preview ----------
const lm = JSON.parse(fs.readFileSync(`${outDir}/light.meta.json`, 'utf8'));
const cl = JSON.parse(fs.readFileSync(`${outDir}/clouds.meta.json`, 'utf8'));
const frame = (sheet, i, w, h) => P.crop(sheet, i * w, 0, w, h);
const base = new P.Buf(82, 58); base.sprite(cabRef, 0, 0);
for (let y = 37; y <= 40; y++) for (let x = 44; x <= 47; x++) { const p = base.get(x, y), r = p & 255, g = (p >> 8) & 255, b2 = (p >> 16) & 255; if (r > 140 && Math.abs(r - g) < 25 && Math.abs(g - b2) < 25) base.pset(x, y, base.get(x + 4, y)); } // quita el vapor viejo de la referencia
const ground = new P.Buf(W, H);
for (let y = GROUND; y < H; y++) for (let x = 0; x < W; x++) ground.pset(x, y, y === GROUND && (x * 7 % 5 < 2) ? C.grass2 : C.grass1);
const fireSh = load('fire'), poolSh = load('light-pool'), rimL = load('light-rim');
function cabinOnly(f, withMon) { // cabaña 82×58 con todo lo nuevo
  const c = new P.Buf(82, 58); c.sprite(base, 0, 0);
  const hearth = new P.Buf(9, 10); hearth.rect(0, 0, 8, 9, rgb('#120c0a'));
  c.sprite(hearth, 66, 44); c.sprite(frame(fireSh, f % 3, 9, 7), 66, 46);
  c.sprite(glow, GX, GY); c.sprite(steamFrames[f % 3], STEAM_AT[0], STEAM_AT[1]); c.sprite(plant, PLANT_AT[0], PLANT_AT[1]);
  if (withMon) c.sprite(monFrames[f % 4], MON_AT[0], MON_AT[1]);
  return c;
}
function full(f, withMon = true) {
  return scene([...skyLayers(0), [load('cloud-b'), cl.b.x, cl.b.y], [load('cloud-a'), cl.a.x, cl.a.y], [load('mountains-far')], [load('mountains-mid')], [load('mountains-near')], [load('pines')],
    [cabinOnly(f, withMon), CX, CY], [ground], [frame(poolSh, f % 3, 124, 7), lm.pool.x, lm.pool.y], [rimL]]);
}
const s = [0, 1, 2, 3].map((f) => full(f));
const win = P.crop(s[0], 80, 0, 240, H);
for (let y = 0; y < H; y++) for (let x = 0; x < 240; x++) { const t = Math.min(1, Math.max(0, 1 - (x - 80) / 70)), a = 0.92 * t; if (a > 0) { const p = win.px[y * 240 + x], mx = (c, d) => Math.round(c * (1 - a) + d * a); win.px[y * 240 + x] = P.rgb(mx(p & 255, 20), mx((p >> 8) & 255, 18), mx((p >> 16) & 255, 28)); } }
const zoom = (b) => P.crop(b, CX + 24, CY + 22, 38, 26); // cara, laptop, taza, planta y monitor
const face = (b) => P.crop(b, CX + 24, CY + 24, 18, 14);
const noMon = full(0, false);
const noGlow = (() => { const c = new P.Buf(W, H); c.sprite(P.crop(s[0], 0, 0, W, H), 0, 0); c.sprite(P.crop(base, 25, 28, 14, 10), CX + 25, CY + 28); return c; })();
const sheet = P.sheet([
  { buf: s[0], label: 'ESCENA X4 (SUELO PROVISIONAL)', scale: 4 },
  { buf: win, label: 'VENTANA DEL HERO A 1440 (X5)', scale: 5 },
  { buf: zoom(s[0]), label: 'FRAME 1 X12 (VAPOR 1, CODIGO 1)', scale: 12 }, { buf: zoom(s[1]), label: 'FRAME 2 X12', scale: 12 }, { buf: zoom(s[2]), label: 'FRAME 3 X12', scale: 12 }, { buf: zoom(s[3]), label: 'FRAME 4 X12 (VAPOR 1, CODIGO 4)', scale: 12 },
  { buf: face(noGlow), label: 'CARA SIN BRILLO X20', scale: 20 }, { buf: face(s[0]), label: 'CARA CON BRILLO X20', scale: 20 }, { buf: zoom(noMon), label: 'SIN 2.O MONITOR X12', scale: 12 },
  { buf: steamSheet, label: 'VAPOR X16', scale: 16 }, { buf: monSheet, label: 'MONITOR 4 FRAMES X12', scale: 12 }, { buf: plant, label: 'PLANTA X16', scale: 16 },
], { cols: 4, gap: 10 });
P.save(sheet, `${prevDir}/paso6-interior.png`);
const sz = (f) => fs.statSync(`${outDir}/${f}`).size;
console.log('glow', sz('laptop-glow.png'), 'steam', sz('steam.png'), 'plant', sz('plant.png'), 'monitor', sz('monitor.png'));
