import localFont from 'next/font/local';

/* Fuentes de la home noche (geo I-02): locales, sin un solo pedido a Google Fonts. Se declaran acá y no en el layout
   para que sus preloads salgan sólo en la home (las pestañas siguen con Bebas + Barlow Condensed 400/700 + JetBrains 400
   del layout). Archivos: subconjunto latin de @fontsource (barlow, barlow-condensed, jetbrains-mono), los mismos glifos
   que servía el @import de la maqueta (base.css). Bebas Neue sale del layout (--font-bebas-neue). */

/** Barlow: cuerpo (bajada 300, listas 400, 500 por si se usa). */
export const barlow = localFont({
  src: [
    { path: '../../../../public/fonts/Barlow-300.woff2', weight: '300', style: 'normal' },
    { path: '../../../../public/fonts/Barlow-400.woff2', weight: '400', style: 'normal' },
    { path: '../../../../public/fonts/Barlow-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-hn-barlow',
  display: 'swap',
});

/** Barlow Condensed 500 (links) y 600 (botones): los pesos que el layout no trae. */
export const barlowCondensed = localFont({
  src: [
    { path: '../../../../public/fonts/BarlowCondensed-500.woff2', weight: '500', style: 'normal' },
    { path: '../../../../public/fonts/BarlowCondensed-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-hn-bc',
  display: 'swap',
});

/** JetBrains Mono 400 (rótulos; mismo archivo que el layout, un solo pedido) y 500. */
export const jetBrains = localFont({
  src: [
    { path: '../../../../public/fonts/JetBrainsMono-400.woff2', weight: '400', style: 'normal' },
    { path: '../../../../public/fonts/JetBrainsMono-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-hn-mono',
  display: 'swap',
});

export const inicioFontVars = `${barlow.variable} ${barlowCondensed.variable} ${jetBrains.variable}`;
