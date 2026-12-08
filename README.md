# Portafolio de Zahir Aredo

Portafolio personal de Zahir Mauricio Aredo Vejarano, Desarrollador Full Stack (Trujillo, Perú). Está disponible en español (`/`) y en inglés (`/en/`).

Es un sitio estático hecho con [Astro](https://astro.build), sin frameworks de interfaz ni librerías de animación.

## Estructura del sitio

- **Página única (`/` y `/en/`):** diseño pixel art siempre de noche (modo "Proyectos"), con música, escenas y pantalla de carga. Secciones: portada, sobre mí, servicios, experiencia, proyecto estrella, hackatones, tesis, startups universitarias y habilidades y logros. Hay una "Vista resumida" para reclutadores. Componente: `src/components/Portfolio.astro`.
- **Proyectos en ventanas (modales):** el botón "Ver detalle" de cada tarjeta abre un `<dialog>` con una galería tipo tienda (el video primero, luego las capturas y los diagramas; se elige con las miniaturas, las flechas o el teclado), métricas, tecnologías y enlaces. No hay páginas aparte. Un proyecto se puede enlazar con `/#caso-<slug>` (por ejemplo `/#caso-nawi`). Componente: `src/components/CaseModal.astro`.
- **Contenido:** todo sale de `src/data/cv.json` (español) y `src/data/cv.en.json` (inglés). Los campos `*Todo` son pendientes y no se muestran.
- **Video:** un proyecto o caso con `video: { webm, mp4, poster, label }` muestra un video en bucle (se reproduce al entrar en pantalla). Los proyectos con `hackathon: true` van en Hackatones; el resto, en Startups.
- **Personalidad de cada tarjeta de proyecto:** `src/components/CardArt.astro` dibuja un patrón de fondo muy suave (solo se nota hacia la esquina) y un sprite pixel art por proyecto: espacio con planeta y luna (Cosmic Mail), hexágonos con mapa de calor (Ñawi), ondas de audio (ITEL), huellas (mascotas) y hojas (reciclaje). Ryūmon usa en cambio `KoiPond.astro`: una franja con koi en ASCII al pie de su tarjeta (a todo el ancho, en un recuadro propio para que se vean enteros y no tapen texto), con la misma librería que la app (ascii-koi, MIT, en `public/vendor/ascii-koi`; se carga solo al llegar a la tarjeta, se pausa al salir, se oculta en pantallas angostas y con movimiento reducido queda en un cuadro fijo). El tamaño de los peces se ajusta con `scale` en `KoiPond.astro`. Todo es decorativo y sin azar; el mapa proyecto → dibujo y color está en `artOf` de `Portfolio.astro`. Para un proyecto nuevo, añade su entrada ahí (y su dibujo en `CardArt` si es uno distinto).
- **Títulos de sección:** llevan un ícono pixel propio de la sección (`sec-ic` en `Portfolio.astro`), sin numeración. Los metadatos de tarjetas y ventanas (contexto, fecha, tipo) salen como chips con `MetaChips.astro`: en los JSON se escriben separados por ` · ` y el componente los parte. Las cifras (`metrics`) muestran la primera grande y las otras dos discretas; la jerarquía de tarjetas es estrella (`pcard-star`) > hackatones y tesis > startups (`pcard-sm`).
- **Paleta de tarjetas:** todas las tarjetas, ventanas de detalle y servicios comparten un único acento, `--card-accent` (el violeta de la marca, en `src/styles/global.css`), para que no parezca un arcoíris. El coral queda para acciones (botones) y para el proyecto estrella (Ryūmon). Los dibujos de `CardArt.astro` usan una sola gama violeta y marfil, y las escenas de servicios llevan encima una capa de color violeta (`.svc-thumb::after` en `ServiceGrid.astro`). El campo `color` de `cases` y `projects` en los JSON ya no se usa. Para cambiar el acento de todas a la vez, edita `--card-accent`.
- **Bordes:** el grosor base es `--px` (2 px) y el color de los marcos es `--edge` / `--edge-strong` (línea clara y discreta, no negro), con la sombra `--drop` (3 px). Los botones llevan borde fino y sombra corta, sin biselado. El anillo de foco (`:focus-visible`) es un contorno sólido de 2 px, sin halo. Se definen en `src/styles/global.css`; para un marco más marcado, sube `--px` o `--edge`.
- **Paleta de noche:** la portada conserva el violeta de la noche (cielo, montañas, tarjetas de `.hero`), y las secciones de abajo son casi negras (`--bg` `#050507`, `--bg-alt` `#0e0e14`, `--surface` `#16161e`). El acento sigue siendo coral y violeta.
- **Menú:** `Sobre mí · Experiencia · Proyectos · Tesis · Contacto`, con la sección activa resaltada (Proyectos cubre Proyecto estrella, Hackatones y Startups; Contacto es el pie de página). En pantallas de hasta 1000 px es una hamburguesa con foco atrapado y cierre con Esc. La música arranca apagada y recuerda la elección.
- **Sobre mí:** foto a la izquierda y texto a la derecha. Los textos están en `basics.about` (`p1`, `p2` y `facts`) de los JSON; lo que va entre `[[ ]]` es un pendiente y se ve resaltado: hay que reemplazarlo antes de publicar.
- **Hackatones, tesis y marcadores pendientes:** las capturas de hackatones y startups van en 16:9. La insignia "Nominado global" va sobre la imagen de Cosmic Mail. La tesis muestra su video dentro de un marco de navegador oscuro. Los casos de hackatón tienen una línea "Mi rol" (`role` en el caso) y la tesis una nota de validación (`metricsNote`). Todo lo que va entre `[[ ]]` se ve resaltado (clase `.ph`, función `splitPh` en `src/lib/placeholders.ts`).
- **Habilidades e idiomas:** las etiquetas de `skillsMain` (lista en los JSON) salen resaltadas en coral como lo que más usas. Los logros van por impacto (NASA primero) y los certificados o fotos se abren en un visor accesible. Los idiomas se muestran como texto ("Inglés: Intermedio"), sin barras de nivel.
- **Servicios:** la sección va después de "Sobre mí" y no está en el menú. Desde 768 px es una laptop en pixel art (`ServiceLaptop.astro`, hecha con CSS y SVG, sin imágenes): a la izquierda 4 "apps" (`web.exe`, `conexion.exe`, `mejoras.exe`, `nube.exe`) y a la derecha una ventana de sistema con la escena pixel del servicio, su frase y 3 ejemplos reales; abajo, una barra de tareas con la hora de Lima. Es un `tablist` accesible: las flechas mueven el foco, Enter o Espacio abren, Inicio/Fin saltan al primero o al último. Los 4 paneles están en el HTML desde el servidor (los inactivos solo llevan `hidden`) y el JS pesa unos 0,9 KB. Con movimiento reducido no hay transición, ni cursor parpadeante, ni estrellas animadas. Por debajo de 768 px la laptop se oculta y salen las 4 tarjetas apiladas (`ServiceGrid.astro`). El botón único "Cuéntame qué necesitas" va fuera de ambas vistas y abre WhatsApp con `waServicesMessage` de `ui.ts`. Los textos están en `services` de los JSON (`intro` e `items` con `name`, `file`, `text` y `examples`); para un servicio nuevo hay que añadir su escena en `ServiceCover` y su `file`.
- **Experiencia:** línea de tiempo vertical con un nodo por puesto (el actual va resaltado). Los dos puestos tienen "Ver detalle": cada uno abre un caso (`cases` con `slug: "intellicare"` y `"plenamente"`) con 3 viñetas de logro. Lo que va entre `[[ ]]` son cifras pendientes de completar.
- **Proyecto estrella (Ryūmon):** va en su propia sección, justo después de Experiencia, con el mismo formato que la tesis. Sus datos están en `star` (tarjeta) y en `cases` con `slug: "ryumon"` (modal) dentro de los JSON. El código del proyecto es privado, así que no hay botón de repositorio: el enlace `links.releases` lleva a las versiones publicadas en GitHub (botón "Descargar para Android, Windows o Linux", `downloadsFull` en `ui.ts`). La "ū" del nombre sale en la fuente pixel gracias al subconjunto latin-ext de Press Start 2P.
- **Video de YouTube:** un caso con `youtube: { id, url, poster, label }` añade el video como segunda opción de la galería (justo después del video propio). Se muestra una miniatura local (`poster`) y el reproductor de YouTube (`youtube-nocookie.com`) se carga solo al hacer clic, así que no se descarga nada de YouTube antes. Cosmic Mail usa el video promocional del equipo.
- **Foto:** guarda tu foto como `public/media/zahir.webp` (459×539 px aprox.). Si existe, aparece en "Sobre mí" y en la vista resumida; si no, se usa el chibi.
- **Imagen al compartir el enlace:** `public/og-image.jpg` (1200×630). La dirección pública del sitio está en `astro.config.mjs` (`site`); si compras un dominio propio, cámbiala ahí para que la imagen siga funcionando.
- **SEO y compartir:** `Layout.astro` pone título y descripción por idioma, `canonical`, `hreflang` absolutos (se construyen con `site` de `astro.config.mjs`), Open Graph y Twitter con `public/og-image.jpg`, y datos estructurados `Person` (schema.org, JSON-LD) que `Portfolio.astro` arma con los datos de los JSON (nombre, puesto, perfiles, universidad, idiomas y habilidades principales). El favicon (`public/favicon.svg`) son las letras "ZA" en pixel art.
- **Accesibilidad y movimiento:** con `prefers-reduced-motion` no hay pantalla de carga, se detienen todas las animaciones (estrellas, fogata, koi) y los videos quedan quietos con controles. Las ventanas son `<dialog>` nativos: Esc cierra y el foco vuelve al botón que las abrió. Hay enlace "Saltar al contenido", foco visible y los enlaces externos llevan `noopener` y aviso de pestaña nueva para lectores de pantalla.
- **Calidad medida (Lighthouse sobre `npm run preview`, diciembre 2026):** accesibilidad, buenas prácticas y SEO 100 en móvil y escritorio, español e inglés; rendimiento 95 en móvil y 100 en escritorio (LCP móvil 3,0 s, CLS 0). Peso transferido: unos 394 KiB. Para repetirlo: `npx lighthouse http://localhost:4321 --view` con Chrome instalado.
- **Contacto:** el pie de página es la sección Contacto (`id="contacto"`, entra en el menú) y va debajo de la escena de la fogata: botón de WhatsApp con mensaje inicial, "Copiar correo" (copia al portapapeles y lo anuncia a lectores de pantalla), LinkedIn, GitHub y "Descargar CV" (solo si existe el PDF). Debajo van el correo y el teléfono como texto y una línea de copyright. El número sale de `basics.whatsapp` (solo dígitos, con código de país) y `basics.phone` (formato visible); los enlaces, de `basics.profiles`; el mensaje, de `waMessage` en `src/i18n/ui.ts`.
- **Portada:** nombre, frase (`hero.headline`, que incluye el rol) y una línea de credenciales (`hero.credentials`, con `{years}` para los años de experiencia). Los antiguos `hero.tiles` ya no se muestran. Ya no hay etiqueta con el rol sobre el nombre (`hero.night.kicker` quedó sin uso). El botón de CRT está en el pie.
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

- [ ] Copiar el CV en PDF a `public/cv/CV-Zahir-Aredo.pdf`. El botón "Descargar CV" aparece solo cuando el archivo existe (hoy hay un solo PDF; si haces uno en inglés habría que añadir su botón).
- [ ] Ñawi: resultado en CAJATHON 2026 (`resultTodo`).
- [ ] Añadir cifras de Intellicare y PLENAMENTE si las tienes (sedes, integraciones, mejora de rendimiento): hoy las viñetas no llevan números inventados.
- [ ] Añadir capturas reales a los proyectos de startup.
- [ ] Ryūmon: indicar con qué tecnologías está hecho (las etiquetas hoy son solo plataformas y funciones, porque el repositorio público no lo muestra).
- [ ] Actualizar el CV en PDF antes de subirlo: debe decir que sigues en Intellicare como Team Leader (hoy termina en 09/2026) y que el Elevator Pitch fue **tercer puesto** (el cheque de la foto lo confirma; el CV dice segundo).

Los textos que falten por completar se marcan con `[[ ]]` y se ven resaltados (`.ph`); hoy no queda ninguno.

## Créditos

Diseño, ilustraciones pixel y código originales. Tipografías: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) e [Inter](https://rsms.me/inter/), vía Fontsource.
