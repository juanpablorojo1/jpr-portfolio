import createNextIntlPlugin from 'next-intl/plugin';
import { PHASE_PRODUCTION_BUILD } from 'next/constants.js';
import { assertUnchanged, immutableHeaders } from './scripts/immutable-assets.mjs';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Capacitaciones existe en ES y EN desde el sitio v2 (U7, geo M1-A): /en/capacitaciones es su propia página. Sin
  // prefijo (/capacitaciones*) sigue yendo a /es, igual que en vivo, nunca a un 404. Corre antes del middleware de next-intl.
  async redirects() {
    return [
      // La copia de Vercel (jpr-web-mu.vercel.app) va al dominio, con el mismo path (geo C-2, 2026-12-02). Solo ese host:
      // localhost y los previews de Vercel (otro host) no la cumplen. La raíz va directo a /es (un salto, no / → / → /es).
      {
        source: '/',
        has: [{ type: 'host', value: 'jpr-web-mu.vercel.app' }],
        destination: 'https://www.juanpablorojo.info/es',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'jpr-web-mu.vercel.app' }],
        destination: 'https://www.juanpablorojo.info/:path*',
        permanent: true,
      },
      // La raíz va siempre a /es en un solo salto 308 (geo C-1, 2026-12-02). Corre antes del middleware de next-intl,
      // que además ya no detecta idioma (i18n.ts).
      { source: '/', destination: '/es', permanent: true },
      // Reglas exactas antes de cada `:path*`: con el path vacío, Vercel agregaba la barra final y quedaba una cadena de
      // 2 saltos (/capacitaciones → /es/capacitaciones/ → /es/capacitaciones; geo C-5, 2026-12-02).
      { source: '/capacitaciones', destination: '/es/capacitaciones', permanent: true },
      { source: '/en/recursos', destination: '/es/recursos', permanent: true },
      { source: '/recursos', destination: '/es/recursos', permanent: true },
      { source: '/capacitaciones/:path*', destination: '/es/capacitaciones/:path*', permanent: true },
      // Recursos: igual, solo ES (2026-11-24)
      { source: '/en/recursos/:path*', destination: '/es/recursos/:path*', permanent: true },
      { source: '/recursos/:path*', destination: '/es/recursos/:path*', permanent: true },
      // Sitio v2 (2026-11-28): pestañas con el mismo slug en los dos idiomas (/en/proyectos…). Los nombres en inglés que
      // alguien pueda escribir o enlazar van a su pestaña; las anclas de la home vieja (#projects…) las resuelve la home
      // en el cliente (el hash no llega al servidor).
      { source: '/:locale(en|es)/projects', destination: '/:locale/proyectos', permanent: true },
      { source: '/:locale(en|es)/experience', destination: '/:locale/experiencia', permanent: true },
      { source: '/:locale(en|es)/video', destination: '/:locale/videos', permanent: true },
      { source: '/:locale(en|es)/training', destination: '/:locale/capacitaciones', permanent: true },
      { source: '/:locale(en|es)/resources', destination: '/es/recursos', permanent: true },
    ]
  },
  // Reels de Instagram (2026-12-10): la API de Instagram baja cada video de una URL pública. Los mp4 viven en el
  // proyecto reels-juampi de Vercel y se sirven desde el dominio en /reels/<pieza>.mp4, sin sumar peso a este repo.
  async rewrites() {
    return {
      beforeFiles: [{ source: '/reels/:file*', destination: 'https://reels-juampi.vercel.app/r/:file*' }],
    }
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      // videos, pósters, imágenes, sonidos y fuentes de public/: un año, immutable (scripts/immutable-assets.mjs)
      ...immutableHeaders(),
    ]
  },
};

// el build falla si un archivo con caché immutable cambió de contenido con el mismo nombre
export default (phase) => {
  if (phase === PHASE_PRODUCTION_BUILD) assertUnchanged();
  return withNextIntl(nextConfig);
};
