'use client';

import { useLocale, useTranslations } from 'next-intl';

/* Selector EN / ES del menú «Señal». Links planos (nunca router.replace ni usePathname).
   path (sitio v2): la pestaña en el otro idioma ('/proyectos' → /en/proyectos y /es/proyectos); sin path, la home.
   esPath (F-02): destino propio del «ES» en las páginas que sólo existen en español (recursos): la misma página.
   Estilos en components/layout/navbar.css (.jnav-lang). */
export default function LanguageSelector({ path = '', esPath }: { path?: string; esPath?: string }) {
  const locale = useLocale();
  const t = useTranslations('nav');

  return (
    <div className="jnav-lang">
      <a
        href={`/en${path}`}
        hrefLang="en"
        aria-label={t('lang_en_aria')}
        aria-current={locale === 'en' ? 'true' : undefined}
      >
        <span lang="en">EN</span>
      </a>
      <span className="jnav-lang-sep" aria-hidden="true">/</span>
      <a
        href={`/es${esPath ?? path}`}
        hrefLang="es"
        aria-label={t('lang_es_aria')}
        aria-current={locale === 'es' ? 'true' : undefined}
      >
        <span lang="es">ES</span>
      </a>
    </div>
  );
}
