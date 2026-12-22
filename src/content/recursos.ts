/* Recursos (/es/recursos, solo ES): las guías que el bot de @jrojo.ia manda por DM cuando alguien comenta una palabra
   en un reel o carrusel. Juan 2026-11-24: «y si los recursos los ponemos en mi portafolio? asi me trae visitas, me da
   prestigio y tambien me da posicionamiento ... y que el bot pase esos links».
   Fuente única del texto: los .md del bot (Redes sociales Juampi/bot/recursos/), copiados textuales a
   src/content/recursos/ con `node scripts/sync-recursos.mjs <carpeta>`. No se reescribe nada acá.
   Solo las palabras aprobadas en el bot (data/keywords.json, estado «aprobada»). El orden es el de la lista: lo más
   nuevo arriba. `fecha` = día en que la página se publicó en este sitio. */

export type Recurso = {
  slug: string;
  /** la palabra que se comenta en Instagram */
  palabra: string;
  /** una línea (lista y meta description): la descripción aprobada de la palabra en el bot */
  resumen: string;
  fecha: string;
  /** si la guía no sale del bot (no hay palabra para comentar): de dónde viene, en lugar de «Palabra X» */
  origen?: string;
};

export const RECURSOS_PATH = '/recursos';

export const RECURSOS: readonly Recurso[] = [
  { slug: 'make', resumen: '6 automatizaciones con Make gratis y las apps de Google (facturas del mail, pedidos por urgencia, vencimientos, presupuestos en PDF, resumen semanal y CVs separados con IA), cada una a mano o pidiéndosela a Claude con el conector de Make, con el pedido para copiar y la presentación completa.', palabra: 'MAKE', fecha: '2026-12-22', origen: 'De mis clases de Make' },
  { slug: 'instagram', resumen: '13 skills gratis de Claude para tu Instagram (de Jake Schincariol, licencia MIT): el link al repo, las 3 formas de instalarlas, qué hace cada una, por cuál arrancar, el voice.md y la letra chica. No publican nada: escriben y subís vos.', palabra: 'INSTAGRAM', fecha: '2026-12-11' },
  { slug: 'github',resumen: '7 programas gratis de GitHub que reemplazan apps que pagás por mes: Postiz (Buffer), Stirling PDF (Acrobat), Documenso (DocuSign), Formbricks (Typeform), Twenty (HubSpot), n8n (Zapier) y Chatwoot. El link de cada uno, la letra chica, cuánto sale el servidor y el pedido para instalarlos con Claude.', palabra: 'GITHUB', fecha: '2026-12-11' },
  { slug: 'tv', resumen: 'CleanYourTV: con un prompt en Claude Code le sacás a tu tele Android TV o Google TV la publicidad, las apps basura y el rastreo, y te queda una pantalla limpia estilo Apple TV. Cómo se hace, para qué teles sirve y cómo volver atrás.', palabra: 'TV', fecha: '2026-12-06' },
  { slug: 'tokens', resumen: 'Graphify, gratis y de código abierto: convierte tu proyecto en un grafo para que Claude Code lo entienda sin leer archivo por archivo y gaste muchos menos tokens. El link, cómo instalarlo y cómo usarlo.', palabra: 'TOKENS', fecha: '2026-12-05' },
  { slug: 'skill', resumen: 'La skill para hacer videos animados con Claude: faceless-explainer de HyperFrames, gratis y de código abierto. De un tema o un guion a escenas, voz y edición en un solo video; cómo instalarla y qué parte es paga.', palabra: 'SKILL', fecha: '2026-12-04' },
  { slug: 'configurar-claude', resumen: 'Cinco pasos para que Claude te conozca, con los prompts exactos: la entrevista que se vuelve tus instrucciones, conectar tus apps, tu segundo cerebro en una carpeta y qué tareas automatizar con skills y tareas programadas.', palabra: 'CLAUDE', fecha: '2026-12-04' },
  { slug: 'mini-agente', resumen: 'Coucou, el mini agente gratis que vive en tu pantalla: te avisa cuando Claude termina, aprobás sus pedidos, le arrastrás una ventana o un archivo para preguntarle, y cómo instalarlo y dejarlo a tu gusto.', palabra: 'AGENTE', fecha: '2026-12-04' },
  { slug: 'google', resumen: 'Las 5 herramientas de Google que casi nadie usa (AI Studio, Stitch, Pomelli, Antigravity y Flow): el link oficial de cada una, para qué sirve y qué parte es gratis.', palabra: 'IA', fecha: '2026-12-04' },
  { slug: 'diario', resumen: 'Tu diario de una página cada mañana: la tarea programada de Claude y el prompt para que lea tus fuentes y te arme una tapa en PDF, y un proyecto ya armado si preferís instalarlo.', palabra: 'DIARIO', fecha: '2026-12-04' },
  { slug: 'diseno', resumen: 'Las 3 cosas para que Claude diseñe webs que no parezcan hechas por una IA: las skills de Emil Kowalski e Impeccable, la skill Taste, y Figma MCP con Playwright.', palabra: 'DISEÑO', fecha: '2026-12-03' },
  { slug: 'clips', resumen: 'Tu máquina de clips virales con Claude Code: baja el directo con su chat (TwitchDownloader), busca los picos de mensajes y corta clips verticales con subtítulos. El pedido completo para pegarle.', palabra: 'CLIPS', fecha: '2026-12-03' },
  { slug: 'agente-videos', resumen: 'El agente que te arma y publica un video por día: la skill de Remotion, el conector de Blotato y el prompt para que Claude Code proponga, arme y programe tus videos cuando vos decís «dale».', palabra: 'CLAUDE / IA', fecha: '2026-12-02' },
  { slug: 'repos', resumen: '5 repos gratis para dejar de pagar suscripciones: PPT Master, Paperclip, build-your-own-x, ECC y VoiceStudio, con el link y el pedido para instalar cada uno.', palabra: 'REPOS', fecha: '2026-12-02' },
  { slug: 'plugins', resumen: '4 plugins para programar con Claude Code: Supabase y Vercel oficiales, Oh My Claude Code y Chrome DevTools MCP, con el comando para instalar cada uno.', palabra: 'PLUGINS', fecha: '2026-12-02' },
  { slug: 'anuncios', resumen: 'Claude maneja tus anuncios de Meta desde WhatsApp: OpenClaw, el servidor MCP oficial de anuncios de Meta, el QR y los primeros pedidos, empezando solo con permiso de lectura.', palabra: 'ANUNCIOS', fecha: '2026-12-02' },
  { slug: 'higgs', resumen: 'Open Higgsfield Skills: 37 skills gratis que convierten a Claude en un equipo de filmación con ComfyUI, FLUX y LTX. Cómo instalarlo y qué placa de video pide.', palabra: 'HIGGS', fecha: '2026-12-02' },
  { slug: 'conector', resumen: 'Los 5 conectores que más le suman a Claude (Perplexity, Firecrawl, PostHog, Playwright y Composio): qué hace cada uno, cuánto cuesta y el prompt para instalarlos en Claude Code.', palabra: 'CONECTOR', fecha: '2026-12-01' },
  { slug: 'clonar', resumen: 'La Replica skill: once skills gratis de Claude que estudian una app, la rehacen con tu código, la prueban y le arreglan lo que odian sus usuarios.', palabra: 'CLONAR', fecha: '2026-12-01' },
  { slug: 'clase', resumen: 'Tu agente de IA en WhatsApp por la vía oficial: la Cloud API de Meta, el webhook, el atajo del MCP de Meta y el prompt para armar el agente con Claude Code.', palabra: 'CLASE', fecha: '2026-12-01' },
  { slug: 'youtube', resumen: 'La YouTube agent skill: once skills gratis de Claude para tu canal, con guiones, títulos y miniaturas, comentarios, plan semanal y qué funciona en tu rubro.', palabra: 'YOUTUBE', fecha: '2026-12-01' },
  { slug: 'setup', resumen: 'Ootto, el conector pago para que Claude arme reels y los programe en Instagram cuando vos aprobás: precios, cómo se conecta y los prompts.', palabra: 'SETUP', fecha: '2026-12-01' },
  { slug: 'firecrawl', resumen: 'Firecrawl en Claude para investigar con fuentes de verdad: el setup, qué es Alexandria y 10 casos de uso con el prompt para copiar.', palabra: 'FIRECRAWL', fecha: '2026-12-01' },
  { slug: 'founder', resumen: 'La Founder Skill: once skills gratis de Claude que prueban tu negocio antes de lanzarlo, con un directorio que te pone nota y un panel de clientes simulados.', palabra: 'FOUNDER', fecha: '2026-11-26' },
  { slug: 'agente', resumen: 'Coucou, el compañero gratis y de código abierto para tus agentes de IA: aprobás los permisos de Claude Code desde la muesca o el celular.', palabra: 'AGENTE', fecha: '2026-11-26' },
  { slug: 'motion', resumen: 'Cómo hacer un reel animado con Claude Code y Remotion: qué instalar, los prompts para el personaje y las escenas, cómo pedir correcciones y música libre.', palabra: 'MOTION', fecha: '2026-11-24' },
  { slug: 'harvey', resumen: 'Sellbird (antes Harvey), el agente de Claude de código abierto que busca clientes y les escribe: qué hace, qué necesita y cómo instalarlo.', palabra: 'HARVEY', fecha: '2026-11-24' },
  { slug: 'mcp', resumen: 'Qué es una API y qué es MCP, explicado para un negocio, con preguntas para hacerle al proveedor.', palabra: 'MCP', fecha: '2026-11-24' },
  { slug: 'guia', resumen: 'Cómo conectar el WhatsApp oficial con Claude usando el servidor MCP de Meta (WhatsApp Business Tools).', palabra: 'GUIA', fecha: '2026-11-24' },
  { slug: 'video', resumen: 'Cómo se editó un video a cámara con Google Vids y Claude Code, con los prompts.', palabra: 'VIDEO', fecha: '2026-11-24' },
  { slug: 'repo', resumen: '9 repos de GitHub gratis en vez de software pago, con la letra chica de cada uno y preguntas para hacerse antes de instalar.', palabra: 'REPO', fecha: '2026-11-24' },
  { slug: 'finde', resumen: '5 proyectos con Claude para hacer un fin de semana, paso a paso, con prompts para copiar.', palabra: 'FINDE', fecha: '2026-11-24' },
  { slug: 'bot', resumen: 'Haiku 5.5, Sonnet 5.5 y Opus 5.5 para el bot de un consultorio: tabla de resultados, system prompt de prueba y cuánto sale cada uno por mes.', palabra: 'BOT', fecha: '2026-11-24' },
  { slug: 'claude-code', resumen: 'Guía corta para arrancar con Claude Code: instalación, primer proyecto, CLAUDE.md y cinco pedidos para probar.', palabra: 'CLAUDE', fecha: '2026-11-24' },
  { slug: 'cursos', resumen: '3 cursos gratis para arrancar con IA, sin programar: Elements of AI, Introducción a la IA generativa de Google y AI Fluency de Anthropic.', palabra: 'CURSOS', fecha: '2026-11-24' },
  { slug: 'prompt', resumen: 'El prompt exacto del experimento «el mismo prompt a 3 modelos» (la cítrica de gomita en 3D con WebGPU) y el link a los tres resultados.', palabra: 'PROMPT', fecha: '2026-11-24' },
];

export const RECURSOS_PAGE = {
  meta: {
    title: 'Recursos de IA: guías, prompts y herramientas | Juan Pablo Rojo',
    description:
      'Las guías que mando por Instagram (@jrojo.ia): Claude Code, MCP, agentes, Remotion, repos gratis y cursos, paso a paso y con los prompts para copiar.',
  },
  breadcrumb: { home: 'Inicio', self: 'Recursos' },
  h1: 'Recursos para trabajar con IA',
  intro:
    'Las guías que mando por mensaje cuando alguien comenta una palabra en @jrojo.ia. Paso a paso, con los links y los prompts para copiar.',
  listTitle: 'Todas las guías',
  llms: 'Guías prácticas para trabajar con IA (Claude Code, MCP, agentes, Remotion, repos gratis, cursos), con links y prompts.',
  /** cierre de cada recurso: lleva a capacitaciones */
  close: {
    title: ['Esto, en', 'tu equipo'],
    text: 'Capacito equipos y empresas en Claude y automatización, sobre las tareas reales de cada equipo.',
    training: 'Ver capacitaciones',
    write: 'Escribime',
    subject: 'Consulta desde los recursos',
    all: 'Todos los recursos',
  },
} as const;
