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
| Cargo público | **Abierto.** El repo hoy usa "Team Leader y Software Engineer" como `basics.label`; la sección 1.1 pide el titular "Desarrollador full stack · Sistemas a medida" y no usar "Team Leader" en hero, `<title>` ni meta descripciones. Hay que decidirlo antes de la Fase B. | Contradicción entre el estado actual y la guía. |

---

## 1. Quién soy y para qué existe el sitio

- **Zahir Mauricio Aredo Vejarano.** Desarrollador full stack que construye **sistemas a medida**, de la base de datos a la interfaz. Backend en C#/.NET, Java/Spring y Python/FastAPI; frontend en React y Angular; despliegues en Azure.
- **Experiencia actual:** Intellicare Perú, en salud digital (HIS, RIS, integraciones HL7 y PACS). Empecé como Ingeniero de Software Junior y hoy también coordino un equipo de 4.
- Tesis **ITEL**: IA que analiza la voz de niños para estimar riesgo de Trastorno Específico del Lenguaje (HuBERT + BiLSTM).
- **Nominado global** en NASA Space Apps 2026 (Cosmic Mail) y participante en CAJATHON 2026 (Ñawi).
- **Ubicación:** Trujillo, Perú (UTC−5). **Trabajo en remoto para cualquier parte del mundo.**
- **Qué busco (las dos cosas):**
  1. **Empleo** como desarrollador frontend, backend o full stack, en remoto.
  2. **Proyectos freelance** de sistemas a medida para clientes de cualquier país.
- **Audiencias, en orden:** (1) reclutadores y líderes técnicos de empresas con trabajo remoto, (2) clientes que necesitan un sistema a medida, (3) comunidad técnica.
- **Tareas del sitio:**
  - En **5 segundos**: qué hago (sistemas a medida, front y back), que trabajo en remoto y cómo contactarme.
  - En **60 segundos**: haber visto al menos un proyecto funcionando.

### 1.1 Posicionamiento (cómo me presento)
- **Fórmula:** qué construyo + para quién + con qué + una prueba.
- **Me presento por lo que hago, no por mi cargo.** El titular es "Desarrollador full stack". El liderazgo de equipo es una **prueba** dentro del texto ("hoy coordino un equipo de 4"), nunca el titular. No usar "Team Leader" en el hero, en el `<title>` ni en las meta descripciones.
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
- Prueba (una línea discreta bajo la propuesta): "Hoy desarrollo sistemas para clínicas y hospitales en Intellicare Perú y coordino un equipo de 4."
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
- Opcional, si sale de la entrevista: un bloque "Cómo trabajo" en 3–4 pasos (equivalente a una checklist de proceso), en un estilo pixel coherente.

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
- Ñawi: `Hackatón · Prototipo funcional`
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
- Línea final: "También: nominado global en NASA Space Apps 2026 y participante en CAJATHON 2026", con enlaces que abren esos modales.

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
- [ ] Botón "Descargar CV" en el hero (ES y EN). *(Los PDFs `public/cv/CV-Zahir-Aredo.pdf` y `…-EN.pdf` todavía no existen: sin ellos el botón no se ve.)*
- [ ] Etiquetas de estado en proyectos (5.4).
- [ ] Anchors rotos: `#pc-cosmic-mail`, `#pc-nawi`, `#pc-thesis` y `#pc-cuidado-de-mascotas` deben abrir su modal. Agrega un script de verificación que falle si un `href="#..."` no tiene destino.
- [ ] Enlaces de "Ver certificado" y "Ver foto" con destino real.
- [ ] `git clone` sin URLs `/tree/`.
- [ ] "Ver más / Ver menos" en su propia línea.
- [ ] Botón "Escribir correo" con asunto prellenado.
- [ ] Intro terminal solo en la primera visita (5.10).

### Fase B: confianza y consistencia
- [ ] **Posicionamiento:** reemplazar "Team Leader" por "Desarrollador full stack · Sistemas a medida" en el hero, el `<title>`, las meta descripciones, Open Graph y JSON-LD (secciones 1.1, 5.1 y 6). *(Decisión abierta; ver sección 0.)*
- [ ] Línea de disponibilidad remota en el hero y el nuevo titular de Contacto (5.1 y 5.9).
- [ ] **Entrevista de posicionamiento:** antes de redactar los textos finales, hazme preguntas en bloques de 3–4 (una ronda a la vez) sobre: qué haces en un día normal, el problema más difícil que resolviste, números de impacto, qué haces concretamente al coordinar el equipo, tu diferencial, tu proceso de trabajo en 3 pasos y el estado de cada proyecto. Si respondo algo vago, repregunta con un ejemplo o un número. Después, propón 3 opciones de titular + subtítulo, "Sobre mí" y "Cómo trabajo", en ES y EN, para que yo elija. No apliques nada sin mi elección.
- [ ] Polaroid pequeña en el hero (5.1).
- [ ] Contenido del modal de cada proyecto con Problema / Participación / Funcionalidades. **Muéstrame una tabla para aprobarlo antes de aplicarlo.**
- [ ] Insignia ▶/⤢ en todas las medias clicables, incluida ITEL (5.0).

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
