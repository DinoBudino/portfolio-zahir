// @ts-check
import { defineConfig } from 'astro/config';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// ¿Existen la foto y el CV? Se comprueba aquí, en Node, al cargar la configuración, y se pasa a las
// páginas como constantes. Así no depende del sistema de archivos del entorno donde se genera el HTML
// (en Cloudflare, comprobarlo dentro de la página daba "no existe" aunque el archivo se publicaba).
const existe = (ruta) => existsSync(fileURLToPath(new URL(ruta, import.meta.url)));

// Español en / e inglés en /en/ (Astro.currentLocale indica el idioma en cualquier componente)
export default defineConfig({
  // Dirección pública del sitio (canonical, hreflang, imagen al compartir, robots y sitemap salen de aquí). Cámbiala si usas un dominio propio.
  site: 'https://zahir-aredo.pages.dev',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    define: {
      __HAS_PHOTO__: JSON.stringify(existe('./public/media/zahir.webp')),
      __HAS_CV__: JSON.stringify(existe('./public/cv/CV-Zahir-Aredo.pdf')),
      __HAS_CV_EN__: JSON.stringify(existe('./public/cv/CV-Zahir-Aredo-EN.pdf')),
    },
  },
});
