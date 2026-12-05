/* Motion del logo A «Asta» (LogoMark `animated`): ver el comentario de LogoMark.tsx.
   Perf (C-03, 2026-12-04): vive en este módulo aparte y LogoMark lo carga con import() solo si `animated` es true.
   Así GSAP + DrawSVG no viajan en el JS inicial de las páginas que no animan nada (Recursos y sus guías): hoy ninguna
   instancia del logo pasa `animated`. El código es el mismo que estaba en el useEffect de LogoMark. */

import gsap from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { onSignal, type Senal } from '../hero/senal/signal';

gsap.registerPlugin(DrawSVGPlugin);

const DRAW = 1.0;        // s, entrada expo.out
const BEAT = 1.4;        // s, ataque + caída de S.pulse (cae al 2 % antes de terminar)
const BEAT_SCALE = 0.08; // escala en el pico del latido

/* El latido del hero (S.pulse) como ease: 0 → pico → 0, normalizado a 1 en el pico. */
function beatEase(S: Senal) {
  const shape = (x: number) => S.pulse(S.T_R0 + x);
  let peak = 0;
  for (let i = 1; i <= 300; i++) peak = Math.max(peak, shape((i / 300) * 0.3));
  return (p: number) => (p >= 1 ? 0 : shape(p * BEAT) / peak);
}

/** Monta el motion del logo sobre su <svg> y la pierna de la R. Devuelve el cleanup. */
export function mountLogoMotion(svg: SVGSVGElement, leg: SVGPathElement): () => void {
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', (ctx) => {
    let tl: gsap.core.Timeline | null = null;
    let tick: (() => void) | null = null;
    const stopTick = () => { if (tick) gsap.ticker.remove(tick); tick = null; };

    // método con nombre: corre más tarde (cuando llega la señal) pero lo que crea queda en el contexto y se revierte
    const build = ctx.add('build', (S: Senal) => {
      stopTick();
      tl?.kill();
      if (S.dead) { gsap.set(leg, { drawSVG: '100%' }); return; }   // hero estático: logo entero
      tl = gsap.timeline({ paused: true })
        .fromTo(leg, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: DRAW, ease: 'expo.out' }, S.T_START)
        .fromTo(svg, { scale: 1 }, { scale: 1 + BEAT_SCALE, duration: BEAT, ease: beatEase(S), transformOrigin: '50% 50%' }, S.T_R0)
        .set(svg, { clearProps: 'transform' });
      const end = tl.duration();
      const line = tl;
      tick = () => {
        const t = S.now();
        line.time(Math.min(t, end));
        if (t >= end) stopTick();
      };
      gsap.ticker.add(tick);
      tick();
    }) as (S: Senal) => void;

    const off = onSignal(build);
    return () => { off(); stopTick(); };
  });
  // Reduced motion: el CSS ya no oculta la pierna; esto lo asegura también si CSS y JS no coinciden.
  mm.add('(prefers-reduced-motion: reduce)', () => { gsap.set(leg, { drawSVG: '100%' }); });
  return () => mm.revert();
}
