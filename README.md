# Portafolio de Zahir Aredo

Portafolio personal en pixel art de Zahir Mauricio Aredo Vejarano, Backend Developer (.NET y Java) y Team Leader (Trujillo, Perú). Está disponible en español (`/`) y en inglés (`/en/`).

Es un sitio estático hecho con [Astro](https://astro.build). No usa frameworks de interfaz ni librerías de animación: todas las ilustraciones son SVG generados a partir de cuadrículas de texto, y las animaciones usan solo CSS.

## Características

- **Modo TRABAJO / PROYECTOS:** el interruptor de la portada cambia entre día y noche y cambia la escena. De día, el chibi está frente a la clínica; de noche, programa en una cabaña con chimenea. También reordena las secciones: de noche, Proyectos va antes que Experiencia. Por defecto se abre de noche, más cómoda para la vista; si el visitante cambia de modo, se recuerda.
- **Páginas de proyecto:** cada proyecto tiene su página completa en `/proyectos/<slug>/` (y `/en/proyectos/<slug>/`): resumen, qué se construyó, resultados, galería con visor de imágenes, tecnologías y enlaces a los demás proyectos. Incluye un caso profesional del backend en Intellicare con un esquema del stack.
- **Vista resumida:** un resumen de 30 segundos para reclutadores, con diseño sobrio y sin escenas.
- **Bilingüe:** el selector ES | EN abre la otra versión en la sección que se está viendo.
- **Escenas por sección ("biomas"):** el pasillo de clínica con el chibi caminando a Radiología, el espacio, el taller y el campamento.
- **Detalles:** pantalla de carga tipo terminal con el pingüino de Linux (una vez por visita), música chiptune original sintetizada en el navegador (suena tras la primera interacción y se puede silenciar), efecto CRT opcional, sonidos 8-bit al interactuar, frases del chibi al hacer clic y un visor de certificados.
- **Accesibilidad y rendimiento:**
  - Respeta `prefers-reduced-motion` y pausa las animaciones que no están en pantalla.
  - El orden del DOM coincide con el orden visual.
  - Las imágenes llevan textos alternativos traducidos.
  - El video solo se descarga cuando está a la vista.

## Requisitos

- Node.js 22.23.4 o superior (desarrollado con Node 26)
- npm

## Uso

```sh
npm install
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run build     # genera el sitio estático en dist/
npm run preview   # sirve dist/ para revisarlo antes de publicar
```

## Despliegue

El sitio se publica en Cloudflare Pages como sitio estático, conectado a este repositorio:

- **Comando de compilación:** `npm run build`
- **Carpeta de salida:** `dist`
- **Versión de Node:** `.node-version` fija Node 24.

Cada push a `main` se despliega automáticamente.

## Estructura

```
src/
├── pages/
│   ├── index.astro          # versión en español (/)
│   ├── proyectos/[slug].astro  # páginas de proyecto en español
│   └── en/                  # versión en inglés (/en/ y /en/proyectos/<slug>/)
├── components/
│   ├── Portfolio.astro      # la página completa; recibe el idioma de Astro.currentLocale
│   ├── ProjectPage.astro    # página completa de un proyecto (datos en cv.json → cases)
│   ├── HeroScene.astro      # paisaje de la portada (cielo, montañas, ciudad, estrellas)
│   ├── HeroStage.astro      # escena de día: clínica + chibi
│   ├── DeskScene.astro      # escena de noche: cabaña con el chibi programando
│   ├── HeroPlants.astro     # plantitas sobre el césped
│   ├── Biome.astro          # fondo decorativo de cada sección
│   ├── PixelSprite.astro    # el chibi (desde data/sprite.json)
│   ├── PixelProp.astro      # utilería: café, pingüino, patito, laptop, disquete
│   ├── PixelIcon.astro      # íconos pixel 8×8
│   └── ProjectArt.astro     # ilustraciones de proyectos sin captura
├── data/
│   ├── cv.json              # contenido en español
│   ├── cv.en.json           # contenido en inglés
│   └── sprite.json          # cuadrícula y paleta del chibi
├── i18n/ui.ts               # textos de la interfaz (ES/EN)
├── lib/
│   ├── pixels.ts            # convierte cuadrículas de texto en <path> SVG (uno por color)
│   └── format.ts            # fechas y duraciones según el idioma
├── layouts/Layout.astro     # <head>, idioma y preferencias guardadas
└── styles/global.css        # tokens de color (día/noche), tipografía y componentes base
public/
├── certs/                   # certificados (WebP)
└── media/                   # video de Cosmic Mail, fotos y projects/<slug>/ (galerías)
```

## Editar el contenido

- **Textos del CV:** experiencia, proyectos, logros, habilidades, tesis y titular de la portada están en `src/data/cv.json` (español) y `src/data/cv.en.json` (inglés). Las dos tienen la misma estructura, así que un cambio en una debe repetirse en la otra.
- **Textos de la interfaz:** botones, títulos de sección, etiquetas para lectores de pantalla y nombres de meses están en `src/i18n/ui.ts`.
- **El chibi:** se dibuja desde `src/data/sprite.json`, donde cada carácter es un píxel y la paleta define los colores. Las escenas toman de `meta` las posiciones de manos, ojos y hombros, así que se adaptan si cambia el sprite.
- **Colores:** los tokens están en `src/styles/global.css`, con un bloque para el día y otro para la noche. El color de acción (coral) es `--amber`.
- **Páginas de proyecto:** el contenido está en `cases` dentro de los JSON. Las imágenes de la galería van en `public/media/projects/<slug>/` (WebP, 1280 px de ancho) y se listan en `gallery`.
- **Certificados e imágenes:** van en `public/certs/` o `public/media/`, en WebP, y se enlazan desde `achievements[].image` en los JSON.

## Pendientes

Los datos que faltan están marcados con `TODO` en `src/data/cv.json`:

- [ ] Copiar el CV en PDF a `public/cv/CV-Zahir-Aredo.pdf`. El botón "Descargar CV" aparece solo cuando el archivo existe.
- [ ] Confirmar los niveles de las habilidades principales.
- [ ] Añadir métricas de Intellicare y de PLENAMENTE.
- [ ] Reemplazar las ilustraciones de los proyectos de startup por capturas reales (también para sus páginas de proyecto).
- [ ] Añadir capturas de la interfaz web de ITEL.
- [ ] Detallar qué partes de Cosmic Mail desarrollaste dentro del equipo.
- [ ] Añadir una foto personal, si quieres mostrarla.

## Créditos

Diseño, ilustraciones pixel y código originales. Tipografías: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) e [Inter](https://rsms.me/inter/), vía Fontsource.
