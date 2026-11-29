'use client';

/* Sitio v2: anfitrión de la escena «Señal» en una pestaña (/proyectos; /videos lo puede usar con u0 en el tramo del Tambor).
   Es la capa fija del canvas (detrás de las zonas: z 5) y del grano. Toma como zonas todo lo que lleva data-route-zone;
   la que lleva además data-route-land marca el guion: llega arriba en u = 1 (land = su tope − 1 viewport), como Projects
   en la home de una sola página. El controlador es hero/senal/route-scene.ts; la escena, scene.js en modo `route`. */

import { useEffect, useRef } from 'react';
import { initRouteScene, flowTop } from '../../hero/senal/route-scene';
import '../../hero/senal/senal.css';
import './route-scene.css';

type Props = {
  /** tope del guion (u) */
  uMax: number;
  u0?: number;
  /** selector de lo que, al cubrir el viewport entero, pausa la escena */
  cover?: string;
  /** Stack / Experience / Contact (no en /proyectos) */
  ext?: boolean;
  /** al pausarse por cover, la capa de la escena se funde a negro (no queda un cuadro congelado a medio tapar) */
  fadeOnCover?: boolean;
  /** rootMargin del observador de cover (route-scene.ts) */
  coverMargin?: string;
  /** despedida de la intro [empieza, termina], en viewports de scroll desde el comienzo del guion (u0) */
  introOut?: readonly [number, number];
};

export default function RouteSceneHost({ uMax, u0 = 0, cover, coverMargin, fadeOnCover = false, ext = false, introOut = [0.12, 0.32] }: Props) {
  const [outA, outB] = introOut;
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const zones = Array.from(document.querySelectorAll<HTMLElement>('[data-route-zone]'));
    const landZone = zones.find((z) => z.hasAttribute('data-route-land')) ?? zones[zones.length - 1];
    let land = 0;
    const measure = () => { land = landZone ? flowTop(landZone) - innerHeight : 0; };
    measure();
    const ro = new ResizeObserver(measure);
    zones.forEach((z) => ro.observe(z));
    addEventListener('resize', measure);

    // la intro de la pestaña (titular sobre la recta) se despide como el About: por scroll real, antes de que la recta
    // se recoja hacia la primera laptop (GAL_ABOUT_OUT 0,35)
    const intro = document.querySelector<HTMLElement>('[data-route-intro]');
    let raf = 0;
    const fade = () => {
      raf = 0;
      if (!intro) return;
      // relativo al comienzo del guion de la pestaña (u0): /proyectos arranca en 0, /videos en el final de la vitrina
      const du = (scrollY - land) / innerHeight;
      const k = Math.min(1, Math.max(0, (du - outA) / (outB - outA)));
      intro.style.setProperty('--pv-out', (k * k * (3 - 2 * k)).toFixed(3));
      intro.toggleAttribute('data-out', k >= 1);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(fade); };
    addEventListener('scroll', onScroll, { passive: true });
    fade();

    const stop = initRouteScene(root, {
      zones,
      cover: cover ? document.querySelector<HTMLElement>(cover) : null,
      coverMargin,
      land: () => land,
      u0,
      uMax,
      ext,
    });
    return () => {
      stop();
      ro.disconnect();
      removeEventListener('resize', measure);
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [uMax, u0, cover, coverMargin, ext, outA, outB]);

  // ROUTE_GALLERY_SCRIPT (route-scene.ts) va en la página DESPUÉS de las zonas: corre al parsear, antes del primer pintado
  return (
    <div id="senal" ref={ref} className={fadeOnCover ? 'senal pv-host pv-host--fade' : 'senal pv-host'} aria-hidden="true" suppressHydrationWarning>
      <canvas className="senal-intro" />
      <div className="grain" />
      <div className="senal-hud" hidden />
    </div>
  );
}
