# Portafolio de Zahir Aredo

Portafolio personal de Zahir Mauricio Aredo Vejarano, Desarrollador Full Stack (Trujillo, Perú). Está disponible en español (`/`) y en inglés (`/en/`).

Es un sitio estático hecho con [Astro](https://astro.build), sin frameworks de interfaz ni librerías de animación.

## Estructura del sitio

- **Página única (`/` y `/en/`):** diseño pixel art siempre de noche, con música, escenas y pantalla de carga. Orden: portada, Sobre mí, Experiencia, Proyectos, Investigación, Capacidades, Formación y reconocimientos y Contacto (la "Vista resumida", el tema claro y la sección "Sobre mí" ya no existen; la foto y la ubicación están en la portada). Cada cosa aparece una sola vez.
- **Proyectos en ventanas (modales):** el botón "Ver detalle" de cada tarjeta abre un `<dialog>` con una galería tipo tienda (el video primero, luego las capturas y los diagramas; se elige con las miniaturas, las flechas o el teclado), métricas, tecnologías y enlaces. No hay páginas aparte. Un proyecto se puede enlazar con `/#caso-<slug>` (por ejemplo `/#caso-nawi`). Componente: `src/components/CaseModal.astro`.
- **Contenido:** todo sale de `src/data/cv.json` (español) y `src/data/cv.en.json` (inglés). Los campos `*Todo` son pendientes y no se muestran.
- **Video:** un proyecto o caso con `video: { webm, mp4, poster, label }` muestra un video en bucle (se reproduce al entrar en pantalla). Los proyectos con `hackathon: true` van en Hackatones; el resto, en Startups.
- **Pixel art en los proyectos:** cada tarjeta lleva un ícono pixel de 20 px (el `icon` del proyecto o de su caso). El poster de cada video es una `<img>` estática debajo del `<video>` (`.vposter`/`.vfade`): el video solo se muestra al empezar a reproducir, así nunca queda un hueco vacío mientras carga.
- **Barra de avance:** bajo el menú, una lunita pixel de 12 px (lado claro a la izquierda y el resto en sombra, para que se lea como luna y no como punto) viaja con el scroll y llega al extremo derecho al final de la página, junto a la luna del contacto. No tiene transición, así que con movimiento reducido solo cambia de posición.
- **Retícula y ritmo:** todo se alinea a una retícula de 12 columnas (`--gap` 24 px) con ancho máximo de 1200 px y márgenes fijos (`--m`: 24 px, 16 px en móvil). Entre secciones hay unos 128 px (64 + 64) y dentro de ellas 24–48 px; entre secciones solo hay una línea de 1 px en `--linea`. Solo dos bandas `--noche-2` a lo ancho: Sobre mí y Ryūmon. Los h1–h3 usan `text-wrap: balance`, los párrafos miden 68ch como máximo y el cuerpo es de 16 px o más (lo secundario, 15 px; etiquetas, 13 px).
- **Horizonte pixel:** solo el pasto de la portada; el paso a Contacto lo hace el cambio de cielo (de la noche del hero al amanecer de la escena final), sin franja divisoria.
- **Contraste (AA):** `--luna` 14,4 a 15,6:1 sobre los fondos; `--niebla` 6,3 a 7,7:1; `--lavanda` 5,2 a 6,3:1; `--fuego` sobre noche 7,0 a 7,6:1; texto `--noche` sobre el botón `--fuego` 7,6:1. El anillo de foco (lavanda) pasa 3:1 con holgura.
- **Títulos de sección:** en la grotesca (Familjen Grotesk), en minúscula natural, sin ícono ni numeración.
- **Investigación (ITEL):** sobre `--noche`, sin banda. Un diagrama de tres cajas (voz del niño con micrófono `mic` y onda pixel animada → "HuBERT + BiLSTM" → tarjeta de ejemplo ilustrativo con barra pixel, `thesis.flow`), 3 métricas de 32 px con etiqueta de 2 líneas (`thesis.metrics`: `value`, `l1`, `l2`), una miniatura de 320 px (abre el caso) y el aviso "Herramienta de apoyo, no diagnóstico clínico". La metodología completa (`cases[itel].method`) vive en el "Texto completo" del modal. Al final, la línea "También: nominado global en NASA Space Apps 2026 y participante en CAJATHON 2026" (el resultado en CAJATHON está sin confirmar, por eso dice "participante").
- **Tarjetas:** bordes sutiles (`--linea`), sin sombra dura; el único borde naranja es el del acento de identidad.
- **Bordes:** el grosor base es `--px` (2 px) y el color de los marcos es `--edge` / `--edge-strong` (línea clara y discreta, no negro), con la sombra `--drop` (3 px). Los botones llevan borde fino y sombra corta, sin biselado. El anillo de foco (`:focus-visible`) es un contorno sólido de 2 px, sin halo. Se definen en `src/styles/global.css`; para un marco más marcado, sube `--px` o `--edge`.
- **Paleta de noche:** la portada conserva el violeta de la noche (cielo, montañas, tarjetas de `.hero`), y las secciones de abajo son casi negras (`--bg` `#050507`, `--bg-alt` `#0e0e14`, `--surface` `#16161e`). El acento sigue siendo coral y violeta.
- **Menú:** `Experiencia · Proyectos · Investigación · Capacidades · Contacto`, ES/EN y un botón CV (solo si existe el PDF). La sección activa se resalta; Capacidades también cubre Formación y reconocimientos.
- **Proyectos (orden: Ryūmon, Cosmic Mail, Ñawi y startups):** (1) destacado, Ryūmon (`star` en los JSON), en banda `--noche-2`: imagen en 7 columnas sobre un fondo `--noche-3` con halo y texto en 5; el ícono de 20 px va junto al nombre, los metadatos son chips de una línea (`star.chips`), 3 cifras con la misma estructura (32 px y etiqueta de 13 px) y un solo botón, "Descargar"; el nombre es un botón (`.stretch`) que extiende su área a toda la tarjeta, así que un clic en la imagen abre el caso y el teclado llega por un solo tab stop. (2) Cosmic Mail y Ñawi (los `projects` con `hackathon`, en el orden de `relevant` en `Portfolio.astro`): dos tarjetas a la misma altura con imagen 16:9 y debajo solo el contexto (`context`), el nombre en pixel (`shortName`), qué es en una línea (`tagline`, o `subtitle` si falta), "Mi rol" en una línea (`roleShort`) y una insignia de resultado (`keyResult`); el resto va al modal. (3) Startups en lista compacta sobre la misma retícula.
- **Formación y reconocimientos:** dos columnas. Formación: UPAO (años, estado y tesis con enlace a Investigación), la especialización de DMC (los `achievements` con `kind: "course"`) e idiomas como texto, sin barras. Reconocimientos: los `achievements` con `kind: "award"` (NASA Space Apps y el Elevator Pitch). Certificados y fotos se abren en un visor accesible (`data-cert`).
- **Capacidades:** subtítulo "Lo que sé construir, con pruebas." y una tira de 5 fichas iguales (`capabilities` en los JSON: `icon`, `title`, `text` opcional de ≤8 palabras, `tech` ≤3 y `did` ≤2 enlaces de "Lo hice en"). Escritorio: una fila; tableta: 3 + 2; móvil: carrusel con snap. Debajo, una sola línea discreta "¿Buscas algo de esto para tu equipo? Escríbeme" que enlaza a `#contacto`.
- **Experiencia:** empresa en 3 columnas (fija mientras se leen sus puestos), puestos en 7 y 2 libres. Una línea continua de 2 px une todas las empresas, con nodos pixel de 16 px (`PixelNode.astro`): mini fogata para el puesto actual (dos cuadros, quieta con movimiento reducido) y piedra en `--niebla` para los anteriores. Entre los dos cargos de la misma empresa va una flechita ↑ con el texto "Ascenso". "Ver más" es un `<details>` con chevron pixel que rota (el estado abierto lo expone el propio `<details>`). Cada puesto muestra su resumen, y al abrirlo, sistemas, qué hago o qué hice y stack, más "Ver detalle" si tiene caso (Intellicare y PLENAMENTE).
- **Ryūmon:** sus datos están en `star` (tarjeta) y en `cases` con `slug: "ryumon"` (modal). El código es privado, así que no hay botón de repositorio: `links.releases` lleva a las descargas.
- **Portada:** el paisaje nocturno (cielo, luna, montañas, plantitas y pasto en la base) ocupa todo el ancho de la sección y la cabaña queda a la derecha; el texto va a la izquierda, sin tarjeta, sobre un degradado, y las estrellas se enmascaran para que no pasen detrás del texto. Lleva el nombre, la ubicación, el rol, la frase, las 3 credenciales en lista vertical y los botones; la foto ya no está aquí. Solo se animan el fuego y el humo.
- **Contacto final:** `<footer id="contacto">`: a la izquierda el titular "Cuéntame qué proyecto tienes en mente." en la grotesca; a la derecha filas con correo (botón "Copiar correo", que confirma "Copiado"), WhatsApp (el único botón naranja), LinkedIn, GitHub y los CV en español e inglés (cada uno solo si existe su PDF). El fondo es la escena «el final del sendero» (`ContactArt.astro`): la misma noche del hero unas horas después, con el amanecer asomando, el personaje junto a la fogata y la cabaña lejos con su ventana encendida. El pie es una sola línea: copyright, la hora de Trujillo en fuente pixel y el interruptor CRT.
- **Ventanas de detalle (media primero):** una sola columna. Barra superior fija con el ícono pixel, el nombre (`shortName`), el contexto corto (`context`) y la ×. Debajo, la media a todo el ancho en 16:9 (video con poster, controles visibles y silenciado, o capturas) con miniaturas y flechas del teclado. Luego un resumen de 3 líneas: "Qué es" (`subtitle`), "Mi rol" (`roleShort`, la fila Rol de `info` o la primera oración del rol) y "Resultado" (`keyResult`, solo si hay uno verificable). "Ver detalles técnicos" es un `<details>` cerrado que guarda el título completo, Sobre el proyecto (`intro`), el rol completo, lo que ofrece o logra (`featuresTitle`), Resultados (`metrics` y `metricsNote`), las notas aclaratorias, el Stack y la arquitectura. El pie fijo lleva los enlaces: el primero es el botón naranja y los demás son secundarios. Solo hace scroll el área central. En escritorio mide hasta 960 px de ancho y 90 vh de alto; en móvil es pantalla completa. Sin media (PLENAMENTE, Intellicare y las startups) el modal es de 640 px y muestra el diagrama de arquitectura en SVG (`arch`) o solo el texto. Es un `<dialog>` con `showModal`: foco atrapado, Esc, foco de retorno y fondo opaco. Intellicare y PLENAMENTE se abren desde el "Ver más" de Experiencia.
- **Video de YouTube:** un caso con `youtube: { id, url, poster, label }` añade el video como segunda opción de la galería (justo después del video propio). Se muestra una miniatura local (`poster`) y el reproductor de YouTube (`youtube-nocookie.com`) se carga solo al hacer clic, así que no se descarga nada de YouTube antes. Cosmic Mail usa el video promocional del equipo.
- **Foto:** guarda tu foto como `public/media/zahir.webp` (459×539 px aprox.). Si existe, aparece en "Sobre mí" como una polaroid pixel 4:5 (`object-position: 50% 20%`) con marco `--luna` al 90 % (8 px a los lados y arriba, 28 px abajo con la leyenda "Trujillo, 2026" en fuente pixel), cinta lavanda a 8° y −2° de inclinación solo en pantallas grandes (en móvil, centrada y sin inclinación). "Sobre mí" usa `basics.about.p1/p2` y tres datos (cargo y empresa actuales, "Software para clínicas y hospitales" y `basics.location`); no está en el menú.
- **Imagen al compartir el enlace:** `public/og-image.jpg` (1200×630). La dirección pública del sitio está en `astro.config.mjs` (`site`); si compras un dominio propio, cámbiala ahí para que la imagen siga funcionando.
- **Despliegue y dirección:** Cloudflare Pages conectado a GitHub (rama `main`, build `npm run build`, salida `dist`); proyecto `zahir-aredo` → https://zahir-aredo.pages.dev. `robots.txt` y `sitemap.xml` se generan en el build (`src/pages/robots.txt.ts` y `sitemap.xml.ts`) con la dirección de `site`, así que cambian solos al cambiar el dominio. Para un dominio propio: Custom domains en el proyecto de Pages y actualizar `site`.
- **SEO y compartir:** `Layout.astro` pone título y descripción por idioma, `canonical`, `hreflang` absolutos (se construyen con `site` de `astro.config.mjs`), Open Graph y Twitter con `public/og-image.jpg`, y datos estructurados `Person` (schema.org, JSON-LD) que `Portfolio.astro` arma con los datos de los JSON (nombre, puesto, perfiles, universidad, idiomas y habilidades principales). El favicon (`public/favicon.svg`) son las letras "ZA" en pixel art.
- **Accesibilidad y movimiento:** con `prefers-reduced-motion` no hay pantalla de carga, se detienen todas las animaciones (estrellas, fogata, punto verde de la portada) y los videos quedan quietos con controles. Las ventanas son `<dialog>` nativos: Esc cierra y el foco vuelve al botón que las abrió. Hay enlace "Saltar al contenido", foco visible y los enlaces externos llevan `noopener` y aviso de pestaña nueva para lectores de pantalla.
- **Calidad (Lighthouse medido el 2026-12-09 sobre el build actual, con `astro preview`):** rendimiento, accesibilidad, buenas prácticas y SEO 100 en móvil (español) y en escritorio (inglés); LCP móvil 1,4 s, CLS 0. La escena decorativa de la portada no lleva `aria-hidden` en la raíz (contiene elementos enfocables: la repisa, el pingüino y el botón del escritorio); sus imágenes llevan `alt=""` y los globos de texto visual van ocultos para lectores. Para repetirlo: `npx lighthouse http://localhost:4321 --view` con Chrome instalado.
- **Contacto (datos):** el número sale de `basics.whatsapp` (solo dígitos, con código de país) y `basics.phone` (formato visible); los enlaces, de `basics.profiles`; el mensaje, de `waMessage` en `src/i18n/ui.ts`; los CV, de `basics.cv` y `basics.cvEn`.
- **CV:** los botones "Descargar CV" aparecen solo si existen `public/cv/CV-Zahir-Aredo.pdf` (español) y `public/cv/CV-Zahir-Aredo-EN.pdf` (inglés). Que existan la foto y los CV se comprueba en `astro.config.mjs` (constantes `__HAS_PHOTO__`, `__HAS_CV__` y `__HAS_CV_EN__`), no dentro de las páginas: en Cloudflare, comprobarlo con `fs` al generar el HTML daba "no existe" y se mostraba el chibi en vez de la foto.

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
│   ├── HeroArt.astro        # ilustración de la portada: capas PNG en una rejilla de 320×128 celdas + parallax y efectos
│   ├── HeroSprite.astro     # un sprite (o una hoja de cuadros) colocado en esa rejilla
│   ├── DeskScene.astro      # la cabaña con el chibi programando (tiene también una variante de oficina, hoy sin usar)
│   ├── ContactArt.astro     # escena final de Contacto (capas de src/assets/contact + capas del hero)
│   ├── PixelNode.astro      # nodo de la línea de tiempo: fogata (actual) o piedrita
│   ├── MetaLine.astro       # metadatos en una línea con cuadradito separador
│   ├── PixelSprite.astro    # el chibi (desde data/sprite.json)
│   ├── PixelProp.astro      # utilería: café, pingüino, patito, laptop, disquete
│   ├── PixelIcon.astro      # íconos pixel 8×8
├── assets/hero/layers/      # capas PNG de la portada (+ *.meta.json con posiciones), generadas por tools/hero
├── assets/contact/layers/   # capas PNG de la escena de Contacto, generadas por tools/hero/gen-contact-*.cjs
├── data/
│   ├── cv.json              # contenido en español
│   ├── cv.en.json           # contenido en inglés
│   └── sprite.json          # cuadrícula y paleta del chibi
├── i18n/ui.ts               # textos de la interfaz (ES/EN)
├── lib/
│   ├── pixels.ts            # convierte cuadrículas de texto en <path> SVG (uno por color)
│   └── format.ts            # fechas y duraciones según el idioma
├── layouts/Layout.astro     # <head>, idioma y preferencias guardadas
└── styles/global.css        # tokens de color (solo noche), tipografía y componentes base
public/
├── certs/                   # certificados (WebP)
└── media/                   # video de Cosmic Mail, fotos y projects/<slug>/ (galerías)
```

## Editar el contenido

- **Textos del CV:** experiencia (`work[].win` es la línea resumen), proyectos, logros, tesis y titular de la portada están en `src/data/cv.json` (español) y `src/data/cv.en.json` (inglés). Las dos tienen la misma estructura, así que un cambio en una debe repetirse en la otra.
- **Textos de la interfaz:** botones, títulos de sección, etiquetas para lectores de pantalla y nombres de meses están en `src/i18n/ui.ts`.
- **El chibi:** se dibuja desde `src/data/sprite.json`, donde cada carácter es un píxel y la paleta define los colores. Las escenas toman de `meta` las posiciones de manos, ojos y hombros, así que se adaptan si cambia el sprite.
- **Colores y tipografía:** los tokens están en `src/styles/global.css`. La paleta "Bitácora nocturna" (`--noche`, `--noche-2`, `--noche-3`, `--luna`, `--niebla`, `--fuego`, `--lavanda`, `--linea`) es la que manda; el sitio es siempre de noche (el bloque de día quedó sin uso y se borrará en la limpieza final). Los títulos usan Familjen Grotesk (`--font-display`); la fuente pixel (`--font-title`) queda para el nombre de la portada, los nombres de proyecto en su tarjeta y los detalles pequeños.
- **Detalle de proyecto (modal):** el contenido está en `cases` dentro de los JSON. Las imágenes de la galería van en `public/media/projects/<slug>/` (WebP, 1280 px de ancho) y se listan en `gallery`.
- **Certificados e imágenes:** van en `public/certs/` o `public/media/`, en WebP, y se enlazan desde `achievements[].image` en los JSON.

## Pendientes

- [x] CV en PDF (español e inglés) generados con `tools/cv/gen-cv.py` (`uv run --offline --no-project --with pymupdf python tools/cv/gen-cv.py es|en`): sin nombres de clientes ni plataformas de terceros, con el trabajo de Intellicare como Team Leader (desde mayo de 2026) e Ingeniero de Software Junior (feb 2025–abr 2026). El contenido está en ese script: edítalo ahí y vuelve a generar. Cada botón "Descargar CV" aparece solo cuando su archivo existe.
- [ ] Ñawi: resultado en CAJATHON 2026 (`resultTodo`).
- [ ] Añadir cifras de Intellicare y PLENAMENTE si las tienes (sedes, integraciones, mejora de rendimiento): hoy las viñetas no llevan números inventados.
- [ ] Añadir capturas reales a los proyectos de startup.
- [ ] Ryūmon: indicar con qué tecnologías está hecho (las etiquetas hoy son solo plataformas y funciones, porque el repositorio público no lo muestra).
- [x] CV actualizado: sigue en Intellicare como Team Leader (Mayo 2026–Actualidad) y el Elevator Pitch figura como tercer puesto.

Los textos que falten por completar se marcan con `[[ ]]` y se ven resaltados (`.ph`); hoy no queda ninguno.

## Créditos

Diseño, ilustraciones pixel y código originales. Tipografías: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) e [Inter](https://rsms.me/inter/), vía Fontsource.

## Formas creativas y modal laptop (2026-12-08)

- **Sistema pixel único:** `src/lib/sprites16.ts` + `Px16.astro`. Íconos de 16×16 celdas, contorno de 1 celda y máximo 3 colores; se dibujan con celdas enteras (32 px = 2 px/celda, 48 px = 3 px) y `crispEdges`. Tienen variante "encendida" (`hover`). La fogata (`name="fire"`) anima 3 cuadros y queda quieta con `prefers-reduced-motion`. Las cuadrículas se generaron con un script con contorno uniforme; para añadir uno, agrégalo a `GRIDS` y `PALS`.
- **Botón pixel `.btn-px`** (relieve de 4 px, esquinas en escalera con `clip-path`, sube 1 px al pasar el cursor y baja 3 px al presionar): solo en la portada, en la franja de Capacidades y en Contacto (WhatsApp). En tarjetas y ventanas, enlaces de texto `.tlink` (`.main` en `--fuego`, el resto en `--lavanda`).
- **Experiencia como sendero:** camino de losetas de 10 px continuo entre empresas, letrero de madera por empresa, nodos de 32 px (fogata, tienda, escalón de "Ascenso") y "Ver más" como nota de bitácora con borde de puntos.
- **Capacidades:** tira de 5 fichas (ver arriba), sin franja de invitación.
- **Formación:** ruta 2021 → 2026 (vertical en móvil), reconocimientos como "logros desbloqueados" con medallas de 48 px y un destello único al entrar en pantalla (no con movimiento reducido), idiomas como dos insignias.
- **Modal = laptop pixel** (`CaseModal.astro`, `CaseSlide.astro`, `Ph.astro`; lógica en el script de `Portfolio.astro`): usa el diseño original de la laptop de Servicios (tapa de acero, cámara, bisagra y base lisa con touchpad, sin teclas). Abre con base → tapa (550 ms) → pantalla; al cerrar baja la tapa (220 ms), se queda cerrada 0,6 s con una placa y un logo, se desvanece (150 ms) y suena un blip de cierre (`blip([880, 660])`). Con movimiento reducido o en móvil no hay pausa; un clic o un segundo Esc terminan el cierre al instante. La pantalla se ajusta al contenido y tiene un dock de íconos donde **cada botón es una vista interna** (Inicio, Demo = ventana de navegador, Código = terminal, Descargar, Video = reproductor, Galería, Técnico); Inicio siempre está y la vista abierta se marca con `aria-pressed`. Técnico ≤60 palabras y "Texto completo" (vista con scroll, solo si se pide; incluye `method` si existe). Casos sin multimedia muestran un diagrama pixel. En celular (<768 px, o un móvil horizontal bajito) es una **app a pantalla completa** que sube desde abajo con esquinas redondeadas: barra de estado pixel (hora, isla, señal y batería, decorativa), cabecera con «‹» para volver (es el botón de cerrar), cuerpo que se desplaza solo (solo la vista activa ocupa lugar, sin huecos), barra de pestañas fija abajo (el dock) con raya en la activa y barrita de inicio. Arrastrar la barra de arriba hacia abajo cierra la ventana (si se suelta antes de tiempo, vuelve); el modal sigue al dedo. La galería es una cuadrícula de 2 columnas y la foto se abre a pantalla completa. El mismo criterio (`max-width: 767px` o `max-height: 520px` con `pointer: coarse`) está en el CSS y en `compact` del script. Esc cierra primero la vista ampliada o el texto completo, luego vuelve a Inicio y después cierra la laptop. Señal de "se abre": cursor, tarjeta que sube 2 px con borde lavanda y una insignia ▶/⤢ abajo a la derecha.
- **ITEL:** el video se muestra al 100 % de color (sin `filter`, `opacity` ni `blend`) dentro de un marco de navegador oscuro.

## Ilustración de la portada

La escena nocturna (cielo, estrellas, luna con nubes, tres cordilleras, pinos, cabaña, suelo, farol, cartel y efectos) está dibujada con código en `tools/hero/*.cjs`
(usan el núcleo de la skill `codixel`) y exporta una capa PNG por elemento a `src/assets/hero/layers/`. Para regenerar una capa: `node tools/hero/gen-<capa>.cjs`
(`gen-sky` — sin constelación; 1 px a la izquierda y 2–3 px/cruces solo del centro a la derecha —, `gen-clouds`, `gen-mountains`, `gen-pines`, `gen-light`, `gen-interior`, `gen-exterior`, `gen-ground`, `gen-effects`; `split-twinkle` reparte las estrellas que titilan).
Cada script deja también una imagen de comparación en una carpeta temporal.

- **Rejilla:** 320×128 celdas. `HeroArt` mide la celda con `--c` (se define en `.hero` de `Portfolio.astro`): 6 px a partir de 1400 px de ancho, 5 px desde 1200, 4 px desde 901 y 3 px en móvil. Siempre es un número entero de píxeles, así el pixel art no se deforma.
- **Paleta:** 16 colores (cielo en 4 bandas más neblina, tres tonos de montaña, luna, pasto, tierra, brasa y fuego); la cabaña, el cartel y las flores reutilizan los colores que ya tenía el sitio.
- **Parallax:** montañas 0,1 / 0,2 / 0,35 y pinos 0,45 con el scroll (un listener, solo mientras el hero se ve); la cabaña y el suelo no se mueven. Se desactiva con `prefers-reduced-motion`.
- **Animaciones:** hojas de sprites con `steps()` (fuego 3 cuadros, vapor 3, farol 2, charco de luz 3, luciérnagas 2, chispas 4, estrella fugaz 6), titileo de 5 grupos de estrellas con periodos distintos, nubes de deriva lenta y estrella fugaz cada 20–30 s. Con movimiento reducido todo queda quieto en el primer cuadro.
- **Peso:** 31 PNG, unos 11,6 KB en total.
- **Interacción:** la repisa de libros lleva a Investigación y el pingüino muestra «Linux lover» (con teclado y cartelito pixel). Sobre 1920 px las montañas se extienden con una copia en espejo.

## Escena de Contacto («el final del sendero»)

Misma rejilla de 320×128 celdas y mismos puntos de corte que la portada (celdas de 3 / 4 / 5 / 6 px; las define `.footer` en `Portfolio.astro`).
Reutiliza del hero las tres cordilleras, los pinos (en espejo), el pasto, la luna, las luciérnagas y las chispas; las capas propias salen de
`tools/hero/gen-contact-{sky,ground,crew,far,fire,light}.cjs` (cielo con amanecer, sendero y detalles, personaje sentado de frente, cabaña lejana, fogata y luz; el borde de luz naranja va dentro de los cuadros del personaje).
`tools/hero/contact-compose.cjs` las compone por capas para los previews. La paleta suma 3 tonos solo para el amanecer (`dawn1–3` en `tools/hero/lib.cjs`).
La luna de Contacto no está en la escena: es un `<img class="contact-moon">` bajo el titular (a su derecha en ≤960 px) para que nunca quede detrás de las filas. El personaje va en 3 capas: `camp-crew-low.png` (tronco, laptop cerrado, pingüino), `camp-crew-up.png` (cabeza y torso con la taza en las dos manos; 3 cuadros: reposo, respira y parpadeo, ciclo de 6 s) y `camp-crew-legs.png` (piernas, delante del tronco). Quieto con reduced-motion.

El parallax de Contacto es inverso al de la portada: las capas se acomodan al llegar al final de la página. Con `prefers-reduced-motion` queda todo quieto.
