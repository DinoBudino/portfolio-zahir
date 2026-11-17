// @ts-check
import { defineConfig } from 'astro/config';

// Español en / e inglés en /en/ (Astro.currentLocale indica el idioma en cualquier componente)
export default defineConfig({
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
});
