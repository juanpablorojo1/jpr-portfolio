/* Fluidez de la home (Juan, 2026-12-05, eligió «C3» en la prueba de la rama prueba-fluidez: «no es fluido premium el
   scroll»). Lo monta InicioMotion.tsx dentro de gsap.matchMedia: con prefers-reduced-motion no se crea nada.

   smoothPage    Lenis sobre el scroll de la ventana, SÓLO en la home (se crea al montar InicioMotion y se destruye al
                 desmontar: las otras pestañas quedan con scroll nativo). Sólo la rueda se suaviza (lerp 0,11: ~330 ms
                 hasta el 90 % del recorrido); teclado y táctil siguen nativos (syncTouch false). Va en el ticker de GSAP
                 (un solo rAF) y le avisa a ScrollTrigger en cada cuadro de scroll. autoToggle: cuando el menú pone
                 overflow hidden en <html>, Lenis se frena solo. No toca la rueda sobre un <dialog> (el menú) ni sobre el
                 zoom de las credenciales. Lenis se descarga aparte (import dinámico), fuera del JS inicial.
                 El CSS que necesita (html.lenis…) está en inicio-motion.css.
   velocitySkew  los títulos grandes se inclinan apenas con la velocidad del scroll (skewY, tope 1,3°, los más anchos
                 menos; persigue en ~0,14 s y vuelve solo). Lee la velocidad que ya mide ScrollTrigger (sin lecturas
                 de layout por cuadro); el ticker duerme cuando todo está en 0. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type LenisT from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function smoothPage(): () => void {
  let lenis: LenisT | null = null;
  let dead = false;
  const tick = (time: number) => lenis?.raf(time * 1000);
  import('lenis').then(({ default: Lenis }) => {
    if (dead) return;
    lenis = new Lenis({
      lerp: 0.11,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      autoRaf: false,
      autoToggle: true,
      prevent: (n) => n.nodeName === 'DIALOG' || n.hasAttribute('data-hn-zoom'),
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  });
  return () => {
    dead = true;
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis?.destroy();
    lenis = null;
  };
}

export function velocitySkew(targets: HTMLElement[], max = 1.3): () => void {
  const els = targets.filter(Boolean);
  if (!els.length) return () => {};
  const set = els.map((el) => gsap.quickSetter(el, 'skewY', 'deg') as (v: number) => void);
  // lo más ancho se inclina menos (en «ESCRIBIME», 1,3° eran 26 px de desnivel): ancho medido una vez al montar
  const k = els.map((el) => Math.min(1, 560 / Math.max(1, el.offsetWidth)));
  let v = 0;
  let lastT = 0;
  let cur = 0;
  let awake = false;
  const tick = (time: number, dtMs: number) => {
    if (time - lastT > 0.09) v = 0;
    const target = gsap.utils.clamp(-max, max, v / -2200);
    const dt = Math.min(dtMs, 50) / 1000;
    cur += (target - cur) * (1 - Math.exp(-dt / 0.14));
    if (target === 0 && Math.abs(cur) < 0.004) {
      cur = 0;
      awake = false;
      gsap.ticker.remove(tick);
    }
    set.forEach((f, i) => f(Math.round(cur * k[i] * 1000) / 1000));
  };
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (s) => {
      v = s.getVelocity();
      lastT = gsap.ticker.time;
      if (!awake) { awake = true; gsap.ticker.add(tick); }
    },
  });
  return () => {
    gsap.ticker.remove(tick);
    els.forEach((el) => gsap.set(el, { clearProps: 'transform' }));
  };
}
