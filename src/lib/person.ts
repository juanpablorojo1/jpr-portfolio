import { SITE_URL } from './site';
import { SOCIAL_LINKS } from './content';
// home.ts importa de acá solo un `type`: no hay ciclo en ejecución.
import { HOME } from '../content/v2/home';

/* Persona: los datos de Juan en una sola fuente (fase C del reposicionamiento, 2026-11-20).
   Alimenta el JSON-LD Person del layout ([locale]/layout.tsx), el provider de los Service/Course de las rutas nuevas,
   llms.txt y, cuando exista, /sobre-mi. No depende de messages/*.json: el hero y los títulos pueden cambiar sin tocarla.

   Reglas de Juan (no negociables):
   - «no quiero que diga AI engineer FOUNDER. ES VENDER HUMO NO TENGO UN TITULO!» → formación = «Ingeniería Biomédica
     (UNC)». Nunca «ingeniero biomédico» ni «founder» como título. Desde el 29/11 Juan permite «AI engineer» (es su
     trabajo, no un título): jobTitle = 'AI engineer' (geo I-07, home noche 2026-11-30). La formación sigue en
     disambiguatingDescription + alumniOf.
   - TraumaVision siempre como «TraumaVision AI» (06-panel-geo A5: hay un homónimo de Swemac).
   Fuente de la descripción (sitio v2, U7 geo M5): la respuesta visible «¿Quién es Juan Pablo Rojo?» de la home
   (HOME[locale].answer.text, textual de contenido/2026-11-28-v2/home.md §2). Una sola definición para el Person,
   llms.txt y lo que se lee en la página. */

export type Locale = 'es' | 'en';

export const PERSON_ID = `${SITE_URL}/#person`;
/** Una sola URL para el Person en todo el JSON-LD (layout y provider/author/creator): la home ES, que responde 200.
    La raíz hace 307 por Accept-Language, por eso no se usa (geo-seo-aeo m2, 2026-11-21). Cuando exista /es/sobre-mi, va esa. */
export const PERSON_URL = `${SITE_URL}/es`;

export const PERSON = {
  name: 'Juan Pablo Rojo',
  givenName: 'Juan Pablo',
  familyName: 'Rojo',
  email: SOCIAL_LINKS.email,
  /** Perfiles propios que enlaza el cierre de la home (geo m-06): Instagram profesional = jrojo.ia (Juan, 2026-11-30).
      ICARO se suma cuando exista la URL de su ficha. */
  sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github, SOCIAL_LINKS.instagram] as string[],
  jobTitle: 'AI engineer',
  /** geo I-07: las tres credenciales tal como figuran en la home (Rocking sin año). TODO unidad 2: EN con la traducción
      de copywriter; hasta entonces /en repite las de ES. */
  awards: {
    es: ['Primer puesto · Rocking the Industry', 'Finalista · AI Founders Lab 2026', 'Semifinalista · Emprende U 2026'],
    en: ['Primer puesto · Rocking the Industry', 'Finalista · AI Founders Lab 2026', 'Semifinalista · Emprende U 2026'],
  },
  education: {
    es: 'Ingeniería Biomédica (UNC)',
    en: 'Biomedical Engineering (UNC)',
  },
  university: {
    name: 'Universidad Nacional de Córdoba',
    url: 'https://www.unc.edu.ar',
  },
  /** ICARO (UNC): Juan es docente del curso «IA Aplicada y Automatización» (contenido/2026-11-23-capacitaciones-real.md).
      Sin `url` hasta que Juan confirme la de su ficha. */
  affiliation: {
    name: 'ICARO (UNC)',
  },
  homeLocation: {
    es: 'Córdoba, Argentina',
    en: 'Córdoba, Argentina',
  },
  /** Línea corta de entidad (la misma idea que la bio pedida a ICARO en 06-panel-geo A1). */
  tagline: {
    es: 'Ingeniería Biomédica (UNC) · IA aplicada y capacitación para equipos de empresas',
    en: 'Biomedical Engineering (UNC) · Applied AI and training for company teams',
  },
  knowsAbout: {
    es: [
      'Inteligencia artificial aplicada',
      'Capacitación en IA para empresas',
      'Agentes de IA',
      'Automatización con IA',
      'Visión por computadora',
      'IA en diagnóstico por imágenes',
      'Ingeniería biomédica',
    ],
    en: [
      'Applied artificial intelligence',
      'AI training for companies',
      'AI agents',
      'AI automation',
      'Computer vision',
      'AI in medical imaging',
      'Biomedical engineering',
    ],
  },
} as const;

/** La respuesta directa visible de la home (.hm-answer-a): la misma frase en el JSON-LD y en llms.txt. */
export const personDescription = (locale: Locale) => HOME[locale].answer.text;

const WORKS_FOR = ['leex', 'kibbo'] as const;

/** JSON-LD Person completo (va una vez por página, en el layout de [locale]). */
export function personJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PERSON.name,
    givenName: PERSON.givenName,
    familyName: PERSON.familyName,
    url: PERSON_URL,
    image: `${SITE_URL}/og/og-image.png`,
    description: personDescription(locale),
    jobTitle: PERSON.jobTitle,
    award: [...PERSON.awards[locale]],
    disambiguatingDescription: PERSON.tagline[locale],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: PERSON.university.name,
      url: PERSON.university.url,
    },
    affiliation: {
      '@type': 'EducationalOrganization',
      name: PERSON.affiliation.name,
    },
    // Dónde trabaja hoy, sin cargo por empresa (el cargo general va en jobTitle). Fuente: home.md §2 «Trabaja en LEEX … y KIBBO»;
    // URLs, las de la sección de clientes de la home (geo m2).
    worksFor: WORKS_FOR.map((slug) => {
      const c = HOME[locale].clients.items.find((i) => i.slug === slug)!;
      return { '@type': 'Organization', name: c.name, url: c.url };
    }),
    homeLocation: { '@type': 'Place', name: PERSON.homeLocation[locale] },
    knowsAbout: [...PERSON.knowsAbout[locale]],
    knowsLanguage: ['es', 'en'],
    sameAs: PERSON.sameAs,
  };
}

/** Referencia corta al Person (provider/author de Service, Course y Article): mismo @id que el del layout. */
export function personRef() {
  return { '@type': 'Person', '@id': PERSON_ID, name: PERSON.name, url: PERSON_URL };
}

/** Serializa JSON-LD para <script type="application/ld+json"> sin permitir cerrar la etiqueta. */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
