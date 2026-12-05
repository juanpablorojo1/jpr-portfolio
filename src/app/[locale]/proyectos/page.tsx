import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import RouteIntl from '../../../i18n/RouteIntl';
import Navbar from '../../../components/layout/Navbar';
import ProyectosView from '../../../components/v2/proyectos/ProyectosView';
import SiteFoot from '../../../components/v2/SiteFoot';
import { routeMetadata } from '../../../lib/routeMeta';
import { JsonLdScripts, breadcrumbJsonLd } from '../../../lib/jsonLd';
import { urlFor } from '../../../lib/routes';
import type { Locale } from '../../../lib/person';

/* /[locale]/proyectos (sitio v2): la sección Proyectos de la home publicada (origin/master 47fe979), tal cual, en su
   pestaña con la escena «Señal» montada por ruta (ProyectosView). Mismo slug en ES y EN. El H1 de la pestaña va sólo para
   lectores de pantalla: la sección del vivo abre con su rótulo «Proyectos». */

type Props = { params: { locale: string } };
const PATH = '/proyectos';

/* Las fichas en el orden del HTML del vivo (#pj-01…#pj-05). El nombre de cada una es su título. */
const PROJECT_KEYS = ['traumavision', 'eleven', 'hackathon', 'kibbo', 'leex'] as const;

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'projects.page' });
  return routeMetadata(locale as Locale, PATH, t('meta_title'), t('meta_description'));
}

export default async function ProyectosPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'nav' });
  const tp = await getTranslations({ locale, namespace: 'projects' });
  const l = locale as Locale;
  // BreadcrumbList + ItemList de las fichas (geo m1): sin author ni creator con cargo.
  const ld = [
    breadcrumbJsonLd(l, PATH, t('projects')),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: tp('page.h1'),
      itemListElement: PROJECT_KEYS.map((k, i) => ({
        '@type': 'ListItem', position: i + 1, name: tp(`${k}.title`), url: `${urlFor(l, PATH)}#pj-0${i + 1}`,
      })),
    },
  ];
  return (
    <RouteIntl locale={locale} ns={['projects', 'sound', 'contact']}>
      <JsonLdScripts data={ld} />
      <a href="#content" className="skip-link">{t('skip_to_content')}</a>
      <Navbar route="proyectos" />
      <main id="content">
        <h1 className="sr-only">{tp('page.h1')}</h1>
        <ProyectosView />
      </main>
      <SiteFoot />
    </RouteIntl>
  );
}
