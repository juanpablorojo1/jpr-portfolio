import type { Metadata } from 'next';
import { languagesFor, routeOf, urlFor } from './routes';
import type { Locale } from './person';

/* Sitio v2: metadatos de cada pestaña (título, descripción, canonical propio, hreflang, Open Graph y Twitter).
   - hreflang: sale de SITE_ROUTES (routes.ts), la misma lista del sitemap y llms.txt; sin par de idioma, sin `languages`
     (geo m6: antes armaba siempre en/es/x-default y contradijo al sitemap en /es/capacitaciones).
   - openGraph/twitter del hijo reemplazan enteros a los del layout: acá van completos, con la tarjeta OG (geo M6). */
export const OG_IMAGE = { url: '/og/og-image.png', width: 1200, height: 630 } as const;

export function routeMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = urlFor(locale, path);
  const route = routeOf(path);
  const languages = route ? languagesFor(route) : undefined;
  return {
    title,
    description,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: {
      title, description, url, siteName: 'Juan Pablo Rojo', type: 'website', locale: locale === 'en' ? 'en_US' : 'es_AR',
      images: [{ ...OG_IMAGE, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}
