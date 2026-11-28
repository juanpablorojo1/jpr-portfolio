'use client';

/* /[locale]/videos (sitio v2). La sección Video de la home publicada, en su layout sin escena: en escritorio la grilla
   de tarjetas (.fv-stack) y en el teléfono el Tambor en CSS 3D (VideosPhone). U4 suma el Tambor 3D sobre la escena por
   ruta: <RouteSceneHost u0={…} uMax={FBF_END} cover=…/> con la zona .fbf-zone marcada data-route-zone (03-tech §25). */
import Videos from '../../sections/Videos';
import SoundToggle from '../../ui/SoundToggle';
import '../../sections/videos-senal.css';
import '../../sections/videos-phone.css';

export default function VideosView() {
  return (
    <>
      <div className="fbf-zone pv-videos" data-section="videos" style={{ position: 'relative', zIndex: 40, overflow: 'visible' }}>
        <Videos />
      </div>
      <SoundToggle />
    </>
  );
}
