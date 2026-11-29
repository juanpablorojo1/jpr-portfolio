import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Navbar from '../../components/layout/Navbar';
import SiteFoot from '../../components/v2/SiteFoot';
import HomeView, { type TabLink } from '../../components/v2/home/HomeView';
import { HOME } from '../../content/v2/home';
import { routeMetadata } from '../../lib/routeMeta';
import type { Locale } from '../../lib/person';

/* Home del sitio v2 (U3, 2026-11-28): editorial, estática y sin escena 3D (ni three, ni scene.js, ni canvas).
   Juan: «En el home vas a poner solamente animaciones GSAP» → el motion lo suma motion-designer sobre HomeView.
   Copy en content/v2/home.ts (textual de contenido/2026-11-28-v2/home.md).

   Anclas de la home de una sola página (publicada hasta 2026-11): el hash no llega al servidor, así que este script
   (corre al parsear, antes de pintar) manda cada sección mudada a su pestaña con location.replace. #about, #hero,
   #skills y #contact quedan en la home (trayectoria, hero, qué hago y contacto). */
const HASH_SCRIPT = `(function(){var m={'#projects':'/proyectos','#videos':'/videos','#video':'/videos','#experience':'/experiencia'};var h=location.hash;var l=location.pathname.split('/')[1]==='es'?'es':'en';if(h==='#capacitaciones'){location.replace('/es/capacitaciones');return;}var p=m[h];if(p)location.replace('/'+l+p);})();`;

type Props = { params: { locale: string } };

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const c = HOME[locale as Locale] ?? HOME.en;
  const meta = routeMetadata(locale as Locale, '', c.meta.title, c.meta.description);
  // routeMetadata reemplaza openGraph/twitter enteros: se repone la imagen OG del layout
  return {
    ...meta,
    openGraph: { ...meta.openGraph, siteName: 'Juan Pablo Rojo', type: 'website', locale: locale === 'en' ? 'en_US' : 'es_AR', images: [{ url: '/og/og-image.png', width: 1200, height: 630, alt: c.meta.title }] },
    twitter: { ...meta.twitter, card: 'summary_large_image', images: ['/og/og-image.png'] },
  };
}

export default async function HomePage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations({ locale, namespace: 'nav' });
  const L = `/${locale}`;
  const esOnly = locale === 'es' ? undefined : 'es';
  const tabLinks: Record<'training' | 'projects' | 'video' | 'experience' | 'resources', TabLink> = {
    training: { href: '/es/capacitaciones', label: t('training'), hrefLang: esOnly },
    projects: { href: `${L}/proyectos`, label: t('projects') },
    video: { href: `${L}/videos`, label: t('video') },
    experience: { href: `${L}/experiencia`, label: t('experience') },
    resources: { href: '/es/recursos', label: t('resources'), hrefLang: esOnly },
  };
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: HASH_SCRIPT }} />
      <a href="#content" className="skip-link">{t('skip_to_content')}</a>
      <Navbar route="home" />
      <main id="content">
        <HomeView c={HOME[loc]} locale={loc} tabLinks={tabLinks} />
      </main>
      <SiteFoot />
    </>
  );
}
