import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Navbar from '../../../components/layout/Navbar';
import VideosView from '../../../components/v2/videos/VideosView';
import SiteFoot from '../../../components/v2/SiteFoot';
import { routeMetadata } from '../../../lib/routeMeta';
import { JsonLdScripts, breadcrumbJsonLd } from '../../../lib/jsonLd';
import type { Locale } from '../../../lib/person';

/* /[locale]/videos (sitio v2): la sección Video de la home publicada, por ahora sin la escena (escritorio: las tarjetas
   de siempre sin escena; teléfono: el Tambor en CSS 3D). El Tambor 3D sobre la escena por ruta lo monta U4. */

type Props = { params: { locale: string } };

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'videos.page' });
  return routeMetadata(locale as Locale, '/videos', t('meta_title'), t('meta_description'));
}

export default async function VideosPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'nav' });
  return (
    <>
      <JsonLdScripts data={[breadcrumbJsonLd(locale as Locale, '/videos', t('video'))]} />
      <a href="#content" className="skip-link">{t('skip_to_content')}</a>
      <Navbar route="videos" />
      <main id="content">
        <VideosView />
      </main>
      <SiteFoot />
    </>
  );
}
