/* Copy de la home del sitio v2 (U3, 2026-11-28), ES y EN, textual (sólo «96,7 %» lleva espacio duro, para que el % no quede solo en un renglón) de
   clients/jpr-portfolio/contenido/2026-11-28-v2/home.md (commit 1e1b44a4, con las correcciones de copywriting-critic)
   y la meta de `/` de pestanas-y-meta.md §3. Cada hecho tiene su fila en fuentes.md: no se agregan hechos acá.
   Los rótulos de los accesos a las pestañas salen del menú (messages/*.json, nav.*), no de este archivo. */

import type { Locale } from '../../lib/person';

export type HomeClient = {
  slug: string;
  name: string;
  url: string;
  /** cómo se muestra el link (dominio, sin protocolo) */
  domain: string;
  line: string;
  /** logo oficial monocromo claro en public/logos/clientes; sin logo, el nombre en Bebas (como TrustMark) */
  logo?: { src: string; width: number; height: number; /** factor de altura óptica (1 = altura base) */ k: number };
};

export type HomeTab = { key: 'training' | 'projects' | 'video' | 'experience' | 'resources'; text: string };

export type HomeCopy = {
  meta: { title: string; description: string };
  hero: { eyebrow: string; h1: string; lede: string; cta: string; ctaSubject: string };
  answer: { label: string; text: string };
  story: {
    label: string;
    h2: string;
    /** rótulos de los cinco párrafos (los nombres de cada slot en home.md) */
    parts: { tag: string; text: string }[];
    pullquote: string;
    photoAlt: string;
    photoCaption: string;
  };
  work: { label: string; h2: string; items: { title: string; text: string }[] };
  clients: { label: string; h2: string; items: HomeClient[] };
  tabs: { label: string; items: HomeTab[] };
  contact: { label: string; h2: string; text: string; cta: string; cv: string };
};

/* Logos: LEEX y KIBBO copiados de clients/leex/brand/leex-logo-blanco.svg y clients/kibbo/brand-assets/
   kibbo-wordmark-blanco.svg (oficiales, blancos, caja ajustada); Fruitlosophy, Rufus e ICARO, los de /capacitaciones.
   k iguala el peso óptico entre marcas (medido a ojo en 1440 y 390, U3). */
const LOGOS = {
  leex: { src: '/logos/clientes/leex.svg', width: 2302, height: 859, k: 1.05 },
  kibbo: { src: '/logos/clientes/kibbo.svg', width: 2848, height: 844, k: 0.98 },
  fruitlosophy: { src: '/logos/clientes/fruitlosophy-logo-blanco.png', width: 1200, height: 180, k: 0.74 },
  rufus: { src: '/logos/clientes/rufus.svg', width: 119, height: 22, k: 0.68 },
  // D-09: en la celda angosta de la home, sólo ICARO (recorte de icaro-unc.webp con Pillow); UNC y FCEFyN siguen en /capacitaciones
  icaro: { src: '/logos/clientes/icaro.webp', width: 316, height: 79, k: 0.82 },
} as const;

const es: HomeCopy = {
  meta: {
    title: 'Juan Pablo Rojo · IA aplicada y capacitaciones en Claude',
    description:
      'Capacito equipos en Claude y construyo sitios, bots y automatizaciones con IA para empresas. Estudié Ingeniería Biomédica en la UNC. Córdoba, Argentina.',
  },
  hero: {
    eyebrow: 'Juan Pablo Rojo · Córdoba, Argentina',
    h1: 'Construyo sistemas con IA y enseño a usarla.',
    lede:
      'Doy capacitaciones en Claude a equipos de empresas y construyo sitios web, bots y automatizaciones con IA. Empecé en Ingeniería Biomédica, en la UNC, y terminé en la IA aplicada.',
    cta: 'Escribime',
    ctaSubject: 'Consulta para mi empresa',
  },
  answer: {
    label: '¿Quién es Juan Pablo Rojo?',
    text:
      'Juan Pablo Rojo capacita equipos y empresas, sobre todo pymes, en automatización e inteligencia artificial con Claude (Claude Code, Cowork y la app de escritorio), y construye sitios web, bots y automatizaciones con IA. Estudió Ingeniería Biomédica en la Universidad Nacional de Córdoba (tesis entregada, defensa pendiente), donde desarrolló TraumaVision AI, un detector de fracturas en radiografías de muñeca pediátrica. Vive en Córdoba, Argentina. Trabaja en LEEX (equipamiento médico) y KIBBO (mantenimiento de equipos hospitalarios), capacitó a los equipos de Fruitlosophy y Rufus y es docente del curso «IA Aplicada y Automatización» de ICARO (UNC).',
  },
  story: {
    label: 'Trayectoria',
    h2: 'Del equipamiento médico a la IA aplicada',
    parts: [
      {
        tag: 'Los equipos',
        text:
          'Estudié Ingeniería Biomédica en la Universidad Nacional de Córdoba (2020–2026; tesis entregada, defensa pendiente). Fui ayudante de cátedra de Fisiología Humana y en 2024 hice la pasantía en el Sanatorio Allende: mantenimiento correctivo y preventivo de equipamiento médico en terapia intensiva de adultos y pediátrica, quirófano e internación, bajo los estándares de la Joint Commission (JCI). Cada intervención se documentaba, se verificaba y quedaba trazada en el inventario.',
      },
      {
        tag: 'California',
        text:
          'Además trabajé dos temporadas en Big Bear Lake, California (2023/24 y 2024/25), en alquiler y mantenimiento de equipos, en un entorno solo en inglés.',
      },
      {
        tag: 'El giro',
        text:
          'En el camino descubrí que lo que me gustaba era la IA. En 2025, con el equipo Algarroba LID, obtuvimos el primer puesto de Rocking the Industry, un hackathon industrial de RTS Group, con una propuesta de agentes con supervisión humana que automatizan el control de sensores en una central nuclear.',
      },
      {
        tag: 'La tesis',
        text:
          'Mi tesis es TraumaVision AI, un detector de fracturas en radiografías de muñeca pediátrica. Entrené y evalué el detector con más de 20.000 radiografías y desarrollé la API y la aplicación web, donde el médico revisa cada zona marcada y descarga un informe PDF. En el test interno, de 3.038 imágenes, dio una sensibilidad de 96,7 % y un AUC-ROC de 0,987. Es un prototipo académico: tesis entregada, defensa pendiente, sin registro ante la ANMAT. Con TraumaVision AI quedé semifinalista en Emprende U 2026 y finalista en AI Founders Lab, organizado por Endeavor y Amazon Web Services.',
      },
      {
        tag: 'Hoy',
        text:
          'Desde agosto de 2026 trabajo a tiempo completo en Córdoba, en LEEX, empresa de equipamiento médico, y en KIBBO, plataforma de mantenimiento de equipos hospitalarios. Con Eleven Estudio Digital, mi agencia web y de IA, hago sitios y agentes para pymes. Y capacito equipos en Claude: Fruitlosophy, Rufus y el curso «IA Aplicada y Automatización» de ICARO (UNC).',
      },
    ],
    pullquote: 'Lo que aprendí con los equipos médicos lo aplico a la IA: el sistema propone y una persona revisa.',
    // alt y epígrafe: los mismos hechos del About publicado (about.photo_alt) y de story.p3
    photoAlt: 'Juan Pablo Rojo exponiendo en el escenario del hackatón Rocking the Industry, con micrófono de vincha',
    photoCaption: 'Rocking the Industry, 2025',
  },
  work: {
    label: 'Qué hago',
    h2: 'Cuatro trabajos, una persona revisa cada uno',
    items: [
      {
        title: 'Capacitaciones en Claude',
        text:
          'Enseño Claude Code, Cowork y la app de escritorio a equipos de empresas, sobre sus propias tareas (planillas, PDFs, facturas), con conectores, agentes y skills. Clases en vivo, una por semana.',
      },
      {
        title: 'Sitios para buscadores y asistentes de IA',
        text:
          'Hice leexmedical.com y kibbo.io, con datos estructurados JSON-LD y contenido SEO/GEO. En LEEX reemplacé el sitio anterior con un catálogo por equipo y redirecciones 301; kibbo.io está en español e inglés.',
      },
      {
        title: 'Bots y agentes de IA',
        text:
          'El bot de consultas de LEEX atiende por WhatsApp y desde la consulta de leexmedical.com. No da precios ni datos técnicos o clínicos: deriva a Ventas o Postventa y se retira de la charla cuando contesta una persona de LEEX.',
      },
      {
        title: 'Automatizaciones con IA',
        text:
          'En LEEX desarrollo el Sistema de Licitaciones: barre los portales de compras públicas, clasifica cada licitación y arma un borrador de veredicto requisito por requisito, con evidencia citada, que firma una persona de Ventas. También automatizo documentos comerciales, como fichas técnicas y folletos.',
      },
    ],
  },
  clients: {
    label: 'Empresas',
    h2: 'Empresas que confían en mí',
    items: [
      {
        slug: 'leex', name: 'LEEX', url: 'https://leexmedical.com', domain: 'leexmedical.com', logo: LOGOS.leex,
        line: 'Empresa de equipamiento médico. Desarrollo su Sistema de Licitaciones, hice su sitio leexmedical.com y su bot de consultas por WhatsApp.',
      },
      {
        slug: 'kibbo', name: 'KIBBO', url: 'https://kibbo.io', domain: 'kibbo.io', logo: LOGOS.kibbo,
        line: 'Plataforma de mantenimiento de equipos hospitalarios. Hice kibbo.io en español e inglés para buscadores y asistentes de IA, y produzco su contenido, incluido un reel de producto.',
      },
      {
        slug: 'fruitlosophy', name: 'Fruitlosophy', url: 'https://fruitlosophy.com', domain: 'fruitlosophy.com', logo: LOGOS.fruitlosophy,
        line: 'Lleva fruta y snacks a las oficinas de otras empresas. Capacité a su equipo en Claude Code para automatizar planillas, PDFs, facturas, remitos y stock.',
      },
      {
        slug: 'rufus', name: 'Rufus', url: 'https://rufusocial.com', domain: 'rufusocial.com', logo: LOGOS.rufus,
        line: 'Agencia creativa. Capacité en Claude a personas de ventas y producto, finanzas y RR. HH., cada una con sus propias tareas.',
      },
      {
        slug: 'icaro-unc', name: 'ICARO (UNC)', url: 'https://icaro.org.ar/producto/ia-aplicada-automatizacion/', domain: 'icaro.org.ar', logo: LOGOS.icaro,
        line: 'Soy docente del curso «IA Aplicada y Automatización», para gente que no programa.',
      },
    ],
  },
  tabs: {
    label: 'Más',
    items: [
      { key: 'training', text: 'Qué enseño, cómo son las clases y quiénes ya confiaron.' },
      { key: 'projects', text: 'TraumaVision AI, el Sistema de Licitaciones LEEX, los sitios de LEEX y KIBBO, el bot de consultas y Eleven: qué hice y con qué.' },
      { key: 'video', text: 'Reels de producto y motion, editados y animados por agentes de Claude Code en Remotion.' },
      { key: 'experience', text: 'Dónde trabajé, qué hice en cada lugar, formación y reconocimientos.' },
      { key: 'resources', text: 'Las guías que mando por Instagram (@jrojo.ia): Claude Code, MCP, agentes y prompts para copiar.' },
    ],
  },
  contact: {
    label: 'Contacto',
    h2: 'Contame qué se repite en tu empresa.',
    text: 'Una tarea que tu equipo hace a mano todas las semanas es un buen punto de partida.',
    cta: 'Escribime',
    cv: 'Descargar CV',
  },
};

const en: HomeCopy = {
  meta: {
    title: 'Juan Pablo Rojo · Applied AI and Claude training',
    description:
      'I train teams on Claude and build websites, bots and automations with AI for companies. Studied Biomedical Engineering at UNC. Córdoba, Argentina.',
  },
  hero: {
    eyebrow: 'Juan Pablo Rojo · Córdoba, Argentina',
    h1: 'I build systems with AI and teach teams to use it.',
    lede:
      'I run Claude training for company teams and build websites, bots and automations with AI. I started in Biomedical Engineering at UNC and moved into applied AI.',
    cta: 'Email me',
    ctaSubject: 'Inquiry for my company',
  },
  answer: {
    label: 'Who is Juan Pablo Rojo?',
    text:
      'Juan Pablo Rojo trains teams and companies, mostly small and mid-sized businesses, in automation and artificial intelligence with Claude (Claude Code, Cowork and the desktop app), and builds websites, bots and automations with AI. He studied Biomedical Engineering at the Universidad Nacional de Córdoba (thesis submitted, defense pending), where he built TraumaVision AI, a fracture detector for pediatric wrist X-rays. He lives in Córdoba, Argentina. He works at LEEX (medical equipment) and KIBBO (hospital equipment maintenance), has trained teams at Fruitlosophy and Rufus, and teaches the “IA Aplicada y Automatización” course at ICARO (UNC).',
  },
  story: {
    label: 'Background',
    h2: 'From medical equipment to applied AI',
    parts: [
      {
        tag: 'The equipment',
        text:
          'I studied Biomedical Engineering at the Universidad Nacional de Córdoba (2020–2026; thesis submitted, defense pending). I was a teaching assistant in Human Physiology, and in 2024 I did my internship at Sanatorio Allende: corrective and preventive maintenance of medical equipment in adult and pediatric intensive care, operating rooms and inpatient wards, under Joint Commission (JCI) standards. Every intervention was documented, verified and traced in the inventory.',
      },
      {
        tag: 'California',
        text:
          'I also worked two seasons in Big Bear Lake, California (2023/24 and 2024/25), in equipment rentals and maintenance, in an English-only workplace.',
      },
      {
        tag: 'The turn',
        text:
          'Along the way I realized that what I really liked was AI. In 2025, with team Algarroba LID, we won first place at Rocking the Industry, an industrial hackathon run by RTS Group, with a proposal for human-in-the-loop agents that automate sensor monitoring in a nuclear power plant.',
      },
      {
        tag: 'The thesis',
        text:
          'My thesis is TraumaVision AI, a fracture detector for pediatric wrist X-rays. I trained and evaluated the detector on more than 20,000 X-rays and built the API and the web app, where the physician reviews each flagged area and downloads a PDF report. On the internal test set, 3,038 images, it reached 96.7% sensitivity and 0.987 AUC-ROC. It is an academic prototype: thesis submitted, defense pending, not registered with ANMAT. With TraumaVision AI I was a semifinalist at Emprende U 2026 and a finalist at AI Founders Lab, organized by Endeavor and Amazon Web Services.',
      },
      {
        tag: 'Today',
        text:
          'Since August 2026 I have worked full-time in Córdoba, at LEEX, a medical equipment company, and at KIBBO, a maintenance platform for hospital equipment. With Eleven Estudio Digital, my web and AI agency, I build websites and agents for small and mid-sized businesses. And I train teams on Claude: Fruitlosophy, Rufus and the “IA Aplicada y Automatización” course at ICARO (UNC).',
      },
    ],
    pullquote: 'What I learned with medical equipment I apply to AI: the system proposes, a person reviews.',
    photoAlt: 'Juan Pablo Rojo presenting on stage at the Rocking the Industry hackathon, wearing a headset microphone',
    photoCaption: 'Rocking the Industry, 2025',
  },
  work: {
    label: 'What I do',
    h2: 'Four kinds of work, each one reviewed by a person',
    items: [
      {
        title: 'Claude training',
        text:
          'I teach Claude Code, Cowork and the desktop app to company teams, on their own tasks (spreadsheets, PDFs, invoices), using connectors, agents and skills. Live classes, once a week.',
      },
      {
        title: 'Websites for search engines and AI assistants',
        text:
          'I built leexmedical.com and kibbo.io, with JSON-LD structured data and SEO/GEO content. At LEEX I replaced the old site with a per-device catalog and 301 redirects; kibbo.io runs in Spanish and English.',
      },
      {
        title: 'AI bots and agents',
        text:
          'The LEEX inquiry bot answers on WhatsApp and through the leexmedical.com inquiry form. It gives no prices and no technical or clinical data: it routes to Sales or After-sales and steps out of the chat when a LEEX team member replies.',
      },
      {
        title: 'AI automations',
        text:
          'At LEEX I am building the Tender System: it scans public procurement portals, classifies each tender and drafts a verdict requirement by requirement, with cited evidence, which a person in Sales signs. I also automate sales documents, such as product sheets and brochures.',
      },
    ],
  },
  clients: {
    label: 'Companies',
    h2: 'Companies that trust my work',
    items: [
      {
        slug: 'leex', name: 'LEEX', url: 'https://leexmedical.com', domain: 'leexmedical.com', logo: LOGOS.leex,
        line: 'Medical equipment company. I am building its Tender System, and I built its leexmedical.com website and its WhatsApp inquiry bot.',
      },
      {
        slug: 'kibbo', name: 'KIBBO', url: 'https://kibbo.io', domain: 'kibbo.io', logo: LOGOS.kibbo,
        line: 'Maintenance platform for hospital equipment. I built kibbo.io in Spanish and English for search engines and AI assistants, and I produce its content, including a product reel.',
      },
      {
        slug: 'fruitlosophy', name: 'Fruitlosophy', url: 'https://fruitlosophy.com', domain: 'fruitlosophy.com', logo: LOGOS.fruitlosophy,
        line: "Delivers fruit and snacks to other companies' offices. I trained its team on Claude Code to automate spreadsheets, PDFs, invoices, delivery notes and stock.",
      },
      {
        slug: 'rufus', name: 'Rufus', url: 'https://rufusocial.com', domain: 'rufusocial.com', logo: LOGOS.rufus,
        line: 'Creative agency. I trained people from sales and product, finance and HR on Claude, each on their own tasks.',
      },
      {
        slug: 'icaro-unc', name: 'ICARO (UNC)', url: 'https://icaro.org.ar/producto/ia-aplicada-automatizacion/', domain: 'icaro.org.ar', logo: LOGOS.icaro,
        line: 'I teach the “IA Aplicada y Automatización” (Applied AI and Automation) course, for people who don\'t code.',
      },
    ],
  },
  tabs: {
    label: 'More',
    items: [
      { key: 'training', text: 'What I teach, how the classes work and who has already trusted me.' },
      { key: 'projects', text: 'TraumaVision AI, the LEEX Tender System, the LEEX and KIBBO websites, the inquiry bot and Eleven: what I built and with what.' },
      { key: 'video', text: 'Product reels and motion pieces, edited and animated by Claude Code agents in Remotion.' },
      { key: 'experience', text: "Where I've worked, what I did at each place, education and recognition." },
      { key: 'resources', text: 'The guides I send on Instagram (@jrojo.ia): Claude Code, MCP, agents and prompts to copy.' },
    ],
  },
  contact: {
    label: 'Contact',
    h2: 'Tell me what your team does over and over.',
    text: 'A task your team does by hand every week is a good place to start.',
    cta: 'Email me',
    cv: 'Download CV',
  },
};

export const HOME: Record<Locale, HomeCopy> = { es, en };
