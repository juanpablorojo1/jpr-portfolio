import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Navbar from '../../../components/layout/Navbar';
import ExperienciaView from '../../../components/v2/experiencia/ExperienciaView';
import SiteFoot from '../../../components/v2/SiteFoot';
import { EXP_V2 } from '../../../content/v2/experiencia';
import { routeMetadata } from '../../../lib/routeMeta';
import { JsonLdScripts, breadcrumbJsonLd } from '../../../lib/jsonLd';
import { urlFor } from '../../../lib/routes';
import { PERSON_ID, type Locale } from '../../../lib/person';

/* /[locale]/experiencia (sitio v2, 2026-11-28): la sección Experiencia en vivo hecha pestaña, con el copy nuevo
   (contenido/2026-11-28-v2/experiencia.md, en content/v2/experiencia.ts). Server component, sin escena. Reemplazó al
   esqueleto de U1 (borrado en U6). */

type Props = { params: { locale: string } };
const PATH = '/experiencia';
const asLocale = (l: string): Locale | null => (l === 'es' || l === 'en' ? l : null);

export function generateMetadata({ params: { locale } }: Props): Metadata {
  const l = asLocale(locale);
  if (!l) return {};
  const { title, description } = EXP_V2[l].meta;
  return routeMetadata(l, PATH, title, description);
}

export default async function ExperienciaPage({ params: { locale } }: Props) {
  const l = asLocale(locale);
  if (!l) notFound();
  setRequestLocale(l);
  const t = await getTranslations({ locale: l, namespace: 'nav' });
  // BreadcrumbList + ProfilePage cuya entidad es el Person del layout (mismo @id), geo m1.
  const ld = [
    breadcrumbJsonLd(l, PATH, EXP_V2[l].label),
    { '@context': 'https://schema.org', '@type': 'ProfilePage', url: urlFor(l, PATH), inLanguage: l, mainEntity: { '@id': PERSON_ID } },
  ];
  return (
    <>
      <JsonLdScripts data={ld} />
      <a href="#content" className="skip-link">{t('skip_to_content')}</a>
      <Navbar route="experiencia" />
      <main id="content">
        <ExperienciaView locale={l} />
      </main>
      <SiteFoot />
    </>
  );
}
