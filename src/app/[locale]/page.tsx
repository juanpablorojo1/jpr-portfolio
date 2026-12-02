import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Navbar from '../../components/layout/Navbar';
import InicioView from '../../components/v2/inicio/InicioView';
import { HOME } from '../../content/v2/home';
import { routeMetadata } from '../../lib/routeMeta';
import { jsonLdString, type Locale } from '../../lib/person';
import { SITE_URL } from '../../lib/site';

/* Home «noche» (2026-11-30, rama home-noche): la maqueta aprobada noche-5 montada acá, en la misma page, para conservar
   generateMetadata/routeMetadata (title, description, canonical, hreflang, OG) y el Person del layout (geo B-01).
   Contenido y ganchos de motion: components/v2/inicio/InicioView.tsx. Reemplaza a la home editorial de v2 (U3).
   Sin SiteFoot: el cierre (#contact) trae su propio pie, como la maqueta.

   Anclas de la home de una sola página (publicada hasta 2026-11): el hash no llega al servidor, así que este script
   (corre al parsear, antes de pintar) manda cada sección mudada a su pestaña con location.replace. #about, #hero y
   #contact quedan en la home (home noche: #about = el párrafo «quién es» del cierre, #hero, #contact = el cierre; geo
   I-10). #skills (el Stack) y #experience van a su bloque en /experiencia (geo P1-2 y m-M2, 2026-12-02; «Qué hago hoy»
   pasó a ser #hoy para no atrapar el #skills viejo). Las fichas #pj-01…05 de la home vieja
   van a la misma ficha en /proyectos, que conserva la numeración del vivo (2026-12-02: 01 TraumaVision, 02 Eleven,
   03 Rocking the Industry, 04 KIBBO, 05 Licitaciones). */
const HASH_SCRIPT = `(function(){var m={'#projects':'/proyectos','#videos':'/videos','#video':'/videos','#experience':'/experiencia#experience','#skills':'/experiencia#skills','#capacitaciones':'/capacitaciones','#pj-01':'/proyectos#pj-01','#pj-02':'/proyectos#pj-02','#pj-03':'/proyectos#pj-03','#pj-04':'/proyectos#pj-04','#pj-05':'/proyectos#pj-05'};var h=location.hash;var l=location.pathname.split('/')[1]==='es'?'es':'en';var p=m[h];if(p)location.replace('/'+l+p);})();`;

type Props = { params: { locale: string } };

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const c = HOME[locale as Locale] ?? HOME.en;
  return routeMetadata(locale as Locale, '', c.meta.title, c.meta.description);
}

/** geo I-11: el nombre del sitio para Google (site names). Sólo en la home. */
const WEBSITE_LD = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Juan Pablo Rojo', url: `${SITE_URL}/` };

export default async function HomePage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'nav' });
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: HASH_SCRIPT }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(WEBSITE_LD) }} />
      <a href="#content" className="skip-link">{t('skip_to_content')}</a>
      <Navbar route="home" />
      <main id="content">
        <InicioView locale={locale} />
      </main>
    </>
  );
}
