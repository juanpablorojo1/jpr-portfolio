'use client';

/* Motion de /capacitaciones v2 (U6m). No renderiza nada: toma los data-c2 del HTML del servidor (CapacitacionesView)
   y les pone la firma de ../motion/signal.ts. Tres momentos, el mismo vocabulario que la home:
     1. apertura (al cargar): el cuadrado del rótulo late y la recta sale con la chispa en la punta
     2. «Cómo es»: la recta de la semana se traza con el scroll (progreso directo) y cada marca late cuando la punta
        pasa por ella; en ≥ 1024 la recta cruza de izquierda a derecha, en el teléfono baja por la izquierda
     3. cierre: el punto dibuja la traza del electro (pluma + tapón negro, solo transform) y, al llegar, late
   El texto no se anima. Con reduced motion no se crea nada (estado final del SSR). */
import { useEffect } from 'react';
import { MOTION_OK, ScrollTrigger, clamp01, emitOnLoad, gsap, markScale } from '../motion/signal';

function weekLine(list: HTMLElement, desk: boolean) {
  const ticks = Array.from(list.querySelectorAll<HTMLElement>('.c2-tick'));
  const setScale = ticks.map((t) => gsap.quickSetter(t, 'scale'));
  const setAlpha = ticks.map((t) => gsap.quickSetter(t, 'opacity'));
  let len = 0;
  let at: number[] = [];

  const measure = () => {
    const cs = getComputedStyle(list, '::before');
    const r = list.getBoundingClientRect();
    if (desk) {
      len = parseFloat(cs.width) || r.width;
      const x0 = r.left + (parseFloat(cs.left) || 0);
      at = ticks.map((t) => { const b = t.getBoundingClientRect(); return (b.left + b.width / 2 - x0) / len; });
    } else {
      len = parseFloat(cs.height) || r.height;
      const y0 = r.top + (parseFloat(cs.top) || 0);
      at = ticks.map((t) => { const b = t.getBoundingClientRect(); return (b.top + b.height / 2 - y0) / len; });
    }
  };

  const span = desk ? 0.09 : 0.07;
  const paint = (p: number) => {
    list.style.setProperty('--p', String(p));
    list.style.setProperty('--h', String(p * len));
    list.style.setProperty('--ho', String(clamp01(p / 0.04) * clamp01((1 - p) / 0.06)));
    for (let i = 0; i < ticks.length; i++) {
      const t = clamp01((p - at[i]) / span);
      const reached = p >= at[i];
      setScale[i](reached ? markScale(t) : 0.55);
      setAlpha[i](reached ? 0.35 + 0.65 * clamp01(t / 0.3) : 0.35);
    }
  };

  const st = ScrollTrigger.create({
    trigger: list,
    start: desk ? 'top 82%' : 'top 74%',
    end: desk ? 'top 40%' : 'bottom 74%',
    onRefresh: (self) => { measure(); paint(self.progress); },
    onUpdate: (self) => paint(self.progress),
  });

  return () => {
    st.kill();
    ['--p', '--h', '--ho'].forEach((k) => list.style.removeProperty(k));
    gsap.set(ticks, { clearProps: 'transform,opacity' });
  };
}

function drawTrace(trace: HTMLElement) {
  const path = trace.querySelector<SVGPathElement>('path:not(.c2-trace-glow)');
  const pen = trace.querySelector<HTMLElement>('.c2-trace-pen');
  const cover = trace.querySelector<HTMLElement>('.c2-trace-cover');
  if (!path || !pen || !cover) return () => {};

  const N = 320;
  let xs: number[] = [], ys: number[] = [], ds: number[] = [];
  let W = 0, restX = 0, restY = 0, total = 0;

  const measure = () => {
    W = trace.offsetWidth;
    const H = trace.offsetHeight;
    restX = pen.offsetLeft + pen.offsetWidth / 2;
    restY = pen.offsetTop + pen.offsetHeight / 2;
    const L = path.getTotalLength();
    xs = []; ys = []; ds = [];
    let d = 0;
    for (let i = 0; i <= N; i++) {
      const pt = path.getPointAtLength((L * i) / N);
      const x = (pt.x * W) / 1000, y = (pt.y * H) / 120;
      if (i) d += Math.hypot(x - xs[i - 1], y - ys[i - 1]);
      xs.push(x); ys.push(y); ds.push(d);
      if (x >= restX) break; // la pluma se queda donde descansa el punto
    }
    total = d;
  };

  const at = (d: number) => {
    let i = 1;
    while (i < ds.length - 1 && ds[i] < d) i++;
    const a = ds[i - 1], b = ds[i], k = b > a ? (d - a) / (b - a) : 0;
    return [xs[i - 1] + (xs[i] - xs[i - 1]) * k, ys[i - 1] + (ys[i] - ys[i - 1]) * k];
  };

  const penX = gsap.quickSetter(pen, 'x', 'px');
  const penY = gsap.quickSetter(pen, 'y', 'px');
  const covX = gsap.quickSetter(cover, 'x', 'px');
  const st = { d: 0 };
  let played = false;

  const paint = () => {
    const [x, y] = at(st.d);
    penX(x - restX); penY(y - restY); covX(x);
  };
  const ready = () => {
    measure();
    trace.setAttribute('data-drawing', '');
    gsap.set(cover, { opacity: 1 });
    gsap.set(pen, { opacity: 0 });
    st.d = 0; paint();
  };

  const play = () => {
    if (played) return;
    played = true;
    trace.setAttribute('data-drawn', '');
    gsap.timeline()
      .to(pen, { opacity: 1, duration: 0.18, ease: 'power1.out' }, 0)
      .to(st, { d: total, duration: gsap.utils.clamp(1.1, 2, total / 780), ease: 'power1.inOut', onUpdate: paint }, 0)
      // el último tramo, del punto al borde, sigue solo: la señal continúa
      .to(cover, { x: W, duration: 0.32, ease: 'power2.out' })
      .set(cover, { opacity: 0 })
      .add(() => {
        trace.removeAttribute('data-drawing');
        gsap.set(pen, { clearProps: 'transform,opacity' });
      });
  };

  ready();
  const trig = ScrollTrigger.create({
    trigger: trace,
    start: 'top 88%',
    onRefresh: () => { if (!played) ready(); },
    onEnter: play,
  });

  return () => {
    trig.kill();
    trace.removeAttribute('data-drawing');
    gsap.set([pen, cover], { clearProps: 'transform,opacity' });
  };
}

export default function CapMotion() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    // la apertura va en su propio contexto: al cruzar 1024 (girar el teléfono) no se corta ni se repite
    mm.add(MOTION_OK, () => {
      const open = document.querySelector<HTMLElement>('[data-c2="open"]');
      const rail = open?.querySelector<HTMLElement>('.c2-rail');
      if (open && rail) return emitOnLoad(rail, open.querySelector<HTMLElement>('[data-sig-spark]'), open.querySelector('.c2-sq'));
    });
    mm.add({ ok: MOTION_OK, desk: '(min-width: 1024px)' }, (ctx) => {
      const { ok, desk } = ctx.conditions as { ok: boolean; desk: boolean };
      if (!ok) return;
      const offs: Array<() => void> = [];

      const list = document.querySelector<HTMLElement>('[data-c2="format"] .c2-format-list');
      if (list) offs.push(weekLine(list, desk));

      const trace = document.querySelector<HTMLElement>('[data-c2="close"] .c2-trace');
      // la traza se dibuja una vez por visita (si ya se dibujó, queda en reposo aunque cambie el breakpoint)
      if (trace && !trace.hasAttribute('data-drawn')) offs.push(drawTrace(trace));

      let alive = true;
      document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh(); });

      return () => { alive = false; offs.forEach((f) => f()); };
    });
    return () => mm.revert();
  }, []);

  return null;
}
