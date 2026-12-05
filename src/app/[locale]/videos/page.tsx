import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import RouteIntl from '../../../i18n/RouteIntl';
import Navbar from '../../../components/layout/Navbar';
import VideosView from '../../../components/v2/videos/VideosView';
import SiteFoot from '../../../components/v2/SiteFoot';
import { routeMetadata } from '../../../lib/routeMeta';
import { JsonLdScripts, breadcrumbJsonLd } from '../../../lib/jsonLd';
import { VIDEOS } from '../../../lib/content';
import { SITE_URL } from '../../../lib/site';
import type { Locale } from '../../../lib/person';

/* /[locale]/videos: la sección Video de la home publicada (origin/master 47fe979), tal cual, en su pestaña (VideosView).
   El H1 de la pestaña va sólo para lectores de pantalla (el nombre de la pestaña): la sección del vivo abre con su
   rótulo «Motion y video». */

type Props = { params: { locale: string } };

/* VideoObject (geo m8, APUESTA: /videos es una galería, no una página de un solo video). uploadDate = el día en que el
   archivo entró al repo (git log --diff-filter=A, medido en U7). Sin reel_3d: su archivo es una copia del 05 hasta que
   exista el reel 04 (lib/content.ts). Al sumar un video, sumá su fecha acá o queda fuera del JSON-LD. */
const UPLOADED: Record<string, string> = {
  leex_bids_demo: '2026-10-15', leex_kibbo_trailer: '2026-10-15',
  reel_type: '2026-10-14', reel_liquid: '2026-10-14', reel_ui: '2026-10-14', reel_sting: '2026-10-14',
  b6_story: '2026-09-30', kibbo_film: '2026-09-30', v8v_cpr: '2026-09-30', mri_explainer: '2026-09-30', model_comparison: '2026-09-30',
};
/** «1:22» (la duración de la tarjeta) → «PT1M22S» */
const isoDuration = (d: string) => { const [m, s] = d.split(':').map(Number); return `PT${m ? `${m}M` : ''}${s}S`; };

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'videos.page' });
  return routeMetadata(locale as Locale, '/videos', t('meta_title'), t('meta_description'));
}

export default async function VideosPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'nav' });
  const tv = await getTranslations({ locale, namespace: 'videos' });
  const items = VIDEOS.filter((v) => UPLOADED[v.id]);
  const videoList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((v, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'VideoObject',
        name: tv(`items.${v.id}.title`),
        description: tv(`items.${v.id}.caption`),
        thumbnailUrl: `${SITE_URL}${v.poster}`,
        contentUrl: `${SITE_URL}${v.src}`,
        uploadDate: UPLOADED[v.id],
        duration: isoDuration(v.duration),
        width: v.width,
        height: v.height,
      },
    })),
  };
  return (
    <RouteIntl locale={locale} ns={['videos', 'sound', 'contact']}>
      <JsonLdScripts data={[breadcrumbJsonLd(locale as Locale, '/videos', t('video')), videoList]} />
      <a href="#content" className="skip-link">{t('skip_to_content')}</a>
      <Navbar route="videos" />
      <main id="content">
        <h1 className="sr-only">{t('video')}</h1>
        <VideosView />
      </main>
      <SiteFoot />
    </RouteIntl>
  );
}
