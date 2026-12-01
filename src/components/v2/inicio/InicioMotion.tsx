'use client';

/* Motion de la home «noche»: un solo componente cliente que no renderiza nada, montado al final de InicioView. Toma
   los ganchos data-hn-* del HTML del servidor y les pone la coreografía de la maqueta aprobada (noche-5), sección por
   sección. Cada sección en su módulo: motion-hero.ts (01), motion-hoy.ts (02); 03-05 los suma la U4.
   - Scroll nativo (Juan: «quiero que se scrollee al mismo tiempo que yo lo hago»): ScrollTrigger con scrub: true.
   - Todo dentro de gsap.matchMedia: con prefers-reduced-motion no se crea nada (sin cortina, sin scrub, sin mouse, sin
     rodillo por letras) y queda el HTML del servidor, quieto y visible. Si el usuario lo activa con la página abierta,
     se revierte todo. La cortina CSS (inicio-motion.css) tampoco existe con reduced motion.
   - useGSAP revierte el contexto al desmontar (tweens, ScrollTriggers, SplitText y estilos en línea). */
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { heroDesk, heroIntro, heroMobile } from './motion-hero';
import { hoyHover, hoyScroll } from './motion-hoy';

gsap.registerPlugin(useGSAP);

const OK = '(prefers-reduced-motion: no-preference)';

export default function InicioMotion() {
  useGSAP(() => {
    const hero = document.querySelector<HTMLElement>('[data-hn="hero"]');
    const hoy = document.querySelector<HTMLElement>('[data-hn="hoy"]');
    const mm = gsap.matchMedia();
    if (hero) {
      mm.add(OK, () => heroIntro(hero));
      mm.add(`${OK} and (min-width: 821px)`, () => heroDesk(hero));
      mm.add(`${OK} and (max-width: 820px)`, () => heroMobile(hero));
    }
    if (hoy) {
      mm.add(OK, () => hoyScroll(hoy));
      mm.add(`${OK} and (hover: hover)`, (ctx) => hoyHover(hoy, ctx));
    }
    return () => mm.revert();
  });
  return null;
}
