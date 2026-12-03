import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'es'],
  // La raíz y toda ruta sin prefijo van siempre a /es, sin mirar Accept-Language ni la cookie NEXT_LOCALE (geo C-1,
  // 2026-12-02: Google no recomienda redirigir por idioma, y Googlebot recibía /en). El cambio ES/EN del menú usa
  // enlaces con prefijo, así que no depende de la detección.
  defaultLocale: 'es',
  localeDetection: false,
  localePrefix: 'always',
  // Sin la cabecera HTTP `Link` con hreflang que el middleware agrega solo: contradecía el <head> y el sitemap
  // (EN/x-default en capacitaciones, que es solo ES; x-default `/` en la home y el caso). Los hreflang salen
  // únicamente de lib/routes.ts (geo-seo-aeo M1, 2026-11-21).
  alternateLinks: false
});
