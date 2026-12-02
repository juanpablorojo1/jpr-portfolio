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
      Tapa el arranque (renderer, compilación de la vitrina: ~2,6 s en frío con la RTX; la escena arranca directo en la
      galería, `direct`) y se funde cuando la galería entra entera (S.onGallery).
      Sólo se pide en escritorio ≥ 1024 sin reduced motion (el teléfono carga un gif de 1 px). */
  poster?: string;
  /** D-04 (2026-12-02): segundo cuadro del póster, el de scroll `at` px (la tapa de TraumaVision abierta). Mientras el póster
      está puesto sigue al scroll: de `poster` en 0 a este en `at`. Así el primer scroll mueve la imagen aunque la galería
      todavía se esté armando debajo. */
  posterOpen?: { src: string; at: number };
};

const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const POSTER_MEDIA = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

export default function RouteSceneHost({ uMax, u0 = 0, cover, coverMargin, fadeOut, warp, ext = false, introOut = [0.12, 0.32], poster, posterOpen }: Props) {
  const [outA, outB] = introOut;
  const [fadeA, fadeB] = fadeOut ?? [0, 0];
  const openAt = posterOpen?.at ?? 0;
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
    // D-04: el póster es el arranque de la pestaña desde arriba. Si la pestaña abre lejos del tope (ancla #pj-NN, scroll
    // restaurado) mostraría otra laptop que la del texto: ahí se retira, como antes. Si el visitante scrollea desde arriba
    // mientras la galería se arma, el póster se queda y sigue al scroll (posterOpen) hasta que la galería entra (is-full):
    // nunca deja a la vista la escena sin laptop.
    const farStart = !!poster && (/^#pj-\d\d$/.test(location.hash) || scrollY > innerHeight * 0.35);
    const fade = () => {
      raf = 0;
      if (poster) {
        root.classList.toggle('pv-away', farStart && scrollY > innerHeight * 0.35);
        if (openAt > 0 && !root.classList.contains('is-full')) root.style.setProperty('--pv-open', Math.min(1, Math.max(0, scrollY / openAt)).toFixed(3));
      }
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
      // D-04: con póster, la escena arranca directo en la galería (sin la intro de la señal) y el póster dura ~1 s
      direct: !!poster,
    });
    return () => {
      stop();
      ro.disconnect();
      removeEventListener('resize', measure);
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      root.style.opacity = '';
      root.style.removeProperty('--pv-open');
      root.classList.remove('pv-away');
    };
  }, [uMax, u0, cover, coverMargin, ext, outA, outB, fadeA, fadeB, warp, poster, openAt]);

  // ROUTE_GALLERY_SCRIPT (route-scene.ts) va en la página DESPUÉS de las zonas: corre al parsear, antes del primer pintado
  return (
    <div id="senal" ref={ref} className="senal pv-host" aria-hidden="true" suppressHydrationWarning>
      <canvas className="senal-intro" />
      {poster && (
        <div className="pv-poster">
          <picture>
            <source media={POSTER_MEDIA} srcSet={poster} />
            <img src={PIXEL} alt="" decoding="async" fetchPriority="high" />
          </picture>
          {posterOpen && (
            <picture className="pv-open">
              <source media={POSTER_MEDIA} srcSet={posterOpen.src} />
              <img src={PIXEL} alt="" decoding="async" />
            </picture>
          )}
        </div>
      )}
      <div className="grain" />
      <div className="senal-hud" hidden />
    </div>
  );
}
