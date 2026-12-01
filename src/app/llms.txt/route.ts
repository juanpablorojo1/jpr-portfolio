import { PERSON, personDescription } from '../../lib/person';
import { SOCIAL_LINKS } from '../../lib/content';
import { SITE_ROUTES, urlFor } from '../../lib/routes';
import { SITE_URL } from '../../lib/site';
import { CAP_V2 } from '../../content/v2/capacitaciones';
import { RECURSOS, RECURSOS_PAGE, RECURSOS_PATH } from '../../content/recursos';
import { getRecurso } from '../../lib/recursos';

/* /llms.txt (llmstxt.org): quién es Juan y las URLs clave, en texto plano para las IAs. Estático: se arma en el build
   desde lib/person.ts y lib/routes.ts. El middleware no lo toca (su matcher excluye las rutas con punto). */
export const dynamic = 'force-static';

/* «Páginas principales» sale de SITE_ROUTES (lib/routes.ts), la misma lista del sitemap y los hreflang (geo M4): si se
   suma una ruta sin su línea acá, el build falla. Texto (sitio v2, 2026-11-28): Capacitaciones, la descripción del
   Service (capacitaciones.md §8); el resto, la meta de cada ruta (pestanas-y-meta.md §3) en tercera persona, sin
   agregar hechos. Las guías de Recursos van en su propia sección. */
type PageLine = { name: string; text: string };
/** `en`: línea propia para la versión en inglés; sin ella, la línea ES suma «English: <url>». */
const PAGE_LINES: Record<string, PageLine & { en?: PageLine }> = {
  '': { name: 'Inicio', text: 'quién es Juan Pablo Rojo, qué hace hoy, sus reconocimientos, las capacitaciones en Claude para empresas y contacto.' },
  '/capacitaciones': {
    name: 'Capacitaciones', text: CAP_V2.es.serviceDescription,
    en: { name: 'Training (English)', text: CAP_V2.en.serviceDescription },
  },
  '/proyectos': { name: 'Proyectos', text: 'TraumaVision AI, el Sistema de Licitaciones LEEX, los sitios leexmedical.com y kibbo.io, el bot de consultas de LEEX y Eleven: qué hizo y con qué.' },
  '/videos': { name: 'Videos', text: 'reels de producto para LEEX y KIBBO, piezas de motion y explicativos. Agentes de Claude Code editan, animan y renderizan cada pieza en Remotion.' },
  '/experiencia': { name: 'Experiencia', text: 'qué hizo en LEEX, KIBBO, Eleven, Sanatorio Allende y la UNC, donde estudió Ingeniería Biomédica. Finalista de AI Founders Lab, semifinalista de Emprende U.' },
  [RECURSOS_PATH]: { name: 'Recursos', text: RECURSOS_PAGE.llms },
};

function pageLines() {
  return SITE_ROUTES.filter((r) => !r.path.startsWith(`${RECURSOS_PATH}/`)).flatMap((r) => {
    const line = PAGE_LINES[r.path];
    if (!line) throw new Error(`llms.txt: falta la línea de «${r.path}» en PAGE_LINES`);
    const main = `- [${line.name}](${urlFor(r.locales.includes('es') ? 'es' : r.locales[0], r.path)}): ${line.text}`;
    if (!(r.locales.includes('en') && r.locales.includes('es'))) return [main];
    return line.en
      ? [main, `- [${line.en.name}](${urlFor('en', r.path)}): ${line.en.text}`]
      : [`${main} English: ${urlFor('en', r.path)}`];
  }).join('\n');
}

export function GET() {
  const recursos = RECURSOS.map((r) => `- [${getRecurso(r.slug)!.title}](${urlFor('es', `${RECURSOS_PATH}/${r.slug}`)}): ${r.resumen}`).join('\n');
  const body = `# Juan Pablo Rojo

> ${personDescription('es')}

${PERSON.tagline.es}. Sitio en español e inglés.

- Formación: Ingeniería Biomédica en la ${PERSON.university.name} (UNC); tesis entregada, defensa pendiente.
- Tesis: TraumaVision AI, detector de fracturas en radiografías de muñeca pediátrica (prototipo académico, no registrado ante la ANMAT). Test interno de la tesis: mAP50 0,944, sensibilidad 96,7 %, AUC-ROC 0,987.
- Ubicación: ${PERSON.homeLocation.es}.
- Contacto: ${SOCIAL_LINKS.email}

## Páginas principales

${pageLines()}

## Recursos

${recursos}

## Perfiles

- [LinkedIn](${SOCIAL_LINKS.linkedin})
- [GitHub](${SOCIAL_LINKS.github})

## Opcional

- [Sitemap](${SITE_URL}/sitemap.xml)
- [CV en español (PDF)](${SITE_URL}/CV_Juan_Pablo_Rojo_ES.pdf)
- [CV in English (PDF)](${SITE_URL}/CV_Juan_Pablo_Rojo_EN.pdf)
`;
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
