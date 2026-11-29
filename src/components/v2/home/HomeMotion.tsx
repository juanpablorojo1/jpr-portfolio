'use client';

/* Motion de la home v2 (U6m). No renderiza nada: toma los ganchos data-home-* del HTML del servidor (HomeView) y les
   pone la firma de signal.ts. Tres momentos y silencio entre ellos:
     1. hero (al cargar): el punto del rótulo late y la recta sale con la chispa en la punta, de borde a borde
     2. la cita de la trayectoria: su filete rojo se traza con el scroll
     3. contacto: la recta del cierre se traza con el scroll (la punta va con el dedo) y se apaga en el borde
   El texto no se anima. Con reduced motion no se crea nada (estado final del SSR). */
import { useEffect } from 'react';
import { MOTION_OK, ScrollTrigger, emitOnLoad, emitOnScroll, gsap } from '../motion/signal';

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
    return () => mm.revert();
  }, []);

  return null;
}
