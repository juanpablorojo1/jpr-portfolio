/* 05 · Cierre: el motion de la maqueta noche-5 (home/index.html, quinto <script>), portado tal cual.
   Lo monta InicioMotion.tsx dentro de gsap.matchMedia (sin reduced motion). Ganchos: Cierre.tsx (data-hn-*).

   finMotion   la pregunta se prende letra por letra con el scroll (opacity .12 → 1, de a 0,04; top 88 % → top 35 %;
               las letras persiguen al scroll en 0,35 s, power2.out); «ESCRIBIME» entra (yPercent 18 + opacity, 1,69 s
               expo.out) y se llena de rojo de abajo hacia arriba con el scroll (background-size 100% 0% → 100% 100%;
               top 85 % → top 22 %, scrub 0,45); la recta roja se dibuja (top 96 % → top 66 %, scrub 0,45); el párrafo
               y los contactos suben 36 px escalonados (1,17 s). Sobre la palabra, la niebla va al centro,
               más grande y más intensa (k 2,4, s 1), y vuelve al salir.
               geo I-09: las letras de la pregunta existen sólo mientras hace falta. Con el tramo completo (todas
               prendidas) se hace split.revert() y el H2 queda con su texto entero; si se vuelve a scrollear hacia
               arriba, se parte de nuevo (al 100 %, sin cambio visible) y sigue el scrub. data-hn-split="js" saca el
               kerning de la pregunta (las letras sueltas no lo tienen), así partida y entera miden lo mismo. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { getFog } from './fog-engine';

gsap.registerPlugin(ScrollTrigger, SplitText);

export function finMotion(sec: HTMLElement, ctx: gsap.Context): () => void {
  const q = sec.querySelector<HTMLElement>('[data-hn-q]');
  const mega = sec.querySelector<HTMLElement>('[data-hn-mega]');
  const rl = sec.querySelector<HTMLElement>('[data-hn-rl]');
  const btm = sec.querySelector<HTMLElement>('[data-hn-btm]');
  const offs: Array<() => void> = [];

  if (q) {
    q.dataset.hnSplit = 'js';
    let split: SplitText | null = null;
    let tw: gsap.core.Tween | null = null;
    let alive = true;
    const unsplit = () => {
      tw?.kill();
      tw = null;
      split?.revert();
      split = null;
    };
    const apply = (p: number) => {
      if (!alive) return;
      if (p >= 1) return unsplit();
      ctx.add(() => {
        if (!split) {
          split = SplitText.create(q, { type: 'words,chars' });
          tw = gsap.fromTo(split.chars, { opacity: 0.12 }, { opacity: 1, ease: 'none', stagger: 0.04, paused: true });
        }
        tw?.progress(p);
      });
    };
    // las letras persiguen al scroll (0,35 s) en vez de ir pegadas; refresh y montaje, en seco
    const lag = { p: 0 };
    let lagTw: gsap.core.Tween | null = null;
    const follow = (p: number) => {
      lagTw?.kill();
      lagTw = gsap.to(lag, { p, duration: 0.35, ease: 'power2.out', onUpdate: () => apply(lag.p) });
    };
    const jump = (p: number) => { lagTw?.kill(); lag.p = p; apply(p); };
    // se parte con la fuente ya cargada (como la maqueta: document.fonts.ready)
    document.fonts.ready.then(() => {
      if (!alive) return;
      ctx.add(() => {
        const st = ScrollTrigger.create({
          trigger: q, start: 'top 88%', end: 'top 35%',
          onUpdate: (s) => follow(s.progress),
          onRefresh: (s) => jump(s.progress),
          onLeave: () => follow(1),
          onLeaveBack: () => follow(0),
        });
        jump(st.progress);
      });
    });
    offs.push(() => {
      alive = false;
      lagTw?.kill();
      unsplit();
      delete q.dataset.hnSplit;
    });
  }

  if (mega) {
    gsap.fromTo(mega, { backgroundSize: '100% 0%' }, {
      backgroundSize: '100% 100%', ease: 'none',
      scrollTrigger: { trigger: mega, start: 'top 85%', end: 'top 22%', scrub: 0.45 },
    });
    gsap.from(mega, {
      yPercent: 18, opacity: 0, duration: 1.69, ease: 'expo.out', clearProps: 'transform,opacity',
      scrollTrigger: { trigger: mega, start: 'top 92%' },
    });
    const enter = () => ctx.add(() => {
      const F = getFog('fin');
      if (!F) return;
      F.follow = false;
      gsap.to(F, { x: 0.5, y: 0.55, k: 2.4, s: 1, duration: 0.8, overwrite: true });
    });
    const leave = () => ctx.add(() => {
      const F = getFog('fin');
      if (!F) return;
      F.follow = true;
      gsap.to(F, { k: 1, s: 0.75, duration: 0.8, overwrite: true });
    });
    mega.addEventListener('pointerenter', enter);
    mega.addEventListener('pointerleave', leave);
    offs.push(() => {
      mega.removeEventListener('pointerenter', enter);
      mega.removeEventListener('pointerleave', leave);
      const F = getFog('fin');
      if (F) { F.follow = true; F.k = 1; F.s = 0.75; }
    });
  }

  if (rl) {
    gsap.fromTo(rl, { scaleX: 0 }, {
      scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: rl, start: 'top 96%', end: 'top 66%', scrub: 0.45 },
    });
  }

  if (btm) {
    const items = [btm.querySelector('.hn-fin-geo'), ...Array.from(btm.querySelectorAll('.hn-fin-cks li'))].filter(Boolean);
    gsap.from(items, {
      y: 36, opacity: 0, duration: 1.17, ease: 'expo.out', stagger: 0.07, clearProps: 'transform,opacity',
      scrollTrigger: { trigger: btm, start: 'top 90%' },
    });
  }

  return () => offs.forEach((f) => f());
}
