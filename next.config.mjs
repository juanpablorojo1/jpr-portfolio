import createNextIntlPlugin from 'next-intl/plugin';
import { PHASE_PRODUCTION_BUILD } from 'next/constants.js';
import { assertUnchanged, immutableHeaders } from './scripts/immutable-assets.mjs';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Capacitaciones existe solo en español (03-mapa-de-paginas §Idioma): /en/capacitaciones* y /capacitaciones* (sin
  // prefijo) van a /es, nunca a un 404. Corre antes del middleware de next-intl.
  async redirects() {
    return [
      { source: '/en/capacitaciones/:path*', destination: '/es/capacitaciones/:path*', permanent: true },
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
      { source: '/:locale(en|es)/training', destination: '/es/capacitaciones', permanent: true },
      { source: '/:locale(en|es)/resources', destination: '/es/recursos', permanent: true },
    ]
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
