/** Compone las capas ya generadas (en orden) para los previews de cada paso. */
const { P, W, H, outDir } = require('./lib.cjs');
const load = (n) => P.load(`${outDir}/${n}.png`);
const meta = JSON.parse(require('fs').readFileSync(`${outDir}/sky.meta.json`, 'utf8'));
const frameOf = (twin, f) => { const t = new P.Buf(W, H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) t.px[y * W + x] = twin.px[y * twin.w + x + f * W]; return t; };
/** layers: lista de [buffer, x, y] en orden de pintado */
const scene = (list) => { const s = new P.Buf(W, H); list.forEach(([b, x = 0, y = 0]) => s.sprite(b, x, y)); return s; };
const skyLayers = (f = 0) => [[load('sky-bands')], [load('stars')], [frameOf(load('stars-twinkle'), f)], [load('moon'), meta.moon.x, meta.moon.y]];
module.exports = { P, W, H, outDir, load, meta, scene, skyLayers, frameOf };
