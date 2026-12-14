import { LocalizedText } from '../models/portfolio.models';

export interface CvBulletGroup {
  title: LocalizedText;
  bullets: LocalizedText[];
}

export interface CvExperienceEntry {
  role: LocalizedText;
  company: string;
  meta: LocalizedText;
  period: LocalizedText;
  duration?: LocalizedText;
  summary: LocalizedText;
  groups: CvBulletGroup[];
  tags: string[];
}

export type CvSkillGroupId =
  | 'backend'
  | 'frontend'
  | 'databases'
  | 'devops'
  | 'languages'
  | 'patterns'
  | 'soft';

export interface CvSkillGroup {
  id: CvSkillGroupId;
  title: LocalizedText;
  items: LocalizedText[];
}

/** Shared CV header meta used by modal + print preview. */
export const CV_ROLE_TITLE = 'Full Stack Developer';
export const CV_WEBSITE = {
  url: 'https://alex-narvaez.dev',
  label: 'alex-narvaez.dev',
} as const;

export interface CvProjectEntry {
  title: string;
  role: LocalizedText;
  badges: LocalizedText[];
  description: LocalizedText;
  problem: LocalizedText;
  result: LocalizedText;
  features: LocalizedText[];
  tags: string[];
}

export interface CvPublication {
  title: LocalizedText;
  date: LocalizedText;
  source: LocalizedText;
  description: LocalizedText;
  tags: string[];
}

export interface CvEducationEntry {
  title: LocalizedText;
  institution: string;
  period: LocalizedText;
  status?: LocalizedText;
  bullets: LocalizedText[];
}

export interface CvCertification {
  title: LocalizedText;
  issuer: string;
  description: LocalizedText;
}

export const CV_STACK_LINE = 'Angular • .NET • TypeScript • C# • SQL Server • NestJS';

export const CV_SUMMARY: LocalizedText[] = [
  {
    es: 'Desarrollador Full Stack con más de 6 años de experiencia profesional en desarrollo, mantenimiento y mejora de aplicaciones web empresariales. Especializado principalmente en Angular, TypeScript, C#, .NET/.NET Core, ASP.NET Core, APIs REST, Entity Framework, SQL Server, PostgreSQL, MySQL, Bitbucket, Azure y Azure DevOps. Experiencia aplicando Clean Architecture, Onion Architecture, DDD, principios SOLID, microservicios, Docker, CI/CD, autenticación JWT con roles/policies y metodología Scrum.',
    en: 'Full Stack Developer with over 6 years of professional experience building, maintaining, and improving enterprise web applications. Specialized mainly in Angular, TypeScript, C#, .NET/.NET Core, ASP.NET Core, REST APIs, Entity Framework, SQL Server, PostgreSQL, MySQL, Bitbucket, Azure, and Azure DevOps. Experience applying Clean Architecture, Onion Architecture, DDD, SOLID principles, microservices, Docker, CI/CD, JWT authentication with roles/policies, and Scrum.',
  },
  {
    es: 'Trayectoria profesional en aerolíneas (FLYR — SunExpress, TAAG), soluciones empresariales (Adage — Argos, Coopetraban) y e-commerce (Software Web SAS), con base previa en PHP/Laravel, WordPress y Umbraco, además de conocimientos y práctica personal con Node.js y NestJS. Perfil orientado al análisis técnico, trabajo colaborativo y desarrollo de soluciones estables, mantenibles y alineadas con las necesidades del negocio. Disponible de inmediato para roles remotos.',
    en: 'Professional path in airlines (FLYR — SunExpress, TAAG), enterprise solutions (Adage — Argos, Coopetraban), and e-commerce (Software Web SAS), with prior background in PHP/Laravel, WordPress, and Umbraco, plus personal practice with Node.js and NestJS. Profile oriented to technical analysis, collaborative work, and building stable, maintainable solutions aligned with business needs. Available immediately for remote roles.',
  },
];

export const CV_EXPERIENCES: CvExperienceEntry[] = [
  {
    role: { es: 'Software Engineer', en: 'Software Engineer' },
    company: 'FLYR',
    meta: {
      es: 'FLYR | San Francisco, CA (Remoto)',
      en: 'FLYR | San Francisco, CA (Remote)',
    },
    period: { es: 'Oct 2022 - Jun 2026', en: 'Oct 2022 - Jun 2026' },
    duration: { es: '3 años 9 meses', en: '3 years 9 months' },
    summary: {
      es: 'Participé en el desarrollo, mantenimiento y mejora de aplicaciones web para aerolíneas comerciales (SunExpress, TAAG), colaborando en frontend y backend bajo Scrum.',
      en: 'Took part in building, maintaining, and improving web applications for commercial airlines (SunExpress, TAAG), collaborating on frontend and backend under Scrum.',
    },
    groups: [
      {
        title: { es: 'Backend — Arquitectura y APIs', en: 'Backend — Architecture & APIs' },
        bullets: [
          {
            es: 'Implementé funcionalidades backend con C#, .NET/.NET Core, ASP.NET Core, SQL Server, Umbraco, APIs REST y Azure',
            en: 'Implemented backend features with C#, .NET/.NET Core, ASP.NET Core, SQL Server, Umbraco, REST APIs, and Azure',
          },
          {
            es: 'Colaboré en desarrollo e integración de servicios y microservicios, solución de incidencias y mantenimiento funcional',
            en: 'Collaborated on development and integration of services and microservices, incident resolution, and functional maintenance',
          },
          {
            es: 'Apliqué Clean Architecture, SOLID y buenas prácticas para soluciones estables y mantenibles',
            en: 'Applied Clean Architecture, SOLID, and engineering practices for stable, maintainable solutions',
          },
          {
            es: 'Integré SQL Server con consultas, procedimientos almacenados y tuning de rendimiento',
            en: 'Integrated SQL Server with queries, stored procedures, and performance tuning',
          },
          {
            es: 'Implementé autenticación/autorización JWT con claims, policies y control por roles',
            en: 'Implemented JWT authentication/authorization with claims, policies, and role control',
          },
          {
            es: 'Soporté Umbraco CMS y contenidos dinámicos en sitios de aerolíneas (SunExpress, TAAG)',
            en: 'Supported Umbraco CMS and dynamic content on airline sites (SunExpress, TAAG)',
          },
        ],
      },
      {
        title: { es: 'Frontend — Interfaz de usuario', en: 'Frontend — User Interface' },
        bullets: [
          {
            es: 'Desarrollé e implementé funcionalidades frontend con Angular, TypeScript, componentes reutilizables, routing y formularios reactivos',
            en: 'Built and shipped frontend features with Angular, TypeScript, reusable components, routing, and reactive forms',
          },
          {
            es: 'Implementé servicios Angular y RxJS para consumo de APIs y estado de la UI',
            en: 'Implemented Angular services and RxJS for API consumption and UI state',
          },
          {
            es: 'Usé TypeScript estricto, tipado fuerte y módulos feature',
            en: 'Used strict TypeScript, strong typing, and feature modules',
          },
          {
            es: 'Diseño responsive con CSS3 / Sass en flujos comerciales de alto tráfico',
            en: 'Responsive design with CSS3 / Sass in high-traffic commercial flows',
          },
          {
            es: 'Colaboré con QA en pruebas, resolución de defectos y mejora continua de la experiencia de usuario',
            en: 'Collaborated with QA on testing, defect resolution, and continuous UX improvement',
          },
        ],
      },
      {
        title: { es: 'Colaboración y entrega', en: 'Collaboration & Delivery' },
        bullets: [
          {
            es: 'Trabajé con Git, Azure DevOps y CI/CD junto a desarrollo, QA, producto y negocio bajo Scrum',
            en: 'Worked with Git, Azure DevOps, and CI/CD alongside development, QA, product, and business under Scrum',
          },
          {
            es: 'Participé en code reviews, pruebas y mejora continua de aplicaciones empresariales',
            en: 'Took part in code reviews, testing, and continuous improvement of enterprise applications',
          },
          {
            es: 'Comunicación técnica clara con stakeholders internacionales en entorno remoto',
            en: 'Clear technical communication with international stakeholders in a remote setup',
          },
          {
            es: 'Logro: aporté a la estabilidad y mejora continua mediante resolución de incidencias, pruebas, code reviews y CI/CD bajo Clean Architecture',
            en: 'Achievement: contributed to stability and continuous improvement through incident resolution, testing, code reviews, and CI/CD under Clean Architecture',
          },
        ],
      },
    ],
    tags: ['Angular', 'TypeScript', 'C#', '.NET', 'SQL Server', 'Umbraco', 'Azure', 'Azure DevOps', 'JWT', 'Scrum'],
  },
  {
    role: { es: 'Software Developer', en: 'Software Developer' },
    company: 'Adage Technologies',
    meta: {
      es: 'Adage Technologies | Medellín, Antioquia (Remoto)',
      en: 'Adage Technologies | Medellín, Antioquia (Remote)',
    },
    period: { es: 'May 2021 - May 2022', en: 'May 2021 - May 2022' },
    duration: { es: '1 año', en: '1 year' },
    summary: {
      es: 'Desarrollé y mantuve soluciones web empresariales para clientes como Argos y Coopetraban, en frontend y backend con Onion Architecture, DDD y SOLID.',
      en: 'Built and maintained enterprise web solutions for clients such as Argos and Coopetraban, on frontend and backend with Onion Architecture, DDD, and SOLID.',
    },
    groups: [
      {
        title: { es: 'Backend — Arquitectura y datos', en: 'Backend — Architecture & Data' },
        bullets: [
          {
            es: 'Desarrollé APIs REST y lógica de negocio con C#, .NET y Entity Framework',
            en: 'Built REST APIs and business logic with C#, .NET, and Entity Framework',
          },
          {
            es: 'Apliqué Onion Architecture, DDD y SOLID para organizar la lógica de negocio y mejorar la mantenibilidad',
            en: 'Applied Onion Architecture, DDD, and SOLID to organize business logic and improve maintainability',
          },
          {
            es: 'Persistencia en SQL Server y PostgreSQL con modelado y consultas',
            en: 'Persistence on SQL Server and PostgreSQL with modeling and queries',
          },
          {
            es: 'Participé en integración de servicios, solución de errores, mantenimiento y mejora de funcionalidades',
            en: 'Took part in service integration, bug fixing, maintenance, and feature improvements',
          },
        ],
      },
      {
        title: { es: 'Frontend — Angular', en: 'Frontend — Angular' },
        bullets: [
          {
            es: 'Desarrollé SPAs Angular con TypeScript, módulos y servicios',
            en: 'Built Angular SPAs with TypeScript, modules, and services',
          },
          {
            es: 'Consumo de APIs REST y manejo de estado en UI para paneles y flujos empresariales',
            en: 'REST API consumption and UI state handling for panels and enterprise flows',
          },
        ],
      },
      {
        title: { es: 'Equipo y entrega', en: 'Team & Delivery' },
        bullets: [
          {
            es: 'Trabajé con Git, Bitbucket y equipos ágiles bajo Scrum; análisis de requerimientos y code review',
            en: 'Worked with Git, Bitbucket, and agile teams under Scrum; requirements analysis and code review',
          },
          {
            es: 'Logro: fortalecí el desarrollo y mantenimiento aplicando Onion Architecture y DDD, facilitando nuevas funcionalidades',
            en: 'Achievement: strengthened development and maintenance with Onion Architecture and DDD, enabling new features more easily',
          },
        ],
      },
    ],
    tags: ['Angular', 'TypeScript', '.NET', 'C#', 'Entity Framework', 'SQL Server', 'PostgreSQL', 'Bitbucket', 'Scrum'],
  },
  {
    role: { es: 'Desarrollador Web', en: 'Web Developer' },
    company: 'Software Web SAS',
    meta: {
      es: 'Software Web SAS | Envigado, Antioquia (Presencial)',
      en: 'Software Web SAS | Envigado, Antioquia (On-site)',
    },
    period: { es: 'Nov 2018 - Ene 2021', en: 'Nov 2018 - Jan 2021' },
    duration: { es: '2 años 3 meses', en: '2 years 3 months' },
    summary: {
      es: 'Desarrollé y mantuve sitios, aplicaciones y tiendas e-commerce con PHP, Laravel, WordPress y WooCommerce; soporte de hosting, dominios, DNS, SSL y correos corporativos.',
      en: 'Built and maintained websites, applications, and e-commerce stores with PHP, Laravel, WordPress, and WooCommerce; hosting, domains, DNS, SSL, and corporate email support.',
    },
    groups: [
      {
        title: { es: 'Desarrollo web y e-commerce', en: 'Web development & e-commerce' },
        bullets: [
          {
            es: 'Desarrollé sitios y apps con PHP, Laravel, MySQL, HTML, CSS, JavaScript y jQuery',
            en: 'Built sites and apps with PHP, Laravel, MySQL, HTML, CSS, JavaScript, and jQuery',
          },
          {
            es: 'Participé en proyectos como OkVet y Palmera Juniors, desarrollando y manteniendo funcionalidades para clientes',
            en: 'Worked on projects such as OkVet and Palmera Juniors, building and maintaining client features',
          },
          {
            es: 'Creé sitios y e-commerce para ePymes con la Cámara de Comercio de Medellín durante la pandemia',
            en: 'Built websites and e-commerce for ePymes with the Medellín Chamber of Commerce during the pandemic',
          },
          {
            es: 'Usé Git y Bitbucket para versionado y colaboración en el equipo',
            en: 'Used Git and Bitbucket for version control and team collaboration',
          },
        ],
      },
      {
        title: { es: 'Infraestructura y soporte', en: 'Infrastructure & support' },
        bullets: [
          {
            es: 'Brindé soporte técnico en hosting, dominios, DNS, SSL, correos corporativos y resolución de incidencias',
            en: 'Provided technical support for hosting, domains, DNS, SSL, corporate email, and incident resolution',
          },
          {
            es: 'Logro: desarrollé y desplegué múltiples plataformas de e-commerce que facilitaron la continuidad de ventas digitales para MIPYMES',
            en: 'Achievement: built and deployed multiple e-commerce platforms that helped MSMEs keep digital sales running',
          },
        ],
      },
    ],
    tags: ['PHP', 'Laravel', 'WordPress', 'WooCommerce', 'MySQL', 'JavaScript', 'Bitbucket'],
  },
];

export const CV_SKILL_GROUPS: CvSkillGroup[] = [
  {
    id: 'backend',
    title: { es: 'Backend (intermedio — avanzado)', en: 'Backend (intermediate — advanced)' },
    items: [
      {
        es: 'ASP.NET Core (Controllers, Services, Middleware, Filters, DI)',
        en: 'ASP.NET Core (Controllers, Services, Middleware, Filters, DI)',
      },
      {
        es: 'C# (tipos avanzados, interfaces, genéricos, async/await)',
        en: 'C# (advanced types, interfaces, generics, async/await)',
      },
      {
        es: '.NET runtime (módulos, async/await, DI nativo)',
        en: '.NET runtime (modules, async/await, native DI)',
      },
      {
        es: 'SQL Server / PostgreSQL (queries complejas, relaciones, transacciones, optimización)',
        en: 'SQL Server / PostgreSQL (complex queries, relationships, transactions, optimization)',
      },
      {
        es: 'Entity Framework Core (relaciones, migraciones, LINQ / query)',
        en: 'Entity Framework Core (relationships, migrations, LINQ / query)',
      },
      {
        es: 'APIs REST (diseño, versionamiento, documentación)',
        en: 'REST APIs (design, versioning, documentation)',
      },
      {
        es: 'Autenticación JWT (claims, policies, roles / RBAC)',
        en: 'JWT authentication (claims, policies, roles / RBAC)',
      },
      {
        es: 'Seguridad (hashing, sanitización, validación)',
        en: 'Security (hashing, sanitization, validation)',
      },
      { es: 'Swagger / OpenAPI', en: 'Swagger / OpenAPI' },
      { es: 'Transacciones ACID', en: 'ACID transactions' },
      { es: 'Error handling centralizado', en: 'Centralized error handling' },
      {
        es: 'Validación de datos (Data Annotations, FluentValidation, DTOs)',
        en: 'Data validation (Data Annotations, FluentValidation, DTOs)',
      },
      {
        es: 'Clean Architecture / SOLID / Onion / DDD',
        en: 'Clean Architecture / SOLID / Onion / DDD',
      },
      {
        es: 'Umbraco CMS (contenidos dinámicos)',
        en: 'Umbraco CMS (dynamic content)',
      },
      {
        es: 'NestJS (Modules, Controllers, Services, Guards — en crecimiento)',
        en: 'NestJS (Modules, Controllers, Services, Guards — growing)',
      },
      {
        es: 'PHP / Laravel (apps y e-commerce)',
        en: 'PHP / Laravel (apps and e-commerce)',
      },
    ],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend (especialidad — avanzado)', en: 'Frontend (specialty — advanced)' },
    items: [
      {
        es: 'Angular (Components, Services, Modules, Routing, Forms)',
        en: 'Angular (Components, Services, Modules, Routing, Forms)',
      },
      {
        es: 'TypeScript (tipos avanzados, interfaces, genéricos, decoradores)',
        en: 'TypeScript (advanced types, interfaces, generics, decorators)',
      },
      {
        es: 'HTML5, CSS3 / Sass (Flexbox, Grid, animaciones, responsive)',
        en: 'HTML5, CSS3 / Sass (Flexbox, Grid, animations, responsive)',
      },
      { es: 'Bootstrap', en: 'Bootstrap' },
      {
        es: 'RxJS (Observables, Operators, Subjects)',
        en: 'RxJS (Observables, Operators, Subjects)',
      },
      {
        es: 'Angular i18n / traducciones dinámicas (ES / EN)',
        en: 'Angular i18n / dynamic translations (ES / EN)',
      },
      { es: 'Componentes reutilizables', en: 'Reusable components' },
      {
        es: 'Responsive design (mobile-first)',
        en: 'Responsive design (mobile-first)',
      },
      { es: 'Consumo de APIs REST', en: 'REST API consumption' },
      { es: 'Gestión de estado en UI', en: 'UI state management' },
      {
        es: 'Modales, dashboards y flujos SPA',
        en: 'Modals, dashboards, and SPA flows',
      },
    ],
  },
  {
    id: 'databases',
    title: { es: 'Bases de datos (avanzado)', en: 'Databases (advanced)' },
    items: [
      { es: 'SQL Server (T-SQL, optimización)', en: 'SQL Server (T-SQL, optimization)' },
      { es: 'PostgreSQL', en: 'PostgreSQL' },
      { es: 'MySQL', en: 'MySQL' },
      {
        es: 'Modelado relacional (normalización)',
        en: 'Relational modeling (normalization)',
      },
      {
        es: 'Índices y tuning de consultas',
        en: 'Indexes and query tuning',
      },
      { es: 'Transacciones (ACID)', en: 'Transactions (ACID)' },
      {
        es: 'Firebase / Firestore (apps demo)',
        en: 'Firebase / Firestore (demo apps)',
      },
    ],
  },
  {
    id: 'devops',
    title: { es: 'DevOps y herramientas (intermedio-avanzado)', en: 'DevOps & tools (intermediate-advanced)' },
    items: [
      { es: 'Git (branching, merge, PRs)', en: 'Git (branching, merge, PRs)' },
      { es: 'GitHub / Bitbucket', en: 'GitHub / Bitbucket' },
      {
        es: 'Azure DevOps (CI/CD, boards)',
        en: 'Azure DevOps (CI/CD, boards)',
      },
      { es: 'Azure', en: 'Azure' },
      {
        es: 'Docker (containerización, compose)',
        en: 'Docker (containerization, compose)',
      },
      {
        es: 'Figma (colaboración UI/UX)',
        en: 'Figma (UI/UX collaboration)',
      },
      {
        es: 'Postman (colecciones, testing)',
        en: 'Postman (collections, testing)',
      },
      { es: 'Swagger', en: 'Swagger' },
      { es: 'Jira', en: 'Jira' },
      { es: 'Scrum', en: 'Scrum' },
    ],
  },
  {
    id: 'languages',
    title: { es: 'Lenguajes', en: 'Programming languages' },
    items: [
      {
        es: 'TypeScript (avanzado — 6+ años)',
        en: 'TypeScript (advanced — 6+ years)',
      },
      {
        es: 'JavaScript (avanzado — 6+ años)',
        en: 'JavaScript (advanced — 6+ years)',
      },
      {
        es: 'C# (avanzado — producción)',
        en: 'C# (advanced — production)',
      },
      {
        es: 'SQL (avanzado — consultas complejas)',
        en: 'SQL (advanced — complex queries)',
      },
      { es: 'PHP (intermedio)', en: 'PHP (intermediate)' },
    ],
  },
  {
    id: 'patterns',
    title: { es: 'Patrones y conceptos', en: 'Patterns & concepts' },
    items: [
      { es: 'Clean Architecture', en: 'Clean Architecture' },
      { es: 'Onion Architecture / DDD', en: 'Onion Architecture / DDD' },
      { es: 'SOLID', en: 'SOLID' },
      { es: 'MVC', en: 'MVC' },
      { es: 'REST Design', en: 'REST Design' },
      { es: 'RBAC / JWT', en: 'RBAC / JWT' },
      { es: 'Diseño de bases de datos', en: 'Database design' },
      { es: 'Performance optimization', en: 'Performance optimization' },
      { es: 'Security best practices', en: 'Security best practices' },
    ],
  },
  {
    id: 'soft',
    title: { es: 'Habilidades blandas', en: 'Soft skills' },
    items: [
      {
        es: 'Aprendizaje rápido de tecnologías',
        en: 'Fast technology learning',
      },
      {
        es: 'Comunicación técnica clara',
        en: 'Clear technical communication',
      },
      {
        es: 'Análisis y resolución de problemas',
        en: 'Problem analysis and solving',
      },
      {
        es: 'Trabajo en equipos multidisciplinarios',
        en: 'Work in multidisciplinary teams',
      },
      { es: 'Adaptabilidad al cambio', en: 'Adaptability to change' },
      {
        es: 'Responsabilidad y compromiso',
        en: 'Ownership and commitment',
      },
      {
        es: 'Mentalidad de mejora continua',
        en: 'Continuous improvement mindset',
      },
    ],
  },
];

const CV_SKILL_BY_ID = Object.fromEntries(
  CV_SKILL_GROUPS.map((group) => [group.id, group]),
) as Record<CvSkillGroupId, CvSkillGroup>;

function skillColumn(...ids: CvSkillGroupId[]): CvSkillGroup[] {
  return ids.map((id) => CV_SKILL_BY_ID[id]);
}

/** Two balanced columns for the CV skills layout (left / right). */
export const CV_SKILL_COLUMNS: CvSkillGroup[][] = [
  skillColumn('backend', 'languages', 'soft'),
  skillColumn('frontend', 'devops', 'databases', 'patterns'),
];

export const CV_PROJECTS: CvProjectEntry[] = [
  {
    title: 'Quizz Play Online',
    role: { es: 'Full Stack Developer | 2024', en: 'Full Stack Developer | 2024' },
    badges: [
      { es: 'Quiz en vivo con Firebase', en: 'Live quiz with Firebase' },
      { es: 'En producción', en: 'In production' },
    ],
    description: {
      es: 'App para crear, compartir y jugar cuestionarios en tiempo real. Creadores con Firebase Auth y Firestore; jugadores entran con PIN sin cuenta. Angular 11 + Firebase.',
      en: 'App to create, share, and play real-time quizzes. Creators use Firebase Auth and Firestore; players join with a PIN, no account. Angular 11 + Firebase.',
    },
    problem: {
      es: 'Se necesitaba una experiencia tipo Kahoot: crear quizzes, compartir un PIN y jugar en tiempo real con estadísticas.',
      en: 'A Kahoot-like experience was needed: create quizzes, share a PIN, and play in real time with stats.',
    },
    result: {
      es: 'SPA con auth, dashboard de creadores, flujo por PIN y resultados persistidos en Firestore.',
      en: 'SPA with auth, creator dashboard, PIN-based play flow, and results stored in Firestore.',
    },
    features: [
      { es: 'Crear quizzes de opción múltiple', en: 'Create multiple-choice quizzes' },
      { es: 'Ingreso al juego con PIN', en: 'Join game with PIN' },
      { es: 'Auth y Firestore con Firebase', en: 'Auth and Firestore with Firebase' },
      { es: 'Estadísticas de participantes', en: 'Participant statistics' },
    ],
    tags: ['Angular', 'Firebase', 'Firestore', 'Bootstrap'],
  },
  {
    title: 'Preguntas y Respuestas',
    role: { es: 'Frontend Developer | 2023', en: 'Frontend Developer | 2023' },
    badges: [
      { es: 'Quiz / Dashboard', en: 'Quiz / Dashboard' },
      { es: 'Completado', en: 'Completed' },
    ],
    description: {
      es: 'Cuestionario frontend en Angular 9: preguntas de opción múltiple y resumen final de aciertos y fallos. Estado en memoria, sin backend.',
      en: 'Frontend quiz in Angular 9: multiple-choice questions and a final hits/misses summary. In-memory state, no backend.',
    },
    problem: {
      es: 'Se requería un cuestionario guiado con bienvenida, avance pregunta a pregunta y pantalla de resultados.',
      en: 'A guided quiz was needed with welcome, question-by-question flow, and results screen.',
    },
    result: {
      es: 'SPA con dashboard de inicio, flujo de preguntas y resumen final.',
      en: 'SPA with start dashboard, question flow, and final summary.',
    },
    features: [
      { es: 'Pantalla de bienvenida / dashboard', en: 'Welcome / dashboard screen' },
      { es: 'Preguntas de opción múltiple', en: 'Multiple-choice questions' },
      { es: 'Feedback correcto / incorrecto', en: 'Correct / incorrect feedback' },
      { es: 'Resumen de resultados', en: 'Results summary' },
    ],
    tags: ['Angular', 'Bootstrap', 'TypeScript'],
  },
  {
    title: 'BMI Calculator',
    role: { es: 'Frontend Developer | 2023', en: 'Frontend Developer | 2023' },
    badges: [
      { es: 'Utilidad / Salud', en: 'Utility / Health' },
      { es: 'Completado', en: 'Completed' },
    ],
    description: {
      es: 'Calculadora de IMC en Angular 12: género, altura, peso y edad; calcula BMI y muestra categoría con interpretación.',
      en: 'BMI calculator in Angular 12: gender, height, weight, and age; computes BMI and shows category with interpretation.',
    },
    problem: {
      es: 'Herramienta rápida y móvil para estimar el índice de masa corporal.',
      en: 'A quick, mobile-friendly tool to estimate body mass index.',
    },
    result: {
      es: 'SPA con formulario, cálculo y resultado clasificado.',
      en: 'SPA with form, calculation, and classified result.',
    },
    features: [
      { es: 'Selección de género', en: 'Gender selection' },
      { es: 'Controles de altura, peso y edad', en: 'Height, weight, and age controls' },
      { es: 'Clasificación del resultado', en: 'Result classification' },
      { es: 'UI orientada a móvil', en: 'Mobile-oriented UI' },
    ],
    tags: ['Angular', 'Bootstrap'],
  },
  {
    title: 'Presupuesto Money',
    role: { es: 'Frontend Developer | 2022', en: 'Frontend Developer | 2022' },
    badges: [
      { es: 'Finanzas personales', en: 'Personal finance' },
      { es: 'Completado', en: 'Completed' },
    ],
    description: {
      es: 'Control de presupuesto personal en Angular 12: monto inicial, gastos y restante en tiempo real con alertas visuales.',
      en: 'Personal budget tracker in Angular 12: initial amount, expenses, and remaining balance in real time with visual alerts.',
    },
    problem: {
      es: 'Registrar presupuesto y controlar gastos de forma simple, sin backend.',
      en: 'Set a budget and track expenses simply, without a backend.',
    },
    result: {
      es: 'SPA con presupuesto, listado de gastos y avisos por porcentaje consumido.',
      en: 'SPA with budget entry, expense list, and spend-percentage alerts.',
    },
    features: [
      { es: 'Presupuesto inicial validado', en: 'Validated initial budget' },
      { es: 'Registro de gastos', en: 'Expense logging' },
      { es: 'Restante en tiempo real', en: 'Real-time remaining balance' },
      { es: 'Alertas visuales por consumo', en: 'Visual spend alerts' },
    ],
    tags: ['Angular', 'Bootstrap'],
  },
  {
    title: 'Portafolio — Alexander Narváez',
    role: {
      es: 'Full Stack Developer & Frontend | 2026',
      en: 'Full Stack Developer & Frontend | 2026',
    },
    badges: [
      { es: 'Portafolio interactivo + blog técnico', en: 'Interactive portfolio + technical blog' },
      { es: 'En producción — alex-narvaez.dev', en: 'Live — alex-narvaez.dev' },
    ],
    description: {
      es: 'Portafolio personal en Angular con i18n ES/EN, modal de CV inline, certificaciones con vista previa PDF, proyectos demo, blog técnico sobre JWT en .NET y diseño dark con acento magenta.',
      en: 'Personal Angular portfolio with ES/EN i18n, inline CV modal, certifications with PDF preview, demo projects, technical blog on JWT in .NET, and dark theme with magenta accent.',
    },
    problem: {
      es: 'Un portafolio tradicional no demuestra el nivel técnico real. Este proyecto funciona como CV interactivo y prueba de concepto del stack Angular + .NET.',
      en: 'A traditional portfolio does not show real technical level. This project is an interactive CV and proof of concept for the Angular + .NET stack.',
    },
    result: {
      es: 'Sitio 100% responsive, bilingüe, con demos públicas y narrativa profesional completa en un solo proyecto.',
      en: 'Fully responsive bilingual site with public demos and a complete professional narrative in one project.',
    },
    features: [
      { es: 'Modal de CV detallado inline', en: 'Detailed inline CV modal' },
      { es: 'Certificaciones agrupadas por institución', en: 'Certifications grouped by institution' },
      { es: 'Blog técnico: JWT con roles en .NET', en: 'Technical blog: JWT with roles in .NET' },
      { es: 'Proyectos demo con enlaces en vivo', en: 'Demo projects with live links' },
      { es: 'i18n completo español / inglés', en: 'Full Spanish / English i18n' },
    ],
    tags: ['Angular', 'TypeScript', 'SCSS', '.NET', 'JWT'],
  },
];

export const CV_PUBLICATIONS: CvPublication[] = [
  {
    title: {
      es: 'Autenticación JWT con roles en .NET: policies, claims y protección de endpoints',
      en: 'JWT Authentication with roles in .NET: policies, claims, and endpoint protection',
    },
    date: { es: '2026', en: '2026' },
    source: {
      es: 'Blog técnico — alex-narvaez.dev',
      en: 'Technical blog — alex-narvaez.dev',
    },
    description: {
      es: 'Artículo técnico sobre autenticación JWT con roles en ASP.NET Core: estructura de roles, generación del token en el login y protección de endpoints con [Authorize] y policies reutilizables. Incluye ejemplo de código en C#.',
      en: 'Technical article on JWT authentication with roles in ASP.NET Core: role structure, token generation on login, and endpoint protection with [Authorize] and reusable policies. Includes a C# code sample.',
    },
    tags: ['.NET', 'JWT', 'Auth', 'Roles', 'C#'],
  },
];

export const CV_EDUCATION: CvEducationEntry[] = [
  {
    title: {
      es: 'Tecnología en Desarrollo de Software y Aplicativos Móviles',
      en: 'Software Development and Mobile Apps Technology',
    },
    institution: 'Politécnico Internacional',
    period: { es: '2026 - Actualidad | Colombia', en: '2026 - Present | Colombia' },
    status: { es: 'En curso', en: 'In progress' },
    bullets: [
      {
        es: 'Programación web y móvil: lógica, POO, Frontend/Backend y construcción de apps',
        en: 'Web and mobile programming: logic, OOP, Frontend/Backend, and app building',
      },
      {
        es: 'Datos, nube y tendencias: bases relacionales/NoSQL, Cloud, IA e IoT',
        en: 'Data, cloud, and trends: relational/NoSQL databases, Cloud, AI, and IoT',
      },
      {
        es: 'Arquitectura, redes, seguridad y calidad de software con metodologías y proyectos',
        en: 'Architecture, networking, security, and software quality with methodologies and projects',
      },
      {
        es: 'Formación complementaria: inglés, empleabilidad, emprendimiento y práctica empresarial',
        en: 'Complementary training: English, employability, entrepreneurship, and business practice',
      },
    ],
  },
  {
    title: { es: 'Técnico Laboral en Sistemas', en: 'Technical Certificate in Systems' },
    institution: 'CEINFOS',
    period: { es: '2005 | Colombia', en: '2005 | Colombia' },
    status: { es: 'Completado', en: 'Completed' },
    bullets: [
      {
        es: 'Hardware y mantenimiento: ensamble, diagnóstico de fallas y periféricos',
        en: 'Hardware and maintenance: assembly, fault diagnosis, and peripherals',
      },
      {
        es: 'Sistemas operativos, redes LAN/WLAN y soporte de conectividad',
        en: 'Operating systems, LAN/WLAN networks, and connectivity support',
      },
      {
        es: 'Fundamentos de software, seguridad básica y soporte a usuarios',
        en: 'Software fundamentals, basic security, and user support',
      },
    ],
  },
  {
    title: { es: 'Bachiller Académico', en: 'High School Diploma' },
    institution: 'Colegio Educar',
    period: { es: '2003 - 2008 | Colombia', en: '2003 - 2008 | Colombia' },
    status: { es: 'Completado', en: 'Completed' },
    bullets: [
      {
        es: 'Áreas fundamentales: matemáticas, lenguaje, ciencias naturales y sociales',
        en: 'Core areas: mathematics, language, natural and social sciences',
      },
      {
        es: 'Tecnología e informática, formación artística, física y en valores',
        en: 'Technology and computing, arts, physical education, and values',
      },
      {
        es: 'Pensamiento crítico, orientación vocacional y competencias ciudadanas',
        en: 'Critical thinking, vocational orientation, and civic competencies',
      },
    ],
  },
];

export const CV_CERTIFICATIONS: CvCertification[] = [
  {
    title: { es: 'Formación continua — 100+ certificaciones', en: 'Continuous learning — 100+ certificates' },
    issuer: 'Platzi · Udemy · SoloLearn · EDTeam · MitoCode · LinkedIn Learning · Intelligent Training',
    description: {
      es: 'Portafolio amplio de certificados técnicos. Catálogo completo disponible en el modal Certificaciones del sitio.',
      en: 'Broad portfolio of technical certificates. Full catalog available in the site Certifications modal.',
    },
  },
  {
    title: { es: 'Angular y frontend moderno', en: 'Angular and modern frontend' },
    issuer: 'Platzi · Udemy · SoloLearn',
    description: {
      es: 'Diplomas y cursos en Angular, TypeScript, JavaScript, HTML, CSS, RxJS y diseño de interfaces SPA.',
      en: 'Diplomas and courses in Angular, TypeScript, JavaScript, HTML, CSS, RxJS, and SPA UI design.',
    },
  },
  {
    title: { es: 'C# / .NET / ASP.NET Core', en: 'C# / .NET / ASP.NET Core' },
    issuer: 'Platzi · Udemy · MitoCode',
    description: {
      es: 'Rutas y diplomas en C#, ASP.NET Core, Entity Framework, APIs REST, arquitectura limpia y autenticación.',
      en: 'Tracks and diplomas in C#, ASP.NET Core, Entity Framework, REST APIs, clean architecture, and authentication.',
    },
  },
  {
    title: { es: 'Bases de datos y SQL', en: 'Databases and SQL' },
    issuer: 'Platzi · Udemy · SoloLearn',
    description: {
      es: 'Formación en SQL, modelado relacional, SQL Server, MySQL y PostgreSQL.',
      en: 'Training in SQL, relational modeling, SQL Server, MySQL, and PostgreSQL.',
    },
  },
  {
    title: { es: 'Git, arquitectura y prácticas profesionales', en: 'Git, architecture and professional practices' },
    issuer: 'Platzi · EDTeam · LinkedIn Learning',
    description: {
      es: 'Certificados en Git/GitHub, arquitectura de software, APIs REST y buenas prácticas de desarrollo.',
      en: 'Certificates in Git/GitHub, software architecture, REST APIs, and development best practices.',
    },
  },
  {
    title: { es: 'Técnico Laboral en Sistemas', en: 'Technical Certificate in Systems' },
    issuer: 'CEINFOS',
    description: {
      es: 'Formación técnica en sistemas, programación y fundamentos de redes y hardware.',
      en: 'Technical training in systems, programming, and networking/hardware fundamentals.',
    },
  },
];

export const CV_INTERESTS = [
  'Desarrollo Web',
  'Frontend',
  'API REST',
  'E-commerce',
  'Sistemas Empresariales',
  'Arquitectura',
  'Cloud',
  'Bases de Datos',
  'JWT / Auth',
  'Angular',
  '.NET',
];
