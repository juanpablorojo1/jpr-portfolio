'use client';

/* Motion de /experiencia v2 (D-03). No renderiza nada: toma los ganchos del HTML del servidor (ExperienciaView) y les
   pone la firma de ../motion/signal.ts, la misma de «Cómo es» en /capacitaciones:
     1. apertura (al cargar): el cuadrado del rótulo late y la recta data-x2-rail sale con la chispa en la punta
     2. trabajo: la traza baja con el scroll (progreso directo, sin inercia; ≥ 1024 por el centro, teléfono por el canal
        izquierdo) y cada latido se enciende y golpea (el pico se abre y vuelve) cuando la punta entra en él; la marca
        roja de la fecha de esa ficha late a la vez. Al final, la cola de la traza se apaga hacia la formación.
   El texto no se anima. Con reduced motion no se crea nada (estado final del SSR). */
import { useEffect } from 'react';
import {
  MOTION_OK, ScrollTrigger, clamp01, emitOnLoad, gsap, markScale, tickMark, traceLine, type TraceMark,
} from '../motion/signal';

/* un latido (svg .x2-beat): tenue hasta que llega la punta; al entrar se enciende y el pico se abre (scaleX con
   --k, que respeta el espejo --side de los de la izquierda) y vuelve */
function beatMark(beat: SVGElement, tick: HTMLElement | null): TraceMark {
  const pos = () => beat.getBoundingClientRect().top + 6;
  const t2 = tick ? tickMark(tick, pos) : null;
  return {
    pos,
    paint: (t, reached) => {
      const el = beat as unknown as HTMLElement;
      if (!reached) {
        el.style.setProperty('--k', '1');
        el.style.setProperty('--bo', '0.28');
      } else {
        const k = markScale(t); // 0,55 → 1,9 → 1
        el.style.setProperty('--k', String(1 + Math.max(0, k - 1) * 0.4));
        el.style.setProperty('--bo', String(0.28 + 0.72 * clamp01(t / 0.25)));
      }
      t2?.paint(t, reached);
    },
    reset: () => {
      (beat as unknown as HTMLElement).style.removeProperty('--k');
      (beat as unknown as HTMLElement).style.removeProperty('--bo');
      t2?.reset();
    },
  };
}

export default function ExperienciaMotion() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    // la apertura en su propio contexto: al cruzar 1024 no se corta ni se repite
    mm.add(MOTION_OK, () => {
      const open = document.querySelector<HTMLElement>('[data-x2="open"]');
      const rail = open?.querySelector<HTMLElement>('[data-x2-rail]');
      if (open && rail) return emitOnLoad(rail, open.querySelector<HTMLElement>('[data-sig-spark]'), open.querySelector('.x2-sq'));
    });
    mm.add({ ok: MOTION_OK, desk: '(min-width: 1024px)' }, (ctx) => {
      const { ok, desk } = ctx.conditions as { ok: boolean; desk: boolean };
      if (!ok) return;
      const offs: Array<() => void> = [];

      const roles = document.querySelector<HTMLElement>('[data-x2="work"] .x2-roles');
      if (roles) {
        const marks = Array.from(roles.querySelectorAll<HTMLElement>('.x2-role')).flatMap((li) => {
          const beat = li.querySelector<SVGElement>('.x2-beat');
          return beat ? [beatMark(beat, li.querySelector<HTMLElement>('.x2-tick'))] : [];
        });
        offs.push(traceLine(roles, {
          vertical: true,
          start: desk ? 'top 78%' : 'top 74%',
          end: desk ? 'bottom 62%' : 'bottom 74%',
          marks,
          span: 0.04,
        }));
      }

      // la cola de la traza (se apaga hacia la formación): sigue a la punta cuando la traza termina
      const tail = document.querySelector<HTMLElement>('[data-x2="work"] .x2-spine-end');
      if (tail) {
        const set = (p: number) => tail.style.setProperty('--p', String(p));
        const st = ScrollTrigger.create({
          trigger: tail,
          start: desk ? 'top 62%' : 'top 74%',
          end: desk ? 'bottom 62%' : 'bottom 74%',
          onRefresh: (self) => set(self.progress),
          onUpdate: (self) => set(self.progress),
        });
        offs.push(() => { st.kill(); tail.style.removeProperty('--p'); });
      }

      let alive = true;
      document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
      return () => { alive = false; offs.forEach((f) => f()); };
    });
    return () => mm.revert();
  }, []);

  return null;
}
