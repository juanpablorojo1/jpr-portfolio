'use client';

/* Pie de las pestañas del sitio v2 (el mismo de /es/recursos y /es/capacitaciones: logo, «hecho con», ©). Opaco y por
   encima de la capa de la escena (RouteSceneHost, z 5). */
import { useLocale, useTranslations } from 'next-intl';
import LogoMark from '../layout/LogoMark';

export default function SiteFoot() {
  const t = useTranslations('contact');
  const locale = useLocale();
  return (
    <footer className="relative z-[40] bg-bg" data-site-foot>
      <div className="mx-[5.5vw] pb-24 lg:pb-12 border-t border-border pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <a href={`/${locale}`} aria-label={t('logo_alt')} className="inline-flex h-7 text-white opacity-60 hover:opacity-100 focus-visible:opacity-100 transition-opacity [&>svg]:h-full [&>svg]:w-auto">
          <LogoMark idSuffix="-site-foot" />
        </a>
        <p className="font-mono text-xs text-muted hidden sm:block">{t('built_with')}</p>
        <p className="font-mono text-xs text-muted">{t('copyright')}</p>
      </div>
    </footer>
  );
}
