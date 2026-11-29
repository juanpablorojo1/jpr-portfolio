/* Firma de motion del sitio v2 (U6m, 2026-11-28): «la señal en la recta». El texto no se mueve: queda quieto como en
   papel, en el HTML del servidor y visible sin JS. Lo único que se mueve es la señal roja, con tres gestos:
     latido  el punto rojo late dos veces (lub-dub), como el pico del electro
     trazo   la recta se dibuja desde la izquierda con una chispa en la punta que corre hasta el borde y se apaga
     marca   cuando la punta pasa por una marca, la marca late y su texto termina de encenderse
   Los trazos ligados al scroll usan el progreso directo de ScrollTrigger (sin scrub con inercia: la recta va con el
   dedo o la rueda, sin desfase). Solo transform y opacity. Todo vive dentro de gsap.matchMedia con
   (prefers-reduced-motion: no-preference): con reduced motion no se crea nada y queda el estado final del SSR. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/** curvas de la firma: la emisión arranca con empuje y frena al llegar; el latido es seco */
export const EASE_EMIT = 'power3.inOut';
export const DUR_EMIT = 1.15;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** latido doble sobre un punto (el .hm-dot / .c2-sq): 1 → 1,8 → 1 → 1,35 → 1 en ~0,8 s */
export function beat(dot: Element): gsap.core.Timeline {
  return gsap
    .timeline()
    .to(dot, { scale: 1.8, duration: 0.09, ease: 'power2.out' })
    .to(dot, { scale: 1, duration: 0.2, ease: 'power2.in' })
    .to(dot, { scale: 1.35, duration: 0.08, ease: 'power2.out' }, '+=0.04')
    .to(dot, { scale: 1, duration: 0.42, ease: 'power3.out' });
}

/** pinta la recta y su chispa para un progreso p (0..1). La chispa lleva su borde derecho en la punta de la recta y se
    enciende y apaga en los extremos para no aparecer ni quedar pegada. */
export function railPainter(rail: HTMLElement, spark: HTMLElement | null) {
  const sx = gsap.quickSetter(rail, 'scaleX');
  const kx = spark ? gsap.quickSetter(spark, 'x', 'px') : null;
  const ko = spark ? gsap.quickSetter(spark, 'opacity') : null;
  let w = 0, sw = 0;
  const measure = () => { w = rail.offsetWidth; sw = spark ? spark.offsetWidth : 0; };
  measure();
  gsap.set(rail, { transformOrigin: '0% 50%' });
  const paint = (p: number) => {
    sx(p);
    if (kx && ko) {
      kx(p * w - sw);
      ko(clamp01(p / 0.05) * clamp01((1 - p) / 0.08));
    }
  };
  /** vuelve al estado del SSR (recta entera, chispa apagada) */
  const reset = () => {
    rail.removeAttribute('data-sig-on');
    gsap.set(rail, { clearProps: 'transform,transformOrigin' });
    if (spark) gsap.set(spark, { clearProps: 'transform,opacity' });
  };
  return { paint, measure, reset };
}

/** trazo de entrada (al cargar): latido del punto y, en el primer golpe, la recta sale con la chispa en la punta */
export function emitOnLoad(rail: HTMLElement, spark: HTMLElement | null, dot: Element | null) {
  const painter = railPainter(rail, spark);
  const st = { p: 0 };
  painter.paint(0);
  rail.setAttribute('data-sig-on', '');
  const tl = gsap.timeline({ delay: 0.25 });
  if (dot) tl.add(beat(dot), 0);
  tl.to(st, { p: 1, duration: DUR_EMIT, ease: EASE_EMIT, onUpdate: () => painter.paint(st.p) }, dot ? 0.1 : 0);
  const onResize = () => { painter.measure(); painter.paint(st.p); };
  window.addEventListener('resize', onResize);
  return () => { window.removeEventListener('resize', onResize); tl.kill(); painter.reset(); };
}

/** trazo ligado al scroll: la recta va exactamente con el scroll entre start y end (progreso directo, sin inercia) */
export function emitOnScroll(rail: HTMLElement, spark: HTMLElement | null, start: string, end: string) {
  const painter = railPainter(rail, spark);
  rail.setAttribute('data-sig-on', '');
  const st = ScrollTrigger.create({
    trigger: rail,
    start,
    end,
    onRefresh: (self) => { painter.measure(); painter.paint(self.progress); },
    onUpdate: (self) => painter.paint(self.progress),
  });
  return () => { st.kill(); painter.reset(); };
}

/** forma del latido de una marca para t (0..1) desde que la punta la alcanza: chica y tenue → golpe → asentada */
export function markScale(t: number): number {
  if (t <= 0) return 0.55;
  if (t < 0.3) return 0.55 + (1.9 - 0.55) * (t / 0.3);
  const k = (t - 0.3) / 0.7;
  return 1.9 - 0.9 * (1 - Math.pow(1 - k, 3));
}

/** una marca sobre una recta trazada: pos() da su coordenada en el viewport (x o y, según la recta) y paint recibe
    t (0..1 desde que la punta la cruza) y si ya la cruzó */
export type TraceMark = { pos: () => number; paint: (t: number, reached: boolean) => void; reset: () => void };

/** recta trazada con el scroll sobre el ::before de host (CSS: scaleX/scaleY(var(--p, 1))) con la punta en el ::after
    (--h en px desde el arranque de la recta, --ho su opacidad). Progreso directo de ScrollTrigger: sin inercia.
    Las marcas laten cuando la punta las cruza (span = qué parte del recorrido dura el latido). */
export function traceLine(
  host: HTMLElement,
  opts: { vertical: boolean; start: string; end: string; marks?: TraceMark[]; span?: number; trigger?: Element },
) {
  const marks = opts.marks ?? [];
  const span = opts.span ?? 0.08;
  let len = 0;
  let at: number[] = [];
  const measure = () => {
    const cs = getComputedStyle(host, '::before');
    const r = host.getBoundingClientRect();
    if (opts.vertical) {
      len = parseFloat(cs.height) || r.height;
      const y0 = r.top + (parseFloat(cs.top) || 0);
      at = marks.map((m) => (m.pos() - y0) / len);
    } else {
      len = parseFloat(cs.width) || r.width;
      const x0 = r.left + (parseFloat(cs.left) || 0);
      at = marks.map((m) => (m.pos() - x0) / len);
    }
  };
  const paint = (p: number) => {
    host.style.setProperty('--p', String(p));
    host.style.setProperty('--h', String(p * len));
    host.style.setProperty('--ho', String(clamp01(p / 0.04) * clamp01((1 - p) / 0.06)));
    for (let i = 0; i < marks.length; i++) marks[i].paint(clamp01((p - at[i]) / span), p >= at[i]);
  };
  const st = ScrollTrigger.create({
    trigger: opts.trigger ?? host,
    start: opts.start,
    end: opts.end,
    onRefresh: (self) => { measure(); paint(self.progress); },
    onUpdate: (self) => paint(self.progress),
  });
  return () => {
    st.kill();
    ['--p', '--h', '--ho'].forEach((k) => host.style.removeProperty(k));
    marks.forEach((m) => m.reset());
  };
}

/** marca cuadrada (un tick rojo): chica y tenue hasta que la punta la cruza, después late y se asienta */
export function tickMark(el: HTMLElement, pos: () => number): TraceMark {
  const sc = gsap.quickSetter(el, 'scale');
  const al = gsap.quickSetter(el, 'opacity');
  return {
    pos,
    paint: (t, reached) => { sc(reached ? markScale(t) : 0.55); al(reached ? 0.35 + 0.65 * clamp01(t / 0.3) : 0.35); },
    reset: () => gsap.set(el, { clearProps: 'transform,opacity' }),
  };
}

/** centro de un elemento en el viewport (x o y) */
export const centerOf = (el: Element, vertical: boolean) => () => {
  const b = el.getBoundingClientRect();
  return vertical ? b.top + b.height / 2 : b.left + b.width / 2;
};

export { clamp01 };
