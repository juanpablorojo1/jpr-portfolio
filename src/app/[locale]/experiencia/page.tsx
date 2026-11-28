import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Navbar from '../../../components/layout/Navbar';
import ExperienciaSkeleton from '../../../components/v2/ExperienciaSkeleton';
import SiteFoot from '../../../components/v2/SiteFoot';
import { routeMetadata } from '../../../lib/routeMeta';
import type { Locale } from '../../../lib/person';

/* /[locale]/experiencia (sitio v2): ESQUELETO TEMPORAL. La sección Experience de la home publicada, sin escena. La página
   la construye el worktree B (U3/U5, components/v2/experiencia/). */

type Props = { params: { locale: string } };

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'experience.page' });
  return routeMetadata(locale as Locale, '/experiencia', t('meta_title'), t('meta_description'));
}

export default async function ExperienciaPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'nav' });
  return (
    <>
      <a href="#content" className="skip-link">{t('skip_to_content')}</a>
      <Navbar route="experiencia" />
      <main id="content">
        {/* titular de la pestaña (la sección mudada abre con su rótulo); la página final lo diseña */}
        <h1 className="sr-only">{t('experience')}</h1>
        <ExperienciaSkeleton />
      </main>
      <SiteFoot />
    </>
  );
}
