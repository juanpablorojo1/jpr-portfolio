/* 04 · «Capacito empresas en Claude»: el motion de la maqueta noche-5 (home/index.html, cuarto <script>), portado tal
   cual. Lo monta InicioMotion.tsx dentro de gsap.matchMedia (sin reduced motion). Ganchos: Capacitaciones.tsx.

   capaDesk    ≥ 821: [data-hn-pin] se pinea (top top → +140 %, scrub 0,2: casi pegado, la página ya llega suavizada
               por Lenis y el pin no queda gomoso). En ese tramo las cinco
               placas llegan en 3D desde fuera de cuadro (x/y/z/rotationX/rotationY propios, opacity 0; power3.out,
               de a 0,1 desde los bordes) y encastran en la fila; después se dibuja el riel rojo desde el centro
               (scaleX 0 → 1) y aparece «Empresas que confían…»; la niebla sube a k 1,9 a lo largo del pin.
               Con el mouse, cada placa se inclina hacia el puntero (±9°, quickTo 0,5 s power3.out, perspectiva 700).
   capaMobile  ≤ 820 (la versión simplificada de la maqueta): sin pin; las placas suben 56 px con un fade escalonado
               (1,17 s). */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getFog } from './fog-engine';

gsap.registerPlugin(ScrollTrigger);

const qa = <T extends Element = HTMLElement>(root: ParentNode, sel: string) => Array.from(root.querySelectorAll<T>(sel));

/** de dónde llega cada placa (maqueta: fr[]) */
const FROM = [
  { x: -760, y: -300, z: 500, rx: 40, ry: 70 },
  { x: -340, y: 420, z: -1100, rx: -60, ry: -30 },
  { x: 0, y: -460, z: 700, rx: 80, ry: 0 },
  { x: 340, y: 420, z: -1100, rx: -60, ry: 30 },
  { x: 760, y: -300, z: 500, rx: 40, ry: -70 },
];

export function capaDesk(sec: HTMLElement): () => void {
  const pin = sec.querySelector<HTMLElement>('[data-hn-pin]');
  const P = qa(sec, '[data-hn-plate]');
  const dock = sec.querySelector<HTMLElement>('[data-hn-dock]');
  const label = sec.querySelector<HTMLElement>('[data-hn-dock-label]');
  const offs: Array<() => void> = [];
  if (!pin) return () => {};

  // la niebla arranca sola al acercarse la sección: el timeline mueve un proxy y lo copia a la niebla viva
  const fog = { k: 1 };
  const tl = gsap.timeline({ scrollTrigger: { trigger: pin, start: 'top top', end: '+=140%', pin: true, scrub: 0.2 } });
  tl.from(P, {
    x: (i: number) => FROM[i].x, y: (i: number) => FROM[i].y, z: (i: number) => FROM[i].z,
    rotationX: (i: number) => FROM[i].rx, rotationY: (i: number) => FROM[i].ry,
    opacity: 0, ease: 'power3.out', duration: 1, stagger: { each: 0.1, from: 'edges' },
  }, 0);
  if (dock) tl.fromTo(dock, { scaleX: 0 }, { scaleX: 1, ease: 'power2.out', duration: 0.35 }, 1.15);
  if (label) tl.from(label, { opacity: 0, duration: 0.2 }, 1.3);
  tl.to(fog, {
    k: 1.9, ease: 'none', duration: 1.5,
    onUpdate: () => { const F = getFog('capa'); if (F) F.k = fog.k; },
  }, 0);
  tl.to({}, { duration: 0.2 });

  P.forEach((p) => {
    const i = p.querySelector<HTMLElement>('[data-hn-plate-in]');
    if (!i) return;
    gsap.set(i, { transformPerspective: 700 });
    const rx = gsap.quickTo(i, 'rotationX', { duration: 0.5, ease: 'power3.out' });
    const ry = gsap.quickTo(i, 'rotationY', { duration: 0.5, ease: 'power3.out' });
    const move = (e: PointerEvent) => {
      const b = p.getBoundingClientRect();
      rx(((e.clientY - b.top) / b.height - 0.5) * -18);
      ry(((e.clientX - b.left) / b.width - 0.5) * 18);
    };
    const leave = () => { rx(0); ry(0); };
    p.addEventListener('pointermove', move, { passive: true });
    p.addEventListener('pointerleave', leave);
    offs.push(() => {
      p.removeEventListener('pointermove', move);
      p.removeEventListener('pointerleave', leave);
    });
  });

  return () => {
    offs.forEach((f) => f());
    const F = getFog('capa');
    if (F) F.k = 1;
  };
}

export function capaMobile(sec: HTMLElement): void {
  const row = sec.querySelector<HTMLElement>('.hn-plrow');
  const P = qa(sec, '[data-hn-plate]');
  if (!row || !P.length) return;
  gsap.from(P, {
    y: 56, opacity: 0, duration: 1.17, ease: 'expo.out', stagger: 0.08, clearProps: 'transform,opacity',
    scrollTrigger: { trigger: row, start: 'top 88%' },
  });
}
