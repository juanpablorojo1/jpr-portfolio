import { SITE_URL } from './site';
import type { Locale } from './person';
import { RECURSOS, RECURSOS_PATH } from '../content/recursos';

/* Mapa de rutas públicas (fase C, 2026-11-20): una sola lista para sitemap.xml, llms.txt y los hreflang.
   `locales` dice en qué idiomas EXISTE la página: el hreflang se emite solo si hay par (03-mapa-de-paginas §Idioma).
   Sitio v2 (2026-11-28, U7): home, capacitaciones, proyectos, videos y experiencia en ES y EN con el mismo slug;
   recursos, solo ES. routeMeta.ts toma el hreflang de acá, así <head>, sitemap y llms.txt dicen lo mismo.
   Al sumar una ruta nueva, agregala acá con la fecha en que cambió su contenido. */

export type SiteRoute = {
  /** Ruta sin el prefijo de idioma ('' = home). */
  path: string;
  locales: readonly Locale[];
  /** Fecha del último cambio real del contenido (AAAA-MM-DD), no la del build. */
  updated: string;
  priority: number;
  changeFrequency: 'weekly' | 'monthly' | 'yearly';
};

export const SITE_ROUTES: readonly SiteRoute[] = [
  // Home noche + pestañas (integración de la rama home-noche, 2026-12-02; geo P2-3).
  { path: '', locales: ['en', 'es'], updated: '2026-12-02', priority: 1, changeFrequency: 'monthly' },
  // Pestañas del sitio v2: ES + EN con el mismo slug (Capacitaciones EN publicada en U7, geo M1-A).
  { path: '/capacitaciones', locales: ['es', 'en'], updated: '2026-12-02', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/proyectos', locales: ['en', 'es'], updated: '2026-12-02', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/videos', locales: ['en', 'es'], updated: '2026-12-02', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/experiencia', locales: ['en', 'es'], updated: '2026-12-02', priority: 0.8, changeFrequency: 'monthly' },
  // Recursos: índice + una página por guía del bot de @jrojo.ia, solo ES. El índice cambia cuando se suma una guía:
  // su fecha es la de la guía más nueva (geo P2-3: quedaba en 2026-11-24 aunque ya listaba las 6 guías del 30/11).
  { path: RECURSOS_PATH, locales: ['es'], updated: RECURSOS.reduce((d, r) => (r.fecha > d ? r.fecha : d), '2026-11-24'), priority: 0.8, changeFrequency: 'weekly' },
  ...RECURSOS.map((r) => ({
    path: `${RECURSOS_PATH}/${r.slug}`, locales: ['es'] as const, updated: r.fecha, priority: 0.7, changeFrequency: 'monthly' as const,
  })),
  // Solo las rutas que EXISTEN. Ninguna URL a 404 en el sitemap ni en llms.txt.
];

export const urlFor = (locale: Locale, path: string) => `${SITE_URL}/${locale}${path}`;

export const routeOf = (path: string) => SITE_ROUTES.find((r) => r.path === path);

/** hreflang de una ruta: solo con par; x-default a ES (la raíz / redirige siempre a /es, geo C-1). Sin par: undefined. */
export function languagesFor(route: SiteRoute): Record<string, string> | undefined {
  if (route.locales.length < 2) return undefined;
  const langs: Record<string, string> = {};
  for (const l of route.locales) langs[l] = urlFor(l, route.path);
  langs['x-default'] = urlFor(route.locales.includes('es') ? 'es' : route.locales[0], route.path);
  return langs;
}
