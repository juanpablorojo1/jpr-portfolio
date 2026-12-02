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
  /** R-02: la capa de la escena se apaga con el scroll mientras sube cover: opacidad 1 con su borde superior en
      fadeOut[0] del alto del viewport y 0 en fadeOut[1] (sin tiempo ni inercia: va con el dedo) */
  fadeOut?: readonly [number, number];
  /** R-01: guion en función del scroll (viewports desde u0, antes del tope); por defecto, la identidad */
  warp?: (du: number) => number;
  /** rootMargin del observador de cover (route-scene.ts) */
  coverMargin?: string;
  /** despedida de la intro [empieza, termina], en viewports de scroll desde el comienzo del guion (u0) */
  introOut?: readonly [number, number];
  /** D-01 (2026-12-02): póster webp del primer cuadro de la pestaña (la escena ya armada en scroll 0, sin HTML).
      Tapa el arranque (renderer, compilación, pasillo: ~2 s) y se funde cuando la galería entra entera (S.onGallery).
      Sólo se pide en escritorio ≥ 1024 sin reduced motion (el teléfono carga un gif de 1 px). */
  poster?: string;
};

const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export default function RouteSceneHost({ uMax, u0 = 0, cover, coverMargin, fadeOut, warp, ext = false, introOut = [0.12, 0.32], poster }: Props) {
  const [outA, outB] = introOut;
  const [fadeA, fadeB] = fadeOut ?? [0, 0];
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
    const coverEl = cover ? document.querySelector<HTMLElement>(cover) : null;
    let raf = 0;
    const fade = () => {
      raf = 0;
      // el póster es el cuadro de scroll 0: lejos de ahí (ancla #pj-NN, scroll restaurado, scroll antes de que la escena
      // entre) mostraría otra laptop que la del texto. Se retira y queda la escena como esté.
      if (poster) root.classList.toggle('pv-away', scrollY > innerHeight * 0.35);
      if (coverEl && fadeA > fadeB) {
        const top = coverEl.getBoundingClientRect().top / innerHeight;
        const k = Math.min(1, Math.max(0, (top - fadeB) / (fadeA - fadeB)));
        root.style.opacity = k >= 1 ? '' : (k * k * (3 - 2 * k)).toFixed(3);
      }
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
      cover: coverEl,
      coverMargin,
      warp,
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
      root.style.opacity = '';
      root.classList.remove('pv-away');
    };
  }, [uMax, u0, cover, coverMargin, ext, outA, outB, fadeA, fadeB, warp, poster]);

  // ROUTE_GALLERY_SCRIPT (route-scene.ts) va en la página DESPUÉS de las zonas: corre al parsear, antes del primer pintado
  return (
    <div id="senal" ref={ref} className="senal pv-host" aria-hidden="true" suppressHydrationWarning>
      <canvas className="senal-intro" />
      {poster && (
        <picture className="pv-poster">
          <source media="(min-width: 1024px) and (prefers-reduced-motion: no-preference)" srcSet={poster} />
          <img src={PIXEL} alt="" decoding="async" fetchPriority="high" />
        </picture>
      )}
      <div className="grain" />
      <div className="senal-hud" hidden />
    </div>
  );
}
