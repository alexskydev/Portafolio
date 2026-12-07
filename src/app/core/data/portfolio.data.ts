import catalog from './certificados.json';
import {
  AboutStat,
  AchievementItem,
  CourseItem,
  EducationItem,
  ExperienceItem,
  LocalizedText,
  MethodologyItem,
  NavItem,
  ProfileInfo,
  ProjectItem,
  ServiceItem,
  SkillCategory,
  TestimonialItem,
  TimelineItem,
  WhyHireItem,
} from '../models/portfolio.models';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', labelKey: 'nav_home', icon: 'home' },
  { id: 'experience', labelKey: 'nav_experience', icon: 'briefcase' },
  { id: 'achievements', labelKey: 'nav_achievements', icon: 'trophy' },
  { id: 'projects', labelKey: 'nav_projects', icon: 'folder' },
  { id: 'skills', labelKey: 'nav_skills', icon: 'code' },
  { id: 'about', labelKey: 'nav_about', icon: 'user' },
  { id: 'education', labelKey: 'nav_education', icon: 'book' },
  { id: 'contact', labelKey: 'nav_contact', icon: 'mail' },
];

export const PROFILE: ProfileInfo = {
  name: 'Alexander Narváez',
  firstName: 'Alexander',
  lastName: 'Narváez',
  role: { es: 'Full Stack Developer (Angular + .NET)', en: 'Full Stack Developer (Angular + .NET)' },
  tagline: {
    es: 'Desarrollador Full Stack especializado en Angular y .NET. Construyo aplicaciones web con TypeScript, C# y SQL para usuarios reales. Más de 6 años de experiencia en producción. Basado en Colombia.',
    en: 'Full Stack Developer specialized in Angular and .NET. I build web applications with TypeScript, C#, and SQL for real users. Over 6 years of production experience. Based in Colombia.',
  },
  location: { es: 'Colombia', en: 'Colombia' },
  availability: { es: 'Disponible de inmediato', en: 'Available immediately' },
  experienceYears: { es: '+6 años', en: '+6 years' },
  email: 'alexjw2009@outlook.com',
  phone: '573013739383',
  cvUrl: '/assets/files/CV.pdf',
  photoUrl: '/assets/images/foto.jpg',
  mainStack: ['Angular', '.NET', 'NestJS', 'SQL Server', 'Docker'],
  socialLinks: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/alexskydev/', icon: 'linkedin' },
    { name: 'GitHub', url: 'https://github.com/alexskydev', icon: 'github' },
    { name: 'Instagram', url: 'https://www.instagram.com/alexskydev/', icon: 'instagram' },
    { name: 'Facebook', url: 'https://www.facebook.com/alexskydev/', icon: 'facebook' },
  ],
};

export const ABOUT_PARAGRAPHS: LocalizedText[] = [
  {
    es: 'Soy Alexander Narváez, desarrollador Full Stack con más de 6 años de experiencia profesional en desarrollo, mantenimiento y mejora de aplicaciones web empresariales. Estoy basado en Colombia y disponible para trabajo remoto.',
    en: "I'm Alexander Narváez, a Full Stack developer with over 6 years of professional experience building, maintaining, and improving enterprise web applications. I'm based in Colombia and available for remote work.",
  },
  {
    es: 'En FLYR (octubre 2022 – junio 2026) participé en aplicaciones para aerolíneas comerciales, con clientes como SunExpress y TAAG. Trabajé con Angular, TypeScript, C#, .NET, SQL Server, Umbraco y Azure, junto a equipos de desarrollo, QA, producto y negocio bajo Scrum.',
    en: 'At FLYR (October 2022 – June 2026) I worked on applications for commercial airlines, including clients such as SunExpress and TAAG. I used Angular, TypeScript, C#, .NET, SQL Server, Umbraco, and Azure, alongside development, QA, product, and business teams under Scrum.',
  },
  {
    es: 'Antes desarrollé soluciones empresariales en Adage Technologies y sitios y tiendas en línea en Software Web SAS. Sigo formándome en Tecnología en Desarrollo de Software y estoy abierto a posiciones Full Stack, Frontend y colaboraciones.',
    en: 'Before that I built enterprise solutions at Adage Technologies and websites and online stores at Software Web SAS. I continue studying Software Development Technology and I am open to Full Stack, Frontend, and collaboration roles.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    value: '6+',
    labelKey: 'achievement_years',
    descriptionKey: 'achievement_years_desc',
    icon: 'briefcase',
  },
  {
    value: '4+',
    labelKey: 'achievement_projects',
    descriptionKey: 'achievement_projects_desc',
    icon: 'folder',
  },
  {
    value: '3',
    labelKey: 'achievement_companies',
    descriptionKey: 'achievement_companies_desc',
    icon: 'globe',
  },
  {
    value: '80+',
    labelKey: 'achievement_courses',
    descriptionKey: 'achievement_courses_desc',
    icon: 'book',
  },
];

export const ABOUT_STATS: AboutStat[] = [
  { value: '6+', labelKey: 'about_stat_years', detailKey: 'about_stat_years_detail' },
  { value: '4+', labelKey: 'about_stat_projects', detailKey: 'about_stat_projects_detail' },
  { value: 'Full Stack', labelKey: 'about_stat_stack', detailKey: 'about_stat_stack_detail' },
  { valueKey: 'about_stat_available', labelKey: 'about_stat_status', detailKey: 'about_stat_status_detail' },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: '2018',
    color: '#f97316',
    titleKey: 'timeline_web',
    descriptionKey: 'timeline_web_desc',
  },
  {
    year: '2021',
    color: '#38bdf8',
    titleKey: 'timeline_adage',
    descriptionKey: 'timeline_adage_desc',
  },
  {
    year: '2022',
    color: '#d946ef',
    titleKey: 'timeline_flyr',
    descriptionKey: 'timeline_flyr_desc',
  },
  {
    year: '2026',
    color: '#1d4ed8',
    titleKey: 'timeline_studies',
    descriptionKey: 'timeline_studies_desc',
  },
];

export const METHODOLOGY: MethodologyItem[] = [
  { titleKey: 'method_git', descriptionKey: 'method_git_desc' },
  { titleKey: 'method_docs', descriptionKey: 'method_docs_desc' },
  { titleKey: 'method_team', descriptionKey: 'method_team_desc' },
  { titleKey: 'method_ai', descriptionKey: 'method_ai_desc' },
];

export const INTERESTS = [
  'Desarrollo Web',
  'Frontend',
  'API REST',
  'E-commerce',
  'Sistemas Empresariales',
  'Arquitectura',
  'Cloud',
  'Bases de Datos',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    titleKey: 'skills_frontend',
    color: '#ef4444',
    skills: [
      { name: 'Angular', level: 90 },
      { name: 'TypeScript', level: 88 },
      { name: 'JavaScript', level: 85 },
      { name: 'HTML5', level: 85 },
      { name: 'CSS3', level: 80 },
      { name: 'RxJS', level: 75 },
      { name: 'Sass', level: 70 },
      { name: 'Bootstrap', level: 70 },
    ],
  },
  {
    id: 'backend',
    titleKey: 'skills_backend',
    color: '#d946ef',
    skills: [
      { name: 'C#', level: 88 },
      { name: '.NET', level: 88 },
      { name: 'ASP.NET Core', level: 85 },
      { name: 'APIs REST', level: 85 },
      { name: 'Entity Framework', level: 80 },
      { name: 'PHP', level: 75 },
      { name: 'Laravel', level: 72 },
      { name: 'NestJS', level: 60 },
      { name: 'Node.js', level: 58 },
    ],
  },
  {
    id: 'databases',
    titleKey: 'skills_databases',
    color: '#eab308',
    skills: [
      { name: 'SQL Server', level: 85 },
      { name: 'MySQL', level: 78 },
      { name: 'PostgreSQL', level: 75 },
    ],
  },
  {
    id: 'tools',
    titleKey: 'skills_tools',
    color: '#22c55e',
    skills: [
      { name: 'Git', level: 85 },
      { name: 'GitHub', level: 80 },
      { name: 'Bitbucket', level: 80 },
      { name: 'Azure DevOps', level: 78 },
      { name: 'Postman', level: 75 },
      { name: 'Swagger', level: 72 },
      { name: 'Jira', level: 70 },
    ],
  },
  {
    id: 'devops',
    titleKey: 'skills_devops',
    color: '#1d4ed8',
    skills: [
      { name: 'Azure', level: 78 },
      { name: 'CI/CD', level: 74 },
      { name: 'Docker', level: 72 },
      { name: 'Scrum', level: 80 },
      { name: 'Clean Architecture', level: 76 },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'FLYR',
    companyUrl: 'https://flyr.com/',
    logoUrl: 'https://s6-recruiting.cdn.greenhouse.io/external_greenhouse_job_boards/logos/400/213/700/original/Greenhouse-FLYR-Logo-1920x1080.png?1695331055',
    logoWidth: '10rem',
    role: { es: 'Software Engineer', en: 'Software Engineer' },
    type: { es: 'Tiempo completo', en: 'Full Time' },
    period: { es: 'Oct 2022 - Jun 2026', en: 'Oct 2022 - Jun 2026' },
    location: { es: 'San Francisco, CA | Remoto', en: 'San Francisco, CA | Remote' },
    description: {
      es: 'Participé en el desarrollo, mantenimiento y mejora de aplicaciones web para aerolíneas comerciales, con clientes como SunExpress y TAAG. Trabajé en frontend y backend con Angular, TypeScript, C#, .NET, SQL Server, Umbraco, APIs REST y Azure, bajo Scrum, Clean Architecture, CI/CD y Azure DevOps.',
      en: 'I took part in building, maintaining, and improving web applications for commercial airlines, including clients such as SunExpress and TAAG. I worked on frontend and backend with Angular, TypeScript, C#, .NET, SQL Server, Umbraco, REST APIs, and Azure, under Scrum, Clean Architecture, CI/CD, and Azure DevOps.',
    },
    tags: ['Angular', 'TypeScript', 'C#', '.NET', 'Azure'],
  },
  {
    company: 'Adage Technologies',
    companyUrl: 'https://adagetech.com/',
    logoUrl: 'https://adagetech.com/media/3bmbgpbd/adagebluelogo.svg',
    logoWidth: '10rem',
    role: { es: 'Software Developer', en: 'Software Developer' },
    type: { es: 'Tiempo completo', en: 'Full Time' },
    period: { es: 'May 2021 - May 2022', en: 'May 2021 - May 2022' },
    location: { es: 'Medellín, Antioquia | Remoto', en: 'Medellín, Antioquia | Remote' },
    description: {
      es: 'Desarrollé y mantuve soluciones web empresariales para clientes como Argos y Coopetraban, en frontend y backend. Trabajé con Angular, TypeScript, C#, .NET, Entity Framework, SQL Server y PostgreSQL, aplicando Onion Architecture, DDD y SOLID en equipos Scrum.',
      en: 'I built and maintained enterprise web solutions for clients such as Argos and Coopetraban, on both frontend and backend. I worked with Angular, TypeScript, C#, .NET, Entity Framework, SQL Server, and PostgreSQL, applying Onion Architecture, DDD, and SOLID in Scrum teams.',
    },
    tags: ['Angular', '.NET', 'C#', 'SQL Server', 'PostgreSQL'],
  },
  {
    company: 'Software Web SAS',
    companyUrl: 'https://softwarewebsas.com/',
    logoUrl: 'https://helpcenter.seguriserver.com/images/products/swebsas.webp',
    logoWidth: '12rem',
    role: { es: 'Desarrollador Web', en: 'Web Developer' },
    type: { es: 'Tiempo completo', en: 'Full Time' },
    period: { es: 'Nov 2018 - Ene 2021', en: 'Nov 2018 - Jan 2021' },
    location: { es: 'Envigado, Antioquia | Presencial', en: 'Envigado, Antioquia | On-site' },
    description: {
      es: 'Desarrollé y mantuve sitios, aplicaciones y tiendas e-commerce con PHP, Laravel, WordPress, WooCommerce, MySQL y JavaScript. Participé en proyectos como OkVet y Palmera Juniors, y en comercio electrónico para ePymes con la Cámara de Comercio de Medellín. También brindé soporte de hosting, dominios, DNS y SSL.',
      en: 'I built and maintained websites, applications, and e-commerce stores with PHP, Laravel, WordPress, WooCommerce, MySQL, and JavaScript. I worked on projects such as OkVet and Palmera Juniors, and on e-commerce for small businesses with the Medellín Chamber of Commerce. I also supported hosting, domains, DNS, and SSL.',
    },
    tags: ['PHP', 'Laravel', 'WordPress', 'MySQL', 'JavaScript'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'quizz-play',
    title: 'Quizz Play Online',
    status: { es: 'Completado', en: 'Completed' },
    statusType: 'completed',
    year: '2024',
    category: { es: 'Quiz en vivo', en: 'Live Quiz' },
    description: {
      es: 'Plataforma de cuestionarios en vivo: los jugadores entran con un PIN y responden en tiempo real. Desarrollada con Angular.',
      en: 'Live quiz platform: players join with a PIN and answer in real time. Built with Angular.',
    },
    problem: {
      es: 'Se necesitaba una experiencia tipo Kahoot para unir a varios jugadores a un mismo cuestionario de forma simple.',
      en: 'A Kahoot-like experience was needed so multiple players could join the same quiz with a simple flow.',
    },
    result: {
      es: 'App desplegada en Netlify con ingreso por PIN y flujo de juego listo para usar.',
      en: 'App deployed on Netlify with PIN entry and a ready-to-play game flow.',
    },
    features: [
      { es: 'Ingreso al juego con PIN', en: 'Join game with PIN' },
      { es: 'Cuestionarios en tiempo real', en: 'Real-time quizzes' },
      { es: 'Interfaz centrada en la acción', en: 'Action-focused UI' },
      { es: 'Desplegado en Netlify', en: 'Deployed on Netlify' },
    ],
    image: '/assets/images/p-quizz-play.png',
    url: 'https://quizz-play-online.netlify.app/',
    tags: ['Angular', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    id: 'preguntas-quizz',
    title: 'Preguntas y Respuestas',
    status: { es: 'Completado', en: 'Completed' },
    statusType: 'completed',
    year: '2023',
    category: { es: 'Quiz / Dashboard', en: 'Quiz / Dashboard' },
    description: {
      es: 'Aplicación de preguntas y respuestas con panel de inicio para lanzar el cuestionario. Desarrollada con Angular.',
      en: 'Q&A quiz app with a start dashboard to launch the questionnaire. Built with Angular.',
    },
    problem: {
      es: 'Se requería un cuestionario guiado con una pantalla de bienvenida clara antes de empezar.',
      en: 'A guided quiz was needed with a clear welcome screen before starting.',
    },
    result: {
      es: 'Dashboard de inicio con flujo de selección y cuestionario listo para responder.',
      en: 'Start dashboard with a selection flow and a quiz ready to answer.',
    },
    features: [
      { es: 'Panel de bienvenida / dashboard', en: 'Welcome / dashboard panel' },
      { es: 'Flujo de cuestionario guiado', en: 'Guided quiz flow' },
      { es: 'Interfaz simple y clara', en: 'Simple and clear UI' },
      { es: 'Desplegado en Netlify', en: 'Deployed on Netlify' },
    ],
    image: '/assets/images/p-preguntas-quizz.png',
    url: 'https://preguntas-respuestas-quizz.netlify.app/dashboard',
    tags: ['Angular', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    id: 'bmi-calculator',
    title: 'BMI Calculator',
    status: { es: 'Completado', en: 'Completed' },
    statusType: 'completed',
    year: '2023',
    category: { es: 'Utilidad / Salud', en: 'Utility / Health' },
    description: {
      es: 'Calculadora de IMC con selección de género, altura, peso y edad. Desarrollada con Angular.',
      en: 'BMI calculator with gender, height, weight, and age inputs. Built with Angular.',
    },
    problem: {
      es: 'Se necesitaba una herramienta rápida para estimar el índice de masa corporal con una UI móvil.',
      en: 'A quick tool was needed to estimate body mass index with a mobile-friendly UI.',
    },
    result: {
      es: 'Calculadora interactiva con controles de altura, peso y edad, lista para usar.',
      en: 'Interactive calculator with height, weight, and age controls, ready to use.',
    },
    features: [
      { es: 'Selección de género', en: 'Gender selection' },
      { es: 'Controles de altura, peso y edad', en: 'Height, weight, and age controls' },
      { es: 'UI orientada a móvil', en: 'Mobile-oriented UI' },
      { es: 'Desplegado en Netlify', en: 'Deployed on Netlify' },
    ],
    image: '/assets/images/p-bmi-calculator.png',
    url: 'https://bmi-calculator-ms.netlify.app/',
    tags: ['Angular', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    id: 'presupuesto',
    title: 'Presupuesto Money',
    status: { es: 'Completado', en: 'Completed' },
    statusType: 'completed',
    year: '2022',
    category: { es: 'Finanzas personales', en: 'Personal Finance' },
    description: {
      es: 'App de presupuesto personal para ingresar el monto inicial y llevar el control de gastos. Desarrollada con Angular.',
      en: 'Personal budget app to set an initial amount and track expenses. Built with Angular.',
    },
    problem: {
      es: 'Se necesitaba registrar un presupuesto inicial y controlar gastos de forma sencilla.',
      en: 'A simple way was needed to set an initial budget and track expenses.',
    },
    result: {
      es: 'App con pantalla de ingreso de presupuesto y flujo para administrar gastos.',
      en: 'App with a budget entry screen and a flow to manage expenses.',
    },
    features: [
      { es: 'Ingreso de presupuesto inicial', en: 'Initial budget entry' },
      { es: 'Control de gastos', en: 'Expense tracking' },
      { es: 'Interfaz enfocada en finanzas', en: 'Finance-focused UI' },
      { es: 'Desplegado en Netlify', en: 'Deployed on Netlify' },
    ],
    image: '/assets/images/p-presupuesto.png',
    url: 'https://presupuesto-money.netlify.app/',
    tags: ['Angular', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    title: { es: 'Tecnología en Desarrollo de Software y Aplicativos Móviles', en: 'Software Development and Mobile Apps Technology' },
    institution: 'Politécnico Internacional',
    period: { es: '2026 - Actualidad', en: '2026 - Present' },
    badge: { es: 'En curso — Tecnología en Software', en: 'In progress — Software Technology' },
    summary: {
      es: 'Formación en desarrollo de software y aplicativos móviles, con enfoque en aplicaciones web, bases de datos y metodologías ágiles.',
      en: 'Training in software and mobile app development, focused on web applications, databases, and agile methodologies.',
    },
    highlights: [
      { es: 'Formación en desarrollo de software moderno', en: 'Training in modern software development' },
      { es: 'Aplicaciones móviles y web', en: 'Mobile and web applications' },
      { es: 'Metodologías ágiles de desarrollo', en: 'Agile development methodologies' },
    ],
  },
  {
    title: { es: 'Técnico Laboral en Sistemas', en: 'Technical Certificate in Systems' },
    institution: 'CEINFOS',
    period: '2005',
    badge: { es: 'Completado', en: 'Completed' },
    summary: {
      es: 'Formación técnica en sistemas, programación y fundamentos de redes y hardware.',
      en: 'Technical training in systems, programming, and the basics of networks and hardware.',
    },
    certificateUrl: '/assets/files/certificados/certificados-y-cursos/diploma-ceinfos.pdf',
    highlights: [
      { es: 'Fundamentos de programación y sistemas', en: 'Programming and systems fundamentals' },
      { es: 'Redes y hardware básico', en: 'Basic networks and hardware' },
    ],
  },
  {
    title: { es: 'Bachiller Académico', en: 'High School Diploma' },
    institution: 'Colegio Educar',
    period: '2003 - 2008',
    certificateUrl: '/assets/files/certificados/certificados-y-cursos/diploma-bachiller.pdf',
  },
];

export const COURSES: CourseItem[] = catalog;

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quoteKey: 'testimonial_quote',
    author: 'James Arias',
    company: 'FLYR',
    roleKey: 'testimonial_role',
    initials: 'JA',
  },
  {
    quoteKey: 'testimonial_quote_brian',
    author: 'Brian Maya',
    company: 'Seguriserver',
    roleKey: 'testimonial_role_brian',
    initials: 'BM',
  },
];

export const WHY_HIRE: WhyHireItem[] = [
  { titleKey: 'why_production', descriptionKey: 'why_production_desc', icon: 'briefcase' },
  { titleKey: 'why_teamwork', descriptionKey: 'why_teamwork_desc', icon: 'user' },
  { titleKey: 'why_experience', descriptionKey: 'why_experience_desc', icon: 'trophy' },
  { titleKey: 'why_stack', descriptionKey: 'why_stack_desc', icon: 'code' },
];

export const SERVICES: ServiceItem[] = [
  { titleKey: 'service_admin', descriptionKey: 'service_admin_desc', icon: 'code' },
  { titleKey: 'service_api', descriptionKey: 'service_api_desc', icon: 'monitor' },
  { titleKey: 'service_inventory', descriptionKey: 'service_inventory_desc', icon: 'database' },
  { titleKey: 'service_custom', descriptionKey: 'service_custom_desc', icon: 'puzzle' },
];
