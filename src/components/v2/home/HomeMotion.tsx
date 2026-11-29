'use client';

/* Motion de la home v2 (U6m). No renderiza nada: toma los ganchos data-home-* del HTML del servidor (HomeView) y les
   pone la firma de signal.ts. Una señal que atraviesa la página, con silencio en «Qué hago»:
     1. hero (al cargar): el punto del rótulo late y la recta sale con la chispa en la punta, de borde a borde
     2. trayectoria: una recta vertical baja junto a los párrafos con el scroll y el filete de cada rótulo late cuando
        la punta lo cruza; al final, el filete de la cita se traza (D-02 a)
     3. empresas: el filete de arriba de la lista se traza de izquierda a derecha y la marca de cada columna late al
        pasar la punta; en filas (< 1200) cada marca late al llegar su fila a la línea de lectura (D-02 b)
     4. accesos: la señal recorre los cinco filetes del índice una vez, en cascada (D-02 c)
     5. contacto: la recta del cierre se traza con el scroll (la punta va con el dedo) y se apaga en el borde
   Todo lo ligado al scroll va con el progreso directo (sin inercia). El texto no se anima. Con reduced motion no se
   crea nada (estado final del SSR). */
import { useEffect } from 'react';
import {
  MOTION_OK, ScrollTrigger, centerOf, clamp01, emitOnLoad, emitOnScroll, gsap, markScale, tickMark, traceLine,
  type TraceMark,
} from '../motion/signal';

/* el filete de un rótulo de la trayectoria (.hm-tag::before): corto y tenue hasta que pasa la punta; al cruzarlo se
   estira y engorda un instante (el golpe) y queda entero */
function dashMark(tag: HTMLElement): TraceMark {
  const set = (bx: number, by: number, bo: number) => {
    tag.style.setProperty('--bx', String(bx));
    tag.style.setProperty('--by', String(by));
    tag.style.setProperty('--bo', String(bo));
  };
  return {
    pos: centerOf(tag, true),
    paint: (t, reached) => {
      if (!reached) return set(0.5, 1, 0.35);
      const k = markScale(t); // 0,55 → 1,9 → 1
      set(Math.min(k, 1.3), 1 + Math.max(0, k - 1) * 2.2, 0.35 + 0.65 * clamp01(t / 0.3));
    },
    reset: () => ['--bx', '--by', '--bo'].forEach((v) => tag.style.removeProperty(v)),
  };
}

export default function HomeMotion() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const offs: Array<() => void> = [];

      const hero = document.querySelector<HTMLElement>('[data-home="hero"]');
      const heroRail = hero?.querySelector<HTMLElement>('[data-home-rail]');
      if (hero && heroRail) {
        offs.push(emitOnLoad(heroRail, hero.querySelector<HTMLElement>('[data-sig-spark]'), hero.querySelector('.hm-dot')));
      }

      const parts = document.querySelector<HTMLElement>('[data-home="story"] .hm-parts');
      if (parts) {
        const tags = Array.from(parts.querySelectorAll<HTMLElement>('.hm-tag'));
        offs.push(traceLine(parts, { vertical: true, start: 'top 72%', end: 'bottom 72%', marks: tags.map(dashMark), span: 0.05 }));
      }

      const quote = document.querySelector<HTMLElement>('[data-home="story"] .hm-quote');
      if (quote) {
        const q = gsap.quickSetter(quote, '--q');
        ScrollTrigger.create({
          trigger: quote,
          start: 'top 90%',
          end: 'top 62%',
          onRefresh: (self) => q(self.progress),
          onUpdate: (self) => q(self.progress),
        });
        offs.push(() => quote.style.removeProperty('--q'));
      }

      const tabs = Array.from(document.querySelectorAll<HTMLElement>('[data-home="tabs"] .hm-tab'));
      if (tabs.length) {
        // una sola vez: la señal entra por la izquierda de cada filete y se apaga al llegar, fila por fila
        const tl = gsap.timeline({ paused: true });
        tabs.forEach((el, i) => {
          tl.fromTo(el, { '--s': 0, '--so': 1 }, { '--s': 1, duration: 0.7, ease: 'power3.inOut' }, i * 0.09)
            .to(el, { '--so': 0, duration: 0.55, ease: 'power1.out' }, i * 0.09 + 0.62);
        });
        ScrollTrigger.create({ trigger: tabs[0], start: 'top 82%', once: true, onEnter: () => tl.play() });
        offs.push(() => tabs.forEach((el) => { el.style.removeProperty('--s'); el.style.removeProperty('--so'); }));
      }

      const contact = document.querySelector<HTMLElement>('[data-home="contact"]');
      const cRail = contact?.querySelector<HTMLElement>('[data-home-rail]');
      if (contact && cRail) {
        offs.push(emitOnScroll(cRail, contact.querySelector<HTMLElement>('[data-sig-spark]'), 'top 94%', 'clamp(top 58%)'));
      }

      // las fuentes cambian el alto de los titulares: recalcular cuando estén
      let alive = true;
      document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh(); });

      return () => { alive = false; offs.forEach((f) => f()); };
    });
    // empresas en su propio contexto: cambia de mecánica al cruzar 1200 (columnas ↔ filas)
    mm.add({ ok: MOTION_OK, wide: '(min-width: 1200px)' }, (ctx) => {
      const { ok, wide } = ctx.conditions as { ok: boolean; wide: boolean };
      if (!ok) return;
      const offs: Array<() => void> = [];
      const list = document.querySelector<HTMLElement>('[data-home="clients"] .hm-cl-list');
      if (list) {
        const ticks = Array.from(list.querySelectorAll<HTMLElement>('.hm-cl-tick'));
        if (wide) {
          // cinco columnas: las marcas están sobre el filete, la punta las cruza de izquierda a derecha
          offs.push(traceLine(list, {
            vertical: false, start: 'top 84%', end: 'top 46%', span: 0.09,
            marks: ticks.map((t) => tickMark(t, centerOf(t, false))),
          }));
        } else {
          // filas: el filete se traza al entrar y cada marca late cuando su fila llega a la línea de lectura
          offs.push(traceLine(list, { vertical: false, start: 'top 90%', end: 'top 62%' }));
          ticks.forEach((t) => {
            const m = tickMark(t, () => 0);
            m.paint(0, false);
            const st = ScrollTrigger.create({
              trigger: t, start: 'top 78%', end: 'top 64%',
              onRefresh: (self) => m.paint(self.progress, self.progress > 0),
              onUpdate: (self) => m.paint(self.progress, self.progress > 0),
            });
            offs.push(() => { st.kill(); m.reset(); });
          });
        }
      }

      return () => offs.forEach((f) => f());
    });
    return () => mm.revert();
  }, []);

  return null;
}
