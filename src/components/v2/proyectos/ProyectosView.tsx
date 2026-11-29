'use client';

/* /[locale]/proyectos (sitio v2, 2026-11-28). Juan: «La pestaña de proyectos va a ser igual que la del home que estaba en
   vivo antes. Es decir, la laptop que viaja.» La sección Projects de la home publicada, mudada tal cual:
   - escritorio ≥ 1024 con la escena: la vitrina (cinco laptops que viajan, el relevo, el sonido, la ficha) sobre la
     escena «Señal» montada por pestaña (RouteSceneHost). Antes de la vitrina, en lugar del About, la intro de la pestaña:
     el titular apoyado en la recta roja (la misma pose del About: [data-senal-rail] al 44 % del alto), que se despide
     con el scroll justo antes de que la recta se recoja hacia la primera laptop.
   - teléfono y sin escena: la «Vitrina» vertical de siempre (índice + fichas), con la intro sólo para lectores de pantalla. */

import { useTranslations } from 'next-intl';
import Projects from '../../sections/Projects';
import TransitionZone from '../../motion/TransitionZone';
import RouteSceneHost from '../scene/RouteSceneHost';
import SoundToggle from '../../ui/SoundToggle';
import { GAL_TAB_END, galTabWarp } from '../../hero/senal/gallery';
import { ROUTE_GALLERY_SCRIPT } from '../../hero/senal/route-scene';
import '../../sections/projects-senal.css';
import '../../ui/project-demo.css';
import './proyectos.css';

/** fichas en la pestaña: las cinco laptops + Hackathon + el bot de LEEX (Projects.tsx) */
const COUNT = 7;

export default function ProyectosView() {
  const t = useTranslations('projects.page');
  return (
    <>
      <RouteSceneHost uMax={GAL_TAB_END} cover=".pj-more" warp={galTabWarp} />
      <section className="pv-intro" data-route-zone data-route-intro aria-labelledby="pv-h1" suppressHydrationWarning>
        <p className="pv-kicker"><span className="pv-dot" aria-hidden="true" />{t('count', { n: String(COUNT).padStart(2, '0') })}</p>
        <h1 id="pv-h1" className="pv-title font-display">{t('h1')}</h1>
        <span className="pv-rail" data-senal-rail aria-hidden="true" />
        <div className="pv-foot" aria-hidden="true">
          <span className="pv-cue">{t('scroll')}<i /></span>
        </div>
      </section>
      <TransitionZone sectionId="projects" zIndex={30} overflowClip routeZone>
        <Projects />
      </TransitionZone>
      <script dangerouslySetInnerHTML={{ __html: ROUTE_GALLERY_SCRIPT }} />
      <SoundToggle />
    </>
  );
}
