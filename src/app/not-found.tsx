import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { NextIntlClientProvider } from 'next-intl';
import NotFoundMonitor from '../components/notfound/NotFoundMonitor';
import en from '../../messages/en.json';
import './globals.css';

/* 404 «Señal» (U7): un monitor en línea plana con un botón que lo reanima y vuelve al inicio.
   Las rutas que no existen bajo /es o /en (/en/x, /es/x/y; /x redirige a /es/x) caen en [locale]/[...rest] y las sirve
   [locale]/not-found.tsx, con el idioma de la URL. Este not-found raíz queda para lo que no pasa por el middleware de
   next-intl (rutas con punto, p. ej. /x.php): siempre fue en inglés (sin la cabecera de idioma), y sigue igual.
   Perf (2026-12-04, C-01): antes leía headers() para el idioma, y Next 14 renderiza este componente dentro del árbol de
   TODAS las páginas: eso volvía dinámico (SSR en cada visita, no-store, sin CDN) al sitio entero. Ahora es estático.
   El layout raíz no pinta <html> (lo pinta el de [locale]), así que esta página trae el suyo. Sin la escena 3D. */

const bebasNeue = localFont({ src: [{ path: '../../public/fonts/BebasNeue-400.woff2', weight: '400', style: 'normal' }], variable: '--font-bebas-neue', display: 'swap' });
const barlowCondensed = localFont({
  src: [
    { path: '../../public/fonts/BarlowCondensed-400.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/BarlowCondensed-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-barlow-condensed', display: 'swap',
});
const jetBrainsMono = localFont({ src: [{ path: '../../public/fonts/JetBrainsMono-400.woff2', weight: '400', style: 'normal' }], variable: '--font-jetbrains-mono', display: 'swap' });

export const metadata: Metadata = { title: en.notfound.meta_title, robots: { index: false, follow: false } };

export default function RootNotFound() {
  // solo lo que usa la página (menos bytes en el payload)
  const messages = { notfound: en.notfound, hero: en.hero, nav: en.nav };
  return (
    <html lang="en" className={`${bebasNeue.variable} ${barlowCondensed.variable} ${jetBrainsMono.variable}`}>
      <body className="bg-bg text-white font-ui">
        <NextIntlClientProvider locale="en" messages={messages}>
          <NotFoundMonitor />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
