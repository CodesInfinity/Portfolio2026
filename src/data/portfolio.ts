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
    workTitle: 'Selected work',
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
    stackTitle: 'Mi toolkit',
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
    stackTitle: 'My toolkit',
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
      es: 'Portada del ERP de Campohelios, con la marca sobre una vivienda solar',
      en: 'Cover of the Campohelios ERP, with the brand over a solar home',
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
      es: 'Portada del motor solar de Campohelios, con tablet y maqueta de vivienda',
      en: 'Cover of the Campohelios solar engine, with a tablet and house model',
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
    stack: ['Java', 'PostgreSQL', 'Bloqueo distribuido'],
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
      es: 'Portada de Nova-Ticketing, mapa de butacas en un portátil',
      en: 'Cover of Nova-Ticketing, seat map on a laptop',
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
      es: 'Portada de English School Huelva, aula con la marca de la academia',
      en: 'Cover of English School Huelva, a classroom with the academy mark',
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
