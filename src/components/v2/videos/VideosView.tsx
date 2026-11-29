'use client';

/* /[locale]/videos (sitio v2, U4 2026-11-28). Juan: «la pestaña de videos también va a ser igual, pero la vas a mejorar».
   La sección Video de la home publicada (el Tambor 360) mudada a su pestaña, sobre la escena «Señal» montada por ruta:
   - escritorio ≥ 1024 con la escena: la intro de la pestaña (titular sobre el negro, se despide con el scroll) y el
     tramo del Tambor del guion: u0 = GAL_END (la línea roja sola al final del riel) → la señal corre por el piso → el
     anillo y las caras se encienden → estadía frente al tambor. El guion se sostiene en la estadía (uMax = FBF_STAY[1]):
     en la pestaña no hay Stack detrás, así que el tambor no se apaga; sube el colofón (cómo se hizo + stack) opaco y la
     escena se pausa cuando lo tapa todo (cover).
   - teléfono (< 1024): la intro visible y el Tambor en CSS 3D (VideosPhone), con el dedo.
   - escritorio sin escena (reduced motion, ?static, sin GPU): la intro sólo para lectores de pantalla y las tarjetas. */

import { useTranslations } from 'next-intl';
import Videos from '../../sections/Videos';
import RouteSceneHost from '../scene/RouteSceneHost';
import SoundToggle from '../../ui/SoundToggle';
import StackBadge from '../../ui/StackBadge';
import { GAL_END } from '../../hero/senal/gallery';
import { FBF_STAY } from '../../hero/senal/frames';
import { ROUTE_GALLERY_SCRIPT } from '../../hero/senal/route-scene';
import { VIDEOS } from '../../../lib/content';
import '../../sections/videos-senal.css';
import '../../sections/videos-phone.css';
import '../proyectos/proyectos.css';
import './videos.css';

/** el guion de la pestaña arranca donde la vitrina deja la línea roja sola al final del riel */
const U0 = GAL_END;
const INTRO_OUT = [0.18, 0.5] as const;
/** R-02: la escena se apaga con el scroll mientras el colofón sube del 70 % al 40 % del alto; ahí se pausa (cover) */
const FADE_OUT = [0.7, 0.4] as const;

export default function VideosView() {
  const t = useTranslations('videos');
  return (
    <>
      {/* la intro se queda mientras la señal corre por el vacío hacia el tambor y se va antes de que se encienda */}
      {/* pausa (escena y videos) cuando el bloque opaco del colofón pasa el 40 % del cuadro, con la escena ya apagada */}
      <RouteSceneHost u0={U0} uMax={FBF_STAY[1]} cover=".vv-more-in" coverMargin="10000% 0px -60% 0px" fadeOut={FADE_OUT} introOut={INTRO_OUT} />
      <section className="pv-intro vv-intro" data-route-zone data-route-intro aria-labelledby="vv-h1" suppressHydrationWarning>
        <p className="pv-kicker vv-kicker"><span className="pv-dot" aria-hidden="true" />{t('page.kicker', { n: String(VIDEOS.length).padStart(2, '0') })}</p>
        <h1 id="vv-h1" className="pv-title vv-title font-display">{t('page.h1')}</h1>
        <p className="vv-lede">{t('page.lede').replace('Claude Code', 'Claude Code')}</p>
        <div className="pv-foot vv-foot" aria-hidden="true">
          <span className="pv-cue">{t('page.scroll')}<i /></span>
        </div>
      </section>
      <div
        className="fbf-zone pv-videos"
        data-section="videos"
        data-route-zone
        data-route-land
        data-route-u0={U0}
        suppressHydrationWarning
        style={{ position: 'relative', zIndex: 40, overflow: 'visible' }}
      >
        <Videos inTab />
        {/* colofón: después del Tambor sube opaco (sólo con la escena; sin ella, las tarjetas ya lo llevan) */}
        <section className="vv-more" aria-label={t('page.more')}>
          <div className="vv-more-in">
            <p className="vv-more-k"><span className="pv-dot" aria-hidden="true" />{t('page.more')}</p>
            <p className="vv-note">{t('note')}</p>
            <div className="vv-stack">
              <p className="vv-stack-l">{t('stack_label')}</p>
              <div className="vv-badges">
                {(t.raw('stack') as string[]).map((tool) => <StackBadge key={tool} label={tool} />)}
              </div>
            </div>
          </div>
        </section>
      </div>
      <script dangerouslySetInnerHTML={{ __html: ROUTE_GALLERY_SCRIPT }} />
      <SoundToggle />
    </>
  );
}
