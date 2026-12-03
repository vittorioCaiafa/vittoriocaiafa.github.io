export const CV_URL = 'https://github.com/user-attachments/files/28351370/CV_Vittorio_Caiafa_EN.pdf';
export const EMAIL = 'vittorio.caiafa@gmail.com';

export const jobs = [
  { company: 'Centinel', logo: 'assets/logos/centinel.jpg', url: 'https://centinel.finance/', start: [2026, 10], place: 'hybrid' },
  { company: 'OptiTask', logo: 'assets/logos/optitask.png', url: 'https://landing.opti-task.com/', start: [2025, 9], place: 'hybrid' },
  { company: 'SNP Group', logo: 'assets/logos/snp.png', url: 'https://www.snpgroup.com/', start: [2024, 4], place: 'remote' },
];

export const projects = [
  { name: 'HomeDesign', tags: ['React', 'React Native', '.NET', 'PostgreSQL', 'AWS', 'Meshy AI'], demo: null, repo: { url: 'https://github.com/ORT-Tesis-2024', public: false } },
  { name: 'MoneyTrack', tags: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'Claude API'], demo: 'https://moneytrack-app-one.vercel.app', repo: { url: 'https://github.com/vittorioCaiafa/money-track', public: false } },
  { name: 'Entreverde', tags: ['React', 'TypeScript', 'Supabase', 'PWA', 'Vercel'], demo: 'https://entreverde.vercel.app', repo: { url: 'https://github.com/vittorioCaiafa/entreverde', public: false } },
  { name: 'Entreverde Gestión', tags: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Gemini', 'PWA', 'Vercel'], demo: 'https://entreverde-gestion.vercel.app', repo: { url: 'https://github.com/vittorioCaiafa/entreverde-gestion', public: false } },
];

const icon = (file, mono = false) => ({ src: `assets/icons/${file.includes('/') ? file : `tech/${file}`}${file.includes('.') ? '' : '.svg'}`, mono });
// mono icons are single-colour black and get inverted in the dark theme.
export const techIcons = {
  React: icon('react'), 'React Native': icon('react'), '.NET': icon('dotnet'), PostgreSQL: icon('postgresql'),
  AWS: icon('aws', true), 'Meshy AI': icon('meshy'), 'Next.js': icon('nextjs', true), TypeScript: icon('typescript'),
  Prisma: icon('prisma', true), Supabase: icon('supabase'), 'Claude API': icon('anthropic', true), PWA: icon('pwa', true),
  Vercel: icon('vercel', true), Gemini: icon('gemini'),
  JavaScript: icon('javascript'), 'Vue 3': icon('vue'), Angular: icon('angular'), 'Tailwind CSS': icon('tailwind'),
  'Node.js': icon('nodejs'), Python: icon('python'), Java: icon('java'), MongoDB: icon('mongodb'), Azure: icon('azure'),
  Docker: icon('docker'), 'GitHub Actions': icon('githubactions'), 'Claude Code': icon('claude'), Cursor: icon('cursor.png'),
  Perplexity: icon('perplexity'), ChatGPT: icon('openai', true), Orca: icon('orca.png'),
  'REST APIs': icon('material/api'), SQL: icon('material/storage'), 'CI/CD': icon('material/sync'), TDD: icon('material/science'),
  'Code review': icon('material/rate_review'), 'ERP integrations': icon('material/device_hub'), 'Data migration': icon('material/swap_horiz'),
};

export const skills = [
  { key: 'frontend', items: ['React', 'TypeScript', 'JavaScript', 'Vue 3', 'Angular', 'Tailwind CSS'] },
  { key: 'backend', items: ['Node.js', 'Next.js', '.NET', 'Python', 'Java', 'REST APIs'] },
  { key: 'data', items: ['PostgreSQL', 'Supabase', 'Prisma', 'MongoDB', 'SQL'] },
  { key: 'cloud', items: ['AWS', 'Azure', 'Vercel', 'Docker', 'CI/CD', 'GitHub Actions'] },
  { key: 'ai', items: ['Claude Code', 'Claude API', 'Orca', 'Cursor', 'ChatGPT', 'Gemini', 'Perplexity', 'Meshy AI'] },
  { key: 'practices', items: ['TDD', 'Code review', 'ERP integrations', 'Data migration', 'PWA'] },
];

// Same order as each locale's skills.langItems.
export const langFlags = ['uy', 'us', 'br'];

export const marquee = [
  { label: 'Centinel', img: 'assets/logos/centinel.jpg' },
  { label: 'OptiTask', img: 'assets/logos/optitask.png' },
  { label: 'SNP Group', img: 'assets/logos/snp.png' },
  { label: 'Universidad ORT', img: 'assets/logos/ort.png' },
  { label: 'TypeScript', img: 'assets/icons/color-tech/ts2.png' },
  { label: 'React', img: 'assets/icons/color-tech/react2.png' },
  { label: 'Node.js', img: 'assets/icons/color-tech/nodejs2.png' },
  { label: '.NET', img: 'assets/icons/color-tech/net2.png' },
  { label: 'AWS', img: 'assets/icons/color-tools/aws.png' },
  { label: 'PostgreSQL', img: 'assets/icons/color-tools/postgres.png' },
  { label: 'Docker', img: 'assets/icons/color-tools/docker.png' },
];

// Files shown in the hero editor; code reads the same in both languages.
export const files = {
  'me.ts': [
    ['k', 'export const '], ['v', 'vittorio'], ['p', ' = {\n'],
    ['p', '  role: '], ['s', '"Full-Stack Engineer"'], ['p', ',\n'],
    ['p', '  focus: '], ['s', '"fintech"'], ['p', ',\n'],
    ['p', '  stack: ['], ['s', '"TypeScript"'], ['p', ', '], ['s', '"React"'], ['p', ', '], ['s', '"Node.js"'], ['p', '],\n'],
    ['p', '  ai: '], ['s', '"Claude Code"'], ['p', ',\n'],
    ['p', '  languages: ['], ['s', '"es"'], ['p', ', '], ['s', '"en"'], ['p', ', '], ['s', '"pt"'], ['p', '],\n'],
    ['p', '  openTo: '], ['s', '"remote"'], ['p', ',\n'],
    ['p', '};\n'],
  ],
  'experience.ts': [
    ['k', 'export const '], ['v', 'experience'], ['p', ' = [\n'],
    ['p', '  { at: '], ['s', '"Centinel"'], ['p', ', since: '], ['n', '2026'], ['p', ', role: '], ['s', '"Full-Stack"'], ['p', ' },\n'],
    ['p', '  { at: '], ['s', '"OptiTask"'], ['p', ', since: '], ['n', '2025'], ['p', ', role: '], ['s', '"Full-Stack"'], ['p', ' },\n'],
    ['p', '  { at: '], ['s', '"SNP Group"'], ['p', ', since: '], ['n', '2024'], ['p', ', role: '], ['s', '"SAP Cutover"'], ['p', ' },\n'],
    ['p', '];\n'],
  ],
  'stack.json': [
    ['p', '{\n'],
    ['p', '  '], ['s', '"frontend"'], ['p', ': ['], ['s', '"React"'], ['p', ', '], ['s', '"Vue 3"'], ['p', ', '], ['s', '"Angular"'], ['p', '],\n'],
    ['p', '  '], ['s', '"backend"'], ['p', ': ['], ['s', '"Node.js"'], ['p', ', '], ['s', '"Next.js"'], ['p', ', '], ['s', '".NET"'], ['p', '],\n'],
    ['p', '  '], ['s', '"data"'], ['p', ': ['], ['s', '"PostgreSQL"'], ['p', ', '], ['s', '"Supabase"'], ['p', '],\n'],
    ['p', '  '], ['s', '"cloud"'], ['p', ': ['], ['s', '"AWS"'], ['p', ', '], ['s', '"Vercel"'], ['p', ', '], ['s', '"Docker"'], ['p', ']\n'],
    ['p', '}\n'],
  ],
};

export const i18n = {
  en: {
    meta: { title: 'Vittorio Caiafa · Full-Stack Engineer', description: 'Full-Stack Engineer building fintech software with AI. TypeScript, React, Node.js.' },
    nav: { about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Skills', contact: 'Contact', cta: 'Contact', theme: 'Toggle theme', lang: 'ES' },
    hero: {
      badge: 'Open to remote roles',
      pre: 'Full-Stack Engineer building', word: 'fintech', post: 'software with AI.',
      sub: 'I ship features end-to-end, from API to React + TypeScript UI, working AI-first with Claude Code, TDD and CI.',
      primary: 'View projects', secondary: 'Download CV',
    },
    editor: {
      prompts: { 'me.ts': 'Write your profile in me.ts', 'experience.ts': 'Where have you worked? Put it in experience.ts', 'stack.json': 'List your stack in stack.json' },
      thinking: 'Thinking', thought: 'Thought for', done: 'Done, wrote', stopped: 'Stopped',
      run: '$ npm run hire-me',
      out: ['✓ 45+ PRs to production in my first 6 weeks', '✓ Thesis HomeDesign graded 93/100', '✓ English · Spanish · Portuguese', '→ Ready for a remote full-stack role'],
    },
    about: {
      title: 'About me',
      body: 'Full-Stack Engineer at Centinel, a fintech that automates accounts payable for finance teams. Before that: full-stack on a Vue 3 + AWS SaaS at OptiTask, SAP S/4HANA cutovers for global enterprises at SNP Group, and an AR + AI furniture app as my thesis.',
      facts: [['45+', 'PRs in 6 weeks'], ['93/100', 'thesis grade'], ['3', 'languages']],
      location: 'Montevideo, Uruguay',
    },
    experience: {
      title: 'Experience', sub: 'Where I build today.', present: 'Present', hybrid: 'Hybrid · Montevideo', remote: 'Remote',
      items: [
        { role: 'Full-Stack Software Engineer', bullets: ['Fintech SaaS automating accounts payable for finance teams.', '45+ PRs to production in my first 6 weeks.', 'End-to-end features with TypeScript, React and Node.js: ERP integrations (NetSuite, Sage) and approval workflows.', 'AI-first workflow with Claude Code, TDD and CI quality gates.'] },
        { role: 'Full-Stack Software Developer', bullets: ['Operations SaaS for clubs, offices and facilities.', 'Web and mobile features with Vue 3, Quasar and TypeScript on AWS; REST APIs with AdonisJS.', 'Modules: AI-powered ticketing, QR incident reporting, task management and staff scheduling.'] },
        { role: 'SAP Cutover Specialist', bullets: ['SAP S/4HANA cutovers for global enterprise clients on SNP\'s CrystalBridge® platform.', 'Critical tasks, real-time monitoring and incident resolution during go-lives.', 'On-call across multiple time zones during cutover windows.'] },
      ],
      eduTitle: 'Education',
      edu: [
        { name: 'Universidad ORT Uruguay', what: 'Systems Engineering', when: 'Mar 2020 – Apr 2025' },
        { name: 'Colegio Inglés', what: 'Primary & high school, bilingual', when: '2003 – 2019' },
      ],
    },
    projects: {
      title: 'Projects', sub: 'Products I have built.', demo: 'Go', repo: 'Repo', mobileSoon: 'Mobile video coming soon', private: 'Private repo',
      items: {
        HomeDesign: 'University thesis (93/100): turns furniture photos into 3D models with AI and places them in your home with augmented reality.',
        MoneyTrack: 'Personal finance app: accounts, recurring payments, push reminders and AI receipt scanning.',
        Entreverde: 'Website and plant catalog for a landscaping company, with an order cart that feeds the nursery app.',
        'Entreverde Gestión': 'Nursery management app: seeds → sowing → transplants → stock → orders and sales, with seasonal stock targets, production suggestions and an AI assistant (Gemini) that answers questions about the nursery. Business rules live in Postgres.',
      },
    },
    skills: {
      title: 'Skills', sub: 'What I use day to day.',
      groups: { frontend: 'Frontend', backend: 'Backend', data: 'Data', cloud: 'Cloud & DevOps', ai: 'AI', practices: 'Practices' },
      langs: 'Languages', langItems: ['Spanish · Native', 'English · Advanced (FCE B2, C2 studies)', 'Portuguese · Intermediate (B1)'],
    },
    contact: {
      title: 'Let\'s build something', sub: 'Looking for a full-stack engineer who ships with AI? Write me.',
      email: 'Email me', copy: 'Copy', copied: 'Copied', cv: 'Download CV',
    },
    footer: 'Built by hand · HTML, CSS and JS',
  },
  es: {
    meta: { title: 'Vittorio Caiafa · Full-Stack Engineer', description: 'Full-Stack Engineer que construye software fintech con IA. TypeScript, React, Node.js.' },
    nav: { about: 'Sobre mí', experience: 'Experiencia', projects: 'Proyectos', skills: 'Habilidades', contact: 'Contacto', cta: 'Contacto', theme: 'Cambiar tema', lang: 'EN' },
    hero: {
      badge: 'Abierto a roles remotos',
      pre: 'Full-Stack Engineer que construye software', word: 'fintech', post: 'con IA.',
      sub: 'Desarrollo features de punta a punta, de la API a la UI en React + TypeScript, trabajando AI-first con Claude Code, TDD y CI.',
      primary: 'Ver proyectos', secondary: 'Descargar CV',
    },
    editor: {
      prompts: { 'me.ts': 'Escribí tu perfil en me.ts', 'experience.ts': '¿Dónde trabajaste? Pasalo a experience.ts', 'stack.json': 'Armá tu stack en stack.json' },
      thinking: 'Pensando', thought: 'Pensó por', done: 'Listo, escribí', stopped: 'Interrumpido',
      run: '$ npm run hire-me',
      out: ['✓ Más de 45 PRs en producción en 6 semanas', '✓ Tesis HomeDesign con nota 93/100', '✓ Español · Inglés · Portugués', '→ Listo para un rol full-stack remoto'],
    },
    about: {
      title: 'Sobre mí',
      body: 'Full-Stack Engineer en Centinel, una fintech que automatiza las cuentas a pagar de equipos de finanzas. Antes: full-stack en un SaaS con Vue 3 + AWS en OptiTask, cutovers de SAP S/4HANA para empresas globales en SNP Group, y una app de muebles con realidad aumentada e IA como tesis.',
      facts: [['45+', 'PRs en 6 semanas'], ['93/100', 'nota de tesis'], ['3', 'idiomas']],
      location: 'Montevideo, Uruguay',
    },
    experience: {
      title: 'Experiencia', sub: 'Dónde construyo hoy.', present: 'Presente', hybrid: 'Híbrido · Montevideo', remote: 'Remoto',
      items: [
        { role: 'Full-Stack Software Engineer', bullets: ['SaaS fintech que automatiza las cuentas a pagar de equipos de finanzas.', 'Más de 45 PRs en producción en mis primeras 6 semanas.', 'Features de punta a punta con TypeScript, React y Node.js: integraciones con ERPs (NetSuite, Sage) y flujos de aprobación.', 'Trabajo AI-first con Claude Code, TDD y CI.'] },
        { role: 'Full-Stack Software Developer', bullets: ['SaaS de gestión operativa para clubes, oficinas e instalaciones.', 'Features web y mobile con Vue 3, Quasar y TypeScript sobre AWS; APIs REST con AdonisJS.', 'Módulos: tickets con IA, reporte de incidentes por QR, gestión de tareas y turnos del personal.'] },
        { role: 'SAP Cutover Specialist', bullets: ['Cutovers de SAP S/4HANA para clientes enterprise globales con la plataforma CrystalBridge® de SNP.', 'Tareas críticas, monitoreo en tiempo real y resolución de incidentes en go-lives.', 'Guardias on-call en múltiples zonas horarias durante las ventanas de cutover.'] },
      ],
      eduTitle: 'Educación',
      edu: [
        { name: 'Universidad ORT Uruguay', what: 'Ingeniería en Sistemas', when: 'Mar 2020 – Abr 2025' },
        { name: 'Colegio Inglés', what: 'Primaria y secundaria, bilingüe', when: '2003 – 2019' },
      ],
    },
    projects: {
      title: 'Proyectos', sub: 'Productos que construí.', demo: 'Ir', repo: 'Repo', mobileSoon: 'Video mobile en camino', private: 'Repo privado',
      items: {
        HomeDesign: 'Tesis universitaria (93/100): convierte fotos de muebles en modelos 3D con IA y los ubica en tu casa con realidad aumentada.',
        MoneyTrack: 'App de finanzas personales: cuentas, pagos recurrentes, recordatorios push y escaneo de recibos con IA.',
        Entreverde: 'Sitio web y catálogo de plantas para una empresa de paisajismo, con un carrito de pedidos que llega a la app del vivero.',
        'Entreverde Gestión': 'App de gestión del vivero: semillas → siembras → repiques → stock → pedidos y ventas, con objetivos de stock por temporada, sugerencias de producción y un asistente de IA (Gemini) que responde consultas sobre el vivero. Las reglas de negocio viven en Postgres.',
      },
    },
    skills: {
      title: 'Habilidades', sub: 'Lo que uso todos los días.',
      groups: { frontend: 'Frontend', backend: 'Backend', data: 'Datos', cloud: 'Cloud y DevOps', ai: 'IA', practices: 'Prácticas' },
      langs: 'Idiomas', langItems: ['Español · Nativo', 'Inglés · Avanzado (FCE B2, estudios C2)', 'Portugués · Intermedio (B1)'],
    },
    contact: {
      title: 'Construyamos algo', sub: '¿Buscás un full-stack engineer que construye con IA? Escribime.',
      email: 'Escribime', copy: 'Copiar', copied: 'Copiado', cv: 'Descargar CV',
    },
    footer: 'Hecho a mano · HTML, CSS y JS',
  },
};
