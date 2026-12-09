# PORTAFOLIO.md: guía maestra del portafolio de Zahir Aredo

> **Para la IA que trabaje en este repo:** este archivo es la fuente de verdad. Léelo completo antes de cualquier cambio. Si una petición mía contradice este documento, pregúntame antes de actuar. Si cambias una decisión de diseño con mi aprobación, actualiza este archivo en el mismo commit.

Sitio: https://dinobudino.zahir-mauricio.workers.dev/ · Stack: Astro · Idiomas: ES y EN

---

## 0. Decisiones posteriores a la primera versión de esta guía (2026-12-08)

Estas decisiones mandan sobre cualquier otra parte del documento que las contradiga.

| Tema | Decisión | Por qué |
|---|---|---|
| Personaje de Contacto | **Sentado de frente** en el tronco, con la taza entre las dos manos (sin sorbo), cabeza del hero con la cara completa. **Con piernas**, cortas y anchas como las del chibi del hero (pantalón `#333c57`, zapatos `#2a2f45`), delante del tronco; torso sobre el tronco. Animación de 6 s en 3 cuadros: reposo, respira, parpadeo. Quieto con reduced-motion. | Se probaron y descartaron la pose sentada de lado (cadera y piernas enormes) y la de espaldas. Una versión de frente con el tronco tapando las piernas parecía flotar. |
| Tooltip de la laptop del hero | **Eliminado.** Se mantienen los de la repisa (lleva a Investigación) y el pingüino («Linux lover»). | Decisión del usuario. |
| Luna de Contacto | Es un elemento de la página (`.contact-moon`) **bajo el titular** (a su derecha en ≤960 px), no parte de la escena. Medido sin solapes en 375, 768, 1024, 1440 y 1920 px. | Chocaba con el botón de WhatsApp. |
| Etiquetas de Contacto | Color `#e8e4f4` con sombra oscura de 1 px (y sombra en los valores). | Perdían contraste sobre las montañas. |
| Solo modo noche | No hay modo claro ni "Vista resumida". | Decisión previa del usuario. |
| Cargo público | **Resuelto:** titular "Desarrollador full stack · Sistemas a medida" (EN: "Full Stack Developer · Custom Software") en hero, `<title>`, meta descripciones, Open Graph y JSON-LD. "Team Leader" solo aparece en Experiencia y en los casos, como prueba. | El usuario lo aprobó al empezar la Fase B. |
| Hero (ronda del 2026-12-08) | Jerarquía: nombre pixel ~49px → "Desarrollador full stack" ~39px pegado al nombre → subtítulo 20px → stack (`.NET · Java · Python · React · Angular`) y "Hoy, sistemas para clínicas y hospitales en Intellicare Perú." en 16px `--niebla`. Sin chips, sin "Trujillo, Perú · UTC−5" bajo el nombre, sin HL7/PACS/HIS/RIS en el hero (van en Experiencia, Capacidades y modales). Polaroid de 180–210px a +3° con cinta pixel y pie "Trujillo, 2026" en el espacio entre el texto y la cabaña (en móvil: arriba, 140px, sin inclinar). Logro en una línea `#ffb48f`. Botones: "Ver proyectos" y "Descargar CV" (con `[[CV PENDIENTE]]` mientras no exista `public/cv/*.pdf`). 32px entre grupos, 8–12px dentro. | Pedido del usuario. Sobre mí (un párrafo, 4 datos, "Cómo trabajo") se mantiene como estaba.
| Ilustraciones de "Cómo trabajo" y Reconocimientos (2026-12-08) | 6 piezas pixel de 34×34 celdas (4 pasos, medalla NASA y trofeo del "3"), dibujadas en código con codixel y aprobadas en silueta y color. Generador: `node tools/ui/gen-ui-icons.cjs write` → `src/assets/ui/*.png`; se muestran a ×3 (pasos) y ×2 (medallas) con `image-rendering: pixelated`. Idiomas pasó a ser una tarjeta dentro de Formación. | Pedido del usuario; reemplaza los íconos 8×8 de esos bloques.
| Modal laptop más amplio y galería con zoom (2026-12-09) | Laptop hasta 1240 px de ancho y reparto 60/40 (media/texto). Galería: miniaturas que reparten todo el alto; la vista ampliada ocupa toda la pantalla con barra superior (botón «✕ Cerrar vista ampliada», pie y controles −/%/+/Ajustar). Las imágenes se acercan con botones, rueda, doble clic, teclado (+, −, 0, flechas) y se mueven arrastrando; hasta 600 %. Videos y YouTube no llevan zoom. | Pedido del usuario; sin cambiar la distribución del resumen.
| Galería con navegación y Técnico en pixel art (2026-12-09) | La vista ampliada es un marco 16:10 centrado (no a todo el ancho), con flechas ‹ › (también ←/→ del teclado, circulan), contador «n / total» en la barra y los controles de zoom. Técnico: tarjetas con borde y sombra de píxel (stack en fichas, pasos numerados) y «Texto completo» con secciones en tarjetas. Pendiente de aprobación: fondo de pantalla pixel para la laptop (`tools/ui/gen-laptop-wall.cjs`, vista previa en silueta y color). | Pedido del usuario.
| Fondo de la laptop y vista Video (2026-12-09) | Fondo pixel aprobado: la noche del hero en 240×120 celdas (`tools/ui/gen-laptop-wall.cjs write` → `src/assets/ui/laptop-wall.png`) detrás de las vistas, que son ventanas translúcidas con borde y sombra de píxel; el dock queda sobre el suelo del paisaje. La galería ya no repite el video de YouTube (tiene su vista Video) y esa vista muestra el reproductor 16:9 lo más grande posible. | Pedido del usuario.
| Técnico unificado y menos contenedores (2026-12-09) | Una sola vista Técnico (sin «texto completo»): Stack en fichas, Problema, Cómo lo soluciona (campo nuevo `solution` en cada caso, ES/EN, armado con texto ya publicado) y Funcionalidades importantes (`functions`). Un solo contenedor por vista (la ventana translúcida) con secciones separadas por líneas finas; se quitaron tarjetas y cajas anidadas y el marco del visor ampliado. | Pedido del usuario.
| La laptop como escritorio KDE Plasma (2026-12-09) | Pantalla = escritorio Breeze oscuro: fondo pixel con estrellas que titilan, UNA ventana con barra de título (ícono, título, cerrar en rojo al pasar) y un panel flotante abajo: lanzador = Inicio, tareas = vistas (ícono a color + etiqueta, la abierta con fondo azul y barra de acento, la acción principal con puntito naranja), bandeja con señal/volumen/batería y reloj real. Íconos 16×16 a color generados con `tools/ui/gen-dock-icons.cjs write` → `src/assets/ui/dock/`. Animaciones: ventana y panel entran tras encenderse la pantalla, las vistas se deslizan al cambiar, el indicador de la tarea crece; todo se apaga con movimiento reducido. En móvil: ventana a pantalla completa y panel de íconos abajo (sin bandeja). Solo cierra la ventana (sin botones de minimizar/maximizar que no hagan nada). | Pedido del usuario.
| Técnico = Stack + Funcionalidades (2026-12-09) | Se quitaron Problema y «Cómo lo soluciona» de Técnico (el problema ya está en Inicio) y se retiró el campo `solution`. La lista sale de `techFeatures` en cada caso (ES/EN): `{t, d, i}` = título, detalle e ícono pixel 8×8, en dos columnas. Ryumon tiene 11 (proyectos, archivos, git, terminal, base de datos, comandos, IA, máquinas virtuales, varias PCs, conexión cifrada, actualizaciones firmadas), tomadas de lo publicado, de las notas de diseño `~/Descargas/ryumon-ui-redesign.md` y del README de releases; confirmar con el usuario los puntos que salen de ahí. | Pedido del usuario.
| Funcionalidades de Intellicare desde el backlog (2026-12-09) | `techFeatures` de `intellicare` pasó de 5 a 12 ítems (ES/EN), agrupando las 167 tareas completadas del responsable «Zahir» en el backlog (hoja «Backlog Go Live», sprints 99–149): facturación y comprobantes, tramas para aseguradoras, reportes, caja y cobranzas, tarifas, agendamiento, flujo clínico, acreditaciones/CIE-10, integración externa, centro de control operativo, rendimiento y analítica/Azure. **Sin nombres de clientes, aseguradoras ni plataformas de terceros** (confidencialidad). **Tono: hablarle al visitante (tú / «hablamos»), nunca «el cliente» en tercera persona** (p. ej. «Cómo trabajo»). **Lenguaje para una clínica, no jerga interna** (p. ej. «Precios por aseguradora», no «Tarifas y financiadores»; «Autorización y diagnóstico», no «Acreditaciones y CIE-10»; sin «tramas», «REST» ni «HL7» en los títulos) —aplica también a los resúmenes de Experiencia. Con más de 8 ítems la lista pasa a 3 columnas (≥1100 px) y se compacta en pantallas bajas. | Pedido del usuario; pendiente de que confirme el contenido.
| Revisión antes de publicar en LinkedIn (2026-12-09) | Ruta segura: el sitio ya no nombra clientes ni plataformas de terceros (se quitaron DPI del Perú, Clínica Ricardo Palma, EDEN PACS e IMEXHS; quedan «clínicas y centros de diagnóstico por imagen», «PACS» y «hospitales»), en español e inglés. Accesibilidad: la escena de la portada ya no es `aria-hidden` con elementos enfocables dentro. Las nubes se muestran sin estirar (metadatos y generador `gen-clouds.cjs` con el tamaño del PNG recortado). Lighthouse 100/100/100/100 en móvil ES y escritorio EN. Pendiente de decisión: el PDF del CV aún nombra esos clientes y plataformas y trae el teléfono. | Decisión del usuario (confidencialidad; «ruta segura»). |
| CV en PDF rehecho (2026-12-09) | Se regeneró desde cero con `tools/cv/gen-cv.py` (formato Harvard, carta, 2 páginas, español e inglés; antes se editaba el PDF de Google Docs). Sin nombres de clientes ni de plataformas de terceros; Intellicare aparece como Team Leader (may 2026–actualidad) e Ingeniero de Software Junior (feb 2025–abr 2026), con lo que se desarrolló según el sitio (precios por aseguradora, autorizaciones y diagnóstico, caja y citas, reportes y liquidaciones, facturas y notas de crédito, integración con plataforma externa y panel de fallos de envío, archivos de cobro, 15+ reportes). Experiencia en orden cronológico inverso; se añaden tesis aprobada, nominación global NASA Space Apps 2026 y la dirección del portafolio. Nuevo `CV-Zahir-Aredo-EN.pdf`: el botón de `/en/` ya descarga la versión en inglés. | Decisión del usuario. |
| Disponibilidad: ruta segura (2026-12-09) | Se quitó del sitio todo mensaje de «disponible», búsqueda de empleo y trabajo remoto, en ES y EN: aviso de la portada («Disponible · Remoto para cualquier país» → «Trujillo, Perú · UTC−5», con el punto ya no verde ni pulsante); descripción para buscadores y frase del perfil/datos estructurados (sin «en remoto»); dato de Sobre mí («Desde Trujillo, Perú · UTC−5»); invitación de contacto («¿Tienes una vacante o un sistema por construir?» → «¿Quieres conversar?»); asunto del correo («Oportunidad laboral» → «Contacto»). Se mantienen el correo, WhatsApp, LinkedIn y GitHub. Se retoma cuando se confirme el contrato con Intellicare. Pendiente de decisión: la sección «Cómo trabajo» (habla de entender lo que el visitante necesita, tono de servicios). | Decisión del usuario («ir por lo seguro»). |
| Contacto: titular centrado (2026-12-09) | En escritorio (≥961 px) «¿Quieres conversar?» y su frase van centrados entre sí, en su columna y a la altura media de la tarjeta de contactos (medido: mismo centro vertical y horizontal); la luna cuelga encima del titular, centrada y con un hueco fijo (no baja con el texto). La frase «Escríbeme y te respondo personalmente.» destaca: más grande y cálida, con un brillo que respira a saltos y dos destellos pixel (sin animación con «reducir movimiento»). En móvil y tableta vertical no cambia (columna única, alineado a la izquierda). | Petición del usuario. |
| Modal en celular como app (2026-12-09) | En celular el modal deja de ser una ventana de escritorio estirada: app a pantalla completa que sube desde abajo (esquinas redondeadas al subir); barra de estado pixel decorativa; cabecera con «‹» para volver; cuerpo que se desplaza solo y muestra solo la vista activa (se acabó el hueco del Resumen y la galería vacía: la pantalla ya no salta al tocar una pestaña); barra de pestañas fija con raya en la activa y barrita de inicio; deslizar la barra superior hacia abajo cierra (el modal sigue al dedo; un tirón corto vuelve). Galería de 2 columnas y foto a pantalla completa. Móvil horizontal bajito: mismo modo, sin barra de estado. Se corrigió además la superposición del diagrama con el texto en tableta vertical (768–900 px). La laptop (escritorio y tableta) no cambia. Probado en 360×640, 390×844, 412×915 y 844×390. | Petición del usuario. |
| Dirección y despliegue (2026-12-09) | Sitio en Cloudflare **Pages** (proyecto `zahir-aredo`): https://zahir-aredo.pages.dev, despliegue automático desde `main`. El Worker anterior (`dinobudino…workers.dev`) se borró. `site` en `astro.config.mjs` apunta a la dirección nueva; `robots.txt` y `sitemap.xml` (con hreflang ES/EN) se generan en el build desde `site`. Pendiente: dominio propio `zahir.neuroa.health` (un `CNAME` en Porkbun hacia el proyecto de Pages, sin tocar los registros de Neuroa) y CV en inglés. | Decisión del usuario.
| «Sobre mí» y «Formación y reconocimientos» (2026-12-09) | **Sobre mí:** se quitó lo propio del trabajo actual (mentoría, code reviews, Scrum Master y «lidero técnicamente a mi equipo»); los 4 datos ahora son hackatones (nominado global y finalista), remoto desde Trujillo · UTC−5, idiomas y tesis de IA de voz; el párrafo cierra con «Fuera del trabajo sigo aprendiendo: participo en hackatones y desarrollo proyectos propios». **No decir «proyectos con IA» en el sitio: se puede leer como «lo hace la IA» (decisión del usuario).** **Formación y reconocimientos:** la ruta de arriba va del borde izquierdo (primer paso) al derecho (último) como las tarjetas; sin los subtítulos visibles «Formación» y «Reconocimientos» (redundantes; quedan como `sr-only` para lectores de pantalla), solo espacio entre la ruta y las tarjetas; dos mitades iguales alineadas con las columnas de la ruta (CSS subgrid): cada tarjeta de Formación comparte fila y altura con su par de Reconocimientos; Idiomas pasa a franja ancha debajo; en móvil una columna. | Pedido del usuario.
| Home y línea de tiempo con datos del backlog (2026-12-09) | **Home:** la prueba pasa a «Hoy desarrollo sistemas para clínicas y hospitales en Intellicare Perú y lidero a 3 ingenieros.» (titular sigue «Desarrollador full stack», sin «Team Leader» en el hero); stack del hero ahora «C# · .NET · Java · Python · React · Angular»; orden: nombre → rol → subtítulo → prueba (texto normal) + stack (pequeño) → fila de 3 cifras (`hero.figures`) → botones → enlaces → logro. **Cifras (recuentos reales del backlog, no métricas de impacto):** 167 tareas completadas, 15+ reportes mejorados, datos estables y verificables en vez de recuentos del backlog (que varían): «{años}+ años construyendo sistemas de salud en producción» (calculado desde el primer empleo), «15+ reportes mejorados y estandarizados» y «Nominado global · NASA Space Apps 2026» con medalla pixel dorada y destellos animados (se desactivan con reducir movimiento; en móvil la medalla va sobre la palabra) (esta última sustituye a la línea del logro de abajo, ya eliminada); «3 ingenieros» queda solo en la frase del hero. **Experiencia:** resúmenes y viñetas de Team Leader y Junior reescritos con lo hecho en cada periodo (corte aproximado: sprints 99–117 ≈ dic 2025–abr 2026 como Junior, 118–149 como Team Leader); el «Ver más» muestra hasta 5 viñetas (antes 3). Sin nombres de clientes ni plataformas de terceros. **Experiencia en lenguaje claro** (también PLENAMENTE): la jerga técnica (HIS/RIS, HL7, PACS, APIs REST, App Service) queda solo en la línea de tecnologías de cada cargo. | Pedido del usuario; confirmar las cifras.

---

## 1. Quién soy y para qué existe el sitio

- **Zahir Mauricio Aredo Vejarano.** Desarrollador full stack que construye **sistemas a medida**, de la base de datos a la interfaz. Backend en C#/.NET, Java/Spring y Python/FastAPI; frontend en React y Angular; despliegues en Azure.
- **Experiencia actual:** Intellicare Perú, en salud digital (HIS, RIS, integraciones HL7 y PACS). Empecé como Ingeniero de Software Junior y hoy también lidero a 3 ingenieros (somos 4 contando conmigo).
- Tesis **ITEL**: IA que analiza la voz de niños para estimar riesgo de Trastorno Específico del Lenguaje (HuBERT + BiLSTM).
- **Nominado global** en NASA Space Apps 2026 (Cosmic Mail) y finalista en CAJATHON 2026 (Ñawi).
- **Ubicación:** Trujillo, Perú (UTC−5). ~~Trabajo en remoto para cualquier parte del mundo.~~ **Superado el 2026-12-09 («ruta segura», ver tabla de decisiones):** mientras no se confirme el contrato con Intellicare, el sitio NO dice que está disponible, que busca empleo ni que trabaja en remoto; solo ubicación y contacto. Lo de abajo («Qué busco», «Remoto global») es la estrategia original y queda en pausa.
- **Qué busco (las dos cosas):**
  1. **Empleo** como desarrollador frontend, backend o full stack, en remoto.
  2. **Proyectos freelance** de sistemas a medida para clientes de cualquier país.
- **Audiencias, en orden:** (1) reclutadores y líderes técnicos de empresas con trabajo remoto, (2) clientes que necesitan un sistema a medida, (3) comunidad técnica.
- **Tareas del sitio:**
  - En **5 segundos**: qué hago (sistemas a medida, front y back), que trabajo en remoto y cómo contactarme.
  - En **60 segundos**: haber visto al menos un proyecto funcionando.

### 1.1 Posicionamiento (cómo me presento)
- **Fórmula:** qué construyo + para quién + con qué + una prueba.
- **Me presento por lo que hago, no por mi cargo.** El titular es "Desarrollador full stack". El liderazgo de equipo es una **prueba** dentro del texto ("hoy lidero a 3 ingenieros"), nunca el titular. No usar "Team Leader" en el hero, en el `<title>` ni en las meta descripciones.
- **Salud digital es mi diferencial, no mi límite.** Lo menciono como especialidad y experiencia, pero dejando claro que construyo sistemas a medida para cualquier rubro.
- **Remoto global:** el sitio debe dejar claro en el primer pantallazo que trabajo en remoto con clientes y equipos de cualquier país. La zona horaria UTC−5 es compatible con EE. UU. y con toda Latinoamérica: es un argumento de venta.
- **Bilingüe de verdad:** como busco clientes y empleo en el extranjero, la versión EN debe estar tan cuidada como la ES (no una traducción literal).
- **Hilo conductor de los proyectos personales:** "Fuera del trabajo, uso hackatones y proyectos propios para probar ideas con IA, mapas y 3D." Esto explica por qué hay un juego (Cosmic Mail) y un proyecto financiero (Ñawi) junto a la salud digital.
- **Tono:** práctico y directo, con ejemplos y números. Sin palabras de marketing ("apasionado", "innovador", "soluciones de alto impacto").

---

## 2. Dirección creativa: "Bitácora nocturna"

Un sitio **editorial, oscuro y ordenado**, donde el **pixel art es la firma, no la decoración**. Toda la página cuenta una historia: **una noche de trabajo que termina en amanecer.**

- **Hero:** de noche, en la cabaña, trabajando en la laptop.
- **El sendero** (la Experiencia) baja desde la cabaña.
- **Contacto:** de madrugada, junto a la fogata, empieza a amanecer.

### 2.1 Proteger (no se toca sin mi permiso)
- La escena de la cabaña del hero y la escena de la fogata en Contacto.
- La paleta (noche violeta, naranja fuego y lavanda).
- La fuente pixel en el nombre del hero y en los nombres de proyecto.
- El modal laptop con dock.
- Las notas de uso responsable ("Herramienta de apoyo, no diagnóstico clínico", "Señales basadas en datos públicos y sintéticos…").
- Todo el contenido real (textos, cifras, proyectos, logros, enlaces).

### 2.2 Prohibido (son señales de plantilla genérica)
- Secciones numeradas ("01 ·") y etiquetas en MAYÚSCULAS espaciadas sobre los títulos.
- Una palabra del titular en otro color o en serif itálica.
- La estética crema con serif, o "minimalismo genérico" que elimine el pixel art.
- Botones "Ver caso" / "Ver detalle". Lo clicable se abre desde su imagen o título (ver la sección 5.0).
- Bordes naranjas en todas las tarjetas; un ícono en caja delante de cada título.
- Fade-in o slide-up de cada sección al hacer scroll.
- Párrafos largos en tarjetas o modales.
- Inventar datos, cifras o logros. Si falta algo: `[[COMPLETAR: qué falta]]` y avísame.

---

## 3. Sistema de diseño

### 3.1 Color
| Token | Valor | Uso |
|---|---|---|
| `--noche` | `#14121C` | Fondo de página |
| `--noche-2` | `#1C1A27` | Superficies y bandas |
| `--noche-3` | `#262336` | Superficies elevadas |
| `--luna` | `#EEEAF4` | Texto principal |
| `--niebla` | `#A9A4BA` | Texto secundario (verifica AA) |
| `--fuego` | `#F28A5E` | Identidad y acción principal. **Máximo un uso fuerte por pantalla.** |
| `--lavanda` | `#9C8BE0` | Enlaces, foco, hover |
| `--linea` | `rgba(238,234,244,.08)` | Bordes y divisores |

### 3.2 Tipografía
- **Pixel:** solo en el nombre del hero, los nombres de proyecto y microdetalles (insignias, reloj del footer). Nunca en párrafos, botones ni títulos de sección.
- **Títulos de sección:** la grotesca actual, en minúscula natural, con `text-wrap: balance`.
- **Cuerpo:** sans de 16–17px, interlineado 1.6, máximo 68ch por línea. Metadatos con un mínimo de 13px.
- Escala: 13 / 16 / 20 / 25 / 31 / 39 / 49.

### 3.3 Retícula y ritmo
- 12 columnas, ancho máximo de 1200px. **Todo se alinea a la retícula**, incluidas imágenes y bandas.
- Espacio entre secciones (unos 128px) claramente mayor que dentro de ellas (24–48px).
- Bandas a lo ancho en `--noche-2` solo para "Sobre mí" y el proyecto destacado.

### 3.4 Sistema pixel art
- Retícula de 16×16 para íconos, máximo 3 colores, sin antialiasing (`image-rendering: pixelated`).
- Las escenas usan una resolución nativa con tamaño de celda entero según el breakpoint (ya implementado en `HeroArt.astro` y `ContactArt.astro`).
- La paleta de las escenas sale de la del sitio, con hue shifting (sombras violetas, luces naranjas). Dithering solo en uniones de color.
- Animaciones con sprites + `steps()`, usando solo `transform` y `opacity`. Si una hoja de sprites usa keyframes propios, los porcentajes de `translateX` deben ser múltiplos exactos de 1/n (n = número de cuadros); si cambia n, se cambian los keyframes.
- Para pixel art nuevo, usa la skill **codixel**: parte de una referencia, revisa la silueta en blanco y negro y pide mi OK con un preview a ×4 antes de integrar.

### 3.5 Movimiento
- Un solo momento orquestado: la escena del hero (fuego, humo, luciérnagas, parallax).
- Las animaciones que responden a acciones (abrir la laptop, el dock, los "Ver más") son bienvenidas si son cortas (≤250ms; la apertura de la laptop ≤600ms).
- `prefers-reduced-motion`: **todo quieto**, sin excepciones.

### 3.6 Botones
- **Principal** (solo en el hero y en Contacto): botón pixel "presionable" en `--fuego` con relieve inferior de 4px; en hover sube 1px; al presionar baja 3px.
- **Secundario:** borde `--linea` y texto `--luna`.
- **Enlaces:** `--lavanda`, subrayados al hacer hover y foco.

---

## 4. Arquitectura (orden de la página)

```
Hero → Sobre mí → Experiencia → Proyectos → Investigación → Capacidades → Formación y reconocimientos → Contacto
```
Menú: `Experiencia · Proyectos · Investigación · Capacidades · Contacto` + ES/EN + música (apagada por defecto). Resalta la sección activa. Cada elemento aparece **una sola vez** en la página; desde los demás lugares se enlaza.

---

## 5. Especificación por sección

### 5.0 Patrón universal "esto se puede abrir"
- La imagen y el título de cada proyecto abren su modal.
- **Insignia fija** en la esquina inferior derecha de la imagen: ▶ (si tiene video) o ⤢ (si solo tiene capturas), 20px sobre un cuadrado de `--noche-3`. Visible siempre, también en móvil.
- En hover/foco: la tarjeta sube 2px y el borde pasa a `--lavanda`. `aria-label="Abrir caso de [proyecto]"`.

### 5.1 Hero
- Estado: "Abierto a nuevas oportunidades" (punto verde pixel).
- Nombre en pixel: "Zahir Aredo"; debajo, el nombre completo y la ciudad.
- Estado ampliado: "Abierto a nuevas oportunidades · Remoto, para cualquier país".
- Rol (titular): **"Desarrollador full stack · Sistemas a medida"**.
- Propuesta: "Construyo sistemas web a medida, de la base de datos a la interfaz: backend en .NET, Java y Python y frontend en React y Angular. Especializado en salud digital."
- Prueba (una línea discreta bajo la propuesta): "Hoy desarrollo sistemas para clínicas y hospitales en Intellicare Perú y lidero a 3 ingenieros."
- Credenciales:
  - "Sistemas a medida: frontend, backend, APIs e integraciones"
  - "Salud digital: historias clínicas, radiología, HL7 y PACS"
  - "Nominado global en NASA Space Apps 2026"
- Línea de disponibilidad (pequeña, con un ícono pixel de globo): "Trujillo, Perú · UTC−5 · Remoto · Empleo o proyectos freelance".
- Acciones: "Ver proyectos" (principal) y **"Descargar CV"** (secundario, PDF en ES y EN). Debajo, los enlaces WhatsApp, Correo, LinkedIn y GitHub.
- Estos textos son la base. Ajústalos con lo que salga de la entrevista de posicionamiento (sección 7, Fase B), siempre respetando la sección 1.1.
- **Foto en el hero:** una polaroid pixel pequeña (96–120px), inclinada −2°, junto al nombre o al bloque de texto. Es la señal de confianza más importante. Mantén también la polaroid grande en "Sobre mí".
- Escena: cabaña, montañas en 3 capas con parallax, pinos, farol, letrero "ZAHIR", camino de piedras, luciérnagas y estrella fugaz.
  - Sin la constelación "ZA".
  - Solo estrellas de 1px detrás del texto.
  - Por encima de 1920px, las montañas también se extienden.
  - **Sin tooltip en la laptop** (eliminado; ver sección 0).

### 5.2 Sobre mí
- Banda en `--noche-2`. Polaroid pixel de 200–240px (4:5, sin recortar la cabeza: `object-position: 50% 20%`), con cinta adhesiva pixel y el pie "Trujillo, 2026".
- Máximo 2 párrafos cortos (≤50 palabras cada uno):
  1. Qué hago: sistemas a medida, frontend y backend, y qué tipo de problemas resuelvo.
  2. Cómo trabajo y qué me diferencia: experiencia en salud digital, coordinación de equipo e investigación con IA.
- 4 datos rápidos en fila:
  - "Full stack: .NET, Java, Python, React, Angular"
  - "Salud digital en Intellicare Perú"
  - "Remoto desde Trujillo, Perú (UTC−5)"
  - "Español nativo · Inglés intermedio"
- Bloque "Cómo trabajo" (incluido, 4 pasos) (equivalente a una checklist de proceso), en un estilo pixel coherente.

### 5.3 Experiencia
- Columna izquierda: letrero de madera pixel con la empresa y la ciudad. Columna derecha: los puestos.
- Una línea vertical simple de 2px. Nodo del puesto actual: fogata de 16px; anteriores: cuadrado pixel de 8px.
- Etiquetas junto al cargo actual: `En curso` y `↑ Ascenso`.
- Por puesto: cargo, fechas · duración y 1 frase de máximo 18 palabras, con 24px entre puestos.
- "Ver más" se expande en el lugar con máximo 3 viñetas y el stack en una línea. El texto "Ver más / Ver menos" va en su propia línea, nunca pegado al título.
- Puestos:
  - Intellicare Perú: **Team Leader de Ingeniería de Software** (may 2026 – actualidad) y **Ingeniero de Software Junior** (feb 2025 – abr 2026).
  - Centro de terapias PLENAMENTE: **Desarrollador Full Stack** (ago 2024 – ene 2025).

### 5.4 Proyectos
**Orden:** Ryūmon (destacado) → Cosmic Mail → Ñawi → Startups universitarias (lista compacta).

**Etiqueta de estado** en cada tarjeta y modal (mismo estilo):
- Ryūmon: `En desarrollo · v0.5`
- Cosmic Mail: `Hackatón · Nominado global`
- Ñawi: `Hackatón · Finalista`
- Startups: `Startup universitaria`

Tarjetas medianas: media 16:9 con la insignia de 5.0, contexto, nombre (pixel), 1 línea de qué es, "Mi rol" en 1 línea (truncado) y la insignia de resultado. Nada más.

**Contenido de Ñawi** (aprobado):
- Gancho: "Encontrar oportunidades donde otros no ven clientes."
- Problema: "La prospección de Caja Trujillo dependía de la experiencia y las referencias, y dejaba pasar zonas con potencial de inclusión financiera."
- Mi participación: "Interfaz del mapa, asistente de IA con acciones y API de detalle de zonas."
- Funcionalidades:
  - Mapa con zonas priorizadas por potencial
  - Ficha de zona con acciones comerciales sugeridas
  - Asistente de IA que explica y actúa sobre el mapa
- Resultado: "★ 367 zonas de Trujillo evaluadas".
- Nota: "Señales basadas en datos públicos y sintéticos; no implican capacidad de pago ni elegibilidad crediticia."
- Técnico: Python, FastAPI, PostGIS, H3, scikit-learn, SHAP.

### 5.5 Modal laptop (todos los casos)
- **Apertura:** aparece la base; la tapa gira de −88° a 0° desde la bisagra (unos 550ms); durante el giro la pantalla es un rectángulo sólido (nunca un contorno vacío); el contenido aparece en 150ms. Se puede saltar con un clic. Con reduced-motion: solo un fade.
- **Aspecto de laptop:** bisel pixel grueso, punto de cámara y base más ancha que la tapa con muesca.
- **Pantalla sin scroll.** Si no cabe, se recorta el texto.
  - Barra: ícono + nombre + contexto + ✕.
  - Izquierda (55%): media 16:10 (video o carrusel) y, debajo, el resultado destacado.
  - Derecha (45%), siempre en este orden:
    1. **Problema** (≤20 palabras; Ñawi ≤25)
    2. **Mi participación** (≤14 palabras)
    3. **Funcionalidades desarrolladas** (exactamente 3 viñetas, ≤8 palabras cada una)
- **Dock** inferior de íconos de 38px con etiqueta (solo los que apliquen): ▶ Demo · GitHub Código · ⬇ Descargar · YouTube Video · 🖼 Galería · `>_` Técnico.
  - La acción principal tiene el borde en `--fuego`.
  - Hover: el ícono sube 3px.
  - Los enlaces externos llevan ↗ y abren en una pestaña nueva.
  - Galería y Técnico (≤60 palabras) reemplazan la pantalla, con un ícono ← Volver.
- **Casos sin capturas:** en la columna de media, un diagrama pixel de arquitectura compacto (unas 4 cajas).
- **Móvil:** un celular pixel que sube desde abajo, a pantalla completa, con el mismo contenido y el mismo dock.
- **Accesibilidad:** `role="dialog"`, foco atrapado, Esc para cerrar, devolución del foco y dock navegable con teclado.
- Los `git clone` usan `https://github.com/USUARIO/REPO.git`, nunca URLs con `/tree/`.

### 5.6 Investigación (ITEL)
- Título y una frase: "IA que escucha la voz de un niño y estima si podría tener Trastorno Específico del Lenguaje (TEL)".
- Diagrama **Entrada → Proceso → Salida**:
  - Entrada: micrófono + onda pixel, "Grabaciones de voz del niño (WAV)".
  - Proceso: "HuBERT + BiLSTM: extrae patrones acústicos de la voz".
  - Salida: una tarjeta "Probabilidad de TEL: 82%" con la etiqueta **"Ejemplo ilustrativo"**.
- Métricas grandes: **0,97 AUC** (validación cruzada) · **100% sensibilidad** (54 de 54 casos con TEL) · **98 niños** (validación cruzada, checo).
- Miniatura del video (16:9, colores reales, insignia ▶) que abre el modal laptop de ITEL. La metodología completa va en "Técnico".
- Nota: "Herramienta de apoyo, no diagnóstico clínico".
- Línea final: "También: nominado global en NASA Space Apps 2026 y finalista en CAJATHON 2026", con enlaces que abren esos modales.

### 5.7 Capacidades
- Una tira de 5 fichas iguales en una fila (desktop), de unos 150px de alto: Sistemas empresariales · Integraciones y APIs · Datos e IA · Cloud y despliegues · Arquitectura y backend.
- Cada ficha: ícono de 24px, título, máximo 3 tecnologías y "Lo hice en" con máximo 2 enlaces que **abren el modal** correspondiente.
- Tablet: 3 + 2. Móvil: carrusel horizontal con snap.
- Cierre: una línea discreta, "¿Buscas algo de esto para tu equipo? **Escríbeme**" (enlace a Contacto).

### 5.8 Formación y reconocimientos
- **Ruta horizontal 2021 → 2026:** Ingreso a UPAO → Especialización en ML (DMC, 56 h) → Tesis ITEL → Egresado · título en trámite. En móvil, vertical.
- **Reconocimientos** como "Logro desbloqueado" con medalla pixel de 40px:
  - Galactic Problem Solver (NASA Space Apps 2026)
  - Tercer puesto en Elevator Pitch Competition (DNT Hub UPAO, dic 2024)
  - "Ver certificado" y "Ver foto" abren el archivo real en un visor accesible (`[[ARCHIVO PENDIENTE]]` si falta).
- **Idiomas:** insignias `ES · Nativo` y `EN · Intermedio`.

### 5.9 Contacto: "el final del sendero"
- Titular: "¿Tienes una vacante o un sistema por construir?"
- Subtítulo: "Trabajo en remoto con equipos y clientes de cualquier país. Te respondo personalmente." (En EN: "I work remotely with teams and clients worldwide. I'll reply personally.")
- Filas:
  - Correo, con "Copiar correo" (confirma "Copiado") y **"Escribir correo"** (mailto con el asunto "Oportunidad laboral · Portafolio").
  - WhatsApp (botón principal pixel).
  - LinkedIn, GitHub y CV.
- Escena con el mismo tamaño de celda y los mismos assets del hero:
  - Cielo de noche que pasa a amanecer en el horizonte; la luna es un elemento de la página bajo el titular y nunca tapa contenido en 1024, 1440 ni 1920px.
  - El personaje **sentado de frente** en el tronco, con la taza entre las dos manos (ver sección 0): cabeza del hero, torso sobre el tronco, piernas cortas y anchas delante.
  - El pingüino al lado, la laptop cerrada sobre el tronco, la fogata con chispas, la cabaña lejana con la ventana encendida y el camino de piedras que termina en la fogata.
- Las etiquetas (Correo, WhatsApp…) con contraste AA sobre las montañas.
- Footer: © 2026 Zahir Mauricio Aredo Vejarano · Trujillo + reloj · volver arriba.

### 5.10 Intro tipo terminal
- Solo en la primera visita (localStorage dentro de un try/catch), con un máximo de 1,5 s y que se pueda saltar con un clic o una tecla. Nunca en visitas siguientes.

---

## 6. Calidad (mínimos obligatorios)
- Contraste AA en todo el texto.
- Todo usable con teclado, con foco visible pixel de 2px en `--lavanda`.
- `prefers-reduced-motion` respetado.
- Responsive en 375 / 768 / 1024 / 1440 / 1920px, sin scroll horizontal.
- Lighthouse de 90 o más en Performance, Accessibility, Best Practices y SEO.
- ES y EN completos, con `hreflang`, meta title y description por idioma, Open Graph 1200×630 (la cabaña con el nombre) y JSON-LD `Person`.
- `<title>`: "Zahir Aredo · Desarrollador full stack · Sistemas a medida" (EN: "Zahir Aredo · Full Stack Developer · Custom Software"). La meta description menciona "remoto" y "sistemas a medida". Sin "Team Leader".
- Imágenes con `width`/`height`, `loading="lazy"` fuera del primer pantallazo y formatos WebP/AVIF. Videos con `poster` y `preload="none"`.
- Sin dependencias nuevas sin preguntarme.

---

## 7. Pendientes actuales (en este orden)

### Fase A: acabado (lo más urgente)
- [x] Botón "Descargar CV" en el hero (ES y EN): usa el PDF del idioma de la página (`cvMain` en `Portfolio.astro`). *(Los PDFs `public/cv/CV-Zahir-Aredo.pdf` y `…-EN.pdf` todavía no existen: sin ellos el botón no se ve.)*
- [x] Etiquetas de estado en proyectos (5.4): `projectState` en `ui.ts`, clase `.state-tag` en `global.css`, en tarjetas y en el modal.
- [x] Anchors: `.also` enlaza a `#caso-cosmic-mail` / `#caso-nawi` (abren su modal) y el título de ITEL (`#pc-thesis`) es un botón que abre el suyo. Verificación: `npm run build && npm run check` (`scripts/check-links.mjs`: anchors, ventanas de caso, archivos locales, placeholders y `git clone` con `/tree/`).
- [x] Enlaces de "Ver certificado" y "Ver foto": los tres archivos existen (`public/certs/*`, `public/media/elevator-pitch-2024.webp`); el script de verificación falla si alguno falta.
- [x] `git clone` sin URLs `/tree/` (se calcula en `CaseModal.astro`; el enlace de código sigue apuntando a la rama).
- [x] "Ver más / Ver menos" en su propia línea (ya lo estaba; comprobado en pantalla).
- [x] Botón "Escribir correo" con asunto prellenado (`mailSubject`), también en el enlace del hero y de la fila de correo.
- [x] Intro terminal solo en la primera visita (`localStorage`, ~1 s de animación, se salta con clic o tecla, `reduced-motion` la omite).

### Fase B: confianza y consistencia
- [x] **Posicionamiento:** "Team Leader" fuera del hero, el `<title>`, las meta descripciones, Open Graph y JSON-LD (verificado en `dist/`, ES y EN).
- [x] Línea de disponibilidad remota en el hero y nuevo titular de Contacto con su subtítulo (5.1 y 5.9).
- [x] **Entrevista de posicionamiento** hecha. Elegido: propuesta del hero opción 1 (lo que construyo), "Sobre mí" opción 2 (cómo trabajo) y "Cómo trabajo" opción 1 (el proceso real, 4 pasos), en ES y EN. No hay cifras de impacto medidas: no se inventan.
- [x] Polaroid pequeña en el hero y fuera de "Sobre mí" (5.1 y 5.2).
- [x] Ronda del hero: jerarquía, polaroid grande entre el texto y la cabaña, sin chips ni jerga HL7/PACS, botón "Descargar CV" (placeholder hasta tener el PDF), y arreglo de la tapa del modal laptop (pantalla sólida `#14121c` durante el giro). Rediseño de "Sobre mí" con "Cómo trabajo" (5.1 y 5.2).
- [x] Contenido del modal de cada proyecto con Problema / Participación / Funcionalidades (aprobado y aplicado; 3 funcionalidades cortas por caso).
- [x] Insignia ▶/⤢ en todas las medias clicables, incluida ITEL (5.0): Ryūmon, Cosmic Mail, Ñawi, ITEL, startups y el letrero de Intellicare ya la llevan.
- [x] Confirmaciones del usuario aplicadas: Ñawi como finalista en CAJATHON 2026; Ryūmon con "Linux operativo, Windows en validación con usuarios" (etiquetas, métrica, chips y botón de descarga); ITEL como tesis aprobada (etiqueta `Tesis aprobada`, Formación y ruta).

### Fase C: escenas
- [x] Hero: quitar "ZA", estrellas pequeñas detrás del texto, letrero "ZAHIR" ~25% más pequeño, farol que no se corte, piedras como camino y extensión por encima de 1920px. *(El tooltip de la laptop se quitó por decisión del usuario.)*
- [x] Contacto: personaje (sentado de frente, ver sección 0) y luna sin tapar contenido.
- [x] Parallax del hero y de Contacto verificado con scroll real en Chromium (Playwright); falta una revisión a ojo en un navegador de uso normal.

---

## 8. Forma de trabajar
1. **Antes de codear:** un plan corto con los archivos a tocar. Si cambia el layout, incluye un wireframe ASCII. Espera mi OK.
2. **Una fase o sección a la vez.** Al terminar: build sin errores y capturas en 375 y 1440px que tú mismo revises antes de mostrármelas.
3. **Recortes de texto:** siempre una tabla de antes y después para aprobar.
4. **Pixel art nuevo:** skill codixel, silueta en blanco y negro y preview a ×4 con mi OK.
5. **Commits pequeños,** uno por cambio lógico, con mensajes claros y **sin `Co-Authored-By`**. `.claude/` está en `.gitignore`: no se sube.
6. **Al cerrar cada fase:** una tabla de **cambio · archivo(s) · por qué**, la lista de `[[placeholders]]` pendientes y los checkboxes de la sección 7 actualizados en este archivo.

## 9. Definición de terminado
El sitio está listo cuando:
- No queda ningún `[[placeholder]]` ni enlace roto (el script de verificación pasa).
- Todos los checkboxes de la sección 7 están marcados.
- Se cumplen los mínimos de la sección 6.
- Una persona que no me conoce, en 5 segundos, puede decir quién soy y en qué trabajo, y en 60 segundos ha visto un proyecto funcionando.
