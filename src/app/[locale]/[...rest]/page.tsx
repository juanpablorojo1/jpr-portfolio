import { notFound } from 'next/navigation';

/* Toda ruta que no existe bajo /es o /en cae acá y muestra [locale]/not-found.tsx con el idioma de la URL (patrón de
   next-intl). Perf (2026-12-04, C-01): así el not-found raíz no necesita headers() y las páginas se prerenderizan. */
export default function CatchAll() {
  notFound();
}
