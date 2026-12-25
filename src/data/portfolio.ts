export type Locale = 'es' | 'en'
export type Theme = 'light' | 'dark'
export type Tool = 'select' | 'comment'

export type Localized = Record<Locale, string>

export type MetricSlot = {
  id: string
  label: Localized
  /** TODO: añadir métrica real */
  value: string | null
}

export type CaseStudy = {
  id: string
  index: string
  year: string
  title: Localized
  headline: Localized
  company: Localized
  disciplines: Localized
  summary: Localized
  problem: Localized
  decision: Localized
  result: Localized
  contextBody: Localized[]
  problemBody: Localized[]
  decisionBody: Localized[]
  resultBody: Localized[]
  contextTitle: Localized
  problemTitle: Localized
  decisionTitle: Localized
  resultTitle: Localized
  flow: Localized[]
  stack: string[]
  metrics: MetricSlot[]
  href?: string
  hrefLabel?: Localized
  preview: 'erp' | 'solar' | 'nova' | 'school'
  kind: 'erp' | 'engine' | 'oss' | 'web'
  cover: string
  gallery: string[]
  coverAlt: Localized
}

export type ExperienceItem = {
  id: string
  company: Localized
  role: Localized
  period: Localized
  place: Localized
  logo?: string
  href?: string
  highlights: Localized[]
}

export type LogoItem = {
  id: string
  name: string
  src: string
  href: string
  role: Localized
}

export const site = {
  name: 'Agustín Rodríguez Aguilar',
  shortName: 'Agustín Rodríguez',
  email: 'agusmatic21@gmail.com',
  phone: '+34 645 29 83 12',
  location: {
    es: 'Sevilla | Huelva',
    en: 'Seville | Huelva',
  } satisfies Localized,
  url: 'https://agustinrodriguez.es',
  cvPath: '/cv.pdf',
  github: 'https://github.com/CodesInfinity',
  linkedin: 'https://www.linkedin.com/in/agustin-rodriguez-aguilar/',
  novaRepo: 'https://github.com/CodesInfinity/nova-ticketing',
  englishSchool: 'https://englishschoolhuelva.netlify.app/',
  campohelios: 'https://campohelios.com/',
}

export const ui = {
  es: {
    skip: 'Saltar al contenido',
    navHome: 'Inicio',
    navWork: 'Trabajo',
    navAbout: 'Sobre mí',
    navCv: 'CV',
    navSections: 'Navegación principal',
    navLang: 'Idioma',
    toolSelect: 'Seleccionar (V)',
    toolComment: 'Comentar (C)',
    themeToDark: 'Cambiar a modo oscuro',
    themeToLight: 'Cambiar a modo claro',
    themeLight: 'Light',
    themeDark: 'Dark',
    hello: 'Soy',
    heroLine: 'Diseño y dirijo\nsoftware que mueve empresas.',
    status: 'Actualmente en',
    company: 'Campohelios',
    heroLead:
      'Tech Lead & Full Stack Engineer en Sevilla | Huelva. Grado en Ingeniería Informática en la Universidad de Huelva.',
    heroLead2:
      'Construyo ERPs modulares, motores de cálculo y sistemas de alta concurrencia, de principio a fin.',
    ctaContact: 'Contactar',
    ctaWork: 'Trabajos',
    ctaCv: 'Descargar CV',
    ctaCopied: 'Correo copiado',
    hint: 'Pulsa C para dejarme un comentario en cualquier sitio',
    hintTap: 'Toca C para dejarme un comentario en cualquier sitio',
    logosTitle: 'Empresas y clientes',
    workTitle: 'Trabajos',
    workFilter: 'Filtrar trabajos',
    filterAll: 'Todos',
    filterErp: 'ERP',
    filterEngine: 'Motor',
    filterOss: 'Open source',
    filterWeb: 'Web',
    workLead: 'Sistemas que he diseñado, construido y llevado a producción.',
    aboutTitle: 'Sobre mí',
    aboutClaim: 'Tech Lead — Full Stack Engineer.',
    aboutWrite: 'Escríbeme un correo',
    aboutLead:
      'Diseño la arquitectura, construyo el sistema y lo llevo a producción. El dominio primero; la interfaz después.',
    aboutBody:
      'En 2018 cambió el rumbo. Entré por el montaje de equipos, el soporte de sistemas operativos y la atención al cliente. Quería ser diseñador gráfico; el camino me llevó a la informática.',
    aboutBody2:
      'Al terminar el ciclo de grado medio —SMR, Sistemas Microinformáticos y Redes, en el IES Pedro Espinosa— pasé a las webs, el cloud, las bases de datos y la programación. Ahí vi que podía unir el diseño con la construcción de herramientas útiles.',
    aboutBody3:
      'Ahora termino el Grado en Ingeniería Informática en la Universidad de Huelva, con foco en software y arquitectura. En estos años llegaron el primer premio de ScienCity 2024, el trabajo como lead engineer y los encuentros con otros profesionales del sector.',
    aboutBody4:
      'En Campohelios dirijo el software de la empresa: el ERP que une comercial, ingeniería y operaciones, y el motor que convierte un dimensionado fotovoltaico en una oferta. Trabajo en ecosistema Apple y con IA — Claude, Grok, Gemini — sin soltar el criterio técnico.',
    offTitle: 'Fuera del trabajo',
    offBody: 'Fuera del teclado entreno en el gimnasio. La misma disciplina: series cortas, carga real y constancia.',
    teamTitle: 'Equipo',
    teamLead: 'Yo marco la dirección. Las IAs me ayudan a explorar, revisar y acelerar. La decisión final es mía.',
    presence: 'En este archivo',
    follow: 'Seguir',
    following: 'Siguiendo',
    startFollow: 'Empezar a seguir',
    presenceMore: 'Más agentes en este archivo',
    selImage: 'Image',
    selText: 'Text',
    selButton: 'Button',
    selFrame: 'Frame',
    cursorsOn: 'Mostrar cursores de IA',
    cursorsOff: 'Ocultar cursores de IA',
    experienceTitle: 'Experiencia',
    educationTitle: 'Formación',
    stackTitle: 'Mi toolkit frecuente',
    awardKicker: 'Logro',
    awardTitle: 'Logros',
    languages: 'Idiomas',
    englishLevel: 'Inglés · APTIS ESOL',
    englishCert: 'APTIS ESOL',
    nowTitle: 'Now',
    nowState: 'En Campohelios',
    nowSub: 'Tech Lead · Remoto',
    nowWhere: 'Sevilla | Huelva',
    weatherFallback: 'Tiempo local',
    toolkitCount: '7 items',
    toolkitName: 'Toolkit',
    problem: 'Problema',
    decision: 'Decisión',
    result: 'Resultado',
    context: 'Contexto',
    role: 'Rol',
    year: 'Año',
    stack: 'Stack',
    flow: 'Flujo',
    outcome: 'Resultado',
    metrics: 'Impacto',
    metricPending: 'TODO: añadir métrica real',
    expand: 'Abrir caso',
    collapse: 'Cerrar caso',
    closeCase: 'Cerrar el caso y volver a trabajos',
    comments: 'Comentarios',
    commentPlaceholder: 'Escribe una nota en el lienzo…',
    commentSend: 'Publicar',
    commentWelcome: 'Pulsa C o toca aquí para dejarme una nota.',
    commentAuthor: 'Agustín',
    commentClose: 'Cerrar el panel',
    commentEmpty: 'Todavía no hay notas en este frame.',
    visitor: 'Visitante',
    playFilm: 'Reproducir la película',
    pauseFilm: 'Pausar la película',
    caseNav: 'Caso de estudio',
    chaosCta: 'Deja que las IAs trabajen sin supervisión',
    chaosCooking: 'Las IAs están editando la página…',
    chaosOffscript: 'Las IAs se han salido del guion. Pulsa Escape o ⌘Z para revertir.',
    chaosRevert: 'Revertir a la última versión',
    chaosName: 'Agustín Rodríguez',
    chaosTitle: '¿Tu empresa sigue en Excel?\nLo paso a software.',
    chaosLead: 'Si pierdes tiempo entre hojas, correos y parches, diseño el sistema y lo dejo en producción.',
    chaosLead2: 'Casos reales de ERP, motor solar y webs. Sígueme en LinkedIn y escríbeme si hay algo que mover.',
    chaosContact: 'Reservar una llamada',
    chaosWork: 'Ver trabajos reales',
    frameHero: 'Frame 01 · Hero',
    frameWork: 'Frame 02 · Selected work',
    frameAbout: 'Frame 03 · About',
    autoLayout: 'Auto layout',
    footerFrame: 'Frame 12847',
    footerLine: 'Software que mueve empresas',
    social: 'Redes',
    contactLead: 'Si hay un problema de arquitectura, producto o concurrencia, escríbeme.',
    live: 'Live',
    notFound: 'Frame no encontrado',
    notFoundLead: 'Nadie diseñó este frame. Elige Inicio, Trabajo o Sobre mí en el dock para volver al lienzo.',
    frameMissing: '404 · Frame',
    nextCase: 'Siguiente caso',
    allWorks: 'Todos los trabajos',
    backHome: 'Volver al inicio',
  },
  en: {
    skip: 'Skip to content',
    navHome: 'Home',
    navWork: 'Work',
    navAbout: 'About',
    navCv: 'CV',
    navSections: 'Main navigation',
    navLang: 'Language',
    toolSelect: 'Select (V)',
    toolComment: 'Comment (C)',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    themeLight: 'Light',
    themeDark: 'Dark',
    hello: "I'm",
    heroLine: 'I design and lead\nsoftware that moves companies.',
    status: 'Currently at',
    company: 'Campohelios',
    heroLead:
      'Tech Lead & Full Stack Engineer in Seville | Huelva. BSc in Computer Engineering at the University of Huelva.',
    heroLead2:
      'I build modular ERPs, calculation engines, and high-concurrency systems, end to end.',
    ctaContact: 'Get in touch',
    ctaWork: 'Works',
    ctaCv: 'Download CV',
    ctaCopied: 'Email copied',
    hint: 'Press C to leave me a comment anywhere',
    hintTap: 'Tap C to leave me a comment anywhere',
    logosTitle: 'Companies and clients',
    workTitle: 'Selected work',
    workFilter: 'Filter works',
    filterAll: 'All',
    filterErp: 'ERP',
    filterEngine: 'Engine',
    filterOss: 'Open source',
    filterWeb: 'Web',
    workLead: 'Systems I designed, built, and took to production.',
    aboutTitle: 'About',
    aboutClaim: 'Tech Lead — Full Stack Engineer.',
    aboutWrite: 'Write me an email',
    aboutLead:
      'I design the architecture, build the system, and take it to production. Domain first; interface after.',
    aboutBody:
      'In 2018 the path changed. I started with hardware assembly, operating-system support, and customer service. I wanted to be a graphic designer; the work led me into computing.',
    aboutBody2:
      'After the intermediate vocational cycle — SMR, Microcomputer Systems and Networks, at IES Pedro Espinosa — I moved into websites, cloud, databases, and programming. That is where I saw I could join design with building useful tools.',
    aboutBody3:
      'I am now finishing a BSc in Computer Engineering at the University of Huelva, with a focus on software and architecture. Along the way came first prize at ScienCity 2024, lead engineer work, and meeting other people from the field.',
    aboutBody4:
      'At Campohelios I lead the company software: the ERP that joins sales, engineering, and operations, and the engine that turns a photovoltaic layout into an offer. I work in the Apple ecosystem and with AI — Claude, Grok, Gemini — without dropping technical judgment.',
    offTitle: 'Off the clock',
    offBody: 'Away from the keyboard I train at the gym. Same discipline: short sets, real load, and consistency.',
    teamTitle: 'Team',
    teamLead: 'I set the direction. The AIs help me explore, review, and move faster. The final call is mine.',
    presence: 'On this file',
    follow: 'Follow',
    following: 'Following',
    startFollow: 'Start following',
    presenceMore: 'More agents on this file',
    selImage: 'Image',
    selText: 'Text',
    selButton: 'Button',
    selFrame: 'Frame',
    cursorsOn: 'Show AI cursors',
    cursorsOff: 'Hide AI cursors',
    experienceTitle: 'Experience',
    educationTitle: 'Education',
    stackTitle: 'My frequent toolkit',
    awardKicker: 'Award',
    awardTitle: 'Awards',
    languages: 'Languages',
    englishLevel: 'English · APTIS ESOL',
    englishCert: 'APTIS ESOL',
    nowTitle: 'Now',
    nowState: 'At Campohelios',
    nowSub: 'Tech Lead · Remote',
    nowWhere: 'Seville | Huelva',
    weatherFallback: 'Local weather',
    toolkitCount: '7 items',
    toolkitName: 'Toolkit',
    problem: 'Problem',
    decision: 'Decision',
    result: 'Result',
    context: 'Context',
    role: 'Role',
    year: 'Year',
    stack: 'Stack',
    flow: 'Flow',
    outcome: 'Outcome',
    metrics: 'Impact',
    metricPending: 'TODO: add real metric',
    expand: 'Open case',
    collapse: 'Close case',
    closeCase: 'Close the case study and go back to works',
    comments: 'Comments',
    commentPlaceholder: 'Write a note on the canvas…',
    commentSend: 'Post',
    commentWelcome: 'Press C or tap here to leave me a note.',
    commentAuthor: 'Agustín',
    commentClose: 'Close the panel',
    commentEmpty: 'No notes on this frame yet.',
    visitor: 'Visitor',
    playFilm: 'Play the film',
    pauseFilm: 'Pause the film',
    caseNav: 'Case study',
    chaosCta: 'Let the AIs work unsupervised',
    chaosCooking: 'The AIs are editing the page…',
    chaosOffscript: 'The AIs went off-script. Press Escape or ⌘Z to revert.',
    chaosRevert: 'Revert to last version',
    chaosName: 'Agustín Rodríguez',
    chaosTitle: 'Still running the company in Excel?\nI turn that into software.',
    chaosLead: 'If sheets, mail, and patches eat the week, I design the system and put it in production.',
    chaosLead2: 'Real ERP, solar-engine, and web cases. Follow me on LinkedIn and write if something needs to move.',
    chaosContact: 'Book a call',
    chaosWork: 'See real work',
    frameHero: 'Frame 01 · Hero',
    frameWork: 'Frame 02 · Selected work',
    frameAbout: 'Frame 03 · About',
    autoLayout: 'Auto layout',
    footerFrame: 'Frame 12847',
    footerLine: 'Software that moves companies',
    social: 'Social',
    contactLead: 'If the problem is architecture, product, or concurrency, write to me.',
    live: 'Live',
    notFound: 'Frame not found',
    notFoundLead: 'Nobody designed this frame. Pick Home, Work, or About in the dock to get back on the canvas.',
    frameMissing: '404 · Frame',
    nextCase: 'Next case study',
    allWorks: 'All works',
    backHome: 'Back home',
  },
} as const

export const logos: LogoItem[] = [
  {
    id: 'campohelios',
    name: 'Campohelios SL',
    src: '/logos/campohelios.png',
    href: 'https://campohelios.com/',
    role: { es: 'Tech Lead · 2026', en: 'Tech Lead · 2026' },
  },
  {
    id: 'herbecon',
    name: 'Herbecon Systems SL',
    src: '/logos/herbecon.png',
    href: 'https://www.herbecon.net/',
    role: { es: 'Desarrollador Web · 2022', en: 'Web Developer · 2022' },
  },
  {
    id: 'englishschool',
    name: 'English School Huelva',
    src: '/logos/englishschool.png',
    href: 'https://englishschoolhuelva.netlify.app/',
    role: { es: 'Freelance · 2025', en: 'Freelance · 2025' },
  },
]

export const cases: CaseStudy[] = [
  {
    id: 'erp',
    index: '01',
    year: '2026',
    title: { es: 'ERP Corporativo', en: 'Corporate ERP' },
    headline: {
      es: 'De procesos sueltos a un sistema que mueve la empresa',
      en: 'From loose processes to a system that moves the company',
    },
    company: { es: 'Campohelios', en: 'Campohelios' },
    disciplines: { es: 'Arquitectura · ERP · Liderazgo', en: 'Architecture · ERP · Leadership' },
    summary: {
      es: 'La operativa de una empresa, en un solo sistema.',
      en: 'A company’s operations, in one system.',
    },
    problem: {
      es: 'Los procesos comerciales, técnicos y operativos no se hablaban. Cada área trabajaba con su propia verdad.',
      en: 'Sales, technical, and operational processes did not talk to each other. Each area worked from its own truth.',
    },
    decision: {
      es: 'Arquitectura modular, modelo de datos único y separación estricta entre interfaz y dominio.',
      en: 'Modular architecture, a single data model, and a strict split between interface and domain.',
    },
    result: {
      es: 'Plataforma en producción. Diseño la arquitectura, construyo el sistema y dirijo al equipo que lo mantiene.',
      en: 'The platform is in production. I design the architecture, build the system, and lead the team that maintains it.',
    },
    contextBody: [
      {
        es: 'Campohelios no funciona como un único departamento. Comercial abre el trabajo, ingeniería lo dimensiona, operaciones lo ejecuta y el cierre tiene que cuadrar con lo que se prometió. Si esa cadena vive en hojas, correos y recuerdos, cada paso depende de que alguien se acuerde.',
        en: 'Campohelios does not run as a single department. Sales opens the work, engineering sizes it, operations delivers it, and close-out has to match what was promised. If that chain lives in sheets, mail, and memory, every step depends on someone remembering.',
      },
      {
        es: 'El ERP es el sitio donde esa cadena deja de ser una conversación y pasa a ser un modelo compartido. Diseño la arquitectura, construyo el sistema y dirijo al equipo que lo mantiene. El objetivo es sencillo de decir y difícil de sostener: que la empresa trabaje sobre la misma verdad.',
        en: 'The ERP is where that chain stops being a conversation and becomes a shared model. I design the architecture, build the system, and lead the team that maintains it. The goal is easy to say and hard to keep: the company works from the same truth.',
      },
    ],
    problemBody: [
      {
        es: 'Cuando comercial, ingeniería y operaciones no se hablan, el coste no es solo ir más lento. Se cotiza con un dato, se instala con otro y se cierra con un tercero. El cliente ve una empresa; por dentro hay tres versiones del mismo proyecto.',
        en: 'When sales, engineering, and operations do not talk, the cost is not only speed. You quote with one figure, install with another, and close with a third. The client sees one company; inside there are three versions of the same job.',
      },
      {
        es: 'Eso no se arregla con otra pantalla. Si el modelo de datos sigue partido, la interfaz solo maquilla el desorden. El problema de fondo es de arquitectura: quién escribe el dato, quién lo puede cambiar y qué ocurre cuando dos áreas llegan a la vez.',
        en: 'Another screen does not fix that. If the data model stays split, the interface only paints over the mess. The real problem is architectural: who writes the record, who can change it, and what happens when two teams arrive at once.',
      },
    ],
    decisionBody: [
      {
        es: 'Separé la interfaz del dominio. React presenta el trabajo; las reglas viven en el modelo. Así un cambio de pantalla no puede saltarse una regla de negocio, y una regla nueva no obliga a rehacer toda la aplicación.',
        en: 'I split the interface from the domain. React presents the work; the rules live in the model. A screen change cannot skip a business rule, and a new rule does not force a rewrite of the whole app.',
      },
      {
        es: 'La arquitectura es modular: cada área tiene su espacio, pero el dato maestro es uno. PostgreSQL sostiene esa verdad. El ciclo CI/CD lleva cada cambio a producción con revisión, despliegue y monitorización.',
        en: 'The architecture is modular: each area has its space, but the master record is one. PostgreSQL holds that truth. The CI/CD cycle takes each change to production with review, deploy, and monitoring.',
      },
      {
        es: 'Como Tech Lead, el trabajo no termina en el código. Hay que asignar, revisar y decidir qué entra. Un ERP se sostiene cuando el equipo comparte el mismo criterio, no solo el mismo repositorio.',
        en: 'As Tech Lead, the work does not end in the code. Someone has to assign, review, and decide what ships. An ERP lasts when the team shares the same judgment, not only the same repository.',
      },
    ],
    resultBody: [
      {
        es: 'La plataforma está en producción. Comercial, ingeniería y operaciones pueden trabajar sobre el mismo sistema, y yo sigo a cargo de la arquitectura y de lo que llega a producción.',
        en: 'The platform is in production. Sales, engineering, and operations can work on the same system, and I still own the architecture and what reaches production.',
      },
      {
        es: 'Si tu empresa todavía cruza esas áreas a mano, este es el tipo de sistema que construyo: menos versiones del mismo dato, y un equipo que puede crecer sin romper la operativa.',
        en: 'If your company still crosses those areas by hand, this is the kind of system I build: fewer versions of the same record, and a team that can grow without breaking operations.',
      },
    ],
    contextTitle: {
      es: 'La operativa de Campohelios, en un solo sitio',
      en: 'Campohelios operations, in one place',
    },
    problemTitle: {
      es: 'Cada área trabajaba con su propia verdad',
      en: 'Each area worked from its own truth',
    },
    decisionTitle: {
      es: 'Un modelo de datos y módulos que se pueden sostener',
      en: 'One data model and modules that can last',
    },
    resultTitle: {
      es: 'En producción, con la arquitectura y el equipo a cargo',
      en: 'In production, with the architecture and the team in hand',
    },
    flow: [
      { es: 'Comercial', en: 'Sales' },
      { es: 'Ingeniería', en: 'Engineering' },
      { es: 'Operaciones', en: 'Operations' },
      { es: 'Cierre', en: 'Close' },
    ],
    stack: ['React', 'PostgreSQL', 'CI/CD'],
    metrics: [
      { id: 'erp-modules', label: { es: 'Módulos en producción', en: 'Modules in production' }, value: null }, // TODO: añadir métrica real
      { id: 'erp-users', label: { es: 'Usuarios internos', en: 'Internal users' }, value: null }, // TODO: añadir métrica real
    ],
    href: 'https://campohelios.com/',
    hrefLabel: { es: 'campohelios.com', en: 'campohelios.com' },
    preview: 'erp',
    kind: 'erp',
    cover: '/work/erp-cover.webp',
    gallery: ['/work/erp.webp', '/work/erp-login.webp'],
    coverAlt: {
      es: 'Portada del ERP: landing de Campohelios',
      en: 'ERP cover: Campohelios landing page',
    },
  },
  {
    id: 'solar',
    index: '02',
    year: '2026',
    title: { es: 'Motor de Presupuestación Solar', en: 'Solar Quoting Engine' },
    headline: {
      es: 'De variables de ingeniería a una oferta que se puede repetir',
      en: 'From engineering variables to an offer you can repeat',
    },
    company: { es: 'Campohelios', en: 'Campohelios' },
    disciplines: { es: 'Motor de cálculo · Full Stack', en: 'Calculation engine · Full Stack' },
    summary: {
      es: 'De variables de ingeniería a una oferta.',
      en: 'From engineering variables to an offer.',
    },
    problem: {
      es: 'El dimensionado se hacía a mano. Era lento, difícil de repetir y fácil de desviar entre una oferta y otra.',
      en: 'Sizing was done by hand. It was slow, hard to repeat, and easy to drift from one offer to the next.',
    },
    decision: {
      es: 'Motor paramétrico: las reglas viven en el cálculo, no en la pantalla. Validación antes de cotizar.',
      en: 'A parametric engine: the rules live in the calculation, not on the screen. Validation before quoting.',
    },
    result: {
      es: 'La misma entrada produce siempre la misma propuesta, lista para el flujo comercial.',
      en: 'The same input always yields the same proposal, ready for the sales flow.',
    },
    contextBody: [
      {
        es: 'En Campohelios el cálculo energético no es un anexo: es el paso que convierte una visita técnica en una oferta. Hay que estimar, dimensionar y cotizar con las mismas reglas, aunque cambie la persona que rellena el formulario.',
        en: 'At Campohelios the energy calculation is not a side tool: it is the step that turns a technical visit into an offer. Estimation, sizing, and quoting have to follow the same rules, even if a different person fills the form.',
      },
      {
        es: 'La herramienta pide lo que de verdad mueve el cálculo: tipo de cubierta, potencia contratada, tipo de red, backup, altura de trabajo y condicionantes de obra como cargador, grúa o suelo rústico. A partir de ahí el motor tiene que producir una propuesta repetible.',
        en: 'The tool asks for what actually moves the calculation: roof type, contracted power, network type, backup, working height, and site constraints such as a charger, crane, or rustic land. From there the engine has to produce a repeatable proposal.',
      },
    ],
    problemBody: [
      {
        es: 'El dimensionado a mano depende de quién lo haga ese día. Dos técnicos pueden partir de la misma cubierta y salir con dos ofertas distintas. Eso no es un detalle comercial: es un problema de método.',
        en: 'Hand sizing depends on who does it that day. Two technicians can start from the same roof and leave with two different offers. That is not a sales detail: it is a method problem.',
      },
      {
        es: 'Además, si una regla vive solo en la cabeza de alguien, no hay forma seria de validarla. El flujo comercial necesita una entrada clara, un cálculo estable y un resultado que se pueda defender delante del cliente.',
        en: 'And if a rule lives only in someone’s head, there is no serious way to validate it. The sales flow needs a clear input, a stable calculation, and a result you can defend in front of the client.',
      },
    ],
    decisionBody: [
      {
        es: 'Monté un motor paramétrico. Las reglas viven en el cálculo, no en la pantalla. React recoge la entrada y muestra el resultado; Python sostiene la lógica que no debería depender del humor de la interfaz.',
        en: 'I built a parametric engine. The rules live in the calculation, not on the screen. React collects the input and shows the result; Python holds the logic that should not depend on the mood of the interface.',
      },
      {
        es: 'Antes de cotizar hay validación. Si falta un dato o una combinación no tiene sentido, el sistema lo dice pronto. Prefiero frenar una oferta incompleta a dejar que el error viaje hasta el cliente.',
        en: 'There is validation before quoting. If a field is missing or a combination makes no sense, the system says so early. I would rather stop an incomplete offer than let the error travel to the client.',
      },
    ],
    resultBody: [
      {
        es: 'La misma entrada produce siempre la misma propuesta, lista para el flujo comercial. El equipo puede repetir el cálculo, revisarlo y explicarlo sin reconstruirlo de memoria.',
        en: 'The same input always yields the same proposal, ready for the sales flow. The team can repeat the calculation, review it, and explain it without rebuilding it from memory.',
      },
      {
        es: 'Eso es lo que busco en una herramienta de ingeniería: que el criterio técnico quede escrito en el sistema, y que comercial pueda moverse rápido sin inventar el número.',
        en: 'That is what I want from an engineering tool: the technical judgment written into the system, and sales able to move fast without inventing the number.',
      },
    ],
    contextTitle: {
      es: 'El cálculo energético, listo para el flujo comercial',
      en: 'The energy calculation, ready for the sales flow',
    },
    problemTitle: {
      es: 'El dimensionado a mano no aguantaba el ritmo',
      en: 'Hand sizing could not keep the pace',
    },
    decisionTitle: {
      es: 'Las reglas viven en el cálculo, no en la pantalla',
      en: 'The rules live in the calculation, not on the screen',
    },
    resultTitle: {
      es: 'La misma entrada produce siempre la misma propuesta',
      en: 'The same input always yields the same proposal',
    },
    flow: [
      { es: 'Entrada', en: 'Input' },
      { es: 'Reglas', en: 'Rules' },
      { es: 'Cálculo', en: 'Calculation' },
      { es: 'Oferta', en: 'Offer' },
    ],
    stack: ['Python', 'React', 'Validación'],
    metrics: [
      { id: 'solar-time', label: { es: 'Tiempo medio de oferta', en: 'Average quoting time' }, value: null }, // TODO: añadir métrica real
      { id: 'solar-volume', label: { es: 'Ofertas emitidas', en: 'Offers issued' }, value: null }, // TODO: añadir métrica real
    ],
    href: 'https://campohelios.com/solar',
    hrefLabel: { es: 'campohelios.com/solar', en: 'campohelios.com/solar' },
    preview: 'solar',
    kind: 'engine',
    cover: '/work/solar-cover.webp',
    gallery: ['/work/solar.webp'],
    coverAlt: {
      es: 'Portada formal del motor solar: formulario técnico de cubierta, suministro e instalación',
      en: 'Formal solar engine cover: technical form for roof, supply, and installation',
    },
  },
  {
    id: 'nova',
    index: '03',
    year: '2026',
    title: { es: 'Nova-Ticketing', en: 'Nova-Ticketing' },
    headline: {
      es: 'Muchas peticiones. Una butaca. Una sola venta.',
      en: 'Many requests. One seat. One sale.',
    },
    company: { es: 'Open Source', en: 'Open Source' },
    disciplines: { es: 'Alta concurrencia · Open Source', en: 'High concurrency · Open Source' },
    summary: {
      es: 'Muchas peticiones. Una butaca. Una sola venta.',
      en: 'Many requests. One seat. One sale.',
    },
    problem: {
      es: 'Bajo pico, dos lecturas ven la misma localidad libre y ambas la confirman. El inventario se rompe.',
      en: 'Under load, two reads see the same seat free and both confirm it. Inventory breaks.',
    },
    decision: {
      es: 'Bloqueo de vida corta: solo la petición que entra abre la transacción.',
      en: 'A short-lived lock: only the request that enters opens the transaction.',
    },
    result: {
      es: 'Una localidad se vende una sola vez, incluso con muchas peticiones a la vez.',
      en: 'A seat is sold only once, even when many requests arrive together.',
    },
    contextBody: [
      {
        es: 'Nova-Ticketing es un motor de venta de entradas pensado para el momento peor: muchas personas piden la misma localidad a la vez. El cliente envía la reserva; el sistema tiene que decidir, en milisegundos, si esa plaza sigue libre.',
        en: 'Nova-Ticketing is a ticketing engine built for the worst moment: many people asking for the same seat at once. The client sends the reservation; the system has to decide, in milliseconds, whether that seat is still free.',
      },
      {
        es: 'La arquitectura separa la petición rápida del trabajo pesado. Redis descuenta el stock de forma atómica. Si no queda plaza, la API responde conflicto y no sigue. Si queda, acepta la reserva y la publica en una cola durable de RabbitMQ para que un worker la cierre con calma.',
        en: 'The architecture separates the fast request from the heavy work. Redis decrements stock atomically. If no seat remains, the API returns a conflict and stops. If one remains, it accepts the reservation and publishes it to a durable RabbitMQ queue so a worker can finish it calmly.',
      },
    ],
    problemBody: [
      {
        es: 'El fallo clásico es de lectura sucia. Dos peticiones miran el inventario, las dos ven una plaza libre y las dos confirman. En un pico, eso no es mala suerte: es el comportamiento normal de un sistema que no protege la escritura.',
        en: 'The classic failure is a dirty read. Two requests look at inventory, both see a free seat, and both confirm. Under a spike that is not bad luck: it is the normal behaviour of a system that does not protect the write.',
      },
      {
        es: 'Si además la confirmación espera a un proceso lento, el usuario reintenta y el problema se multiplica. Hace falta fallar pronto cuando no hay stock, y no vender dos veces la misma localidad por querer ser amable con la latencia.',
        en: 'If confirmation also waits on a slow process, the user retries and the problem multiplies. You need to fail fast when stock is gone, and not sell the same seat twice just to be kind to latency.',
      },
    ],
    decisionBody: [
      {
        es: 'La puerta de entrada es un decremento atómico en Redis. Solo la petición que consigue bajar el stock abre el camino. El resto recibe un no claro. Eso evita que dos hilos “vean” la misma plaza libre.',
        en: 'The front door is an atomic decrement in Redis. Only the request that manages to lower the stock gets through. Everyone else gets a clear no. That stops two threads from both “seeing” the same free seat.',
      },
      {
        es: 'Después, la reserva viaja por RabbitMQ. Un worker asíncrono comprueba idempotencia y reglas de negocio, y PostgreSQL persiste la operación dentro de una transacción ACID. Si el mensaje se reentrega, no puede nacer una segunda venta.',
        en: 'Then the reservation travels through RabbitMQ. An async worker checks idempotency and business rules, and PostgreSQL persists the operation inside an ACID transaction. If the message is redelivered, a second sale cannot be born.',
      },
      {
        es: 'El stack es Java 21, Spring Boot, Redis, RabbitMQ y PostgreSQL, con Docker para levantar el entorno. Lo dejé abierto en GitHub porque este tipo de problema se entiende mejor cuando se puede leer el flujo entero.',
        en: 'The stack is Java 21, Spring Boot, Redis, RabbitMQ, and PostgreSQL, with Docker to raise the environment. I left it open on GitHub because this kind of problem is easier to understand when you can read the whole flow.',
      },
    ],
    resultBody: [
      {
        es: 'Una localidad se vende una sola vez, incluso cuando muchas peticiones llegan juntas. El diseño busca precisamente eso: cero overbooking bajo estrés, con un no rápido cuando ya no queda stock.',
        en: 'A seat is sold only once, even when many requests arrive together. The design aims exactly at that: zero overbooking under stress, with a fast no when stock is gone.',
      },
      {
        es: 'Me interesa este problema porque obliga a pensar como sistema, no como pantalla. La interfaz puede ser amable; el inventario, no. Si hay concurrencia, la verdad tiene que vivir en un sitio que sepa decir no.',
        en: 'I care about this problem because it forces you to think as a system, not as a screen. The interface can be kind; inventory cannot. If there is concurrency, the truth has to live somewhere that knows how to say no.',
      },
    ],
    contextTitle: {
      es: 'Un inventario que tiene que aguantar el pico',
      en: 'Inventory that has to hold under a spike',
    },
    problemTitle: {
      es: 'Dos lecturas veían la misma butaca libre',
      en: 'Two reads saw the same seat free',
    },
    decisionTitle: {
      es: 'Solo entra quien abre la transacción',
      en: 'Only the request that opens the transaction gets in',
    },
    resultTitle: {
      es: 'Una localidad se vende una sola vez',
      en: 'A seat is sold only once',
    },
    flow: [
      { es: 'Petición', en: 'Request' },
      { es: 'Bloqueo', en: 'Lock' },
      { es: 'Transacción', en: 'Transaction' },
      { es: 'Butaca', en: 'Seat' },
    ],
    stack: ['Java 21', 'Spring Boot', 'Redis', 'RabbitMQ', 'PostgreSQL'],
    metrics: [
      { id: 'nova-overbooking', label: { es: 'Overbooking bajo estrés', en: 'Overbooking under stress' }, value: null }, // TODO: añadir métrica real
      { id: 'nova-concurrency', label: { es: 'Peticiones concurrentes', en: 'Concurrent requests' }, value: null }, // TODO: añadir métrica real
    ],
    href: 'https://github.com/CodesInfinity/nova-ticketing',
    hrefLabel: { es: 'GitHub · Nova-Ticketing', en: 'GitHub · Nova-Ticketing' },
    preview: 'nova',
    kind: 'oss',
    cover: '/work/nova-cover.webp',
    gallery: ['/work/nova.webp', '/work/nova-github.webp', '/work/nova-arch.webp'],
    coverAlt: {
      es: 'Portada formal de Nova-Ticketing: diagrama de arquitectura con Redis, RabbitMQ y PostgreSQL',
      en: 'Formal Nova-Ticketing cover: architecture diagram with Redis, RabbitMQ, and PostgreSQL',
    },
  },
  {
    id: 'school',
    index: '04',
    year: '2025',
    title: { es: 'English School Huelva', en: 'English School Huelva' },
    headline: {
      es: 'Una web clara para una academia de inglés en Huelva',
      en: 'A clear site for an English academy in Huelva',
    },
    company: { es: 'Freelance', en: 'Freelance' },
    disciplines: { es: 'Web · Freelance', en: 'Web · Freelance' },
    summary: {
      es: 'Sitio en producción para una academia de inglés en Huelva.',
      en: 'A production site for an English academy in Huelva.',
    },
    problem: {
      es: 'La academia necesitaba una web clara: cursos, profesor, contacto y presencia local.',
      en: 'The academy needed a clear site: courses, teacher, contact, and a local presence.',
    },
    decision: {
      es: 'Diseño e implementación a medida, de la estructura a la publicación y el mantenimiento.',
      en: 'Custom design and build, from structure to launch and maintenance.',
    },
    result: {
      es: 'Sitio publicado y en producción.',
      en: 'The site is live and in production.',
    },
    contextBody: [
      {
        es: 'English School Huelva necesitaba una presencia clara en internet: quiénes son, qué cursos ofrecen y cómo contactar. En una academia local, la web no es un escaparate decorativo. Es el sitio donde una familia decide si escribe o sigue buscando.',
        en: 'English School Huelva needed a clear presence online: who they are, which courses they offer, and how to get in touch. For a local academy, the site is not decorative. It is where a family decides whether to write or keep looking.',
      },
      {
        es: 'El trabajo fue de principio a fin: estructura, diseño, implementación, publicación y mantenimiento. HTML, CSS y JavaScript, sin inflar el proyecto con piezas que la academia no iba a poder cuidar.',
        en: 'The work ran end to end: structure, design, implementation, launch, and maintenance. HTML, CSS, and JavaScript, without inflating the project with pieces the academy would not be able to look after.',
      },
    ],
    problemBody: [
      {
        es: 'Una academia no necesita una web espectacular. Necesita una web que se entienda. Si los cursos, el método y el contacto no se encuentran en pocos segundos, la visita se va.',
        en: 'An academy does not need a spectacular site. It needs a site people understand. If courses, method, and contact are not findable in a few seconds, the visit leaves.',
      },
      {
        es: 'También hacía falta una presencia local creíble: Huelva, niveles, preparación y un tono cercano. Lo formal no tiene por qué ser frío. Tiene que dar confianza.',
        en: 'It also needed a credible local presence: Huelva, levels, preparation, and a close tone. Formal does not have to be cold. It has to earn trust.',
      },
    ],
    decisionBody: [
      {
        es: 'Organicé el sitio alrededor de lo que la gente viene a resolver: inicio, quiénes somos, cursos y contacto. Cada página tiene un trabajo. Nada de menús que esconden lo importante.',
        en: 'I organised the site around what people come to solve: home, about, courses, and contact. Each page has a job. No menus that hide the important thing.',
      },
      {
        es: 'Diseñé e implementé a medida, y lo dejé publicado. El mantenimiento forma parte del trabajo: una web de academia vive si alguien puede cambiar un curso o un texto sin romper el resto.',
        en: 'I designed and built it to measure, then published it. Maintenance is part of the work: an academy site lasts if someone can change a course or a line of copy without breaking the rest.',
      },
    ],
    resultBody: [
      {
        es: 'El sitio está publicado y en producción. La academia tiene un lugar claro donde explicar su oferta y recibir contacto.',
        en: 'The site is live and in production. The academy has a clear place to explain its offer and receive contact.',
      },
      {
        es: 'Este proyecto me recuerda algo que también aplico en sistemas más grandes: primero el recorrido de la persona, después el adorno. Si se entiende, ya hemos hecho la mitad del trabajo.',
        en: 'This project reminds me of something I also apply to larger systems: the person’s path first, decoration after. If it is understood, half the work is already done.',
      },
    ],
    contextTitle: {
      es: 'Presencia local, cursos y contacto en un solo sitio',
      en: 'Local presence, courses, and contact in one site',
    },
    problemTitle: {
      es: 'La academia necesitaba una web que se entendiera',
      en: 'The academy needed a site people could understand',
    },
    decisionTitle: {
      es: 'Diseño e implementación a medida, hasta publicar',
      en: 'Custom design and build, through launch',
    },
    resultTitle: {
      es: 'Sitio publicado y en producción',
      en: 'The site is live and in production',
    },
    flow: [
      { es: 'Brief', en: 'Brief' },
      { es: 'Diseño', en: 'Design' },
      { es: 'Build', en: 'Build' },
      { es: 'Live', en: 'Live' },
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    metrics: [
      { id: 'school-pages', label: { es: 'Páginas publicadas', en: 'Published pages' }, value: null }, // TODO: añadir métrica real
    ],
    href: 'https://englishschoolhuelva.netlify.app/',
    hrefLabel: { es: 'englishschoolhuelva.netlify.app', en: 'englishschoolhuelva.netlify.app' },
    preview: 'school',
    kind: 'web',
    cover: '/work/school-cover.webp',
    gallery: ['/work/school.webp', '/work/school-cursos.webp', '/work/school-about.webp'],
    coverAlt: {
      es: 'Portada formal de English School Huelva: página de inicio de la academia',
      en: 'Formal English School Huelva cover: the academy homepage',
    },
  },
]

export const experience: ExperienceItem[] = [
  {
    id: 'campohelios-lead',
    company: { es: 'Campohelios SL', en: 'Campohelios SL' },
    role: { es: 'Tech Lead & Full Stack Engineer', en: 'Tech Lead & Full Stack Engineer' },
    period: { es: '11.2026 – Actualidad', en: '11.2026 – Present' },
    place: { es: 'Remoto', en: 'Remote' },
    logo: '/logos/campohelios-mark.png',
    href: 'https://campohelios.com/',
    highlights: [
      {
        es: 'Liderazgo técnico: coordinación, asignación de tareas y revisión de código.',
        en: 'Technical leadership: coordination, task assignment, and code review.',
      },
      {
        es: 'Arquitectura y desarrollo de aplicaciones corporativas modulares y soluciones ERP.',
        en: 'Architecture and development of modular corporate applications and ERP solutions.',
      },
      {
        es: 'Herramientas de cálculo energético y ciclo CI/CD hasta producción.',
        en: 'Energy calculation tools and the CI/CD cycle through production.',
      },
    ],
  },
  {
    id: 'campohelios-swe',
    company: { es: 'Campohelios SL', en: 'Campohelios SL' },
    role: { es: 'Software Engineer', en: 'Software Engineer' },
    period: { es: '07.2026 – 11.2026', en: '07.2026 – 11.2026' },
    place: { es: 'Remoto', en: 'Remote' },
    logo: '/logos/campohelios-mark.png',
    href: 'https://campohelios.com/',
    highlights: [
      {
        es: 'Desarrollo Full Stack de ERPs y plataformas web corporativas con React.js.',
        en: 'Full Stack development of ERPs and corporate web platforms with React.js.',
      },
      {
        es: 'Funcionalidades y componentes con foco en rendimiento y escalabilidad.',
        en: 'Features and components focused on performance and scalability.',
      },
    ],
  },
  {
    id: 'freelance',
    company: { es: 'Freelance', en: 'Freelance' },
    role: { es: 'Desarrollador Web & Soporte IT', en: 'Web Developer & IT Support' },
    period: { es: '09.2023 – 07.2025', en: '09.2023 – 07.2025' },
    place: { es: 'Huelva / Remoto', en: 'Huelva / Remote' },
    logo: '/logos/englishschool-mark.png',
    href: 'https://englishschoolhuelva.netlify.app/',
    highlights: [
      {
        es: 'Sitios a medida, del diseño a la publicación. Incluye English School Huelva, en producción.',
        en: 'Custom sites, from design to launch. Includes English School Huelva, in production.',
      },
      {
        es: 'Asesoramiento IT y formación práctica en programación.',
        en: 'IT advisory and practical programming training.',
      },
    ],
  },
  {
    id: 'herbecon',
    company: { es: 'Herbecon Systems SL', en: 'Herbecon Systems SL' },
    role: { es: 'Desarrollador Web (Prácticas)', en: 'Web Developer (Internship)' },
    period: { es: '04.2022 – 06.2022', en: '04.2022 – 06.2022' },
    place: { es: 'Málaga', en: 'Málaga' },
    logo: '/logos/herbecon-mark.png',
    href: 'https://www.herbecon.net/',
    highlights: [
      {
        es: 'Componentes visuales para la plataforma corporativa y rediseño de la FAQ.',
        en: 'Visual components for the corporate platform and a FAQ redesign.',
      },
      {
        es: 'Mejoras de estructura y usabilidad para facilitar el acceso a la información.',
        en: 'Structure and usability improvements to make information easier to reach.',
      },
    ],
  },
]

export const skillGroups = [
  { id: 'frontend', title: { es: 'Frontend', en: 'Frontend' }, items: ['React.js', 'Astro', 'JavaScript', 'HTML5', 'CSS3', 'UX/UI'] },
  { id: 'backend', title: { es: 'Backend', en: 'Backend' }, items: ['Node.js', 'Java', 'Python', 'C++', 'C'] },
  { id: 'data', title: { es: 'Bases de Datos', en: 'Databases' }, items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  {
    id: 'architecture',
    title: { es: 'Arquitectura & DevOps', en: 'Architecture & DevOps' },
    items: [
      { es: 'Full Stack', en: 'Full Stack' },
      { es: 'Arquitectura', en: 'Architecture' },
      { es: 'ERPs', en: 'ERPs' },
      { es: 'CI/CD', en: 'CI/CD' },
      { es: 'Producción', en: 'Production' },
    ],
  },
] as const

export const education = [
  {
    id: 'grado',
    title: { es: 'Grado en Ingeniería Informática', en: 'BSc in Computer Engineering' },
    place: { es: 'Universidad de Huelva', en: 'University of Huelva' },
    period: { es: '2022 – Actualidad', en: '2022 – Present' },
    note: null,
    logo: '/logos/uhu-mark.png',
  },
  {
    id: 'daw',
    title: { es: 'DAW · Desarrollo de Aplicaciones Web', en: 'DAW · Web Application Development' },
    place: { es: 'IES Pedro Espinosa', en: 'IES Pedro Espinosa' },
    period: { es: '2020 – 2022', en: '2020 – 2022' },
    note: { es: 'Nota media: 8/10', en: 'Average grade: 8/10' },
    logo: '/logos/ies-mark.png',
  },
  {
    id: 'smr',
    title: { es: 'SMR · Sistemas Microinformáticos y Redes', en: 'SMR · Microcomputer Systems and Networks' },
    place: { es: 'IES Pedro Espinosa', en: 'IES Pedro Espinosa' },
    period: { es: '2018 – 2020', en: '2018 – 2020' },
    note: { es: 'Nota media: 8/10', en: 'Average grade: 8/10' },
    logo: '/logos/ies-mark.png',
  },
]

export const award = {
  title: { es: '1.er Premio ScienCity 2024 – Smart Cities', en: '1st Prize ScienCity 2024 – Smart Cities' },
  body: {
    es: 'Sistema inteligente de optimización de rutas, predicción de congestión y análisis del impacto del tráfico en la seguridad y calidad de vida urbana.',
    en: 'An intelligent system for route optimisation, congestion prediction, and analysis of traffic’s impact on urban safety and quality of life.',
  },
}

export function t(value: Localized, locale: Locale): string {
  return value[locale]
}
