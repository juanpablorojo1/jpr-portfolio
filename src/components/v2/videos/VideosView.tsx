'use client';

/* /[locale]/videos. Juan (2026-12-02): «va a reemplazar la pestaña de Home y de capacitaciones, pero las otras van a
   quedar igual». La sección Video de la home publicada (origin/master 47fe979), tal cual: el Tambor 360 con su rótulo,
   sus textos y su motion. Lo único propio de la pestaña es lo que necesita para existir como ruta:
   - el lugar del menú fijo (.vv-gap, un hermano en flujo: flowTop lo cuenta);
   - escritorio ≥ 1024 con la escena: la escena «Señal» montada por pestaña (RouteSceneHost). El guion usa las unidades
     de la home: la zona llega por abajo en u = FBF_V0, como Video detrás de Projects en el vivo, así cada posición de
     scroll relativa a la sección da el mismo cuadro que en el vivo (la pestaña abre en el cuadro en que el vivo llega a
     #videos). Sin Stack detrás (ext false): el guion corre hasta FBF_END, las caras se apagan hacia el anillo como en
     el vivo y entra el pie de la pestaña;
   - teléfono y sin escena: el Tambor CSS 3D (VideosPhone) y las tarjetas del vivo. */

import Videos from '../../sections/Videos';
import RouteSceneHost from '../scene/RouteSceneHost';
import SoundToggle from '../../ui/SoundToggle';
import { FBF_V0, FBF_END } from '../../hero/senal/frames';
import { ROUTE_GALLERY_SCRIPT } from '../../hero/senal/route-scene';
import '../../sections/videos-senal.css';
import '../../sections/videos-phone.css';
import './videos.css';

export default function VideosView() {
  return (
    <>
      {/* el lugar del menú fijo */}
      <div className="vv-gap" aria-hidden="true" />
      <RouteSceneHost u0={FBF_V0} uMax={FBF_END} />
      <div
        className="fbf-zone"
        data-section="videos"
        data-route-zone
        data-route-land
        data-route-u0={FBF_V0}
        suppressHydrationWarning
        style={{ position: 'relative', zIndex: 40, overflow: 'visible' }}
      >
        <Videos />
      </div>
      <script dangerouslySetInnerHTML={{ __html: ROUTE_GALLERY_SCRIPT }} />
      <SoundToggle />
    </>
  );
}
