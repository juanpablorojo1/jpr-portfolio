import type { Metadata } from 'next';
import NotFoundMonitor from '../../components/notfound/NotFoundMonitor';
import en from '../../../messages/en.json';
import es from '../../../messages/es.json';

/* 404 «Señal» de /es y /en (rutas que no existen, o notFound() de una página): lo pinta el layout de [locale] (html,
   fuentes, provider con los messages de nav, hero y notfound). El idioma lo da la URL: el componente cliente lo toma del
   provider; acá no se lee headers() ni getLocale(), así las páginas siguen siendo estáticas (perf C-01, 2026-12-04).
   La metadata es la misma que daba el not-found raíz: título del 404 y noindex (sin la descripción, OG ni canonical de
   la home que hereda del layout). */

type Props = { params: { locale: string } };

export function generateMetadata({ params }: Props): Metadata {
  const m = params?.locale === 'es' ? es : en;
  return {
    title: m.notfound.meta_title,
    description: null,
    robots: { index: false, follow: false },
    alternates: null,
    openGraph: null,
    twitter: null,
  };
}

export default function LocaleNotFound() {
  return <NotFoundMonitor />;
}
