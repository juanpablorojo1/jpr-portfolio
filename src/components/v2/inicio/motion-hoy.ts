/* 02 · «Qué hago hoy»: el motion de la maqueta noche-5 (home/index.html, segundo <script>), portado tal cual.
   Lo monta InicioMotion.tsx dentro de gsap.matchMedia (sin reduced motion). Ganchos: Hoy.tsx (data-hn-*).

   hoyScroll  (todas las medidas) la recta roja bajo el encabezado se dibuja con el scroll (scrub 0,45); el H2 sube
              (yPercent 60 → 0) y aparece (1,43 s); la recta de arriba de cada columna (--p) se dibuja con el scroll
              (scrub 0,45); el contenido de cada columna entra de abajo (56 px, 1,43 s), escalonado y con la columna
              siguiente un poco después.
   hoyDepth   (≥ 821, lo monta InicioMotion con matchMedia: se arma y se desarma al cruzar 821 px) las cuatro columnas
              pasan a velocidades distintas (parallax ±10/26/42/58 px, scrub 0,6); en el centro de la pantalla quedan
              en su lugar.
   hoyHover   (sólo con hover real) el rodillo por letras: las letras del título suben 1,06em de a una y su copia roja
              (text-shadow) entra desde abajo; la flecha sale por la derecha y vuelve por la izquierda; la recta de la
              columna se completa y la niebla va hacia la columna, más intensa y más chica. Al salir, todo vuelve
              (las letras, desde la última). Las letras existen sólo durante el hover: al volver, split.revert() y el
              H3 queda con su texto entero (geo I-09). */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { getFog } from './fog-engine';

gsap.registerPlugin(ScrollTrigger, SplitText);

const qa = <T extends Element = HTMLElement>(root: ParentNode, sel: string) => Array.from(root.querySelectorAll<T>(sel));

export function hoyScroll(sec: HTMLElement): void {
  const head = sec.querySelector<HTMLElement>('.hn-head');
  const draw = sec.querySelector<HTMLElement>('[data-hn-line-draw]');
  const h2 = sec.querySelector<HTMLElement>('[data-hn-h2]');
  const cols = qa(sec, '[data-hn-col]');
  const grid = sec.querySelector<HTMLElement>('.hn-cols');

  if (head && draw) {
    gsap.fromTo(draw, { scaleX: 0 }, {
      scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: head, start: 'top 85%', end: 'top 45%', scrub: 0.45 },
    });
  }
  if (head && h2) {
    gsap.from(h2, {
      yPercent: 60, opacity: 0, duration: 1.43, ease: 'expo.out', clearProps: 'transform,opacity',
      scrollTrigger: { trigger: head, start: 'top 85%' },
    });
  }
  cols.forEach((c) => {
    gsap.fromTo(c, { '--p': 0 }, {
      '--p': 1, ease: 'none',
      scrollTrigger: { trigger: c, start: 'top 85%', end: 'top 50%', scrub: 0.45 },
    });
  });
  if (grid) {
    cols.forEach((c, i) => {
      gsap.from(Array.from(c.children), {
        y: 56, opacity: 0, duration: 1.43, ease: 'expo.out', stagger: 0.08, delay: i * 0.12, clearProps: 'transform,opacity',
        scrollTrigger: { trigger: grid, start: 'top 80%' },
      });
    });
  }
}

export function hoyDepth(sec: HTMLElement): void {
  const grid = sec.querySelector<HTMLElement>('.hn-cols');
  if (!grid) return;
  qa(sec, '[data-hn-col]').forEach((c, i) => {
    const a = 10 + i * 16;
    gsap.fromTo(c, { y: a }, {
      y: -a, ease: 'none',
      scrollTrigger: { trigger: grid, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
    });
  });
}

export function hoyHover(sec: HTMLElement, ctx: gsap.Context): () => void {
  const cols = qa(sec, '[data-hn-col]');
  const offs: Array<() => void> = [];

  const glowTo = (c: HTMLElement, k: number, s: number) => {
    const F = getFog('hoy');
    if (!F) return;
    F.follow = false;
    const b = c.getBoundingClientRect();
    const r = sec.getBoundingClientRect();
    gsap.to(F, {
      x: (b.left + b.width / 2 - r.left) / r.width,
      y: 1 - (b.top + b.height * 0.45 - r.top) / r.height,
      k, s, duration: 0.9, ease: 'expo.out',
    });
  };
  const glowOff = () => {
    const F = getFog('hoy');
    if (!F) return;
    F.follow = true;
    gsap.to(F, { k: 1, s: 0.75, duration: 0.8 });
  };

  cols.forEach((c) => {
    const ttl = c.querySelector<HTMLElement>('[data-hn-ttl]');
    const ar = c.querySelector<HTMLElement>('[data-hn-ar]');
    if (!ttl) return;
    c.dataset.hnRoll = 'js';
    let split: SplitText | null = null;
    let inside = false;

    // los tweens de los handlers se crean dentro del contexto (ctx.add ejecuta ahí), así el revert los alcanza
    const enter = () => ctx.add(() => {
      if (inside) return;
      inside = true;
      // cada palabra ya está en su máscara (.hn-w > span); se parte sólo en letras, dentro de ella
      if (!split) split = SplitText.create(qa(ttl, '.hn-w > span'), { type: 'chars', charsClass: 'hn-c' });
      c.classList.add('is-hv');
      gsap.to(split.chars, { y: '-1.06em', duration: 0.55, ease: 'expo.inOut', stagger: 0.018, overwrite: true });
      if (ar) {
        gsap.timeline()
          .to(ar, { x: 18, opacity: 0, duration: 0.25, ease: 'power2.in' })
          .set(ar, { x: -18 })
          .to(ar, { x: 0, opacity: 1, duration: 0.35, ease: 'expo.out' });
      }
      gsap.to(c, { '--p': 1, duration: 0.5 });
      glowTo(c, 1.7, 0.6);
    });

    const leave = () => ctx.add(() => {
      if (!inside) return;
      inside = false;
      if (split) {
        const s = split;
        gsap.to(s.chars, {
          y: 0, duration: 0.5, ease: 'expo.inOut', stagger: { each: 0.012, from: 'end' }, overwrite: true,
          onComplete: () => {
            if (inside) return;
            c.classList.remove('is-hv');
            s.revert();
            if (split === s) split = null;
          },
        });
      }
      glowOff();
    });

    // teclado: lo mismo al entrar y salir el foco de la columna
    const focusOut = (e: FocusEvent) => { if (!c.contains(e.relatedTarget as Node | null)) leave(); };
    c.addEventListener('pointerenter', enter);
    c.addEventListener('pointerleave', leave);
    c.addEventListener('focusin', enter);
    c.addEventListener('focusout', focusOut);
    offs.push(() => {
      c.removeEventListener('pointerenter', enter);
      c.removeEventListener('pointerleave', leave);
      c.removeEventListener('focusin', enter);
      c.removeEventListener('focusout', focusOut);
      split?.revert();
      split = null;
      c.classList.remove('is-hv');
      delete c.dataset.hnRoll;
    });
  });

  return () => {
    offs.forEach((f) => f());
    const F = getFog('hoy');
    if (F) F.follow = true;
  };
}
