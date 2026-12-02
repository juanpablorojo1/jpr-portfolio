/* /[locale]/capacitaciones, dirección «C, Bento» (maqueta aprobada 2026-12-01:
   clients/jpr-portfolio/maquetas/2026-11-29-noche-5/ct2/c.src.html; Juan: «Pasala al sitio»).
   Copy ES: el de la maqueta, que sale de clients/jpr-portfolio/contenido/2026-11-28-v2/capacitaciones.md (sin «sobre todo
   pymes», con «12 semanas · 33 inscriptos»). Copy EN: la columna EN de ese archivo; lo que la maqueta agrega (rótulos,
   botones, textos de las mini animaciones, asunto del correo) sale textual de
   contenido/2026-12-01-capacitaciones-en.md (copywriter).
   Este archivo es la única fuente del copy de la pestaña (los messages/*.json no tienen nada de Capacitaciones; el
   content/capacitaciones.ts viejo sólo lo usa el pie de /recursos). Los logos son los archivos oficiales de
   public/logos/clientes/ (los mismos bytes que usa la maqueta). */

import type { Locale } from '../../lib/person';

export type CapClient = {
  slug: string;
  name: string;
  url: string;
  text: string;
  logo: { src: string; width: number; height: number };
  /** ICARO: «12 semanas · 33 inscriptos» (contador) */
  nums?: { value: number; label: string }[];
};

/** texto con un tramo en negrita en el medio */
type Rich = { pre: string; b: string; post: string };

export type CapCopy = {
  meta: { title: string; description: string };
  label: string;
  h1: string;
  lede: Rich;
  heroCta: string;
  /** los tres satélites que orbitan el titular */
  sats: [string, string, string];
  trustLabel: string;
  what: { label: string; text: string };
  topics: { label: string; h2: string; aside: string; items: { id: string; title: string; text: string }[] };
  /** textos de las mini animaciones de las tarjetas, tal cual la maqueta */
  demo: {
    prompt: string;
    done: string;
    sheetHead: [string, string, string];
    sheetRows: [string, string][];
    task: string;
    agent: string;
    ready: string;
    ask: string;
    skill: string;
    predicts: string;
    real: string;
    validated: string;
    week: string[];
    klass: string;
    delivery: string;
    keep: string;
  };
  format: { label: string; h2: string; items: { title: string; text: string }[] };
  /** goTo: aria-label del logo; {name} = nombre de la empresa */
  clients: { label: string; h2: string; aside: string; goTo: string; newTab: string; items: CapClient[] };
  teacher: { label: string; h2: string; text: Rich; cta: string; place: string };
  close: { label: string; h2: string; text: string; cta: string };
  /** asunto del mailto */
  subject: string;
  /** JSON-LD (tercera persona, no visible) y llms.txt */
  serviceType: string;
  serviceDescription: string;
  audience: string;
  breadcrumbHome: string;
};

const LOGOS = {
  fruitlosophy: { src: '/logos/clientes/fruitlosophy-logo-blanco.png', width: 1200, height: 180 },
  rufus: { src: '/logos/clientes/rufus.svg', width: 119, height: 22 },
  icaro: { src: '/logos/clientes/icaro-unc.webp', width: 1002, height: 96 },
} as const;

// geo P2-4 (2026-12-02): el destino final, sin el 301 a www (curl -L: fruitlosophy.com → www.fruitlosophy.com/,
// rufusocial.com → www.rufusocial.com/). Igual que la home (inicio/Capacitaciones.tsx).
const URLS = {
  fruitlosophy: 'https://www.fruitlosophy.com',
  rufus: 'https://www.rufusocial.com',
  icaro: 'https://icaro.org.ar/producto/ia-aplicada-automatizacion/',
} as const;

/* Las anclas de los 6 temas del /es/capacitaciones publicado: un link viejo a /es/capacitaciones#agentes-y-flujos sigue
   saltando al tema (geo m4). */
const TOPIC_IDS = ['claude-code-desde-cero', 'planillas-pdfs-y-facturas', 'conectar-tus-herramientas', 'agentes-y-flujos', 'pedidos-y-skills', 'datos-con-criterio'] as const;

/* Textos de las mini animaciones, tal cual la maqueta. */
const DEMO_ES: CapCopy['demo'] = {
  prompt: 'creá el proyecto de mi equipo',
  done: '✓ proyecto creado · CLAUDE.md',
  sheetHead: ['Archivo', 'Tipo', 'Estado'],
  sheetRows: [['Remitos', 'PDF'], ['Facturas', 'PDF'], ['Stock', 'Planilla']],
  task: 'Tarea',
  agent: 'Agente',
  ready: 'Listo',
  ask: '«armá el reporte de la semana…»',
  skill: '/reporte-semanal',
  predicts: 'La IA predice',
  real: 'Dato real',
  validated: 'validado por vos ✓',
  week: ['L', 'M', 'M', 'J', 'V'],
  klass: 'Clase',
  delivery: 'Entrega',
  keep: 'agente',
};

const ES: CapCopy = {
  meta: {
    title: 'Capacitaciones en Claude y automatización | Juan Pablo Rojo',
    description:
      'Capacito equipos y empresas en Claude: Claude Code, planillas, PDFs, facturas, agentes y flujos. Fruitlosophy y Rufus ya confiaron. Docente en ICARO.',
  },
  label: 'Capacitaciones',
  h1: 'Capacito equipos y empresas en automatización e inteligencia artificial',
  lede: {
    pre: 'Doy capacitaciones en ',
    b: 'Claude',
    post: ' a empresas. Trabajamos sobre las tareas reales de tu equipo: los ejemplos de clase se arman sobre tu negocio y cada persona practica con su propio trabajo.',
  },
  heroCta: 'Capacitar a mi equipo',
  sats: ['Claude Code', 'Cowork', 'App de escritorio'],
  trustLabel: 'Quiénes ya confiaron en mí',
  what: {
    label: 'Qué son',
    text: 'Son cursos en vivo para que tu equipo use Claude en su trabajo de todos los días. Enseño lo necesario para que, después del curso, cada persona arme sus propias automatizaciones.',
  },
  topics: {
    label: 'Temas',
    h2: 'De qué son las capacitaciones',
    aside: '6 temas · se arman sobre tu negocio',
    items: [
      { id: TOPIC_IDS[0], title: 'Claude Code desde cero', text: 'Cómo funciona Claude Code, para qué sirve cada herramienta y cómo se crea un proyecto. Es la base de todo lo demás.' },
      { id: TOPIC_IDS[1], title: 'Planillas, PDFs y facturas', text: 'Lo que hoy se hace a mano todas las semanas: planillas, PDFs, facturas, remitos y stock. Se automatiza sobre los archivos con los que el equipo ya trabaja.' },
      { id: TOPIC_IDS[2], title: 'Conectar tus herramientas', text: 'Claude integrado con otras plataformas, como Google Sheets y Gmail, para que lea y arme la información donde ya está.' },
      { id: TOPIC_IDS[3], title: 'Agentes y flujos', text: 'Cómo se crea un agente, cómo se arma un flujo de trabajo y cuándo conviene repartir una tarea entre varios agentes.' },
      { id: TOPIC_IDS[4], title: 'Pedidos y skills', text: 'Lo que cambia el resultado no es la herramienta: es la claridad del pedido. Y lo que pedís siempre igual, lo guardás en una skill.' },
      { id: TOPIC_IDS[5], title: 'Datos con criterio', text: 'La IA predice. Los conectores y la web le dan datos reales, y vos validás lo que devuelve y elegís qué le das.' },
    ],
  },
  demo: DEMO_ES,
  format: {
    label: 'Formato',
    h2: 'Cómo es una capacitación',
    items: [
      { title: 'En vivo, una vez por semana', text: 'Yo muestro en clase; ustedes practican afuera.' },
      { title: 'Una entrega entre clase y clase', text: 'Sobre el trabajo real de cada uno.' },
      { title: 'Soporte para dudas', text: 'Personalizado, mientras dura el curso.' },
      { title: 'Herramientas que quedan', text: 'Como agentes, para seguir usándolas después.' },
    ],
  },
  clients: {
    label: 'Clientes',
    h2: 'Quiénes ya confiaron en mí',
    aside: 'Tocá un logo para ir a su sitio',
    goTo: 'Ir al sitio de {name}',
    newTab: 'se abre en una pestaña nueva',
    items: [
      {
        slug: 'fruitlosophy', name: 'Fruitlosophy', url: URLS.fruitlosophy, logo: LOGOS.fruitlosophy,
        text: 'Fruitlosophy lleva fruta y snacks a las oficinas de otras empresas. Capacité a su equipo en Claude Code para automatizar planillas, PDFs, facturas, remitos y stock: cómo funciona Claude Code, cómo se crea un proyecto, cómo se integra con Google Sheets y cómo se arma un agente y un flujo de trabajo.',
      },
      {
        slug: 'rufus', name: 'Rufus', url: URLS.rufus, logo: LOGOS.rufus,
        text: 'Rufus es una agencia creativa. Capacité en Claude a personas de ventas y producto, finanzas y RR. HH., cada una con sus propias tareas y con ejemplos armados sobre el negocio de la agencia.',
      },
      {
        slug: 'icaro-unc', name: 'ICARO (UNC)', url: URLS.icaro, logo: LOGOS.icaro,
        text: 'Soy docente del curso «IA Aplicada y Automatización» de ICARO, de la UNC. Es un curso para gente que no programa: doy clases sobre conectores, búsqueda web con validación, privacidad, pedidos claros, archivos y dashboards, y skills.',
        nums: [{ value: 12, label: 'semanas' }, { value: 33, label: 'inscriptos' }],
      },
    ],
  },
  teacher: {
    label: 'Quién enseña',
    h2: 'Juan Pablo Rojo',
    text: {
      pre: 'Capacito empresas en Claude y soy docente en ',
      b: 'ICARO (UNC)',
      post: '. Uso estas mismas herramientas en mi propio trabajo: sitios, bots y automatizaciones con IA.',
    },
    cta: 'Ver mi experiencia',
    place: 'Córdoba, Argentina',
  },
  close: { label: 'Contacto', h2: 'Contame qué tareas se repiten en tu equipo', text: 'Armamos la capacitación sobre eso.', cta: 'Escribime' },
  subject: 'Quiero capacitar a mi equipo',
  serviceType: 'Capacitación en automatización e inteligencia artificial con Claude para empresas',
  serviceDescription:
    'Juan Pablo Rojo capacita equipos y empresas en automatización e inteligencia artificial con Claude (Claude Code, Cowork y la app de escritorio): proyectos, planillas, PDFs y facturas, conexión con Google Sheets y Gmail, agentes, flujos de trabajo y skills. Clases en vivo semanales, con una entrega entre clases y soporte para dudas. Capacitó a equipos de Fruitlosophy y Rufus, y es docente del curso «IA Aplicada y Automatización» de ICARO (UNC).',
  audience: 'Equipos de empresas',
  breadcrumbHome: 'Inicio',
};

const EN: CapCopy = {
  meta: {
    title: 'Claude and automation training | Juan Pablo Rojo',
    description:
      'I train teams and companies on Claude: Claude Code, spreadsheets, PDFs, invoices, agents and workflows. Trusted by Fruitlosophy and Rufus. I teach at ICARO (UNC).',
  },
  label: 'Training',
  h1: 'I train teams and companies in automation and artificial intelligence',
  lede: {
    pre: 'I run ',
    b: 'Claude',
    post: " training for companies. We work on your team's real tasks: class examples are built around your business, and each person practices on their own work.",
  },
  heroCta: 'Train my team',
  sats: ['Claude Code', 'Cowork', 'Desktop app'],
  trustLabel: 'Trusted by',
  what: {
    label: 'What it is',
    text: 'Live courses that help your team use Claude in its day-to-day work. I teach what each person needs to build their own automations after the course.',
  },
  topics: {
    label: 'Topics',
    h2: 'What the training covers',
    aside: '6 topics · built around your business',
    items: [
      { id: TOPIC_IDS[0], title: 'Claude Code from scratch', text: "How Claude Code works, what each tool is for and how to set up a project. It's the foundation for everything else." },
      { id: TOPIC_IDS[1], title: 'Spreadsheets, PDFs and invoices', text: 'The work still done by hand every week: spreadsheets, PDFs, invoices, delivery notes and stock. We automate it using the files the team already works with.' },
      { id: TOPIC_IDS[2], title: 'Connecting your tools', text: 'Claude connected to other platforms, such as Google Sheets and Gmail, so it can read and organize information where it already lives.' },
      { id: TOPIC_IDS[3], title: 'Agents and workflows', text: 'How to create an agent, how to build a workflow and when it makes sense to split a task across several agents.' },
      { id: TOPIC_IDS[4], title: 'Requests and skills', text: "The tool isn't what changes the result; a clear request is. And anything you ask for the same way every time, you save as a skill." },
      { id: TOPIC_IDS[5], title: 'Data with judgment', text: 'AI predicts. Connectors and the web give it real data, and you check what it returns and choose what you give it.' },
    ],
  },
  demo: {
    prompt: "set up my team's project",
    done: '✓ project created · CLAUDE.md',
    sheetHead: ['File', 'Type', 'Status'],
    sheetRows: [['Delivery notes', 'PDF'], ['Invoices', 'PDF'], ['Stock', 'Spreadsheet']],
    task: 'Task',
    agent: 'Agent',
    ready: 'Done',
    ask: "“put together this week's report…”",
    skill: '/weekly-report',
    predicts: 'AI predicts',
    real: 'Real data',
    validated: 'checked by you ✓',
    week: ['M', 'T', 'W', 'T', 'F'],
    klass: 'Class',
    delivery: 'Assignment',
    keep: 'agent',
  },
  format: {
    label: 'Format',
    h2: 'How a course works',
    items: [
      { title: 'Live, once a week', text: 'I show in class; you practice in between.' },
      { title: 'One assignment between classes', text: "On each person's real work." },
      { title: 'Support for questions', text: 'One-on-one, while the course runs.' },
      { title: 'Tools you keep', text: 'Such as agents, so you can keep using them after the course.' },
    ],
  },
  clients: {
    label: 'Clients',
    h2: 'Who has trusted me',
    aside: 'Tap a logo to visit their website',
    goTo: 'Visit the {name} website',
    newTab: 'opens in a new tab',
    items: [
      {
        slug: 'fruitlosophy', name: 'Fruitlosophy', url: URLS.fruitlosophy, logo: LOGOS.fruitlosophy,
        text: "Fruitlosophy delivers fruit and snacks to other companies' offices. I trained its team on Claude Code to automate spreadsheets, PDFs, invoices, delivery notes and stock: how Claude Code works, how to set up a project, how it connects to Google Sheets and how to build an agent and a workflow.",
      },
      {
        slug: 'rufus', name: 'Rufus', url: URLS.rufus, logo: LOGOS.rufus,
        text: "Rufus is a creative agency. I trained people from sales and product, finance and HR on Claude, each on their own tasks, with examples built on the agency's business.",
      },
      {
        slug: 'icaro-unc', name: 'ICARO (UNC)', url: URLS.icaro, logo: LOGOS.icaro,
        text: "I teach the “IA Aplicada y Automatización” (Applied AI and Automation) course at ICARO, at the National University of Córdoba (UNC). It is a course for people who don't code: I teach connectors, web search with verification, privacy, clear requests, files and dashboards, and skills.",
        nums: [{ value: 12, label: 'weeks' }, { value: 33, label: 'enrolled' }],
      },
    ],
  },
  teacher: {
    label: 'Who teaches',
    h2: 'Juan Pablo Rojo',
    text: {
      pre: 'I train companies on Claude and teach at ',
      b: 'ICARO (UNC)',
      post: '. I use these same tools in my own work: websites, bots and automations with AI.',
    },
    cta: 'See my experience',
    place: 'Córdoba, Argentina',
  },
  close: { label: 'Contact', h2: 'Tell me which tasks your team repeats every week', text: 'We build the course around them.', cta: 'Email me' },
  subject: "I'd like to train my team",
  serviceType: 'Automation and artificial intelligence training with Claude for companies',
  serviceDescription:
    'Juan Pablo Rojo trains teams and companies in automation and artificial intelligence with Claude (Claude Code, Cowork and the desktop app): projects, spreadsheets, PDFs and invoices, Google Sheets and Gmail connections, agents, workflows and skills. Weekly live classes, with an assignment between classes and support for questions. He has trained teams at Fruitlosophy and Rufus, and teaches the “IA Aplicada y Automatización” course at ICARO (UNC).',
  audience: 'Company teams',
  breadcrumbHome: 'Home',
};

export const CAP_V2: Record<Locale, CapCopy> = { es: ES, en: EN };
