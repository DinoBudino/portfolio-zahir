/** Composición de la escena de Contacto por capas (para los previews). El orden es el mismo que usará la página. */
const fs = require('fs');
const { P, W, H, C, outDir, cOutDir } = require('./lib.cjs');
const flipX = (b) => { const f = new P.Buf(b.w, b.h); for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) f.px[y * b.w + x] = b.px[y * b.w + (b.w - 1 - x)]; return f; };
const hero = (n) => P.load(`${outDir}/${n}.png`), cont = (n) => P.load(`${cOutDir}/${n}.png`);
const META = (n) => JSON.parse(require('fs').readFileSync(`${cOutDir}/${n}.meta.json`, 'utf8'));
/** layers: lista de nombres a incluir (en orden) */
function compose(upTo = 99, extra = {}) {
  const s = new P.Buf(W, H);
  const L = [
    () => { s.sprite(cont('sky-bands'), 0, 0); s.sprite(cont('stars'), 0, 0); },
    () => { for (const n of ['far', 'mid', 'near']) s.sprite(hero('mountains-' + n), 0, 0); if (fs.existsSync(`${cOutDir}/far-cabin.png`)) { const f = META('far').cabin; s.sprite(cont('far-cabin'), f.x, f.y); } s.sprite(flipX(hero('pines')), 0, 0); },
    () => { s.sprite(hero('ground-base'), 0, 121); const g = META('ground'); s.sprite(cont('path'), g.path.x, g.path.y); s.sprite(cont('ground-deco'), 0, g.deco.y); if (extra.light) { const l = META('light').pool; s.sprite(P.crop(cont('camp-pool'), (extra.frame || 0) * l.w, 0, l.w, l.h), l.x, l.y); } },
    () => { const c = META('crew'); s.sprite(cont('camp-crew-low'), c.low.x, c.low.y); s.sprite(P.crop(cont('camp-crew-up'), (extra.up || 0) * c.up.w, 0, c.up.w, c.up.h), c.up.x, c.up.y); s.sprite(cont('camp-crew-legs'), c.legs.x, c.legs.y); },
    () => { /* capa 5: la cabaña lejana ya va en el paso 2 si existe */ },
    () => { const f = META('fire'); s.sprite(cont('camp-base'), f.base.x, f.base.y); s.sprite(P.crop(cont('camp-fire'), (extra.frame || 0) * 16, 0, 16, 12), f.fire.x, f.fire.y); s.sprite(cont('camp-front'), f.front.x, f.front.y); if (extra.sparks) { const sp = P.crop(hero('sparks'), (extra.sparks - 1) * 16, 0, 16, 22); s.sprite(sp, f.sparks.x, f.sparks.y); } },
    () => { if (!extra.light) return; const ff = META('light').fireflies, fb = hero('firefly'); ff.forEach((f) => s.sprite(P.crop(fb, 0, 0, 3, 3), f.x, f.y)); },
  ];
  L.slice(0, upTo).forEach((f) => f());
  return s;
}
module.exports = { compose, flipX, hero, cont, META };
