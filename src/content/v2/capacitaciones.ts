/* /[locale]/capacitaciones (sitio v2, 2026-11-28). Copy textual de
   clients/jpr-portfolio/contenido/2026-11-28-v2/capacitaciones.md (commit 1e1b44a4) y su meta de pestanas-y-meta.md §3.
   Juan 2026-11-28: «la pestaña de capacitaciones también la vas a hacer desde cero». Sin programas ni catálogo, sin la
   carrera: solo lo que dice el copy aprobado. Los logos son los mismos archivos oficiales de public/logos/clientes/
   (fuente de cada uno en content/capacitaciones.ts). */

import type { Locale } from '../../lib/person';

export type CapClient = {
  slug: string;
  name: string;
  url: string;
  /** dominio visible en el link */
  domain: string;
  text: string;
  logo: { src: string; width: number; height: number; /** altura óptica relativa (1 = Rufus) */ k: number };
};

export type CapCopy = {
  meta: { title: string; description: string };
  label: string;
  /** H1 aprobado (2026-11-23), en dos tramos: el segundo va en rojo, como el titular de la home */
  h1: [string, string];
  lede: string;
  cta: string;
  what: { h2: string; text: string };
  topicsH2: string;
  topics: { title: string; text: string }[];
  formatH2: string;
  /** cada punto: la parte en negrita y el resto */
  format: { strong: string; rest: string }[];
  clientsH2: string;
  clientsLinkSr: string;
  clients: CapClient[];
  teacher: { h2: string; text: string };
  close: { h2: string; text: string };
  /** JSON-LD (tercera persona, no visible) */
  serviceType: string;
  serviceDescription: string;
  audience: string;
  breadcrumbHome: string;
};

const LOGOS = {
  fruitlosophy: { src: '/logos/clientes/fruitlosophy-logo-blanco.png', width: 1200, height: 180, k: 1.12 },
  rufus: { src: '/logos/clientes/rufus.svg', width: 119, height: 22, k: 1 },
  icaro: { src: '/logos/clientes/icaro-unc.webp', width: 1002, height: 96, k: 0.74 },
} as const;

export const CAP_SUBJECT = 'Quiero capacitar a mi equipo';

const ES: CapCopy = {
  meta: {
    title: 'Capacitaciones en Claude y automatización | Juan Pablo Rojo',
    description:
      'Capacito equipos y empresas en Claude: Claude Code, planillas, PDFs, facturas, agentes y flujos. Fruitlosophy y Rufus ya confiaron. Docente en ICARO.',
  },
  label: 'Capacitaciones',
  h1: ['Capacito equipos y empresas en', 'automatización e inteligencia artificial'],
  lede:
    'Doy capacitaciones en Claude (Claude Code, Cowork y la app de escritorio) a empresas, sobre todo pymes. Trabajamos sobre las tareas reales de tu equipo: los ejemplos de clase se arman sobre tu negocio y cada persona practica con su propio trabajo.',
  cta: 'Escribime',
  what: {
    h2: 'Qué son',
    text:
      'Son cursos en vivo para que tu equipo use Claude en su trabajo de todos los días. Enseño lo necesario para que, después del curso, cada persona arme sus propias automatizaciones. Yo muestro en clase; ustedes practican y deciden.',
  },
  topicsH2: 'De qué son las capacitaciones',
  topics: [
    { title: 'Claude Code desde cero', text: 'Cómo funciona Claude Code, para qué sirve cada herramienta y cómo se crea un proyecto. Es la base de todo lo demás.' },
    { title: 'Planillas, PDFs y facturas', text: 'Lo que hoy se hace a mano todas las semanas: planillas, PDFs, facturas, remitos y stock. Se automatiza sobre los archivos con los que el equipo ya trabaja.' },
    { title: 'Conectar tus herramientas', text: 'Claude integrado con otras plataformas, como Google Sheets y Gmail, para que lea y arme la información donde ya está.' },
    { title: 'Agentes y flujos', text: 'Cómo se crea un agente, cómo se arma un flujo de trabajo y cuándo conviene repartir una tarea entre varios agentes.' },
    { title: 'Pedidos y skills', text: 'Lo que cambia el resultado no es la herramienta: es la claridad del pedido. Y lo que pedís siempre igual, lo guardás en una skill.' },
    { title: 'Datos con criterio', text: 'La IA predice. Los conectores y la web le dan datos reales, y vos validás lo que devuelve y elegís qué le das.' },
  ],
  formatH2: 'Cómo es una capacitación',
  format: [
    { strong: 'En vivo, una vez por semana.', rest: ' Yo muestro en clase; ustedes practican afuera.' },
    { strong: 'Una entrega entre clase y clase', rest: ', sobre el trabajo real de cada uno.' },
    { strong: 'Soporte para dudas', rest: ', personalizado, mientras dura el curso.' },
    { strong: 'Herramientas que quedan', rest: ', como agentes, para seguir usándolas después.' },
  ],
  clientsH2: 'Quiénes ya confiaron en mí',
  clientsLinkSr: 'se abre en una pestaña nueva',
  clients: [
    {
      slug: 'fruitlosophy', name: 'Fruitlosophy', url: 'https://fruitlosophy.com', domain: 'fruitlosophy.com', logo: LOGOS.fruitlosophy,
      text: 'Fruitlosophy lleva fruta y snacks a las oficinas de otras empresas. Capacité a su equipo en Claude Code para automatizar planillas, PDFs, facturas, remitos y stock: cómo funciona Claude Code, cómo se crea un proyecto, cómo se integra con Google Sheets y cómo se arma un agente y un flujo de trabajo.',
    },
    {
      slug: 'rufus', name: 'Rufus', url: 'https://rufusocial.com', domain: 'rufusocial.com', logo: LOGOS.rufus,
      text: 'Rufus es una agencia creativa. Capacité en Claude a personas de ventas y producto, finanzas y RR. HH., cada una con sus propias tareas y con ejemplos armados sobre el negocio de la agencia.',
    },
    {
      slug: 'icaro-unc', name: 'ICARO (UNC)', url: 'https://icaro.org.ar/producto/ia-aplicada-automatizacion/', domain: 'icaro.org.ar', logo: LOGOS.icaro,
      text: 'Soy docente del curso «IA Aplicada y Automatización» de ICARO, de la UNC. Es un curso para gente que no programa: doy clases sobre conectores, búsqueda web con validación, privacidad, pedidos claros, archivos y dashboards, y skills.',
    },
  ],
  teacher: {
    h2: 'Quién enseña',
    text: 'Soy Juan Pablo Rojo. Capacito empresas en Claude y soy docente en ICARO (UNC). Uso estas mismas herramientas en mi propio trabajo: sitios, bots y automatizaciones con IA.',
  },
  close: { h2: 'Contame qué tareas se repiten en tu equipo.', text: 'Armamos la capacitación sobre eso.' },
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
      'I train teams and companies on Claude: Claude Code, spreadsheets, PDFs, invoices, agents, workflows. Fruitlosophy and Rufus trusted me. I teach at ICARO.',
  },
  label: 'Training',
  h1: ['I train teams and companies in', 'automation and artificial intelligence'],
  lede:
    "I teach Claude (Claude Code, Cowork and the desktop app) to companies, mostly small and mid-sized businesses. We work on your team's real tasks: class examples are built on your business, and each person practices on their own work.",
  cta: 'Email me',
  what: {
    h2: 'What they are',
    text:
      'They are live courses so your team can use Claude in its day-to-day work. I teach what each person needs to build their own automations after the course. I show in class; you practice and decide.',
  },
  topicsH2: 'What the training covers',
  topics: [
    { title: 'Claude Code from scratch', text: 'How Claude Code works, what each tool is for and how to set up a project. It is the base for everything else.' },
    { title: 'Spreadsheets, PDFs and invoices', text: 'What gets done by hand every week today: spreadsheets, PDFs, invoices, delivery notes and stock. It is automated on the files the team already works with.' },
    { title: 'Connecting your tools', text: 'Claude connected to other platforms, such as Google Sheets and Gmail, so it reads and builds information where it already lives.' },
    { title: 'Agents and workflows', text: 'How to create an agent, how to build a workflow and when it makes sense to split a task across several agents.' },
    { title: 'Requests and skills', text: 'What changes the result is not the tool: it is how clear the request is. And what you always ask for the same way, you save as a skill.' },
    { title: 'Data with judgment', text: 'AI predicts. Connectors and the web give it real data, and you check what it returns and choose what you give it.' },
  ],
  formatH2: 'How a course works',
  format: [
    { strong: 'Live, once a week.', rest: ' I show in class; you practice in between.' },
    { strong: 'One assignment between classes', rest: ", on each person's real work." },
    { strong: 'Support for questions', rest: ', one-on-one, while the course runs.' },
    { strong: 'Tools you keep', rest: ', such as agents, to go on using afterwards.' },
  ],
  clientsH2: 'Who has already trusted me',
  clientsLinkSr: 'opens in a new tab',
  clients: [
    {
      slug: 'fruitlosophy', name: 'Fruitlosophy', url: 'https://fruitlosophy.com', domain: 'fruitlosophy.com', logo: LOGOS.fruitlosophy,
      text: "Fruitlosophy delivers fruit and snacks to other companies' offices. I trained its team on Claude Code to automate spreadsheets, PDFs, invoices, delivery notes and stock: how Claude Code works, how to set up a project, how it connects to Google Sheets and how to build an agent and a workflow.",
    },
    {
      slug: 'rufus', name: 'Rufus', url: 'https://rufusocial.com', domain: 'rufusocial.com', logo: LOGOS.rufus,
      text: "Rufus is a creative agency. I trained people from sales and product, finance and HR on Claude, each on their own tasks, with examples built on the agency's business.",
    },
    {
      slug: 'icaro-unc', name: 'ICARO (UNC)', url: 'https://icaro.org.ar/producto/ia-aplicada-automatizacion/', domain: 'icaro.org.ar', logo: LOGOS.icaro,
      text: "I teach the “IA Aplicada y Automatización” (Applied AI and Automation) course at ICARO, part of UNC. It is a course for people who don't code: I teach connectors, web search with verification, privacy, clear requests, files and dashboards, and skills.",
    },
  ],
  teacher: {
    h2: 'Who teaches',
    text: "I'm Juan Pablo Rojo. I train companies on Claude and teach at ICARO (UNC). I use these same tools in my own work: websites, bots and automations with AI.",
  },
  close: { h2: 'Tell me which tasks your team repeats every week.', text: 'We build the course around them.' },
  serviceType: 'Automation and artificial intelligence training with Claude for companies',
  serviceDescription:
    'Juan Pablo Rojo trains teams and companies in automation and artificial intelligence with Claude (Claude Code, Cowork and the desktop app): projects, spreadsheets, PDFs and invoices, Google Sheets and Gmail connections, agents, workflows and skills. Weekly live classes, with an assignment between classes and support for questions. He has trained teams at Fruitlosophy and Rufus, and teaches the “IA Aplicada y Automatización” course at ICARO (UNC).',
  audience: 'Company teams',
  breadcrumbHome: 'Home',
};

export const CAP_V2: Record<Locale, CapCopy> = { es: ES, en: EN };
