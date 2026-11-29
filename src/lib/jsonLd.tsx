import { jsonLdString, type Locale } from './person';
import { urlFor } from './routes';

/* JSON-LD por pestaña del sitio v2 (U7, geo m1). El Person va en el layout de [locale]; acá, lo propio de cada ruta.
   El rótulo «Inicio/Home» es el mismo de la miga de /capacitaciones (content/v2/capacitaciones.ts, breadcrumbHome). */
const HOME_CRUMB: Record<Locale, string> = { es: 'Inicio', en: 'Home' };

/** BreadcrumbList de dos niveles: home → pestaña. */
export function breadcrumbJsonLd(locale: Locale, path: string, name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: HOME_CRUMB[locale], item: urlFor(locale, '') },
      { '@type': 'ListItem', position: 2, name, item: urlFor(locale, path) },
    ],
  };
}

/** Un <script type="application/ld+json"> por objeto, serializado sin poder cerrar la etiqueta. */
export function JsonLdScripts({ data }: { data: unknown[] }) {
  return (
    <>
      {data.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(d) }} />
      ))}
    </>
  );
}
