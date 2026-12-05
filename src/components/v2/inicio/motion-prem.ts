/* 03 · Reconocimientos (maqueta noche-5, home/index.html, tercer <script>). Ganchos: Reconocimientos.tsx (data-hn-*).

   premMotion  (sin reduced motion, todas las medidas) el encabezado pasa más lento que las credenciales (parallax
               y -40 → 60 px a lo largo de la sección, scrub 0,6) y entra de abajo (y 36 + opacity, 1,43 s expo.out,
               de a 0,09). Las credenciales: física de péndulo en motion-prem-fisica.ts (Juan, 2026-12-05, eligió «C3»):
               esperan arriba (y -120vh), caen cuando la sección llega al 65 % de la pantalla (primero la del centro,
               0,3 s después los costados, que se sueltan desde ∓12°), la niebla sube a k 1,6, y después cuelgan,
               reaccionan al scroll y al mouse, tienen un vaivén de reposo y se pueden agarrar.
   premZoom    (SIEMPRE, también con reduced motion) tocar una credencial abre el diálogo [data-hn-zoom]: la credencial
               viaja al centro (Flip, 0,9 s expo.inOut) y entra el detalle (x 30 → 0, 0,7 s a los 0,4 s); al cerrar
               vuelve a su lugar (0,8 s). Con reduced motion abre y cierra sin animación.
               Diferencia con la maqueta: la maqueta mueve el nodo de la credencial al slot (appendChild). Acá React es
               dueño de ese nodo, así que viaja un CLON (aria-hidden, inert, sin ids) y el original queda en su lugar con
               visibility: hidden (sin salto de layout detrás del diálogo). Visualmente es lo mismo.
               Teclado: Enter/Espacio en «Tocá para dar vuelta» abre; el foco va al diálogo; Tab queda en «Cerrar»;
               Escape, «Cerrar» o un clic en el fondo cierran y el foco vuelve al botón que lo abrió. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Flip as FlipPlugin } from 'gsap/Flip';
import { premPhysics } from './motion-prem-fisica';

gsap.registerPlugin(ScrollTrigger);

/* Flip solo lo usa el zoom (un clic en una credencial): perf C-06 (2026-12-04), sale del JS inicial de la home y se
   carga aparte en un momento libre después de montar (o al acercarse a una credencial). Si el clic llega antes de que
   esté (no debería: la sección 03 está lejos del arranque), el zoom abre apenas termina de bajar, con la misma animación. */
let Flip: typeof FlipPlugin | null = null;
let flipLoad: Promise<typeof FlipPlugin> | null = null;
function loadFlip(): Promise<typeof FlipPlugin> {
  flipLoad ??= import('gsap/Flip').then((m) => {
    gsap.registerPlugin(m.Flip);
    Flip = m.Flip;
    return m.Flip;
  });
  return flipLoad;
}

const qa = <T extends Element = HTMLElement>(root: ParentNode, sel: string) => Array.from(root.querySelectorAll<T>(sel));

export function premMotion(sec: HTMLElement): () => void {
  const hd = sec.querySelector<HTMLElement>('.hn-prem-hd');
  if (hd) {
    gsap.fromTo(hd, { y: -40 }, { y: 60, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    gsap.from(Array.from(hd.children), {
      y: 36, opacity: 0, duration: 1.43, ease: 'expo.out', stagger: 0.09, clearProps: 'transform,opacity',
      scrollTrigger: { trigger: hd, start: 'top 85%' },
    });
  }
  return premPhysics(sec);
}

type Safe = <T extends (...args: never[]) => unknown>(fn: T) => T;

export function premZoom(sec: HTMLElement, contextSafe: Safe): () => void {
  const zoom = sec.querySelector<HTMLElement>('[data-hn-zoom]');
  const slot = zoom?.querySelector<HTMLElement>('[data-hn-zoom-slot]');
  const zt = zoom?.querySelector<HTMLElement>('[data-hn-zoom-title]');
  const zp = zoom?.querySelector<HTMLElement>('[data-hn-zoom-text]');
  const zx = zoom?.querySelector<HTMLButtonElement>('[data-hn-zoom-close]');
  const det = zoom?.querySelector<HTMLElement>('.hn-zoom-det');
  if (!zoom || !slot || !zt || !zp || !zx || !det) return () => {};
  const openers = qa<HTMLButtonElement>(sec, '[data-hn-open]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  let open: { badge: HTMLElement; clone: HTMLElement; btn: HTMLButtonElement } | null = null;
  let busy: gsap.core.Animation | null = null;

  const finish = () => {
    if (!open) return;
    busy?.kill();
    busy = null;
    open.clone.remove();
    open.badge.style.removeProperty('visibility');
    zoom.hidden = true;
    zoom.removeAttribute('data-hn-zoom-state');
    gsap.set(det, { clearProps: 'opacity,transform' });
    open = null;
  };

  const onSlotMove = (e: PointerEvent) => {
    if (!open || reduce.matches) return;
    const r = open.clone.getBoundingClientRect();
    open.clone.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    open.clone.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  const show = contextSafe((btn: HTMLButtonElement) => {
    if (open) return;
    const badge = btn.closest<HTMLElement>('[data-hn-badge]');
    if (!badge) return;
    // título y texto: los del HTML (el H3 de la credencial y el párrafo del dorso), sin texto nuevo
    const h3 = badge.querySelector<HTMLElement>('.hn-badge-h');
    zt.textContent = (h3?.textContent ?? '').replace(/\s+/g, ' ').trim();
    zp.textContent = badge.querySelector('.hn-pj')?.textContent?.trim() ?? '';

    const clone = badge.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    clone.removeAttribute('aria-labelledby');
    clone.setAttribute('aria-hidden', 'true');
    clone.inert = true;
    clone.style.removeProperty('visibility');
    // la inclinación hacia el mouse (motion-prem-fisica.ts) no viaja con el clon
    clone.querySelector<HTMLElement>('[data-hn-badge-inner]')?.style.removeProperty('transform');
    slot.appendChild(clone);
    zoom.hidden = false;
    badge.style.visibility = 'hidden';
    open = { badge, clone, btn };
    zoom.focus({ preventScroll: true });

    if (reduce.matches) return;
    // = Flip.from(estado en el riel): el clon arranca encima del original y viaja al slot
    Flip!.fit(clone, badge, { scale: true });
    busy = gsap.timeline()
      .to(clone, { x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0, duration: 0.9, ease: 'expo.inOut', clearProps: 'transform' }, 0)
      .fromTo(det, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.7, clearProps: 'opacity,transform' }, 0.4);
  });

  const close = contextSafe(() => {
    if (!open || zoom.dataset.hnZoomState === 'closing') return;
    const { btn, clone, badge } = open;
    const back = () => {
      finish();
      btn.focus({ preventScroll: true });
    };
    if (reduce.matches || !Flip) return back();
    busy?.kill();
    // la maqueta apaga el fondo y el detalle en el acto (display:none) y la credencial vuelve volando a su lugar
    zoom.dataset.hnZoomState = 'closing';
    busy = Flip.fit(clone, badge, { scale: true, duration: 0.8, ease: 'expo.inOut', onComplete: back }) as gsap.core.Tween;
  });

  let alive = true;
  const onOpen = (e: MouseEvent) => {
    const btn = e.currentTarget as HTMLButtonElement;
    if (Flip || reduce.matches) show(btn);
    else loadFlip().then(() => { if (alive) show(btn); });
  };
  const warm = () => { loadFlip(); };
  const hasIdle = typeof window.requestIdleCallback === 'function';
  const idle = hasIdle ? window.requestIdleCallback(warm, { timeout: 4000 }) : window.setTimeout(warm, 1);
  const cic = () => (hasIdle ? window.cancelIdleCallback(idle) : window.clearTimeout(idle));
  const onBackdrop = (e: MouseEvent) => { if (e.target === zoom) close(); };
  const onKey = (e: KeyboardEvent) => {
    if (!open) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    // único control del diálogo: el foco no sale de «Cerrar»
    else if (e.key === 'Tab') { e.preventDefault(); zx.focus(); }
  };

  zoom.tabIndex = -1;
  openers.forEach((b) => {
    b.addEventListener('click', onOpen);
    b.addEventListener('pointerenter', warm, { once: true });
    b.addEventListener('focus', warm, { once: true });
  });
  zx.addEventListener('click', close);
  zoom.addEventListener('click', onBackdrop);
  slot.addEventListener('pointermove', onSlotMove, { passive: true });
  document.addEventListener('keydown', onKey);

  return () => {
    alive = false;
    cic();
    finish();
    zoom.removeAttribute('tabindex');
    openers.forEach((b) => {
      b.removeEventListener('click', onOpen);
      b.removeEventListener('pointerenter', warm);
      b.removeEventListener('focus', warm);
    });
    zx.removeEventListener('click', close);
    zoom.removeEventListener('click', onBackdrop);
    slot.removeEventListener('pointermove', onSlotMove);
    document.removeEventListener('keydown', onKey);
  };
}
