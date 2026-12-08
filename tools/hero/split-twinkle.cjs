/** Reparte las 15 estrellas que titilan en 5 grupos (3 estrellas c/u, 2 cuadros) para animar cada grupo con su propio ritmo. */
const { P, W, H, outDir } = require('./lib.cjs');
const t = P.load(`${outDir}/stars-twinkle.png`);
const comp = new Int32Array(W * H).fill(-1); const comps = [];
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  if (!(t.px[y * t.w + x] >>> 24) || comp[y * W + x] >= 0) continue;
  const id = comps.length, st = [[x, y]], cells = []; comp[y * W + x] = id;
  while (st.length) { const [cx, cy] = st.pop(); cells.push([cx, cy]); for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const nx = cx + dx, ny = cy + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; if ((t.px[ny * t.w + nx] >>> 24) && comp[ny * W + nx] < 0) { comp[ny * W + nx] = id; st.push([nx, ny]); } } }
  comps.push(cells);
}
const G = 5, groups = Array.from({ length: G }, () => new P.Buf(W * 2, H));
// la unión de los dos cuadros puede dar componentes separados por estrella: se agrupan por proximidad (≤ 6 px)
const merged = []; comps.forEach((c) => { const cx = c[0][0], cy = c[0][1]; const m = merged.find((q) => q.some(([x, y]) => Math.hypot(x - cx, y - cy) <= 6)); if (m) m.push(...c); else merged.push([...c]); });
merged.forEach((cells, i) => cells.forEach(([x, y]) => { const g = groups[i % G]; g.px[y * g.w + x] = t.px[y * t.w + x]; g.px[y * g.w + x + W] = t.px[y * t.w + x + W]; }));
groups.forEach((g, i) => P.save(g, `${outDir}/twinkle-${i}.png`));
console.log('estrellas', merged.length, 'grupos', G);
