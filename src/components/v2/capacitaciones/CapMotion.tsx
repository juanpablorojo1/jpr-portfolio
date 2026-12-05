'use client';

/* Motion de /capacitaciones «C, Bento»: portado del <script> de la maqueta aprobada (ct2/c.src.html + shared.js).
   No renderiza nada: toma los ganchos data-ct-* del HTML del servidor (CapacitacionesView).
   - Entrada del encabezado: anillos, núcleo, satélites, rótulo, titular por líneas (SplitText; se revierte al terminar),
     bajada, botón y logos. Los tres satélites orbitan (46 s por vuelta). El orbe se agranda y se apaga con el scroll.
   - 01: el texto se enciende palabra por palabra con el scroll.
   - Cada tarjeta entra (y 60 + opacity) y al entrar dispara su mini animación en bucle (terminal, planilla, conectores,
     agentes, skill, datos, semana, entrega, chat, herramientas, contador de ICARO).
   - Encabezados de bloque, «Quién enseña» (con parallax de la foto) y el contacto entran al llegar.
   - Botones magnéticos (≥ 821 px, con hover) y el resplandor que sigue al puntero en las tarjetas.
   Reglas del proyecto:
   - Scroll nativo SIEMPRE (Juan: «quiero que se scrollee al mismo tiempo que yo lo hago»): lo ligado al scroll va con
     scrub: true. Nada de Lenis ni ScrollSmoother.
   - Todo dentro de gsap.matchMedia: con prefers-reduced-motion no se crea nada y queda el HTML del servidor (estado
     final de cada mini animación, sin bucles). Si cambia con la página abierta, se revierte.
   - useGSAP revierte todo al desmontar (tweens, bucles, ScrollTriggers, SplitText, estilos en línea): sin fugas al ir
     a otra pestaña. Lo que se crea después del montaje (fonts.ready, onEnter de cada tarjeta) pasa por métodos del
     contexto (ctx.add('nombre', fn)) para quedar registrado.
   - El magnético mueve el <a>; la entrada del botón del encabezado anima su envoltorio ([data-ct-hb]), así el quickTo
     sobre `y` no mata el .from de la entrada (trampa ya vista en la home). */
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin);

const OK = '(prefers-reduced-motion: no-preference)';
const MAG = '(prefers-reduced-motion: no-preference) and (min-width: 821px) and (hover: hover)';
const DESK = '(min-width: 821px)';

const $ = <T extends Element = HTMLElement>(root: ParentNode, s: string) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(root: ParentNode, s: string) => Array.from(root.querySelectorAll<T>(s));

/** escribe un texto letra por letra dentro de un elemento (shared.js typeInto) */
function typeInto(el: HTMLElement, text: string, dur: number) {
  const o = { n: 0 };
  return gsap.to(o, { n: text.length, duration: dur, ease: 'none', onUpdate: () => { el.textContent = text.slice(0, Math.round(o.n)); } });
}

type Anims = gsap.core.Animation[];

/* mini animaciones de cada tarjeta (V de la maqueta), una vez que la tarjeta entra. Cada una devuelve sus tweens y
   timelines para poder pausarlos con la tarjeta fuera de pantalla (ver whileVisible). */
const V: Record<string, (c: HTMLElement) => Anims | void> = {
  term: (c) => {
    const t1 = $(c, '[data-ct-type]');
    const t2 = $(c, '[data-ct-done]');
    if (!t1 || !t2) return;
    const text = t1.dataset.text ?? t1.textContent ?? '';
    return [gsap.timeline({ repeat: -1, repeatDelay: 2.5 })
      .add(() => { t1.textContent = ''; })
      .set(t2, { opacity: 0 })
      .add(typeInto(t1, text, 1.4), 0.4)
      .to(t2, { opacity: 1, duration: 0.4 }, '>+.4')];
  },
  sheet: (c) => {
    const fl = $$(c, '.ct-fl i');
    const ck = $$(c, '.ct-ck');
    return [gsap.timeline({ repeat: -1, repeatDelay: 2.2 })
      .set(fl, { scaleX: 0 }).set(ck, { opacity: 0, scale: 0.4 })
      .to(fl, { scaleX: 1, duration: 0.7, ease: 'power2.inOut', stagger: 0.35 }, 0.3)
      .to(ck, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)', stagger: 0.35 }, 0.9)];
  },
  conn: (c) => [
    gsap.from($$(c, '.ct-ln'), { drawSVG: 0, duration: 1, ease: 'power2.out' }),
    gsap.fromTo($(c, '[data-d="1"]'), { attr: { cx: 70 } }, { attr: { cx: 135 }, duration: 1.3, ease: 'power1.inOut', repeat: -1, repeatDelay: 0.5 }),
    gsap.fromTo($(c, '[data-d="2"]'), { attr: { cx: 195 } }, { attr: { cx: 260 }, duration: 1.3, ease: 'power1.inOut', repeat: -1, repeatDelay: 0.5, delay: 0.9 }),
  ],
  flow: (c) => [gsap.timeline({ repeat: -1, repeatDelay: 1.8 })
    .from($$(c, '.ct-ln'), { drawSVG: 0, duration: 0.8, ease: 'power2.out', stagger: 0.08 })
    .fromTo($$(c, '.ct-ag'), { stroke: 'rgba(232,228,222,.3)' }, { stroke: '#E8272A', duration: 0.4, stagger: 0.18 }, 0.5)
    .from($(c, '.ct-nr'), { scale: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(2)' }, 1.3)],
  skill: (c) => [gsap.timeline({ repeat: -1, repeatDelay: 2 })
    .from($(c, '.ct-q'), { opacity: 0, y: -10, duration: 0.6, ease: 'expo.out' })
    .from($(c, '.ct-aw'), { opacity: 0, y: -8, duration: 0.4 }, '>+.3')
    .from($(c, '.ct-ch'), { opacity: 0, scale: 0.6, duration: 0.6, ease: 'back.out(2)' }, '>')],
  week: (c) => [gsap.timeline({ repeat: -1, repeatDelay: 1.2 })
    .from($$(c, '.ct-wk span'), { opacity: 0, y: 12, duration: 0.5, ease: 'expo.out', stagger: 0.08 })
    .fromTo($(c, '.ct-lv'), { scale: 1 }, { scale: 1.14, duration: 0.5, ease: 'power2.inOut', yoyo: true, repeat: 3 }, '>')],
  betw: (c) => [gsap.timeline({ repeat: -1, repeatDelay: 1.6 })
    .from($(c, '.ct-ln'), { drawSVG: 0, duration: 1.1, ease: 'power2.inOut' })
    .from($$(c, 'circle'), { scale: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)', stagger: 1 }, 0)
    .from($(c, '.ct-nr'), { scale: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(2.5)' }, 0.5)],
  chat: (c) => {
    const b = $$(c, '.ct-cht i');
    return [
      gsap.timeline({ repeat: -1, repeatDelay: 1.4 })
        .from(b[0], { opacity: 0, y: 10, scale: 0.8, transformOrigin: '100% 100%', duration: 0.5, ease: 'back.out(2)' })
        .from(b[1], { opacity: 0, y: 10, scale: 0.8, transformOrigin: '0 100%', duration: 0.5, ease: 'back.out(2)' }, '>+.5'),
      gsap.to($$(c, '.ct-cht b'), { y: -3, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: 0.12, repeat: -1, yoyo: true } }),
    ];
  },
  keep: (c) => [gsap.timeline({ repeat: -1, repeatDelay: 1.8 })
    .from($$(c, '.ct-kp span'), { opacity: 0, y: -26, scale: 0.8, duration: 0.6, ease: 'back.out(1.8)', stagger: 0.25 })],
  nums: (c) => $$(c, '.ct-nums b').map((b) => {
    const to = Number(b.dataset.to) || 0;
    const o = { v: 0 };
    b.textContent = '0';
    return gsap.to(o, { v: to, duration: 1.6, ease: 'power2.out', delay: 0.3, onUpdate: () => { b.textContent = String(Math.round(o.v)); } });
  }),
  data: (c) => [gsap.fromTo($(c, '.ct-tk.ct-s i'), { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'power2.inOut', repeat: -1, repeatDelay: 1.6 })],
};

/** perf 2026-12-04: los bucles infinitos corren sólo mientras su bloque está en pantalla. Fuera de pantalla quedan
    pausados (cero trabajo por cuadro) y siguen desde el mismo punto al volver; mientras se ven, igual que antes.
    Antes quedaban vivos toda la visita: con la página recorrida eran ~12 bucles + los 6 de la órbita, varios tocando
    layout o paint en cada cuadro (textContent, attr cx, stroke, drawSVG).
    Sólo pausa los bucles (repeat -1, tweens o timelines): lo de un solo disparo (contadores de ICARO, trazo inicial de
    «Conectar tus herramientas») corre hasta terminar aunque la tarjeta salga de pantalla, como en producción. */
function whileVisible(el: Element, anims: Anims) {
  const loops = anims.filter((a) => a.repeat() === -1);
  if (!loops.length) return;
  const set = (on: boolean) => loops.forEach((a) => (on ? a.resume() : a.pause()));
  ScrollTrigger.create({
    trigger: el, start: 'top bottom', end: 'bottom top',
    onToggle: (s) => set(s.isActive),
    onRefresh: (s) => set(s.isActive),
  });
}

function heroIntro(hero: HTMLElement, desk: boolean) {
  const sats = $$(hero, '.ct-sat');
  if (desk) {
    /* órbita: tres satélites girando alrededor del titular (la etiqueta gira al revés y queda derecha). Se pausa con
       el encabezado fuera de pantalla (whileVisible) */
    const orbit: Anims = [];
    sats.forEach((s, i) => {
      const a = i * 120;
      const label = $(s, 'span');
      gsap.set(s, { rotation: a });
      orbit.push(gsap.to(s, { rotation: a + 360, duration: 46, ease: 'none', repeat: -1 }));
      if (label) {
        gsap.set(label, { x: 0, y: 0, xPercent: -50, yPercent: -50, rotation: -a });
        orbit.push(gsap.to(label, { rotation: -a - 360, duration: 46, ease: 'none', repeat: -1 }));
      }
    });
    whileVisible(hero, orbit);
  }
  const hh = $(hero, '[data-ct-hh]');
  const sp = hh ? SplitText.create(hh, { type: 'lines' }) : null;
  hero.setAttribute('data-ct-intro', 'run');
  gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: () => sp?.revert() })
    .from($$(hero, '.ct-orb .ct-r'), { scale: 0.5, opacity: 0, duration: 1.8, stagger: 0.12 }, 0)
    .from($(hero, '.ct-orb .ct-core'), { scale: 0, opacity: 0, duration: 2 }, 0.1)
    .from($$(hero, '.ct-orb .ct-sat span'), { opacity: 0, scale: 0.6, duration: 0.9, stagger: 0.12 }, 0.7)
    .from($(hero, '[data-ct-lb]'), { opacity: 0, y: 14, duration: 0.8 }, 0.2)
    .from(sp ? sp.lines : [], { yPercent: 55, opacity: 0, duration: 1.2, stagger: 0.1 }, 0.3)
    .from($$(hero, '[data-ct-hp], [data-ct-hb]'), { opacity: 0, y: 22, duration: 1, stagger: 0.1 }, 0.7)
    .from($$(hero, '[data-ct-tr] > *'), { opacity: 0, y: 12, duration: 0.8, stagger: 0.06 }, 1);
  gsap.to($(hero, '[data-ct-orb]'), {
    scale: 1.25, opacity: 0.25, ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });
}

export default function CapMotion() {
  useGSAP(() => {
    const root = document.querySelector<HTMLElement>('[data-ct-root]');
    if (!root) return;
    const hero = $(root, '[data-ct="hero"]');

    /* resplandor que sigue al puntero en cada tarjeta (CSS --mx/--my; interacción, no adorno: va siempre) */
    const cards = $$(root, '.ct-bc');
    const onMove = (e: PointerEvent) => {
      const c = e.currentTarget as HTMLElement;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', `${e.clientX - r.left}px`);
      c.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    cards.forEach((c) => c.addEventListener('pointermove', onMove));

    const mm = gsap.matchMedia();

    mm.add(OK, (ctx) => {
      let alive = true;
      const desk = window.matchMedia(DESK).matches;
      /* registrado en el contexto aunque corra en el onEnter de la tarjeta */
      const mini = ctx.add('mini', (c: HTMLElement) => {
        const a = V[c.dataset.v ?? '']?.(c);
        if (a) whileVisible(c, a);
      }) as (c: HTMLElement) => void;
      const start = ctx.add('start', () => {
        if (hero) heroIntro(hero, desk);

        /* cada tarjeta entra y dispara su propia animación */
        cards.forEach((c, i) => {
          gsap.from(c, {
            y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', delay: (i % 3) * 0.08,
            scrollTrigger: { trigger: c, start: 'top 88%', once: true, onEnter: () => { if (alive) mini(c); } },
          });
        });

        /* 01: el texto se enciende con el scroll */
        const say = $(root, '[data-ct-say]');
        if (say) {
          const s2 = SplitText.create(say, { type: 'words' });
          gsap.fromTo(s2.words, { opacity: 0.13 }, {
            opacity: 1, ease: 'none', stagger: 0.05,
            scrollTrigger: { trigger: say, start: 'top 82%', end: 'bottom 50%', scrub: true },
          });
        }

        $$(root, '[data-ct-bh]').forEach((h) => gsap.from(Array.from(h.children), {
          y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: h, start: 'top 84%' },
        }));

        const me = $(root, '[data-ct-me]');
        if (me) {
          gsap.from(Array.from(me.children), { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: me, start: 'top 84%' } });
          gsap.fromTo($(me, '[data-ct-pic]'), { yPercent: -5 }, {
            yPercent: 5, ease: 'none', scrollTrigger: { trigger: me, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        }

        const eb = $(root, '[data-ct-eb]');
        if (eb) gsap.from(eb, { y: 50, opacity: 0, scale: 0.97, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: eb, start: 'top 85%' } });
      }) as () => void;

      /* como la maqueta: todo arranca con las fuentes listas (el titular se parte por líneas) */
      document.fonts.ready.then(() => { if (alive) start(); });
      return () => { alive = false; hero?.removeAttribute('data-ct-intro'); };
    });

    /* botones magnéticos (shared.js), sólo escritorio con puntero */
    mm.add(MAG, () => {
      const offs = $$(root, '[data-mag]').map((b) => {
        const x = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3.out' });
        const y = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3.out' });
        const move = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          x((e.clientX - r.left - r.width / 2) * 0.3);
          y((e.clientY - r.top - r.height / 2) * 0.4);
        };
        const leave = () => { x(0); y(0); };
        b.addEventListener('pointermove', move);
        b.addEventListener('pointerleave', leave);
        return () => { b.removeEventListener('pointermove', move); b.removeEventListener('pointerleave', leave); };
      });
      return () => offs.forEach((f) => f());
    });

    return () => {
      cards.forEach((c) => c.removeEventListener('pointermove', onMove));
      mm.revert();
    };
  });
  return null;
}
