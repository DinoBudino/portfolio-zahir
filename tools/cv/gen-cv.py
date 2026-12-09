"""
Genera el CV en PDF (formato "Harvard", tamaño carta, 2 páginas) para el botón «Descargar CV».

Uso (desde la raíz del proyecto):
  uv run --offline --no-project --with pymupdf python tools/cv/gen-cv.py [es|en] [salida.pdf]

Sin salida explícita escribe public/cv/CV-Zahir-Aredo.pdf (es) o public/cv/CV-Zahir-Aredo-EN.pdf (en).
La tipografía es Liberation Serif (medidas de Times); si no está en /usr/share/fonts/liberation, cambia FONT_DIR.
Contenido: sin nombres de clientes ni de plataformas de terceros (confidencialidad); las cifras salen del sitio.
"""
import sys
import pymupdf as fitz

LANG = sys.argv[1] if len(sys.argv) > 1 else 'es'
OUT = sys.argv[2] if len(sys.argv) > 2 else ('public/cv/CV-Zahir-Aredo.pdf' if LANG == 'es' else 'public/cv/CV-Zahir-Aredo-EN.pdf')
FONT_DIR = '/usr/share/fonts/liberation'

# ───────── contenido ─────────
HEADER = {
    'name': 'ZAHIR MAURICIO AREDO VEJARANO',
    'parts': [
        ('La Libertad, Trujillo, Perú' if LANG == 'es' else 'La Libertad, Trujillo, Peru', None),
        ('www.linkedin.com/in/zahir-aredo', 'https://www.linkedin.com/in/zahir-aredo'),
        ('+51 986 412 345', None),
        ('zaredov1@gmail.com', 'mailto:zaredov1@gmail.com'),
        ('zahir-aredo.pages.dev', 'https://zahir-aredo.pages.dev/' + ('' if LANG == 'es' else 'en/')),
    ],
}

ES = {
    'summary': (
        'Egresado de Ingeniería de Computación y Sistemas con cerca de 3 años de experiencia práctica en desarrollo de '
        'software y más de 2 años de experiencia profesional en el sector salud. Desarrollo sistemas HIS y RIS, '
        'integraciones con plataformas de imágenes médicas (PACS) mediante APIs REST y HL7, análisis de requerimientos '
        'y diseño de soluciones técnicas. Desde mayo de 2026 lidero un equipo de 3 ingenieros, con asignación de tareas, '
        'revisión de código y metodología Scrum.'),
    'h_exp': 'EXPERIENCIA PROFESIONAL', 'h_edu': 'EDUCACIÓN', 'h_rec': 'RECONOCIMIENTOS Y CERTIFICACIONES', 'h_skills': 'HABILIDADES E IDIOMAS',
    'jobs': [
        {'org': 'Intellicare Perú', 'loc': 'Trujillo, Perú', 'roles': [
            {'role': 'Team Leader – Ingeniería de Software', 'dates': 'Mayo 2026–Actualidad', 'bullets': [
                'Lidero un equipo de 3 ingenieros de software y actúo como Scrum Master: asigno tareas, hago seguimiento semanal, dirijo las reuniones Daily Scrum y reviso el código.',
                'Sigo desarrollando y manteniendo módulos de los sistemas HIS y RIS con C#, ASP.NET MVC, Entity Framework y SQL Server.',
                'Desarrollé la integración con una plataforma externa para el envío automático de órdenes y un panel de control para diagnosticar y resolver fallos de envío, también en lote.',
                'Corregí los archivos de cobro que se envían a las aseguradoras y revisé los reportes del sistema (más de 15), con descarga estandarizada en Excel.',
                'Lideré la planificación de un proyecto de análisis de datos en el área de salud, coordinando a un analista junior y a un desarrollador junior en requerimientos, indicadores, arquitectura de la solución y análisis de datos.',
                'Gestiono despliegues y operación de aplicaciones en Microsoft Azure (App Service, Azure SQL Database, Blob Storage y Application Insights).',
            ]},
            {'role': 'Ingeniero de Software Junior', 'dates': 'Febrero 2025–Abril 2026', 'bullets': [
                'Desarrollé y mantuve la lógica de negocio y las pantallas web de los módulos de historia clínica y radiología (HIS y RIS) con C#, .NET Framework 4.5, ASP.NET MVC, Entity Framework, jQuery, Bootstrap 4, SQL Server 2022 y Azure SQL Database, aplicando principios SOLID y el patrón MVC.',
                'Implementé los precios de estudios por aseguradora (creación en lote y copia), el registro de autorizaciones y diagnóstico del paciente, la caja, los cobros y las citas con convenio.',
                'Desarrollé reportes de producción y productividad con gráficas, liquidaciones de pagos, cobranzas, y la emisión, anulación y re-emisión de facturas y notas de crédito.',
                'Conecté el sistema con plataformas de imágenes médicas (PACS) y con otros sistemas mediante APIs REST y HL7.',
                'Optimicé consultas SQL con proyecciones y paginación, y contribuí al versionamiento de recursos JavaScript y a la gestión de caché para evitar inconsistencias tras los despliegues.',
                'Realicé pruebas funcionales, de regresión e integración, corrección de inconsistencias de datos, soporte a usuarios y mantenimiento correctivo y evolutivo en producción.',
                'Participé en despliegues y mantenimiento en Microsoft Azure, gestionando código y ramas con Git y Azure DevOps bajo metodología Scrum.',
            ]},
        ]},
        {'org': 'Centro de terapias PLENAMENTE', 'loc': 'Trujillo, Perú', 'roles': [
            {'role': 'Desarrollador full stack', 'dates': 'Agosto 2024–Enero 2025', 'bullets': [
                'Formé parte de un equipo Scrum en el desarrollo del sistema de gestión terapéutico.',
                'Contribuí a la creación de una API REST con arquitectura monolítica con Java y Spring Boot, y participé en las interfaces con Angular, TypeScript, HTML y CSS.',
                'Participé en la configuración de la infraestructura con Docker.',
                'Colaboré en la implementación de un sistema de caché con Redis para optimizar el rendimiento de la aplicación.',
            ]},
        ]},
    ],
    'edu': [
        {'org': 'UNIVERSIDAD PRIVADA ANTENOR ORREGO (UPAO)', 'loc': 'Trujillo, Perú', 'role': 'Ingeniería de Computación y Sistemas', 'dates': 'Abril 2021 – Julio 2026', 'bullets': [
            'Egresado. Bachiller y título en trámite.',
            'Tesis aprobada: ITEL, identificación del trastorno específico del lenguaje (TEL) a partir de la voz con deep learning.',
        ]},
    ],
    'rec': [
        ('NASA Space Apps Challenge 2026: proyecto nominado a nivel global (equipo de 4 personas)', 'Noviembre 2026'),
        ('Elevator Pitch Competition 2024, DNT Hub Digital UPAO (Tercer puesto)', 'Diciembre 2024'),
        ('DMC (Google Partner): Especialización en Machine Learning, 56 horas', 'Nov. 2024 – Feb. 2025'),
    ],
    'skills': [
        ('Técnicas', 'C#, ASP.NET MVC, Entity Framework, JavaScript, HTML, CSS, SQL Server, Azure SQL.'),
        ('Salud digital', 'HIS, RIS, PACS, HL7.'),
        ('Integraciones', 'APIs REST, HL7.'),
        ('Cloud y DevOps', 'Microsoft Azure (App Service, Azure SQL, Blob Storage, Application Insights), Azure DevOps, Git.'),
        ('Adicionales', 'Java, Spring Boot, Angular, TypeScript, Docker, Redis, Python, Machine Learning.'),
        ('Idiomas', 'Español (nativo), Inglés (intermedio).'),
    ],
}

EN = {
    'summary': (
        'Computer Science and Systems Engineering graduate with nearly 3 years of hands-on software development experience '
        'and over 2 years of professional experience in the healthcare sector. I build HIS and RIS systems, integrations '
        'with medical imaging platforms (PACS) through REST APIs and HL7, requirements analysis and technical solution design. '
        'Since May 2026 I lead a team of 3 engineers, handling task assignment, code review and Scrum.'),
    'h_exp': 'PROFESSIONAL EXPERIENCE', 'h_edu': 'EDUCATION', 'h_rec': 'AWARDS AND CERTIFICATIONS', 'h_skills': 'SKILLS AND LANGUAGES',
    'jobs': [
        {'org': 'Intellicare Perú', 'loc': 'Trujillo, Peru', 'roles': [
            {'role': 'Team Leader – Software Engineering', 'dates': 'May 2026–Present', 'bullets': [
                'I lead a team of 3 software engineers and act as Scrum Master: I assign tasks, track weekly progress, run the Daily Scrum meetings and review code.',
                'I keep developing and maintaining modules of the HIS and RIS systems with C#, ASP.NET MVC, Entity Framework and SQL Server.',
                'Built the integration with an external platform for automatic order submission and a control panel to diagnose and resolve submission failures, including in bulk.',
                'Fixed the billing files sent to insurers and reviewed the system reports (over 15), with standardized Excel downloads.',
                'Led the planning of a data analysis project in the healthcare sector, coordinating a junior analyst and a junior developer on requirements, indicators, solution architecture and data analysis.',
                'I manage deployments and operation of applications on Microsoft Azure (App Service, Azure SQL Database, Blob Storage and Application Insights).',
            ]},
            {'role': 'Junior Software Engineer', 'dates': 'February 2025–April 2026', 'bullets': [
                'Developed and maintained the business logic and web screens of the clinical record and radiology modules (HIS and RIS) with C#, .NET Framework 4.5, ASP.NET MVC, Entity Framework, jQuery, Bootstrap 4, SQL Server 2022 and Azure SQL Database, applying SOLID principles and the MVC pattern.',
                'Implemented study pricing per insurer (bulk creation and copy), recording of authorizations and patient diagnosis, cash desk, payments and appointments under agreements.',
                'Developed production and productivity reports with charts, payment settlements, collections, and the issuing, voiding and re-issuing of invoices and credit notes.',
                'Connected the system to medical imaging platforms (PACS) and to other systems through REST APIs and HL7.',
                'Optimized SQL queries with projections and pagination, and contributed to JavaScript asset versioning and cache management to avoid inconsistencies after deployments.',
                'Performed functional, regression and integration testing, data inconsistency fixes, user support and corrective and evolutionary maintenance in production.',
                'Took part in deployments and maintenance on Microsoft Azure, managing code and branches with Git and Azure DevOps under Scrum.',
            ]},
        ]},
        {'org': 'PLENAMENTE therapy center', 'loc': 'Trujillo, Peru', 'roles': [
            {'role': 'Full Stack Developer', 'dates': 'August 2024–January 2025', 'bullets': [
                'Part of a Scrum team building the therapy management system.',
                'Contributed to a monolithic REST API with Java and Spring Boot, and to the interfaces with Angular, TypeScript, HTML and CSS.',
                'Took part in setting up the infrastructure with Docker.',
                'Helped implement a Redis cache to improve application performance.',
            ]},
        ]},
    ],
    'edu': [
        {'org': 'PRIVATE UNIVERSITY ANTENOR ORREGO (UPAO)', 'loc': 'Trujillo, Peru', 'role': 'Computer Science and Systems Engineering', 'dates': 'April 2021 – July 2026', 'bullets': [
            'Graduated. Bachelor’s degree and professional title in process.',
            'Approved thesis: ITEL, identifying specific language impairment (SLI) from voice with deep learning.',
        ]},
    ],
    'rec': [
        ('NASA Space Apps Challenge 2026: project nominated at the global level (team of 4)', 'November 2026'),
        ('Elevator Pitch Competition 2024, DNT Hub Digital UPAO (Third place)', 'December 2024'),
        ('DMC (Google Partner): Machine Learning specialization, 56 hours', 'Nov. 2024 – Feb. 2025'),
    ],
    'skills': [
        ('Technical', 'C#, ASP.NET MVC, Entity Framework, JavaScript, HTML, CSS, SQL Server, Azure SQL.'),
        ('Digital health', 'HIS, RIS, PACS, HL7.'),
        ('Integrations', 'REST APIs, HL7.'),
        ('Cloud and DevOps', 'Microsoft Azure (App Service, Azure SQL, Blob Storage, Application Insights), Azure DevOps, Git.'),
        ('Additional', 'Java, Spring Boot, Angular, TypeScript, Docker, Redis, Python, Machine Learning.'),
        ('Languages', 'Spanish (native), English (intermediate).'),
    ],
}
C = ES if LANG == 'es' else EN

# ───────── maquetación ─────────
PW, PH = 612, 792
ML = MR = 46
TOP, BOTTOM = 40, 40
CW = PW - ML - MR
BODY, LEAD = 10.3, 12.9
REG = fitz.Font(fontfile=f'{FONT_DIR}/LiberationSerif-Regular.ttf')
BLD = fitz.Font(fontfile=f'{FONT_DIR}/LiberationSerif-Bold.ttf')
ITA = fitz.Font(fontfile=f'{FONT_DIR}/LiberationSerif-Italic.ttf')
BLUE = (0.07, 0.25, 0.75)

doc = fitz.open()
state = {'page': None, 'y': 0}


def new_page():
    state['page'] = doc.new_page(width=PW, height=PH)
    state['y'] = TOP


def ensure(h):
    if state['y'] + h > PH - BOTTOM:
        new_page()


def put(x, y, s, font, size, color=(0, 0, 0)):
    tw = fitz.TextWriter(state['page'].rect)
    tw.append((x, y), s, font=font, fontsize=size)
    tw.write_text(state['page'], color=color)


def width(s, font, size):
    return font.text_length(s, fontsize=size)


def wrap(s, font, size, w):
    lines, cur = [], ''
    for word in s.split(' '):
        t = (cur + ' ' + word).strip()
        if width(t, font, size) <= w or not cur:
            cur = t
        else:
            lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def hline(y, wt=0.6):
    state['page'].draw_line((ML, y), (PW - MR, y), color=(0, 0, 0), width=wt)


def centered(s, font, size, y):
    put((PW - width(s, font, size)) / 2, y, s, font, size)


def header():
    new_page()
    y = state['y'] + 18
    centered(HEADER['name'], BLD, 20.5, y)
    y += 15
    sep = '  ·  '
    segs = []
    for i, (t, url) in enumerate(HEADER['parts']):
        segs.append((t, url))
        if i < len(HEADER['parts']) - 1:
            segs.append((sep, None))
    total = sum(width(t, REG, 9) for t, _ in segs)
    x = (PW - total) / 2
    for t, url in segs:
        w = width(t, REG, 9)
        put(x, y, t, REG, 9, BLUE if url else (0, 0, 0))
        if url:
            state['page'].draw_line((x, y + 1.3), (x + w, y + 1.3), color=BLUE, width=0.5)
            state['page'].insert_link({'kind': fitz.LINK_URI, 'from': fitz.Rect(x, y - 9, x + w, y + 2), 'uri': url})
        x += w
    state['y'] = y + 7
    hline(state['y'], 0.8)
    state['y'] += 4


def justify_para(s, size=BODY, lead=LEAD):
    lines = wrap(s, REG, size, CW)
    ensure(lead * len(lines))
    for i, ln in enumerate(lines):
        state['y'] += lead
        words = ln.split(' ')
        if i < len(lines) - 1 and len(words) > 1:
            gap = (CW - sum(width(w, REG, size) for w in words)) / (len(words) - 1)
            x = ML
            for w in words:
                put(x, state['y'], w, REG, size)
                x += width(w, REG, size) + gap
        else:
            put(ML, state['y'], ln, REG, size)


def section(title):
    ensure(90)  # el título nunca queda solo al final de una página
    state['y'] += 12
    put(ML, state['y'] + 11, title, BLD, 10.6)
    state['y'] += 15
    hline(state['y'] + 1.5, 0.8)
    state['y'] += 4


def two_cols(left, right, lfont, rfont, size=BODY, lead=LEAD):
    state['y'] += lead
    put(ML, state['y'], left, lfont, size)
    put(PW - MR - width(right, rfont, size), state['y'], right, rfont, size)


def bullets(items):
    ind, tx = 12, 24
    for it in items:
        lines = wrap(it, REG, BODY, CW - tx)
        ensure(LEAD * len(lines))
        for i, ln in enumerate(lines):
            state['y'] += LEAD
            if i == 0:
                put(ML + ind, state['y'], '•', REG, BODY)
            put(ML + tx, state['y'], ln, REG, BODY)
        state['y'] += 1.4


header()
state['y'] += 4
justify_para(C['summary'])

section(C['h_exp'])
for job in C['jobs']:
    ensure(60)
    state['y'] += 5
    two_cols(job['org'], job['loc'], BLD, BLD)
    for r in job['roles']:
        ensure(46)
        two_cols(r['role'], r['dates'], ITA if False else REG, REG)
        state['y'] += 2
        bullets(r['bullets'])
        state['y'] += 2

section(C['h_edu'])
for e in C['edu']:
    ensure(60)
    state['y'] += 2
    two_cols(e['org'], e['loc'], BLD, BLD)
    two_cols(e['role'], e['dates'], REG, REG)
    state['y'] += 2
    bullets(e['bullets'])

section(C['h_rec'])
for t, d in C['rec']:
    ensure(LEAD * 2)
    lines = wrap(t, REG, BODY, CW - 24 - width(d, REG, BODY) - 10)
    for i, ln in enumerate(lines):
        state['y'] += LEAD
        if i == 0:
            put(ML + 12, state['y'], '•', REG, BODY)
            put(PW - MR - width(d, REG, BODY), state['y'], d, REG, BODY)
        put(ML + 24, state['y'], ln, REG, BODY)
    state['y'] += 1.4

section(C['h_skills'])
for k, v in C['skills']:
    label = k + ': '
    lw = width(label, BLD, BODY)
    lines = wrap(v, REG, BODY, CW - 24 - lw)
    # las líneas siguientes alinean con el texto, no con la etiqueta
    ensure(LEAD * len(lines))
    for i, ln in enumerate(lines):
        state['y'] += LEAD
        if i == 0:
            put(ML + 12, state['y'], '•', REG, BODY)
            put(ML + 24, state['y'], label, BLD, BODY)
            put(ML + 24 + lw, state['y'], ln, REG, BODY)
        else:
            put(ML + 24 + lw, state['y'], ln, REG, BODY)
    state['y'] += 1.4

doc.set_metadata({
    'title': 'CV Zahir Aredo' + ('' if LANG == 'es' else ' (EN)'),
    'author': 'Zahir Mauricio Aredo Vejarano',
    'subject': 'Curriculum vitae' if LANG == 'es' else 'Resume',
})
doc.subset_fonts()  # incrusta solo los glifos usados: el PDF pasa de ~440 KB a ~60 KB
doc.save(OUT, garbage=4, deflate=True, clean=True)
print(f'{OUT}: {doc.page_count} páginas, última y = {round(state["y"])} de {PH - BOTTOM}')
