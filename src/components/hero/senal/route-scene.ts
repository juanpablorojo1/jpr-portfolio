/* Sitio v2 (2026-11-28): la escena «Señal» montada por pestaña, sin hero.
   En la home de una sola página el hero (hero-controller.ts) era dueño del reloj de la señal, del IntersectionObserver
   que pausa la escena y de los atributos data-gallery / data-see-through de las secciones. En una pestaña no hay hero:
   este controlador hace lo mismo, chico, para las zonas que le pasan (la intro de la pestaña y su sección), y arranca
   scene.js en modo `route` (la cámara aterrizada en la pose del About, la recta roja; el guion de la galería corre con
   el scroll desde land()). Sin la escena (< 1024, reduced motion, ?static, sin GPU) las secciones quedan en su layout
   sin escena, como en la home.
   Escritorio ≥ 1024 solamente: el teléfono no pide el chunk de three (03-tech §16). */
import { createSignal, publishSignal, type Senal } from './signal';

export type RouteSceneOpts = {
  /** secciones que entran transparentes con la escena viva (data-see-through) y toman su layout de galería (data-gallery) */
  zones: HTMLElement[];
  /** lo que tapa la escena entera cuando cubre el viewport (pie de la pestaña): la escena se pausa */
  cover?: HTMLElement | null;
  /** rootMargin del observador de cover: por defecto, pausa cuando su borde superior pasa el del viewport. /videos pausa
      antes (el colofón tapa la cara de frente y la página no da para más scroll) */
  coverMargin?: string;
  /** scroll (px) en que el guion vale u0 */
  land: () => number;
  u0?: number;
  uMax: number;
  /** R-01: guion en función del scroll (viewports desde u0); por defecto, la identidad */
  warp?: (du: number) => number;
  /** false: sin Stack / Experience / Contact */
  ext?: boolean;
  /** D-04 (design-critic 2026-12-02): la pestaña arranca directo en la galería, sin la intro de la señal (estrellas que
      encienden, recta que se escribe): el reloj de la señal arranca ya encendido y la escena arma primero sólo la vitrina.
      La usa la pestaña con póster (/proyectos): el póster se retira apenas la galería está, no ~3,5 s después. */
  direct?: boolean;
};

/** D-04: cuánto lleva encendida la señal en el primer cuadro de una pestaña directa. Pasado T_R0 + 1,6 s el encendido
    (ign) está entero y pasado T_START + 1 / SPEED (3,53 s) el cabezal ya dio una vuelta: la traza está escrita entera,
    como en el vivo cuando el menú llega a la sección. */
const DIRECT_T = 4;

/** ≥ 1024, sin reduced motion ni ?static: la misma decisión que GALLERY_SCRIPT tomaba en la home antes de pintar */
export const sceneWanted = () =>
  matchMedia('(min-width: 1024px)').matches
  && !matchMedia('(prefers-reduced-motion: reduce)').matches
  && !/[?&]static\b/.test(location.search);

/** script en línea (corre al parsear, antes del primer pintado): las zonas con data-route-zone ya llevan data-gallery.
    La regex de ?static va sin barras invertidas: la de antes llegaba al HTML como barra + retroceso (carácter 8) y con
    ?static las zonas quedaban en el layout de galería sin escena (U4, medido en el build).
    Sin escena marca la capa (#senal) is-static antes del primer pintado: el póster de la pestaña no se asoma (D-01) */
export const ROUTE_GALLERY_SCRIPT = `(function(){if(!matchMedia('(min-width: 1024px)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches||/[?&]static([=&#]|$)/.test(location.search)){var s=document.getElementById('senal');if(s)s.classList.add('is-static');return;}document.querySelectorAll('[data-route-zone]').forEach(function(z){z.setAttribute('data-gallery','');});})();`;

/** tope de una zona en el flujo del documento (no el del rect: las zonas son sticky). Suma los hermanos anteriores que
    ocupan lugar: la capa fija de la escena (RouteSceneHost) y los scripts no cuentan. */
export function flowTop(zone: HTMLElement): number {
  let top = zone.parentElement?.offsetTop ?? 0;
  for (let el = zone.previousElementSibling as HTMLElement | null; el; el = el.previousElementSibling as HTMLElement | null) {
    const pos = getComputedStyle(el).position;
    if (pos === 'fixed' || pos === 'absolute') continue;
    top += el.offsetHeight;
  }
  return top;
}

/** /[locale]/experiencia (2026-12-02): el aterrizaje L de las secciones de la home (StackStage, ExperienceStage) en una
    pestaña con escena, en las mismas unidades que la home: el scroll en que el guion valdría u = 0. La zona con
    data-route-land llega por abajo en u = data-route-u0 (el land() de RouteSceneHost). null fuera de una pestaña. */
export function routeLand(): number | null {
  const z = document.querySelector<HTMLElement>('[data-route-land]');
  if (!z) return null;
  return flowTop(z) - innerHeight - Number(z.dataset.routeU0 || 0) * innerHeight;
}

/** grano de película: el mismo ruido BMP de 128 px que hero-controller (var(--noise) en .grain) */
function makeNoise(root: HTMLElement) {
  const N = 128, row = N * 3, off = 54, size = off + row * N;
  const b = new Uint8Array(size), dv = new DataView(b.buffer);
  b[0] = 0x42; b[1] = 0x4d; dv.setUint32(2, size, true); dv.setUint32(10, off, true);
  dv.setUint32(14, 40, true); dv.setInt32(18, N, true); dv.setInt32(22, N, true);
  dv.setUint16(26, 1, true); dv.setUint16(28, 24, true); dv.setUint32(34, row * N, true);
  for (let i = off; i < size; i += 3) { const v = Math.round(Math.random() * 255); b[i] = b[i + 1] = b[i + 2] = v; }
  let bin = '';
  for (let i = 0; i < size; i += 0x8000) bin += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000) as unknown as number[]);
  root.style.setProperty('--noise', `url(data:image/bmp;base64,${btoa(bin)})`);
}

export function initRouteScene(root: HTMLElement, opts: RouteSceneOpts): () => void {
  const S: Senal = createSignal(location.search);
  S.uMax = opts.uMax;
  // piso del guion: el u de scroll 0 (u0 si la zona llega dentro del primer viewport, como en las tres pestañas)
  S.uMin = Math.max(0, (opts.u0 ?? 0) - Math.max(0, opts.land()) / innerHeight);
  if (opts.direct) {
    // el reloj arranca DIRECT_T s atrás y la traza se escribe entera de una vez (de a 1/60 s, como la escribiría el loop)
    S.t0 = performance.now() - DIRECT_T * 1000;
    for (let t = S.T_START, end = S.now(); t <= end; t += 1 / 60) S.write(t, 0);
  }
  (window as unknown as { SENAL: unknown }).SENAL = S;
  const wide = matchMedia('(min-width: 1024px)');
  const cleanups: Array<() => void> = [];
  let disposed = false;
  let disposeScene: (() => void) | null = null;

  const syncZones = () => {
    const ok = !disposed && !S.dead && wide.matches && sceneWanted();
    const on = ok && root.classList.contains('is-live');
    opts.zones.forEach((z) => { z.toggleAttribute('data-gallery', ok); z.toggleAttribute('data-see-through', on); });
  };

  S.goStatic = (reason?: string) => {
    if (disposed) return;
    if (reason) console.info('[senal] static:', reason);
    S.dead = true;
    root.classList.add('is-static');
    root.classList.remove('is-live', 'is-handed', 'is-full');
    syncZones();
    document.documentElement.classList.remove('fv-drum-ui', 'fv-vit', 'fv-hot', 'pj-vit', 'pj-hot');
  };
  // sin escena (?static, reduced motion): las zonas vuelven a su layout sin escena aunque el script en línea las marque
  if (!sceneWanted()) { root.classList.add('is-static'); syncZones(); }
  publishSignal(S);

  /* ---------- reloj de la señal (lo que hero-controller hacía en su loop): la traza que la escena dibuja ---------- */
  const st = S.state;
  let sy = scrollY;
  st.lastScroll = sy;
  const onScroll = () => { sy = scrollY; };
  addEventListener('scroll', onScroll, { passive: true });
  cleanups.push(() => removeEventListener('scroll', onScroll));
  let raf = 0, running = false, last = performance.now();
  const tick = (now: number) => {
    if (S.dead || disposed) { running = false; return; }
    const dt = Math.min((now - last) / 1000, 1 / 20); last = now;
    const t = S.now(); st.t = t;
    st.vel = S.damp(st.vel, Math.abs(sy - st.lastScroll) / Math.max(dt, 1e-3) / innerHeight, 6, dt); st.lastScroll = sy;
    S.write(t, st.vel);
    if (running) raf = requestAnimationFrame(tick);
  };
  const start = () => { if (running || disposed || S.dead) return; running = true; sy = scrollY; last = performance.now(); st.lastScroll = sy; raf = requestAnimationFrame(tick); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  cleanups.push(stop);

  /* ---------- relevo: el canvas 3D se funde (no hay intro 2D que tapar) ---------- */
  S.onLive = () => {
    if (S.dead || disposed) return;
    root.classList.add('is-live', 'is-handed');
    S.handoff = true;
    syncZones();
  };
  // la galería entró entera: el póster del primer cuadro (RouteSceneHost) se funde y deja la escena viva (D-01)
  S.onGallery = () => { if (!S.dead && !disposed) root.classList.add('is-full'); };

  /* ---------- pausa: el pie de la pestaña (opaco) cubre el viewport entero ---------- */
  if (opts.cover && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(([e]) => {
      const v = !e.isIntersecting;
      if (v === S.inView) return;
      S.inView = v;
      root.classList.toggle('is-offscreen', !v);
      if (v) start(); else stop();
      S.onView(v);
    }, { rootMargin: opts.coverMargin ?? '10000% 0px -100% 0px', threshold: 0 });
    io.observe(opts.cover);
    cleanups.push(() => io.disconnect());
  }

  /* ---------- arranque de la escena: enseguida, sólo ≥ 1024 ----------
     D-01 / D-03 (design-critic 2026-12-02): en la pestaña la escena ES el contenido (en el vivo ya está viva cuando el
     menú llega a la sección). Antes esperaba el load y después idle o 1 s, como el hero de la home: ~0,5 s de negro de
     más al entrar. Ahora arranca con el montaje y pide en paralelo el chunk de las tomas (pasillo, red), que scene.js
     importa recién con el primer cuadro: el mismo módulo, la segunda vez sale de la caché. */
  let cancelled = false;
  const boot = () => {
    if (cancelled || disposeScene || S.dead || !sceneWanted()) return;
    makeNoise(root);
    start();
    syncZones();
    const after = root.querySelector<HTMLElement>('.senal-intro');
    import('./shots').catch(() => { /* scene.js lo vuelve a pedir y reporta */ });
    import('./scene')
      .then(({ bootScene }) => {
        if (cancelled || !after || S.dead || disposeScene) return;
        const scene = bootScene({ S, root, after, assetBase: '/senal/', route: { land: opts.land, u0: opts.u0 ?? 0, uMax: opts.uMax, ext: opts.ext ?? false, warp: opts.warp, direct: !!opts.direct } });
        disposeScene = scene.dispose;
      })
      .catch((e: unknown) => { if (!cancelled) S.goStatic('scene import: ' + (e instanceof Error ? e.message : String(e))); });
  };
  const onWide = () => { syncZones(); if (wide.matches) boot(); };
  wide.addEventListener('change', onWide);
  cleanups.push(() => wide.removeEventListener('change', onWide));
  if (wide.matches) boot();
  else syncZones();

  return () => {
    disposed = true;
    cancelled = true;
    S.dead = true;
    S.goStatic = () => {};
    S.onLive = () => {};
    S.onView = () => {};
    S.onGallery = () => {};
    cleanups.forEach((f) => f());
    if (disposeScene) disposeScene();
    opts.zones.forEach((z) => { z.removeAttribute('data-see-through'); });
    root.classList.remove('is-live', 'is-handed', 'is-offscreen', 'is-full');
    const w = window as unknown as { SENAL?: unknown };
    if (w.SENAL === S) delete w.SENAL;
    publishSignal(null);
    document.documentElement.classList.remove('fv-drum-ui', 'fv-vit', 'fv-hot', 'pj-vit', 'pj-hot');
  };
}
