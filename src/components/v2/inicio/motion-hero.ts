/* 01 · Hero «Cámara 3D»: el motion de la maqueta noche-5 (home/index.html, primer <script>), portado tal cual.
   Lo monta InicioMotion.tsx dentro de gsap.matchMedia (sin reduced motion). Ganchos: Hero.tsx (data-hn-*).

   heroIntro   la entrada (todas las medidas): la cortina negra se abre de derecha a izquierda detrás de una barra roja
               (1,7 s, curva «cut» .76,0,.18,1) y, por debajo, entran el H1 (x 30 → 0), la regla, el lede, el rótulo,
               los CTA, la meta, el «AI» fantasma y la foto (escala 1,12 → 1). El menú aparece a 1,4 s.
   heroDesk    ≥ 821: la cámara. El escenario 3D (foto, fantasma, halo) gira con el mouse y avanza en Z con el scroll; el
               texto queda FUERA del 3D y se mueve sólo en 2D, en sentido contrario y en px enteros (Juan: «Che lo veo
               muy poca calidad o resolucion»). Fluidez (2026-12-05): la cámara persigue al scroll con más masa (scrub
               0,7) que el texto (0,3), así se separan en dos capas.
   heroMobile  ≤ 820 (la versión simplificada): sin cámara ni mouse; la foto sube un 7 % con el scroll (scrub 0,5) y el
               texto 36 px, más rápido (scrub 0,3). */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, CustomEase);

const CUT = CustomEase.create('hn-cut', '.76,0,.18,1');

/** = animation-delay de la red de seguridad de la cortina en inicio-motion.css (ms) */
const SAFETY_MS = 2400;

const q = <T extends Element = HTMLElement>(root: ParentNode, sel: string) => root.querySelector<T>(sel);
const qa = <T extends Element = HTMLElement>(root: ParentNode, sel: string) => Array.from(root.querySelectorAll<T>(sel));

/** las animaciones CSS de la cortina y el menú (inicio-motion.css), si el navegador las aplicó */
function safetyAnims(): Animation[] {
  return document.getAnimations().filter(
    (a) => typeof CSSAnimation !== 'undefined' && a instanceof CSSAnimation && a.animationName.startsWith('hn-intro-'),
  );
}

export function heroIntro(hero: HTMLElement): (() => void) | void {
  if (hero.dataset.hnIntro === 'done') return;
  const done = () => { hero.dataset.hnIntro = 'done'; };
  const autos = safetyAnims();
  // sin cortina en el primer cuadro (navegador sin @media scripting): no se anima la entrada, quedaría un salto
  if (!autos.length) return done();
  // el JS llegó tarde: la cortina ya se está abriendo sola. Se la deja terminar, sin entradas encima
  if (autos.some((a) => (Number(a.currentTime) || 0) >= SAFETY_MS - 50)) {
    Promise.all(autos.map((a) => a.finished)).then(done, done);
    return;
  }
  // recargó con la página más abajo (restauración del scroll o un ancla): la entrada no se vería
  if (hero.getBoundingClientRect().bottom <= 0) return done();

  const nav = q(document, '.jnav');
  const lines = qa(hero, '[data-hn-h1-line] > span');
  const ghost = q(hero, '[data-hn-ghost]');
  const media = q(hero, '[data-hn-photo-media]');
  const lede = q(hero, '[data-hn-lede]');
  const fades = [q(hero, '[data-hn-eyebrow]'), q(hero, '[data-hn-ctas]'), q(hero, '[data-hn-meta]')].filter(Boolean);
  const rule = q(hero, '[data-hn-rule]');

  gsap.set(hero, { '--hn-cv': 1, '--hn-bx': 0 });
  hero.dataset.hnIntro = 'run';
  // el fantasma: su transform del CSS (translateY(-52%) translateZ(-420px) scale(1.38)) escrito en GSAP, para sumarle
  // xPercent. y: 0 obligatorio: GSAP ya leyó el -52 % del CSS como y en px, y sin esto el yPercent lo duplicaba
  // (design-critic D-01: el «AI» quedaba 1 alto más arriba sólo cuando corría la entrada)
  if (ghost) gsap.set(ghost, { y: 0, yPercent: -52, z: -420, scale: 1.38 });

  const clear = 'transform,opacity';
  const tl = gsap.timeline();
  tl.to(hero, { '--hn-bx': -112, duration: 1.7, ease: CUT }, 0.1)
    .to(hero, { '--hn-cv': 0, duration: 1.7, ease: CUT }, 0.1)
    .call(done, undefined, 1.8);
  if (rule) tl.from(rule, { scaleX: 0, duration: 0.9, ease: 'expo.out', clearProps: clear }, 1.4);
  if (nav) tl.fromTo(nav, { opacity: 0 }, { opacity: 1, duration: 1, clearProps: 'opacity' }, 1.4);
  if (lines.length) tl.from(lines, { x: 30, duration: 1.4, ease: 'expo.out', clearProps: clear }, 0.3);
  if (fades.length) tl.from(fades, { opacity: 0, duration: 1, clearProps: 'opacity' }, 1.4);
  if (lede) tl.from(lede, { opacity: 0, y: 14, duration: 1, ease: 'expo.out', clearProps: clear }, 1.2);
  if (ghost) tl.from(ghost, { xPercent: 12, opacity: 0, duration: 2.2, ease: 'expo.out' }, 0.9);
  if (media) tl.from(media, { scale: 1.12, duration: 2.4, ease: 'expo.out' }, 0.5);

  return () => {
    // si se desmonta a mitad de la entrada, la cortina vuelve a su estado CSS (sin GSAP la taparía entera)
    if (hero.dataset.hnIntro === 'run') delete hero.dataset.hnIntro;
    hero.style.removeProperty('--hn-cv');
    hero.style.removeProperty('--hn-bx');
  };
}

const scrubHero = (hero: HTMLElement, scrub: number): ScrollTrigger.Vars => ({ trigger: hero, start: 'top top', end: 'bottom top', scrub });

export function heroDesk(hero: HTMLElement): (() => void) | void {
  const stage = q(hero, '[data-hn-stage]');
  const copy = q(hero, '[data-hn-copy]');
  if (!stage || !copy) return;
  const look = { duration: 1.4, ease: 'power3.out' };
  // el texto: transform 2D siempre (force3D:false), así no lo rasteriza una capa 3D
  const flat = { ...look, force3D: false };
  const ry = gsap.quickTo(stage, 'rotationY', look);
  const rx = gsap.quickTo(stage, 'rotationX', look);
  const cx = gsap.quickTo(copy, 'x', flat);
  const cy = gsap.quickTo(copy, 'y', flat);
  // perf 2026-12-04: con el hero fuera de pantalla no se mueve nada (antes cada movimiento del mouse en cualquier parte
  // de la home tweeneaba el escenario y el texto, invisibles). Se guarda el último puntero y, al volver el hero, la
  // cámara queda en esa posición en seco: la misma en la que habría estado siguiendo al mouse todo el tiempo.
  let inView = hero.getBoundingClientRect().bottom > 0;
  let nx = 0;
  let ny = 0;
  let pending = false;
  const look3d = (snap: boolean) => {
    const v = [nx * 5, ny * -3.5, Math.round(nx * -10), Math.round(ny * -6)];
    if (snap) { ry(v[0], v[0]); rx(v[1], v[1]); cx(v[2], v[2]); cy(v[3], v[3]); }
    else { ry(v[0]); rx(v[1]); cx(v[2]); cy(v[3]); }
  };
  const onMove = (e: PointerEvent) => {
    nx = e.clientX / window.innerWidth - 0.5;
    ny = e.clientY / window.innerHeight - 0.5;
    if (inView) look3d(false);
    else pending = true;
  };
  window.addEventListener('pointermove', onMove, { passive: true });
  ScrollTrigger.create({
    trigger: hero, start: 'top bottom', end: 'bottom top',
    onToggle: (s) => {
      inView = s.isActive;
      if (inView && pending) { pending = false; look3d(true); }
    },
  });

  gsap.to(stage, { z: 260, y: -80, ease: 'none', scrollTrigger: scrubHero(hero, 0.7) });
  gsap.to(copy, { yPercent: -18, ease: 'none', force3D: false, scrollTrigger: scrubHero(hero, 0.3) });

  return () => window.removeEventListener('pointermove', onMove);
}

export function heroMobile(hero: HTMLElement): void {
  const media = q(hero, '[data-hn-photo-media]');
  if (media) gsap.to(media, { yPercent: -7, ease: 'none', scrollTrigger: scrubHero(hero, 0.5) });
  const copy = q(hero, '[data-hn-copy]');
  if (copy) gsap.to(copy, { y: -36, ease: 'none', force3D: false, scrollTrigger: scrubHero(hero, 0.3) });
}
