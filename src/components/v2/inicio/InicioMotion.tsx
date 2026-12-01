'use client';

/* Motion de la home «noche»: un solo componente cliente que no renderiza nada, montado al final de InicioView. Toma
   los ganchos data-hn-* del HTML del servidor y les pone la coreografía de la maqueta aprobada (noche-5), sección por
   sección. Cada sección en su módulo: motion-hero.ts (01), motion-hoy.ts (02), motion-prem.ts (03), motion-capa.ts
   (04), motion-fin.ts (05).
   - Scroll nativo (Juan: «quiero que se scrollee al mismo tiempo que yo lo hago»): ScrollTrigger con scrub: true.
   - Todo dentro de gsap.matchMedia: con prefers-reduced-motion no se crea nada (sin cortina, sin scrub, sin mouse, sin
     rodillo por letras, sin caída ni pin) y queda el HTML del servidor, quieto y visible. Si el usuario lo activa con
     la página abierta, se revierte todo. La cortina CSS (inicio-motion.css) tampoco existe con reduced motion.
   - Única excepción: el zoom de las credenciales (premZoom) se monta siempre, porque es interacción y no adorno; con
     reduced motion abre y cierra sin animación.
   - Orden: los ScrollTrigger se crean en el orden del DOM (hero, hoy, prem, capa con su pin, fin), así los que están
     debajo del pin de 04 se miden con su espacio ya sumado y los de arriba no se mueven.
   - useGSAP revierte el contexto al desmontar (tweens, ScrollTriggers, pin, SplitText y estilos en línea). */
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { heroDesk, heroIntro, heroMobile } from './motion-hero';
import { hoyHover, hoyScroll } from './motion-hoy';
import { premMotion, premZoom } from './motion-prem';
import { capaDesk, capaMobile } from './motion-capa';
import { finMotion } from './motion-fin';

gsap.registerPlugin(useGSAP);

const OK = '(prefers-reduced-motion: no-preference)';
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
      mm.add(`${OK} and (hover: hover)`, (ctx) => hoyHover(hoy, ctx));
    }
    if (prem) mm.add(OK, () => premMotion(prem));
    if (capa) {
      mm.add(`${OK} and ${DESK}`, () => capaDesk(capa));
      mm.add(`${OK} and ${MOBILE}`, () => capaMobile(capa));
    }
    if (fin) mm.add(OK, (ctx) => finMotion(fin, ctx));
    const offZoom = prem && contextSafe ? premZoom(prem, contextSafe) : undefined;
    return () => {
      offZoom?.();
      mm.revert();
    };
  });
  return null;
}
