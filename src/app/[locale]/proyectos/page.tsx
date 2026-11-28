import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Navbar from '../../../components/layout/Navbar';
import ProyectosView from '../../../components/v2/proyectos/ProyectosView';
import SiteFoot from '../../../components/v2/SiteFoot';
import { routeMetadata } from '../../../lib/routeMeta';
import type { Locale } from '../../../lib/person';

/* /[locale]/proyectos (sitio v2, 2026-11-28): la sección Proyectos de la home publicada, mudada a su pestaña con la escena
   «Señal» montada por ruta (ProyectosView). Mismo slug en ES y EN. */

type Props = { params: { locale: string } };

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'projects.page' });
  return routeMetadata(locale as Locale, '/proyectos', t('meta_title'), t('meta_description'));
}

export default async function ProyectosPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'nav' });
  return (
    <>
      <a href="#content" className="skip-link">{t('skip_to_content')}</a>
      <Navbar route="proyectos" />
      <main id="content">
        <ProyectosView />
      </main>
      <SiteFoot />
    </>
  );
}
