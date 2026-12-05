import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import RouteIntl from '../../../i18n/RouteIntl';
import Navbar from '../../../components/layout/Navbar';
import TransitionZone from '../../../components/motion/TransitionZone';
import Skills from '../../../components/sections/Skills';
import Experience from '../../../components/sections/Experience';
import SiteFoot from '../../../components/v2/SiteFoot';
import RouteSceneHost from '../../../components/v2/scene/RouteSceneHost';
import { ROUTE_GALLERY_SCRIPT } from '../../../components/hero/senal/route-scene';
import { STK_V0 } from '../../../components/hero/senal/stack';
import { EXP_V2 } from '../../../content/v2/experiencia';
import { routeMetadata } from '../../../lib/routeMeta';
import { JsonLdScripts, breadcrumbJsonLd } from '../../../lib/jsonLd';
import { urlFor } from '../../../lib/routes';
import { PERSON_ID, type Locale } from '../../../lib/person';
// el CSS de las dos secciones del vivo, en el orden de la home publicada (origin/master page.tsx)
import '../../../components/sections/stack-senal.css';
import '../../../components/sections/stack-phone.css';
import '../../../components/sections/experience-senal.css';
import '../../../components/sections/experience-phone.css';
import './experiencia-route.css';

/* /[locale]/experiencia. Juan: «va a reemplazar la pestaña de Home y de capacitaciones, pero las otras van a quedar
   igual». La pestaña son las dos secciones de la home publicada (origin/master 47fe979), tal cual y en su orden: Stack
   (Skills) y Experience, con el copy de messages/*.json (skills.*, experience.*).
   2026-12-02: con la escena «Señal» como en el vivo. En escritorio ≥ 1024 (sin reduced motion, ?static ni GPU caída)
   RouteSceneHost monta la escena por pestaña con Stack y Experience (ext) y las dos zonas llevan data-route-zone: la red
   por capas (StackStage + network.js) y el ECG vertical (ExperienceStage + ecg.js). El guion usa las unidades de la home:
   la zona de Stack llega por abajo en u = STK_V0, igual que en la home publicada detrás de Video, así cada posición de
   scroll relativa a las secciones muestra el mismo cuadro que en el vivo. Sin tope práctico (UMAX): la pestaña termina
   con el ECG convergiendo en el punto, el cuadro en que en el vivo sube Contact. Sin escena (teléfono, reduced motion,
   ?static, sin GPU): el modo clásico (.sk-classic / .ex-classic) y en el teléfono stack-phone + el ECG SVG.
   De ExperienciaView v2 (sin montar) se conservan la meta y el H1 de la pestaña (content/v2/experiencia.ts), este
   último sólo para lectores de pantalla. */

/** el guion de la pestaña no se sostiene en ningún tramo: corre hasta el final de la página, como en la home */
const UMAX = 999;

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
    <RouteIntl locale={l} ns={['skills', 'experience', 'contact']}>
      <JsonLdScripts data={ld} />
      <a href="#content" className="skip-link">{t('skip_to_content')}</a>
      <Navbar route="experiencia" />
      <main id="content">
        <h1 className="sr-only">{EXP_V2[l].h1}</h1>
        {/* el lugar del menú fijo: un hermano en flujo (no padding de main) para que flowTop lo cuente */}
        <div className="xp-gap" aria-hidden="true" />
        {/* la capa fija de la escena (no ocupa lugar en el flujo) */}
        <RouteSceneHost u0={STK_V0} uMax={UMAX} ext />

        {/* Stack — como en la home publicada: fuera del card stack, en flujo normal. Con la escena es la red por capas
            (StackStage); sin ella, la grilla de grupos. data-route-land: llega por abajo en u = STK_V0. */}
        <div
          className="stack-zone"
          data-route-zone
          data-route-land
          data-route-u0={STK_V0}
          suppressHydrationWarning
          style={{ position: 'relative', zIndex: 40, overflow: 'visible' }}
        >
          <Skills />
        </div>

        {/* Experience — como en la home publicada: su TransitionZone, pegada a Stack (ExperienceStage mide v0 con el
            borde inferior de su hermano anterior). Con la escena, el ECG vertical; sin ella, el layout de columnas. */}
        <TransitionZone sectionId="experience" zIndex={50} overflowClip routeZone>
          <Experience />
        </TransitionZone>
        <script dangerouslySetInnerHTML={{ __html: ROUTE_GALLERY_SCRIPT }} />
      </main>
      <SiteFoot />
    </RouteIntl>
  );
}
