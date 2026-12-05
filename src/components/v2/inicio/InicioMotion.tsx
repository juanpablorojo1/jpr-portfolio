'use client';

/* Motion de la home «noche»: un solo componente cliente que no renderiza nada, montado al final de InicioView. Toma
   los ganchos data-hn-* del HTML del servidor y les pone la coreografía de la maqueta aprobada (noche-5), sección por
   sección. Cada sección en su módulo: motion-hero.ts (01), motion-hoy.ts (02), motion-prem.ts (03), motion-capa.ts
   (04), motion-fin.ts (05).
   - Scroll: Lenis sólo en la home, sólo la rueda (teclado y táctil nativos), sincronizado con ScrollTrigger y el ticker
     de GSAP (motion-depth.ts, smoothPage). Lo eligió Juan el 2026-12-05 («C3», sobre la prueba de la rama
     prueba-fluidez: «no es fluido premium el scroll»); antes era nativo con scrub: true («quiero que se scrollee al
     mismo tiempo que yo lo hago», 2026-11). Lo atado al scroll persigue con scrubs cortos (0,2-0,7 s) y suma
     profundidad: parallax por capas, entradas largas y títulos que se inclinan apenas con la velocidad.
     Al desmontar (salir de la home) Lenis se destruye: las otras pestañas quedan con scroll nativo.
   - Todo dentro de gsap.matchMedia: con prefers-reduced-motion no se crea nada (sin cortina, sin scrub, sin mouse, sin
     rodillo por letras, sin caída ni pin) y queda el HTML del servidor, quieto y visible. Si el usuario lo activa con
     la página abierta, se revierte todo. La cortina CSS (inicio-motion.css) tampoco existe con reduced motion.
   - Única excepción: el zoom de las credenciales (premZoom) se monta siempre, porque es interacción y no adorno; con
     reduced motion abre y cierra sin animación.
   - Orden: los ScrollTrigger se crean en el orden del DOM (hero, hoy, prem, capa con su pin, fin), así los que están
     debajo del pin de 04 se miden con su espacio ya sumado y los de arriba no se mueven.
   - useGSAP revierte el contexto al desmontar (tweens, ScrollTriggers, pin, SplitText y estilos en línea).
   - Anclas (/es#contact, #about, #hoy; también el «Contacto» del menú desde otras pestañas) y recarga por debajo
     del pin: ver keepScroll. */
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { heroDesk, heroIntro, heroMobile } from './motion-hero';
import { hoyDepth, hoyHover, hoyScroll } from './motion-hoy';
import { premMotion, premZoom } from './motion-prem';
import { capaDesk, capaMobile } from './motion-capa';
import { finMotion } from './motion-fin';
import { smoothPage, velocitySkew } from './motion-depth';

gsap.registerPlugin(useGSAP);

const OK = '(prefers-reduced-motion: no-preference)';

/** QA functional-tester F-01 y F-03 (2026-12-01). El pin de 04 suma ~1,4 vistas de alto recién cuando monta el motion:
    - F-01, anclas (/es#contact, #about, #hoy; también el «Contacto» del menú desde otras pestañas): con
      `scroll-behavior: smooth` en html el navegador arranca el scroll al fragmento en suave y el primer
      ScrollTrigger.refresh (que hace scrollTo) lo corta a ~10 px: la página quedaba en el hero.
    - F-03, recarga por debajo del pin: el navegador restaura el scroll antes de que exista el pin-spacer, con el
      documento más corto, y terminaba al fondo (4600 → 5747 a 1920×945).
    Arreglo: en el primer montaje del documento, si hay un hash de la home (o es una recarga / atrás-adelante con la
    posición guardada en sessionStorage), después de cada refresh de los primeros segundos (y en el cuadro siguiente,
    por si ya pasó) se va al destino en seco, ya con el pin-spacer sumado. Se deja de corregir apenas la persona toca
    la rueda, el teclado o la pantalla. */
const USER_INPUT = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
const SCROLL_KEY = (path: string) => `hn-scroll:${path}`;
let firstMount = true;   // por documento: una navegación del cliente que vuelve a la home no restaura nada viejo
function keepScroll(): () => void {
  const key = SCROLL_KEY(window.location.pathname);
  const save = () => { try { sessionStorage.setItem(key, String(Math.round(window.scrollY))); } catch { /* sin storage */ } };
  window.addEventListener('pagehide', save);
  const off = () => window.removeEventListener('pagehide', save);
  const first = firstMount;
  firstMount = false;

  let id = '';
  try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { /* hash mal formado */ }
  const el = id && id !== 'hero' ? document.getElementById(id) : null;
  let go: (() => void) | null = null;
  if (el && el.closest('[data-hn]')) {
    go = () => el.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
  } else if (first && !id) {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    let y = NaN;
    try { y = Number(sessionStorage.getItem(key)); } catch { /* sin storage */ }
    if ((nav?.type === 'reload' || nav?.type === 'back_forward') && y > 0) {
      go = () => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
    }
  }
  if (!go) return off;
  const fn = go;
  const raf = requestAnimationFrame(fn);
  const stop = () => {
    cancelAnimationFrame(raf);
    window.clearTimeout(timer);
    ScrollTrigger.removeEventListener('refresh', fn);
    USER_INPUT.forEach((e) => window.removeEventListener(e, stop));
  };
  const timer = window.setTimeout(stop, 4000);
  ScrollTrigger.addEventListener('refresh', fn);
  USER_INPUT.forEach((e) => window.addEventListener(e, stop, { passive: true }));
  return () => { stop(); off(); };
}
const DESK = '(min-width: 821px)';
const MOBILE = '(max-width: 820px)';

export default function InicioMotion() {
  useGSAP((_ctx, contextSafe) => {
    const sec = (id: string) => document.querySelector<HTMLElement>(`[data-hn="${id}"]`);
    const hero = sec('hero');
    const hoy = sec('hoy');
    const prem = sec('prem');
    const capa = sec('capa');
    const fin = sec('fin');
    const mm = gsap.matchMedia();
    if (hero) {
      mm.add(OK, () => heroIntro(hero));
      mm.add(`${OK} and ${DESK}`, () => heroDesk(hero));
      mm.add(`${OK} and ${MOBILE}`, () => heroMobile(hero));
    }
    if (hoy) {
      mm.add(OK, () => hoyScroll(hoy));
      mm.add(`${OK} and ${DESK}`, () => hoyDepth(hoy));
      mm.add(`${OK} and (hover: hover)`, (ctx) => hoyHover(hoy, ctx));
    }
    if (prem) mm.add(OK, () => premMotion(prem));
    if (capa) {
      mm.add(`${OK} and ${DESK}`, () => capaDesk(capa));
      mm.add(`${OK} and ${MOBILE}`, () => capaMobile(capa));
    }
    if (fin) mm.add(OK, (ctx) => finMotion(fin, ctx));
    // los títulos grandes se inclinan con la velocidad (después de todos los ScrollTrigger de las secciones)
    const heads = ['[data-hn-h2]', '.hn-prem-hd .hn-h2', '.hn-capa-h', '[data-hn-q]', '[data-hn-mega]']
      .map((s) => document.querySelector<HTMLElement>(`[data-hn-root] ${s}`))
      .filter((e): e is HTMLElement => !!e);
    mm.add(OK, () => velocitySkew(heads));
    mm.add(OK, () => smoothPage());
    const offZoom = prem && contextSafe ? premZoom(prem, contextSafe) : undefined;
    const offScroll = keepScroll();
    return () => {
      offScroll();
      offZoom?.();
      mm.revert();
    };
  });
  return null;
}
