/* /[locale]/experiencia (sitio v2, 2026-11-28). Copy textual de
   clients/jpr-portfolio/contenido/2026-11-28-v2/experiencia.md (commit 1e1b44a4) y su meta de pestanas-y-meta.md §3.
   Juan: «no quiero que diga AI engineer FOUNDER. ES VENDER HUMO NO TENGO UN TITULO!»: el rol describe lo que hizo, sin
   cargos. Reemplaza a messages experience.* en esta pestaña (la home y el esqueleto viejo siguen leyendo messages). */

import type { Locale } from '../../lib/person';

/** place: el lugar tal cual el copy. La ficha lo parte en el primer « · » (organización en Bebas, el resto debajo);
 *  whole: el lugar entero es la organización (Fruitlosophy · Rufus). */
export type ExpWork = { year: string; place: string; whole?: true; role: string; description: string };
export type ExpEntry = { name: string; year: string; title: string; detail?: string };
export type ExpTools = { group: string; items: string[] };

export type ExpCopy = {
  meta: { title: string; description: string };
  label: string;
  h1: string;
  lede: string;
  workLabel: string;
  work: ExpWork[];
  educationLabel: string;
  education: ExpEntry[];
  recognitionLabel: string;
  recognition: ExpEntry[];
  toolsH2: string;
  tools: ExpTools[];
  cv: { label: string; href: string };
};

const split = (s: string) => s.split(' · ');

const ES: ExpCopy = {
  meta: {
    title: 'Experiencia y formación | Juan Pablo Rojo',
    description:
      'Qué hice en LEEX, KIBBO, Eleven, Sanatorio Allende y la UNC, donde estudié Ingeniería Biomédica. Finalista de AI Founders Lab, semifinalista de Emprende U.',
  },
  label: 'Experiencia',
  h1: 'Dónde trabajé y qué hice',
  lede: 'Del mantenimiento de equipamiento médico a la IA aplicada: sitios, bots, automatizaciones y capacitaciones para empresas.',
  workLabel: 'Trabajo',
  work: [
    {
      year: 'ago. 2026–presente',
      place: 'LEEX · empresa de equipamiento médico',
      role: 'Automatización con IA, sitio web y bot de consultas',
      description:
        'Desarrollo el Sistema de Licitaciones: barre los portales de compras públicas, clasifica cada licitación por categoría de producto y arma un borrador de veredicto con evidencia citada, que firma una persona de Ventas. Automatizo con IA los documentos comerciales (fichas técnicas, folletos) y creo proyectos en Claude Cowork, agentes de IA para ventas y producto, y bases de datos de producto con embeddings. Hice leexmedical.com, en vivo desde noviembre de 2026, y el bot de consultas que atiende por WhatsApp y desde la consulta del sitio. Optimizo campañas de Google Ads y Meta.',
    },
    {
      year: 'ago. 2026–presente',
      place: 'KIBBO · plataforma de mantenimiento de equipos hospitalarios',
      role: 'Sitio web, contenido y agentes de IA',
      description:
        'Hice kibbo.io en español e inglés para SEO y GEO (búsqueda con IA). Produzco contenido asistido por IA, incluido un reel de producto, y opero agentes de IA para generar leads.',
    },
    {
      year: '2026–presente',
      place: 'Eleven Estudio Digital · mi agencia web y de IA',
      role: 'Sitios, agentes de IA y contenido para pymes',
      description:
        'Hago sitios, agentes de IA y contenido para pymes. El trabajo corre sobre un pipeline de agentes por etapa (discovery, estrategia, marca, desarrollo y QA) que armé con la Claude API, con revisión humana en cada punto de control.',
    },
    {
      year: '2026–presente',
      place: 'Fruitlosophy · Rufus', whole: true,
      role: 'Capacitaciones en Claude para equipos de empresas',
      description:
        'Capacité al equipo de Fruitlosophy en Claude Code para automatizar planillas, PDFs, facturas, remitos y stock, y a personas de ventas y producto, finanzas y RR. HH. de Rufus, cada una con sus propias tareas. Clases en vivo, una por semana, con una entrega entre clases.',
    },
    {
      year: 'Actualidad',
      place: 'ICARO · Universidad Nacional de Córdoba',
      role: 'Docente del curso «IA Aplicada y Automatización»',
      description:
        'Doy clases para gente que no programa sobre conectores, búsqueda web con validación, privacidad, pedidos claros, archivos y dashboards, y skills.',
    },
    {
      year: 'mar.–jul. 2024',
      place: 'Sanatorio Allende S.A. · Córdoba',
      role: 'Pasantía de Ingeniería Biomédica',
      description:
        'Mantenimiento correctivo y preventivo de equipamiento médico en UTI de adultos y pediátrica, quirófano e internación, bajo estándares de la Joint Commission (JCI). Equipos: desfibriladores (Philips/Feas), monitores multiparamétricos, bombas de infusión (Braun), mesas de cirugía (Steris), incubadoras (Medix/Atom), balón IABP Datascope, endoscopios, monitores fetales, ECG/SpO2/capnografía. Calibraciones con Fluke. Trazabilidad de inventario en Neovero CMMS.',
    },
    {
      year: 'jul.–dic. 2023',
      place: 'UNC · Facultad de Ciencias Exactas, Físicas y Naturales',
      role: 'Ayudante de cátedra de Fisiología Humana',
      description:
        'Preparé y di clases de apoyo de Fisiología Humana para alumnos de ingeniería, y tuve a cargo un grupo de estudio de más de 15 alumnos.',
    },
    {
      year: '2023/24 · 2024/25 (dos temporadas)',
      place: 'Big Bear Mountain Resort · Big Bear Lake, California',
      role: 'Alquiler y mantenimiento de equipos',
      description: 'Alquiler de equipos, mantenimiento técnico de rutina y atención al público, en un entorno de trabajo solo en inglés.',
    },
  ],
  educationLabel: 'Formación',
  education: [
    {
      name: 'Universidad Nacional de Córdoba', year: '2020–2026', title: 'Ingeniería Biomédica',
      detail: 'Tesis entregada, defensa pendiente: «Sistema de Soporte a la Decisión Clínica basado en Deep Learning para la Detección de Fracturas en Radiografías de Muñeca Pediátrica» (TraumaVision AI)',
    },
    { name: 'Anthropic Claude Academy', year: '2026', title: 'Certificaciones en Claude API, Claude Code, MCP, AI Fluency y equipos humano-agente' },
    { name: 'Coursera / Universidad de Michigan', year: '2023', title: 'Especialización Applied Data Science with Python' },
    { name: 'Inglés', year: 'B2', title: 'Curso en Eastbourne (Reino Unido) y dos temporadas de trabajo en California' },
  ],
  recognitionLabel: 'Reconocimientos',
  recognition: [
    { name: 'AI Founders Lab', year: '2026', title: 'Finalista con TraumaVision AI', detail: 'Organizado por Endeavor y Amazon Web Services (AWS)' },
    { name: 'Emprende U', year: '2026', title: 'Semifinalista con TraumaVision AI', detail: 'Concurso nacional de emprendimientos estudiantiles' },
    {
      name: 'Rocking the Industry (RTS Group)', year: '2025', title: '1.er puesto con el equipo Algarroba LID',
      detail: 'Hackathon industrial: agentes con supervisión humana para el control de sensores en una central nuclear',
    },
  ],
  toolsH2: 'Con qué trabajo',
  tools: [
    { group: 'IA', items: split('Claude API · Claude Agent SDK · Claude Code · Claude Cowork · MCP · agentes y subagentes · RAG · evals · PyTorch · YOLOv8m (Ultralytics) · OpenCV · n8n · Make') },
    { group: 'Web', items: split('TypeScript · Next.js · React · FastAPI · Python · Supabase · PostgreSQL · Vercel · Tailwind CSS · GSAP · JSON-LD') },
    { group: 'Contenido', items: split('Remotion · HyperFrames · Three.js · FFmpeg · CapCut · Canva MCP') },
    { group: 'Biomédica', items: split('Estándares JCI · ANMAT · ISO 13485 · IEC 62304 · seguridad eléctrica (Fluke) · Neovero CMMS') },
  ],
  cv: { label: 'Descargar CV', href: '/CV_Juan_Pablo_Rojo_ES.pdf' },
};

const EN: ExpCopy = {
  meta: {
    title: 'Experience and education | Juan Pablo Rojo',
    description:
      'What I did at LEEX, KIBBO, Eleven, Sanatorio Allende and UNC, where I studied Biomedical Engineering. AI Founders Lab finalist, Emprende U semifinalist.',
  },
  label: 'Experience',
  h1: "Where I've worked and what I did",
  lede: 'From medical equipment maintenance to applied AI: websites, bots, automations and training for companies.',
  workLabel: 'Work',
  work: [
    {
      year: 'Aug 2026–present',
      place: 'LEEX · medical equipment company',
      role: 'AI automation, website and inquiry bot',
      description:
        "I'm building the Tender System: it scans public procurement portals, classifies each tender by product category and drafts a verdict with cited evidence, which a person in Sales signs. I automate sales documents (product sheets, brochures) with AI and build Claude Cowork projects, AI agents for sales and product, and product databases with embeddings. I built leexmedical.com, live since November 2026, and the inquiry bot that answers on WhatsApp and through the site's inquiry form. I optimize Google Ads and Meta campaigns.",
    },
    {
      year: 'Aug 2026–present',
      place: 'KIBBO · maintenance platform for hospital equipment',
      role: 'Website, content and AI agents',
      description:
        'I built kibbo.io in Spanish and English for SEO and GEO (AI search). I produce AI-assisted content, including a product reel, and run AI agents for lead generation.',
    },
    {
      year: '2026–present',
      place: 'Eleven Estudio Digital · my web and AI agency',
      role: 'Websites, AI agents and content for small businesses',
      description:
        'I build websites, AI agents and content for small businesses. The work runs on a pipeline of stage-specific agents (discovery, strategy, brand, development and QA) that I built on the Claude API, with human review at every checkpoint.',
    },
    {
      year: '2026–present',
      place: 'Fruitlosophy · Rufus', whole: true,
      role: 'Claude training for company teams',
      description:
        'I trained the Fruitlosophy team on Claude Code to automate spreadsheets, PDFs, invoices, delivery notes and stock, and people from sales and product, finance and HR at Rufus, each on their own tasks. Live classes, once a week, with an assignment between classes.',
    },
    {
      year: 'Current',
      place: 'ICARO · Universidad Nacional de Córdoba',
      role: 'Instructor, “IA Aplicada y Automatización” (Applied AI and Automation) course',
      description:
        "I teach people who don't code about connectors, web search with verification, privacy, clear requests, files and dashboards, and skills.",
    },
    {
      year: 'Mar–Jul 2024',
      place: 'Sanatorio Allende S.A. · Córdoba',
      role: 'Biomedical Engineering internship',
      description:
        'Corrective and preventive maintenance of medical equipment in adult and pediatric ICU, OR and wards, under Joint Commission International (JCI) standards. Equipment: defibrillators (Philips/Feas), multiparameter monitors, infusion pumps (Braun), surgical tables (Steris), incubators (Medix/Atom), Datascope IABP, endoscopes, fetal monitors, ECG/SpO2/capnography. Calibrations with Fluke. Inventory traceability in Neovero CMMS.',
    },
    {
      year: 'Jul–Dec 2023',
      place: 'UNC · Facultad de Ciencias Exactas, Físicas y Naturales',
      role: 'Teaching assistant, Human Physiology',
      description:
        'I prepared and taught support classes in Human Physiology for engineering students, and led a study group of more than 15 students.',
    },
    {
      year: '2023/24 · 2024/25 (two seasons)',
      place: 'Big Bear Mountain Resort · Big Bear Lake, California',
      role: 'Equipment rentals and maintenance',
      description: 'Equipment rentals, routine technical maintenance and customer service, in an English-only workplace.',
    },
  ],
  educationLabel: 'Education',
  education: [
    {
      name: 'Universidad Nacional de Córdoba', year: '2020–2026', title: 'Biomedical Engineering',
      detail: 'Thesis submitted, defense pending: “Clinical Decision Support System based on Deep Learning for Fracture Detection in Pediatric Wrist Radiographs” (TraumaVision AI)',
    },
    { name: 'Anthropic Claude Academy', year: '2026', title: 'Certifications in Claude API, Claude Code, MCP, AI Fluency and human-agent teams' },
    { name: 'Coursera / University of Michigan', year: '2023', title: 'Applied Data Science with Python Specialization' },
    { name: 'English', year: 'B2', title: 'Course in Eastbourne (UK) and two work seasons in California' },
  ],
  recognitionLabel: 'Recognition',
  recognition: [
    { name: 'AI Founders Lab', year: '2026', title: 'Finalist with TraumaVision AI', detail: 'Organized by Endeavor and Amazon Web Services (AWS)' },
    { name: 'Emprende U', year: '2026', title: 'Semifinalist with TraumaVision AI', detail: 'National student entrepreneurship competition' },
    {
      name: 'Rocking the Industry (RTS Group)', year: '2025', title: '1st place with team Algarroba LID',
      detail: 'Industrial hackathon: human-in-the-loop agents for sensor monitoring in a nuclear power plant',
    },
  ],
  toolsH2: 'What I work with',
  tools: [
    { group: 'AI', items: split('Claude API · Claude Agent SDK · Claude Code · Claude Cowork · MCP · agents and subagents · RAG · evals · PyTorch · YOLOv8m (Ultralytics) · OpenCV · n8n · Make') },
    { group: 'Web', items: split('TypeScript · Next.js · React · FastAPI · Python · Supabase · PostgreSQL · Vercel · Tailwind CSS · GSAP · JSON-LD') },
    { group: 'Content', items: split('Remotion · HyperFrames · Three.js · FFmpeg · CapCut · Canva MCP') },
    { group: 'Biomedical', items: split('JCI standards · ANMAT · ISO 13485 · IEC 62304 · electrical safety (Fluke) · Neovero CMMS') },
  ],
  cv: { label: 'Download CV', href: '/CV_Juan_Pablo_Rojo_EN.pdf' },
};

export const EXP_V2: Record<Locale, ExpCopy> = { es: ES, en: EN };
