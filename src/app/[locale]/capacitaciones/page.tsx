import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Navbar from '../../../components/layout/Navbar';
import CapacitacionesView from '../../../components/v2/capacitaciones/CapacitacionesView';
import { CAP_V2 } from '../../../content/v2/capacitaciones';
import { routeMetadata } from '../../../lib/routeMeta';
import { jsonLdString, personRef, type Locale } from '../../../lib/person';
import { urlFor } from '../../../lib/routes';

/* /[locale]/capacitaciones (sitio v2). Desde 2026-12-01 es la dirección «C, Bento» (maqueta noche-5/ct2/c; Juan: «Pasala
   al sitio»). ES y EN con el mismo slug (copy EN de contenido/2026-11-28-v2/capacitaciones.md). Desde U7 (geo M1-A)
   /en/capacitaciones se sirve: next.config.mjs ya no la redirige a /es. Sin SiteFoot: la vista trae el pie de la maqueta
   (Email, LinkedIn, WhatsApp, Instagram), como la home noche. */

type Props = { params: { locale: string } };
const PATH = '/capacitaciones';

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: 'es' }, { locale: 'en' }];
}

const asLocale = (l: string): Locale | null => (l === 'es' || l === 'en' ? l : null);

export function generateMetadata({ params: { locale } }: Props): Metadata {
  const l = asLocale(locale);
  if (!l) return {};
  const { title, description } = CAP_V2[l].meta;
  return routeMetadata(l, PATH, title, description);
}

/* Service (textual del copy §8, tercera persona; sin catálogo ni precios) + BreadcrumbList. El Person va en el layout.
   name = serviceType (geo m3: el H1 está en primera persona). Sin areaServed: ninguna fuente dice dónde se dictan. */
function jsonLd(l: Locale) {
  const C = CAP_V2[l];
  const self = urlFor(l, PATH);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${self}#service`,
      name: C.serviceType,
      serviceType: C.serviceType,
      description: C.serviceDescription,
      url: self,
      inLanguage: l,
      provider: personRef(),
      audience: { '@type': 'BusinessAudience', audienceType: C.audience },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: C.breadcrumbHome, item: urlFor(l, '') },
        { '@type': 'ListItem', position: 2, name: C.label, item: self },
      ],
    },
  ];
}

export default async function CapacitacionesPage({ params: { locale } }: Props) {
  const l = asLocale(locale);
  if (!l) notFound();
  setRequestLocale(l);
  const t = await getTranslations({ locale: l, namespace: 'nav' });
  const ta = await getTranslations({ locale: l, namespace: 'about' });
  return (
    <>
      {jsonLd(l).map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />
      ))}
      <a href="#content" className="skip-link">{t('skip_to_content')}</a>
      <Navbar route="capacitaciones" />
      <main id="content">
        <CapacitacionesView locale={l} photoAlt={ta('photo_alt')} />
      </main>
    </>
  );
}
