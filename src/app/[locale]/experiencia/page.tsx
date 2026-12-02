import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Navbar from '../../../components/layout/Navbar';
import TransitionZone from '../../../components/motion/TransitionZone';
import Skills from '../../../components/sections/Skills';
import Experience from '../../../components/sections/Experience';
import SiteFoot from '../../../components/v2/SiteFoot';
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

/* /[locale]/experiencia (2026-12-01, «Opción A»). Juan: «va a reemplazar la pestaña de Home y de capacitaciones, pero las
   otras van a quedar igual». La pestaña son las dos secciones de la home publicada, tal cual y en su orden: Stack
   (Skills) y Experience, con el copy de messages/*.json (skills.*, experience.*: ya con las correcciones de Juan).
   Sin escena: ninguna zona lleva data-gallery (no hay GALLERY_SCRIPT ni data-route-zone), así que en escritorio es el
   modo clásico (.sk-classic / .ex-classic con su GSAP de siempre) y en el teléfono stack-phone + el ECG SVG.
   El rediseño v2 (components/v2/experiencia/ExperienciaView) queda en el repo sin montar. De él se conservan la meta y
   el H1 de la pestaña (content/v2/experiencia.ts), este último sólo para lectores de pantalla. */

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
      <main id="content" className="xp-route">
        <h1 className="sr-only">{EXP_V2[l].h1}</h1>

        {/* Stack — como en la home publicada: fuera del card stack, en flujo normal (sin escena: la grilla de grupos) */}
        <div className="stack-zone" style={{ position: 'relative', zIndex: 40, overflow: 'visible' }}>
          <Skills scene={false} />
        </div>

        {/* Experience — como en la home publicada: su TransitionZone (sin escena: el layout de columnas) */}
        <TransitionZone sectionId="experience" zIndex={50} overflowClip>
          <Experience scene={false} />
        </TransitionZone>
      </main>
      <SiteFoot />
    </>
  );
}
