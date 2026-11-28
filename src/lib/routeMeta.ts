import type { Metadata } from 'next';
import { urlFor } from './routes';
import type { Locale } from './person';

/* Sitio v2: metadatos mínimos de cada pestaña (título, descripción, canonical propio y hreflang ES/EN con el mismo slug).
   Sin esto heredaban el canonical de la home (layout.tsx). El resto de GEO (sitemap, llms.txt, JSON-LD por ruta) es U7. */
export function routeMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = urlFor(locale, path);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: urlFor('en', path), es: urlFor('es', path), 'x-default': urlFor('en', path) },
    },
    openGraph: { title, description, url },
    twitter: { title, description },
  };
}
