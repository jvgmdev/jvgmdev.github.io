// All site copy, in English and Spanish. Edit text here; components only read it.

export type Lang = 'en' | 'es';

export interface Case {
  where: string;
  area: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  stack: string;
}

const certs = [
  { name: 'CIS · Security Incident Response', year: '2026' },
  { name: 'CIS · Data Foundations: CMDB & CSDM', year: '2026' },
  { name: 'Certified Application Developer', year: '2025' },
  { name: 'CIS · IT Service Management', year: '2023' },
  { name: 'Certified System Administrator', year: '2022' },
  { name: 'Claude Certified Developer · Foundations', year: '2026' },
  { name: 'Claude Certified Associate · Foundations', year: '2026' },
];

export const content = {
  en: {
    meta: {
      title: 'Juan Víctor González | ServiceNow Technical Lead',
      description:
        'ServiceNow Technical Lead in Málaga, Spain. ITSM, CSM and CMDB: requirements, solution design and the build behind them.',
    },
    nav: { work: 'Work', experience: 'Experience', lab: 'Lab', theme: 'Switch light or dark theme', otherLang: 'ES', otherLangLabel: 'Ver en español' },
    role: 'ServiceNow Technical Lead',
    hero: {
      badge: 'Málaga · ITSM · CSM · CMDB',
      titleA: 'I turn what clients ask for into ',
      titleB: 'ServiceNow that holds up.',
      intro:
        'Technical Lead with 5+ years on the platform. I gather requirements with stakeholders, weigh the design options, then build and review the solution, today for a multi-country enterprise programme at DXC.',
      ctaWork: 'See selected work',
      ctaContact: 'Get in touch',
    },
    how: {
      label: 'How I work',
      phase: 'Phase',
      phases: [
        { name: 'Discover', text: 'Sit with the stakeholders and map how the service really runs, not how the process diagram says it does.' },
        { name: 'Design', text: 'Weigh the options against the platform: configure first, customise only where it pays for itself.' },
        { name: 'Build', text: 'Catalog items, flows, SLAs and integrations, reviewed and covered by ATF before anything ships.' },
        { name: 'Run', text: 'Stay close after go-live: production issues, integration failures and CMDB data quality.' },
      ],
    },
    stats: [
      { big: '5+', label: 'years building on ServiceNow' },
      { big: '250+', label: 'enhancement requests owned at DXC since April 2025' },
      { big: '5', label: 'ServiceNow certifications, two of them in 2026' },
      { big: 'ES · EN', label: 'native Spanish, C1 English' },
    ],
    work: {
      label: 'Selected work',
      titleA: "Problems I've owned, ",
      titleB: 'and the decisions behind them.',
      challenge: 'Challenge',
      approach: 'Approach',
      outcome: 'Outcome',
      open: 'Quick look',
      close: 'Close',
      cases: [
        {
          where: 'DXC', area: 'SLA',
          title: 'One SLA model for many countries',
          summary: 'Designing SLA governance that scales across countries without a custom rule for each one.',
          challenge: 'Every country wanted its own SLA timers, which leads to a model nobody can maintain.',
          approach: 'I wrote the high-level design comparing a federated and a parameterized model, with guardrails, then the stories for priority-based response and resolution and child-task pause.',
          outcome: 'Design proposals delivered; the build was ready for production in April 2026.',
          stack: 'SLA definitions · Task SLA · Governance',
        },
        {
          where: 'DXC', area: 'ITSM',
          title: 'A shared service desk across 5 delivery platforms',
          summary: 'Aligning five delivery platforms on one way of identifying users, routing work and reporting.',
          challenge: 'Five platforms, each with its own routing and reporting, needed to work from a common portal.',
          approach: 'I coordinate the requirements: user identification, central versus local routing and per-platform reporting, agreed with each platform.',
          outcome: 'An agreed direction for all five platforms; delivery in progress.',
          stack: 'Service Portal · Assignment rules · Reporting',
        },
        {
          where: 'DXC', area: 'Notifications',
          title: 'Emails people can act on',
          summary: 'Turning a vague complaint about useless emails into a prioritized plan.',
          challenge: 'A regional support team covering 10 countries said incident and request emails did not tell them enough.',
          approach: 'I inventoried every notification in scope, ranked them, and wrote the stories for the first fixes.',
          outcome: '44 notifications reviewed and 12 quick wins identified and turned into stories.',
          stack: 'Notifications · Email templates · ITSM',
        },
        {
          where: 'DXC', area: 'Modernisation',
          title: 'Retiring legacy workflows',
          summary: 'Planning the move from legacy workflows to Flow Designer without breaking live requests.',
          challenge: 'Approvals, orchestration and requests already in flight all depend on the old workflows.',
          approach: 'Parity analysis of the legacy behaviour, then a staged plan: migrate what is used, retire what is not.',
          outcome: 'A migrate-or-retire plan covering 155 catalog items, with stories for each stage.',
          stack: 'Workflow · Flow Designer · Service Catalog',
        },
        {
          where: 'Thirdera', area: 'CMDB',
          title: 'A greenfield CMDB without integrations',
          summary: 'Populating a new CMDB through template-based Excel imports.',
          challenge: 'A client that needed a CMDB but had no integrations to feed it.',
          approach: 'Designed a reusable Excel import template for each CI class, with the transform logic behind it.',
          outcome: '40+ import templates, one per CI class, so the client could build and maintain its CMDB on its own.',
          stack: 'CMDB · Import Sets · Transform Maps',
        },
        {
          where: 'Personal', area: 'Security',
          title: 'Data Visibility Engine',
          summary: 'A configurable record-visibility framework, built on my developer instance.',
          challenge: 'Record-level visibility usually means custom code for every case.',
          approach: 'Before Query Business Rules and User Criteria, include/exclude rules, server-side session caching and an admin simulator to test visibility before deploying.',
          outcome: 'A reusable framework that an admin can configure and test without scripting.',
          stack: 'Before Query BR · User Criteria · Script Includes',
        },
      ] as Case[],
    },
    experience: {
      label: 'Experience',
      jobs: [
        { when: '2025 — now', company: 'DXC Technology', role: 'ServiceNow Technical Lead', text: 'Platform enhancements for a multi-country programme across ITSM, CSM, CMDB and Discovery.' },
        { when: '2023 — 2025', company: 'Thirdera', role: 'ServiceNow Technical Consultant', text: 'Implementations for international clients, including a greenfield CMDB.' },
        { when: '2021 — 2023', company: 'Indra', role: 'Development, team lead, ITSM coordination', text: 'From internship and support to development, an ITSM go-live and leading a three-person quick response team for a telecom client.' },
      ],
      education: 'Higher Vocational Diploma in Multiplatform Application Development (DAM), IES Los Montecillos, 2018–2020.',
    },
    certs: {
      label: 'Certifications',
      list: certs,
      more: 'Plus micro-certifications in IntegrationHub, Flow Designer, CMDB, ATF, Predictive Intelligence and App Engine Studio.',
    },
    lab: {
      label: 'Lab',
      titleA: 'Off the clock, ',
      titleB: 'still taking things apart.',
      items: [
        { icon: 'cube', wide: true, title: 'Design and 3D printing', text: 'Functional parts modelled and printed on an Ender 3 V3 SE.' },
        { icon: 'router', wide: false, title: 'Custom router firmware', text: 'Flashed for the control the stock firmware never gave.' },
        { icon: 'server', wide: false, title: 'Home lab', text: 'A home server reachable anywhere over Tailscale.' },
        { icon: 'notes', wide: true, title: 'Self-hosted notes', text: 'Obsidian on my own hardware, plus a Notion backup.' },
        { icon: 'fish', wide: true, title: 'Fishing', text: 'Where the patience for long debugging sessions comes from.' },
      ],
    },
    contact: {
      titleA: 'Have a platform that needs a lead? ',
      titleB: "Let's talk.",
    },
    footer: { built: 'Built with Astro', source: 'Source' },
  },

  es: {
    meta: {
      title: 'Juan Víctor González | Technical Lead de ServiceNow',
      description:
        'Technical Lead de ServiceNow en Málaga. ITSM, CSM y CMDB: requisitos, diseño de soluciones y el desarrollo que hay detrás.',
    },
    nav: { work: 'Trabajo', experience: 'Experiencia', lab: 'Lab', theme: 'Cambiar entre tema claro y oscuro', otherLang: 'EN', otherLangLabel: 'View in English' },
    role: 'Technical Lead de ServiceNow',
    hero: {
      badge: 'Málaga · ITSM · CSM · CMDB',
      titleA: 'Convierto lo que piden los clientes en ',
      titleB: 'un ServiceNow que aguanta.',
      intro:
        'Technical Lead con más de 5 años en la plataforma. Recojo requisitos con los stakeholders, evalúo las opciones de diseño y después construyo y reviso la solución; hoy, para un programa empresarial multipaís en DXC.',
      ctaWork: 'Ver trabajo destacado',
      ctaContact: 'Contactar',
    },
    how: {
      label: 'Cómo trabajo',
      phase: 'Fase',
      phases: [
        { name: 'Descubrir', text: 'Sentarme con los stakeholders y entender cómo funciona el servicio de verdad, no como dice el diagrama de procesos.' },
        { name: 'Diseñar', text: 'Evaluar las opciones frente a la plataforma: configurar primero y personalizar solo cuando compensa.' },
        { name: 'Construir', text: 'Catalog items, flows, SLAs e integraciones, revisados y cubiertos con ATF antes de salir a producción.' },
        { name: 'Operar', text: 'Seguir cerca tras el go-live: incidencias en producción, fallos de integración y calidad de datos en la CMDB.' },
      ],
    },
    stats: [
      { big: '5+', label: 'años construyendo sobre ServiceNow' },
      { big: '250+', label: 'peticiones de mejora a mi cargo en DXC desde abril de 2025' },
      { big: '5', label: 'certificaciones de ServiceNow, dos de ellas en 2026' },
      { big: 'ES · EN', label: 'español nativo, inglés C1' },
    ],
    work: {
      label: 'Trabajo destacado',
      titleA: 'Problemas que he liderado ',
      titleB: 'y las decisiones detrás.',
      challenge: 'Reto',
      approach: 'Enfoque',
      outcome: 'Resultado',
      open: 'Vistazo rápido',
      close: 'Cerrar',
      cases: [
        {
          where: 'DXC', area: 'SLA',
          title: 'Un modelo de SLA para muchos países',
          summary: 'Diseñar una gobernanza de SLA que escale entre países sin una regla a medida para cada uno.',
          challenge: 'Cada país quería sus propios timers de SLA, y eso lleva a un modelo que nadie puede mantener.',
          approach: 'Escribí el diseño de alto nivel comparando un modelo federado y uno parametrizado, con guardarraíles, y después las historias para respuesta y resolución por prioridad y la pausa por tareas hijas.',
          outcome: 'Propuestas de diseño entregadas; el desarrollo quedó listo para producción en abril de 2026.',
          stack: 'Definiciones de SLA · Task SLA · Gobernanza',
        },
        {
          where: 'DXC', area: 'ITSM',
          title: 'Un service desk compartido entre 5 plataformas de entrega',
          summary: 'Alinear cinco plataformas de entrega en una forma común de identificar usuarios, enrutar el trabajo y reportar.',
          challenge: 'Cinco plataformas, cada una con su enrutamiento y sus informes, tenían que trabajar desde un portal común.',
          approach: 'Coordino los requisitos: identificación de usuarios, enrutamiento central frente a local e informes por plataforma, acordados con cada una.',
          outcome: 'Una dirección acordada para las cinco plataformas; entrega en curso.',
          stack: 'Service Portal · Reglas de asignación · Reporting',
        },
        {
          where: 'DXC', area: 'Notificaciones',
          title: 'Emails que sirven para actuar',
          summary: 'Convertir una queja difusa sobre emails inútiles en un plan priorizado.',
          challenge: 'Un equipo de soporte regional que cubre 10 países decía que los emails de incidencias y peticiones no les daban información suficiente.',
          approach: 'Hice el inventario de todas las notificaciones en alcance, las prioricé y escribí las historias para las primeras mejoras.',
          outcome: '44 notificaciones revisadas y 12 quick wins identificadas y convertidas en historias.',
          stack: 'Notificaciones · Plantillas de email · ITSM',
        },
        {
          where: 'DXC', area: 'Modernización',
          title: 'Retirar los workflows legacy',
          summary: 'Planificar el paso de los workflows legacy a Flow Designer sin romper las peticiones en curso.',
          challenge: 'Las aprobaciones, la orquestación y las peticiones ya abiertas dependen de los workflows antiguos.',
          approach: 'Análisis de paridad del comportamiento legacy y después un plan por fases: migrar lo que se usa y retirar lo que no.',
          outcome: 'Un plan de migrar o retirar que cubre 155 catalog items, con historias para cada fase.',
          stack: 'Workflow · Flow Designer · Service Catalog',
        },
        {
          where: 'Thirdera', area: 'CMDB',
          title: 'Una CMDB desde cero sin integraciones',
          summary: 'Poblar una CMDB nueva mediante importaciones de Excel basadas en plantillas.',
          challenge: 'Un cliente que necesitaba una CMDB pero no tenía integraciones para alimentarla.',
          approach: 'Diseñé una plantilla de importación de Excel reutilizable para cada clase de CI, con la lógica de transformación detrás.',
          outcome: 'Más de 40 plantillas de importación, una por clase de CI, para que el cliente pudiera construir y mantener su CMDB por su cuenta.',
          stack: 'CMDB · Import Sets · Transform Maps',
        },
        {
          where: 'Personal', area: 'Seguridad',
          title: 'Data Visibility Engine',
          summary: 'Un framework configurable de visibilidad de registros, construido en mi instancia de desarrollo.',
          challenge: 'La visibilidad a nivel de registro suele implicar código a medida para cada caso.',
          approach: 'Before Query Business Rules y User Criteria, reglas de inclusión y exclusión, caché de sesión en servidor y un simulador para que el administrador pruebe la visibilidad antes de desplegar.',
          outcome: 'Un framework reutilizable que un administrador puede configurar y probar sin escribir código.',
          stack: 'Before Query BR · User Criteria · Script Includes',
        },
      ] as Case[],
    },
    experience: {
      label: 'Experiencia',
      jobs: [
        { when: '2025 — hoy', company: 'DXC Technology', role: 'Technical Lead de ServiceNow', text: 'Mejoras de plataforma para un programa multipaís en ITSM, CSM, CMDB y Discovery.' },
        { when: '2023 — 2025', company: 'Thirdera', role: 'Consultor técnico de ServiceNow', text: 'Implantaciones para clientes internacionales, incluida una CMDB desde cero.' },
        { when: '2021 — 2023', company: 'Indra', role: 'Desarrollo, team lead y coordinación ITSM', text: 'De las prácticas y el soporte al desarrollo, un go-live de ITSM y liderar un equipo de respuesta rápida de tres personas para un cliente de telecomunicaciones.' },
      ],
      education: 'Ciclo Formativo de Grado Superior en Desarrollo de Aplicaciones Multiplataforma (DAM), IES Los Montecillos, 2018–2020.',
    },
    certs: {
      label: 'Certificaciones',
      list: certs,
      more: 'Además, microcertificaciones en IntegrationHub, Flow Designer, CMDB, ATF, Predictive Intelligence y App Engine Studio.',
    },
    lab: {
      label: 'Lab',
      titleA: 'Fuera del trabajo, ',
      titleB: 'sigo desmontando cosas.',
      items: [
        { icon: 'cube', wide: true, title: 'Diseño e impresión 3D', text: 'Piezas funcionales que modelo e imprimo en una Ender 3 V3 SE.' },
        { icon: 'router', wide: false, title: 'Router con firmware propio', text: 'Flasheado para tener el control que el firmware de fábrica nunca me dio.' },
        { icon: 'server', wide: false, title: 'Home lab', text: 'Un servidor en casa accesible desde cualquier sitio con Tailscale.' },
        { icon: 'notes', wide: true, title: 'Notas autoalojadas', text: 'Obsidian en mi propio hardware, más una copia de seguridad de Notion.' },
        { icon: 'fish', wide: true, title: 'Pesca', text: 'De ahí sale la paciencia para las sesiones largas de debugging.' },
      ],
    },
    contact: {
      titleA: '¿Tu plataforma necesita un lead? ',
      titleB: 'Hablemos.',
    },
    footer: { built: 'Hecho con Astro', source: 'Código fuente' },
  },
} as const;
