/**
 * Verifica el sitio ya construido (`npm run build && npm run check`): falla si
 *  - un href="#algo" no tiene destino (un id con ese nombre, o #caso-<slug> con su <dialog id="case-<slug>">),
 *  - un data-case-open apunta a un caso sin ventana,
 *  - un archivo local (imagen, PDF, video, data-cert) no existe en dist/,
 *  - queda algún [[placeholder]] visible o un "git clone" con /tree/.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const PAGES = ['index.html', 'en/index.html'];
let errors = 0;
const fail = (page, msg) => { errors++; console.error(`✗ ${page}: ${msg}`); };

for (const page of PAGES) {
  const file = join(DIST, page);
  if (!existsSync(file)) { fail(page, 'no existe (corre `npm run build` antes)'); continue; }
  const html = readFileSync(file, 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const dialogs = new Set([...html.matchAll(/<dialog[^>]*\sid="case-([^"]+)"/g)].map((m) => m[1]));

  for (const [, h] of html.matchAll(/\shref="#([^"]*)"/g)) {
    if (!h) continue;
    const caso = h.match(/^caso-(.+)$/);
    if (caso ? !dialogs.has(caso[1]) : !ids.has(h)) fail(page, `href="#${h}" no tiene destino`);
  }
  for (const [, c] of html.matchAll(/data-case-open="([^"]+)"/g)) if (!dialogs.has(c)) fail(page, `data-case-open="${c}" no tiene ventana`);

  const local = new Set();
  for (const m of html.matchAll(/\s(?:href|src|poster|data-cert)="(\/[^"#?]+)"/g)) local.add(m[1]);
  for (const f of local) if (!existsSync(join(DIST, decodeURIComponent(f)))) fail(page, `archivo local inexistente: ${f}`);

  if (/\[\[[^\]]+\]\]/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) fail(page, 'hay un [[placeholder]] visible');
  if (/git clone [^<]*\/(tree|blob)\//.test(html)) fail(page, 'un "git clone" lleva /tree/ o /blob/');
}
if (errors) { console.error(`\n${errors} problema(s).`); process.exit(1); }
console.log(`✓ ${PAGES.length} páginas: anchors, ventanas de caso, archivos locales y placeholders en orden.`);
