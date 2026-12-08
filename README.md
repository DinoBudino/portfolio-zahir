# Portafolio de Zahir Aredo

Portafolio personal de Zahir Mauricio Aredo Vejarano, Desarrollador Full Stack (Trujillo, Perú). Está disponible en español (`/`) y en inglés (`/en/`).

Es un sitio estático hecho con [Astro](https://astro.build), sin frameworks de interfaz ni librerías de animación.

## Estructura del sitio

- **Página única (`/` y `/en/`):** diseño pixel art siempre de noche (modo "Proyectos"), con música, escenas y pantalla de carga. Secciones: portada, sobre mí, servicios, experiencia, proyecto estrella, hackatones, tesis, startups universitarias y habilidades y logros. Hay una "Vista resumida" para reclutadores. Componente: `src/components/Portfolio.astro`.
- **Proyectos en ventanas (modales):** el botón "Ver detalle" de cada tarjeta abre un `<dialog>` con una galería tipo tienda (el video primero, luego las capturas y los diagramas; se elige con las miniaturas, las flechas o el teclado), métricas, tecnologías y enlaces. No hay páginas aparte. Un proyecto se puede enlazar con `/#caso-<slug>` (por ejemplo `/#caso-nawi`). Componente: `src/components/CaseModal.astro`.
- **Contenido:** todo sale de `src/data/cv.json` (español) y `src/data/cv.en.json` (inglés). Los campos `*Todo` son pendientes y no se muestran.
- **Video:** un proyecto o caso con `video: { webm, mp4, poster, label }` muestra un video en bucle (se reproduce al entrar en pantalla). Los proyectos con `hackathon: true` van en Hackatones; el resto, en Startups.
- **Servicios:** la sección va después de "Sobre mí" y no está en el menú. Sus textos están en `services` de los JSON (`intro` e `items`). El enfoque es freelance de sistemas a medida, dicho en general y en pocas palabras; el botón abre WhatsApp.
- **Proyecto estrella (Ryumon):** va en su propia sección, justo después de Experiencia, con el mismo formato que la tesis. Sus datos están en `star` (tarjeta) y en `cases` con `slug: "ryumon"` (modal) dentro de los JSON. El código del proyecto es privado, así que no hay botón de repositorio: el enlace `links.releases` lleva a las versiones publicadas en GitHub (botón "Descargas").
- **Video de YouTube:** un caso con `youtube: { id, url, poster, label }` añade el video como segunda opción de la galería (justo después del video propio). Se muestra una miniatura local (`poster`) y el reproductor de YouTube (`youtube-nocookie.com`) se carga solo al hacer clic, así que no se descarga nada de YouTube antes. Cosmic Mail usa el video promocional del equipo.
- **Foto:** guarda tu foto como `public/media/zahir.webp` (459×539 px aprox.). Si existe, aparece en "Sobre mí" y en la vista resumida; si no, se usa el chibi.
- **Imagen al compartir el enlace:** `public/og-image.jpg` (1200×630). La dirección pública del sitio está en `astro.config.mjs` (`site`); si compras un dominio propio, cámbiala ahí para que la imagen siga funcionando.
- **Contacto:** no hay sección aparte. El botón "Escríbeme" de la portada abre WhatsApp con un mensaje inicial, junto a íconos de correo, LinkedIn y GitHub; el pie repite WhatsApp y el correo. El número sale de `basics.whatsapp` (solo dígitos, con código de país) y `basics.phone` (formato visible) en los JSON; el mensaje está en `waMessage` de `src/i18n/ui.ts`.
- **Portada:** solo muestra el rol (`hero.night.kicker`) y dos datos (`hero.tiles`). El botón de CRT está en el pie.
- **CV:** el botón "Descargar CV" aparece solo si existe `public/cv/CV-Zahir-Aredo.pdf`. Que existan la foto y el CV se comprueba en `astro.config.mjs` (constantes `__HAS_PHOTO__` y `__HAS_CV__`), no dentro de las páginas: en Cloudflare, comprobarlo con `fs` al generar el HTML daba "no existe" y se mostraba el chibi en vez de la foto.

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
│   └── en/index.astro       # versión en inglés (/en/)
├── components/
│   ├── Portfolio.astro      # la página principal; recibe el idioma de Astro.currentLocale
│   ├── CaseModal.astro      # ventana de detalle de un proyecto (datos en cv.json → cases)
│   ├── HeroScene.astro      # paisaje de la portada (cielo, montañas, ciudad, estrellas)
│   ├── HeroStage.astro      # escenario de la portada (la cabaña de noche)
│   ├── DeskScene.astro      # la cabaña con el chibi programando (tiene también una variante de oficina, hoy sin usar)
│   ├── HeroPlants.astro     # plantitas sobre el césped
│   ├── CampScene.astro      # escena final: estrellas, planeta, chibi con fogata, café y pingüino
│   ├── PixelSprite.astro    # el chibi (desde data/sprite.json)
│   ├── PixelProp.astro      # utilería: café, pingüino, patito, laptop, disquete
│   ├── PixelIcon.astro      # íconos pixel 8×8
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

- **Textos del CV:** experiencia (`work[].win` es la línea resumen), proyectos, logros, habilidades (`skillsCompact`), tesis y titular de la portada están en `src/data/cv.json` (español) y `src/data/cv.en.json` (inglés). Las dos tienen la misma estructura, así que un cambio en una debe repetirse en la otra.
- **Textos de la interfaz:** botones, títulos de sección, etiquetas para lectores de pantalla y nombres de meses están en `src/i18n/ui.ts`.
- **El chibi:** se dibuja desde `src/data/sprite.json`, donde cada carácter es un píxel y la paleta define los colores. Las escenas toman de `meta` las posiciones de manos, ojos y hombros, así que se adaptan si cambia el sprite.
- **Colores:** los tokens están en `src/styles/global.css`, con un bloque para el día y otro para la noche. El juego usa siempre la noche; el modo claro solo se puede elegir en la vista resumida (botón sol/luna). El color de acción (coral) es `--amber`.
- **Detalle de proyecto (modal):** el contenido está en `cases` dentro de los JSON. Las imágenes de la galería van en `public/media/projects/<slug>/` (WebP, 1280 px de ancho) y se listan en `gallery`.
- **Certificados e imágenes:** van en `public/certs/` o `public/media/`, en WebP, y se enlazan desde `achievements[].image` en los JSON.

## Pendientes

Los datos que faltan están marcados con `TODO` en `src/data/cv.json`:

- [ ] Copiar el CV en PDF a `public/cv/CV-Zahir-Aredo.pdf`. El botón "Descargar CV" aparece solo cuando el archivo existe.
- [ ] Resultado de Ñawi en CAJATHON 2026 y qué partes desarrollaste (`resultTodo`, `contributionTodo`).
- [ ] Añadir métricas de Intellicare y de PLENAMENTE.
- [ ] Añadir capturas reales a los proyectos de startup.
- [ ] Detallar qué partes de Cosmic Mail desarrollaste dentro del equipo.
- [ ] Ryumon: indicar con qué tecnologías está hecho (las etiquetas hoy son solo plataformas y funciones, porque el repositorio público no lo muestra).

## Créditos

Diseño, ilustraciones pixel y código originales. Tipografías: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) e [Inter](https://rsms.me/inter/), vía Fontsource.
