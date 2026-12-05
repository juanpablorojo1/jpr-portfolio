import localFont from 'next/font/local';

/* Fuentes de la home noche (geo I-02): locales, sin un solo pedido a Google Fonts. Se declaran acá y no en el layout
   para que sus preloads salgan sólo en la home (las pestañas siguen con Bebas + Barlow Condensed 400/700 + JetBrains 400
   del layout). Archivos: subconjunto latin de @fontsource (barlow, barlow-condensed, jetbrains-mono), los mismos glifos
   que servía el @import de la maqueta (base.css). Bebas Neue sale del layout (--font-bebas-neue). */

/** Barlow: cuerpo (bajada 300, listas 400).
    Perf C-04 (2026-12-04): sin el 500 «por si se usa». Ningún texto de la home ni de Capacitaciones lo pide (medido en
    Chrome: recorridas enteras y con el zoom de una credencial abierto, document.fonts lo deja «unloaded» y ningún
    elemento ni ::before/::after computa Barlow ≥ 450): solo bajaba por el preload, compitiendo con la foto del hero.
    Si algún día un texto en --f-body necesita 500, volvé a sumar el archivo. */
export const barlow = localFont({
  src: [
    { path: '../../../../public/fonts/Barlow-300.woff2', weight: '300', style: 'normal' },
    { path: '../../../../public/fonts/Barlow-400.woff2', weight: '400', style: 'normal' },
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

/** JetBrains Mono 400 (rótulos; mismo archivo que el layout, un solo pedido). Sin el 500: igual que Barlow (C-04). */
export const jetBrains = localFont({
  src: [
    { path: '../../../../public/fonts/JetBrainsMono-400.woff2', weight: '400', style: 'normal' },
  ],
  variable: '--font-hn-mono',
  display: 'swap',
});

export const inicioFontVars = `${barlow.variable} ${barlowCondensed.variable} ${jetBrains.variable}`;
