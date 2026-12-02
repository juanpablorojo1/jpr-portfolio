'use client';

/* /[locale]/proyectos. Juan (2026-12-02): «va a reemplazar la pestaña de Home y de capacitaciones, pero las otras van a
   quedar igual». La sección Projects de la home publicada (origin/master 47fe979), tal cual: las mismas cinco fichas en
   el mismo orden, los mismos textos y el mismo motion.
   - escritorio ≥ 1024 con la escena: la vitrina del vivo (cuatro laptops que viajan, el relevo, el sonido, la ficha)
     sobre la escena «Señal» montada por pestaña (RouteSceneHost). La pestaña abre en el cuadro en que el vivo llega a
     Projects con el ancla (#projects, 65 px antes de la zona arriba: la laptop de TraumaVision cerrada, se abre con el primer scroll; D-02) y termina en el tope GAL_TAB_END,
     con el pie de la pestaña.
   - teléfono y sin escena: la «Vitrina» vertical del vivo (índice + fichas). */

import Projects from '../../sections/Projects';
import TransitionZone from '../../motion/TransitionZone';
import RouteSceneHost from '../scene/RouteSceneHost';
import SoundToggle from '../../ui/SoundToggle';
import { GAL_TAB_END } from '../../hero/senal/gallery';
import { ROUTE_GALLERY_SCRIPT } from '../../hero/senal/route-scene';
import '../../sections/projects-senal.css';
import '../../ui/project-demo.css';
import './proyectos.css';

export default function ProyectosView() {
  return (
    <>
      {/* D-04: el póster sigue al scroll mientras la galería se arma: tapa cerrada en 0, abierta a los 65 px (el hueco) */}
      <RouteSceneHost uMax={GAL_TAB_END} poster="/senal/poster-proyectos.webp" posterOpen={{ src: '/senal/poster-proyectos-abierta.webp', at: 65 }} />
      {/* D-02: el scroll 0 de la pestaña es el cuadro en que aterriza el ancla del vivo (65 px antes del tope de la zona) */}
      <div className="pv-land-gap" aria-hidden="true" />
      <TransitionZone sectionId="projects" zIndex={30} overflowClip routeZone>
        <Projects />
      </TransitionZone>
      <script dangerouslySetInnerHTML={{ __html: ROUTE_GALLERY_SCRIPT }} />
      <SoundToggle />
    </>
  );
}
