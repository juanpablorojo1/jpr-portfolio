/* 03 · Reconocimientos: las credenciales como objetos que cuelgan de la cinta (Juan, 2026-12-05: «Las tarjetas de
   reconocmiento tienen re poco movimiento»; eligió «C3», credenciales «vivas», en la prueba de la rama prueba-fluidez).
   Lo monta premMotion (motion-prem.ts) dentro de gsap.matchMedia: con prefers-reduced-motion no se crea nada.

   - Cada [data-hn-hang] es un péndulo amortiguado con dos modos, integrados en el ticker de GSAP (semi-implícito,
     pasos de 1/240 s):
       · balanceo en el plano (rotation, pivote arriba al centro: transform-origin 50% 0 del CSS). Períodos propios
         (02 · 1,78 s / 01 · 1,46 s / 03 · 1,66 s: las de los costados cuelgan más largo), amortiguación ζ 0,07-0,085 y
         roce del aire cuadrático (los vaivenes grandes se apagan rápido, los chicos duran). El scroll las empuja como
         viento, proporcional a la velocidad (los costados espejados, el centro a media fuerza): con la rueda se cargan
         y al soltar oscilan solas, unas 5-6 veces. El mouse que pasa rápido también sopla.
       · cabeceo en profundidad (rotationX, perspectiva 1400): la base se va hacia adelante con el scroll hacia abajo
         y al caer (el tirón de la cinta), períodos 1,08-1,24 s, ζ 0,12.
   - Vaivén de reposo muy chico (dos senos por credencial cerca de su resonancia, 0,4-0,8°).
   - Inclinación 3D hacia el mouse ([data-hn-badge-inner], ±5°/±4°, sólo con hover real). Sombra en la pared (un nodo
     .hn-bshadow por credencial, lo crea y lo saca este módulo): se corre según el ángulo y se aleja y difumina cuando
     la credencial cabecea hacia adelante. El borde iridiscente y el brillo (--mx/--my) se corren con el ángulo y con
     el mouse.
   - La caída de la maqueta se mantiene (y -120vh → 0, power3.in); al llegar, los costados se sueltan desde ±12° y el
     tirón las hace cabecear: el resto lo hace la física.
   - Se pueden agarrar: con el mouse o el dedo (en táctil, gesto horizontal; el vertical sigue scrolleando: touch-action
     pan-y) se tira de la credencial, que sigue a la mano con un resorte (algo de masa, tope 40°) y al soltar queda
     balanceándose con la inercia del tiro. Con escritorio (fila), se chocan entre sí: contacto por bordes y esquinas con
     impulso (restitución 0,25), separación iterada y un cabeceo chico en el golpe. Un arrastre de más de 6 px no abre
     el zoom (premZoom); un clic sí.

   Rendimiento: todo en transform/opacity (rotation/rotationX de [data-hn-hang], transform de la sombra) y dos variables
   CSS redondeadas a 1 % (sólo cuando cambian). Sin lecturas de layout por cuadro: la geometría (offsetLeft, offsetTop)
   se mide al montar, en cada ScrollTrigger.refresh y al empezar a arrastrar; el rect, al entrar el mouse. El ticker
   corre sólo con la sección en pantalla. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getFog } from './fog-engine';

gsap.registerPlugin(ScrollTrigger);

const DEG = 180 / Math.PI;
const qa = <T extends Element = HTMLElement>(root: ParentNode, sel: string) => Array.from(root.querySelectorAll<T>(sel));

/** por credencial, en el orden del DOM (02 · 01 · 03) */
const CFG = [
  { T: 1.78, z: 0.075, TX: 1.24, dir: -1, drop: -12, bf: 0.97, bp: 0.0 },
  { T: 1.46, z: 0.085, TX: 1.08, dir: 0.5, drop: 0, bf: 1.02, bp: 2.1 },
  { T: 1.66, z: 0.07, TX: 1.17, dir: 1, drop: 12, bf: 0.95, bp: 4.0 },
];
const ZX = 0.12;
/** scroll (px/s) → aceleración angular (rad/s²) */
const KS = 0.0011;
const KX = 0.0006;
/** mouse (px/s) → aceleración angular */
const KM = 0.00045;
/** vaivén de reposo, rad/s² */
const BREEZE = 0.022;
/** resorte de la mano al arrastrar */
const KD = 240;
const CD = 2 * Math.sqrt(KD) * 0.6;
const LIM = 0.95;
const LIM_HELD = 0.7;
const LIM_X = 0.38;
const DRAG = 0.3;

type Pend = {
  w: HTMLElement;
  art: HTMLElement;
  inner: HTMLElement | null;
  sh: HTMLElement;
  th: number; om: number; ph: number; pv: number;
  k: number; c: number; kx: number; cx: number;
  dir: number; drop: number; bw: number; bp: number;
  frozen: boolean; held: boolean; tgt: number;
  setR: (v: number) => void; setRX: (v: number) => void;
  mx: number | null; my: number | null; wmx: number; wmy: number; vars: boolean;
  shT: string; shO: string;
  tiltX?: gsap.QuickToFunc; tiltY?: gsap.QuickToFunc; rect?: DOMRect;
  px: number; py: number; s: number; hw: number; h: number;
};

export function premPhysics(sec: HTMLElement): () => void {
  const rail = sec.querySelector<HTMLElement>('[data-hn-rail]');
  const W = qa(sec, '[data-hn-hang]');
  if (!rail || !W.length) return () => {};
  sec.dataset.hnPhys = '';
  const offs: Array<() => void> = [];
  const desk = window.matchMedia('(min-width: 821px)');
  const hover = window.matchMedia('(hover: hover)');

  const P: Pend[] = W.map((w, i) => {
    const cfg = CFG[i] ?? CFG[1];
    const art = w.querySelector<HTMLElement>('[data-hn-badge]') ?? w;
    const sh = document.createElement('i');
    sh.className = 'hn-bshadow';
    sh.setAttribute('aria-hidden', 'true');
    w.insertBefore(sh, w.firstChild);
    const w0 = (2 * Math.PI) / cfg.T;
    const wx = (2 * Math.PI) / cfg.TX;
    gsap.set(w, { transformPerspective: 1400 });
    return {
      w, art, inner: art.querySelector<HTMLElement>('[data-hn-badge-inner]'), sh,
      th: 0, om: 0, ph: 0, pv: 0,
      k: w0 * w0, c: 2 * cfg.z * w0, kx: wx * wx, cx: 2 * ZX * wx,
      dir: cfg.dir, drop: cfg.drop / DEG, bw: w0 * cfg.bf, bp: cfg.bp,
      frozen: true, held: false, tgt: 0,
      setR: gsap.quickSetter(w, 'rotation', 'deg') as (v: number) => void,
      setRX: gsap.quickSetter(w, 'rotationX', 'deg') as (v: number) => void,
      mx: null, my: null, wmx: NaN, wmy: NaN, vars: false, shT: '', shO: '',
      px: 0, py: 0, s: 0, hw: 150, h: 420,
    };
  });

  // geometría (relativa a la cinta), sin transform: para el arrastre y los choques
  const measure = () => {
    P.forEach((p) => {
      p.px = p.w.offsetLeft + p.w.offsetWidth / 2;
      p.py = p.w.offsetTop;
      p.s = p.art.offsetTop;
      p.hw = p.art.offsetWidth / 2;
      p.h = p.art.offsetHeight;
    });
  };
  measure();
  ScrollTrigger.addEventListener('refresh', measure);
  offs.push(() => ScrollTrigger.removeEventListener('refresh', measure));

  /* ---------- entradas: velocidad del scroll y del mouse ---------- */
  let vRaw = 0;
  let vT = 0;
  let vs = 0;
  let inView = false;
  let mRaw = 0;
  let mT = 0;
  let ms = 0;

  /* ---------- el ticker ---------- */
  let awake = false;
  const wake = () => {
    if (awake || !inView) return;
    awake = true;
    gsap.ticker.add(tick);
  };
  const sleep = () => {
    if (!awake) return;
    awake = false;
    gsap.ticker.remove(tick);
  };

  const render = (p: Pend) => {
    p.setR(Math.round(p.th * DEG * 1000) / 1000);
    p.setRX(Math.round(p.ph * DEG * 1000) / 1000);
    // sombra: la pared está detrás; la luz, arriba adelante. En el marco girado de la credencial, «abajo» del mundo es
    // (sin θ, cos θ). Cuanto más cabecea hacia adelante (ph > 0), más lejos de la pared: más corrida, grande y suave.
    const d = 30 + Math.max(-20, p.ph * 130);
    const sx = Math.round(d * Math.sin(p.th) * 10) / 10;
    const sy = Math.round(d * Math.cos(p.th) * 10) / 10;
    const ss = Math.round((1 + Math.max(0, p.ph) * 0.35) * 1000) / 1000;
    const t = `translate3d(${sx}px,${sy}px,0) scale(${ss})`;
    const o = String(Math.round(gsap.utils.clamp(0.14, 0.5, 0.42 - Math.abs(p.ph) * 0.7) * 100) / 100);
    if (t !== p.shT) { p.sh.style.transform = t; p.shT = t; }
    if (o !== p.shO) { p.sh.style.opacity = o; p.shO = o; }
    // brillo iridiscente: se corre con el ángulo (y con el mouse si está encima)
    const still = Math.abs(p.th) < 0.004 && Math.abs(p.ph) < 0.004;
    if (p.mx === null && still) {
      if (p.vars) {
        p.art.style.removeProperty('--mx');
        p.art.style.removeProperty('--my');
        p.vars = false;
        p.wmx = p.wmy = NaN;
      }
      return;
    }
    const mx = Math.round((p.mx ?? 50) - p.th * 140);
    const my = Math.round((p.my ?? 12) - p.ph * 90);
    if (mx !== p.wmx || my !== p.wmy) {
      p.art.style.setProperty('--mx', `${mx}%`);
      p.art.style.setProperty('--my', `${my}%`);
      p.wmx = mx;
      p.wmy = my;
      p.vars = true;
    }
  };

  const collide = (A: Pend, B: Pend, bounce: boolean) => {
    // A a la izquierda de B. Puntos del borde derecho de A dentro de B y del borde izquierdo de B dentro de A
    // (las esquinas de abajo incluidas: es lo primero que toca cuando se inclinan).
    let pen = 0;
    let ryA = 0;
    let ryB = 0;
    const cA = Math.cos(A.th), sA = Math.sin(A.th), cB = Math.cos(B.th), sB = Math.sin(B.th);
    for (const f of [0, 0.25, 0.5, 0.75, 1]) {
      // borde derecho de A
      let y = A.s + A.h * f;
      let wx = A.hw * cA - y * sA;
      let wy = A.hw * sA + y * cA;
      let dx = A.px + wx - B.px;
      let dy = A.py + wy - B.py;
      let lx = dx * cB + dy * sB;
      let ly = -dx * sB + dy * cB;
      if (ly > B.s && ly < B.s + B.h && lx < B.hw * 0.5 && lx > -B.hw) {
        const q = lx + B.hw;
        if (q > pen) { pen = q; ryA = wy; ryB = dy; }
      }
      // borde izquierdo de B
      y = B.s + B.h * f;
      wx = -B.hw * cB - y * sB;
      wy = -B.hw * sB + y * cB;
      dx = B.px + wx - A.px;
      dy = B.py + wy - A.py;
      lx = dx * cA + dy * sA;
      ly = -dx * sA + dy * cA;
      if (ly > A.s && ly < A.s + A.h && lx > -A.hw * 0.5 && lx < A.hw) {
        const q = A.hw - lx;
        if (q > pen) { pen = q; ryA = dy; ryB = wy; }
      }
    }
    if (pen <= 0 || ryA < 20 || ryB < 20) return;
    const wA = A.held || A.frozen ? 0 : 1;
    const wB = B.held || B.frozen ? 0 : 1;
    const n = wA + wB;
    if (!n) return;
    A.th += (pen * wA) / (n * ryA);
    B.th -= (pen * wB) / (n * ryB);
    const vrel = -A.om * ryA + B.om * ryB;
    if (bounce && vrel > 0) {
      const dv = 1.25 * vrel;
      A.om += (dv * wA) / (n * ryA);
      B.om -= (dv * wB) / (n * ryB);
      const knock = Math.min(dv * 0.0012, 0.5);
      A.pv += knock * wA;
      B.pv += knock * wB;
    }
  };

  function tick(time: number, dtMs: number) {
    const dt = Math.min(dtMs / 1000, 1 / 30);
    if (dt <= 0) return;
    if (time - vT > 0.08) vRaw = 0;
    if (time - mT > 0.06) mRaw = 0;
    vs += (vRaw - vs) * (1 - Math.exp(-dt / 0.05));
    ms += (mRaw - ms) * (1 - Math.exp(-dt / 0.05));
    const steps = Math.max(1, Math.ceil(dt * 240));
    const h = dt / steps;
    for (const p of P) {
      if (p.art.style.visibility === 'hidden') {
        // la credencial está abierta en el zoom: queda quieta, así vuelve a un lugar exacto
        p.th = p.om = p.ph = p.pv = 0;
        render(p);
        continue;
      }
      if (p.frozen) { render(p); continue; }
      for (let j = 0; j < steps; j++) {
        const t = time - dt + j * h;
        let a: number;
        let ax: number;
        if (p.held) {
          a = KD * (p.tgt - p.th) - CD * p.om;
          ax = 60 * (0.1 - p.ph) - 9 * p.pv;
        } else {
          const breeze = BREEZE * (Math.sin(p.bw * t + p.bp) + 0.45 * Math.sin(1.73 * p.bw * t + 2 * p.bp));
          // + roce del aire (cuadrático): los vaivenes grandes se apagan rápido, los chicos duran
          a = -p.k * Math.sin(p.th) - p.c * p.om - DRAG * p.om * Math.abs(p.om) + KS * p.dir * vs - KM * ms + breeze;
          ax = -p.kx * p.ph - p.cx * p.pv + KX * vs + 0.5 * BREEZE * Math.sin(0.83 * p.bw * t + p.bp + 1);
        }
        p.om += a * h;
        p.th += p.om * h;
        p.pv += ax * h;
        p.ph += p.pv * h;
      }
      const lim = p.held ? LIM_HELD : LIM;
      if (p.th > lim) { p.th = lim; p.om = Math.min(p.om, 0); }
      if (p.th < -lim) { p.th = -lim; p.om = Math.max(p.om, 0); }
      if (p.ph > LIM_X) { p.ph = LIM_X; p.pv = Math.min(p.pv, 0); }
      if (p.ph < -LIM_X) { p.ph = -LIM_X; p.pv = Math.max(p.pv, 0); }
      p.om = gsap.utils.clamp(-9, 9, p.om);
    }
    if (desk.matches && P.length === 3) {
      // la cadena de tres no se resuelve de una pasada: el impulso una vez, la separación hasta 4 veces
      for (let k = 0; k < 4; k++) {
        collide(P[0], P[1], k === 0);
        collide(P[1], P[2], k === 0);
      }
    }
    P.forEach(render);
  }

  /* ---------- la caída (la de la maqueta) y la suelta ---------- */
  gsap.set(W, { y: '-120vh' });
  ScrollTrigger.create({
    trigger: sec, start: 'top 65%', end: 'max', once: true,
    onEnter: () => {
      const drop = (p: Pend | undefined, d: number) => {
        if (!p) return;
        p.th = p.drop;
        p.om = p.ph = p.pv = 0;
        gsap.to(p.w, {
          y: 0, duration: 0.85, ease: 'power3.in', delay: d,
          onComplete: () => {
            p.frozen = false;
            // el tirón de la cinta al llegar: la base se va hacia adelante y vuelve
            p.pv = 2.4 + Math.abs(p.drop) * 2;
            p.om = p.dir * 0.12;
            wake();
          },
        });
      };
      drop(P[1], 0);
      drop(P[0], 0.3);
      drop(P[2], 0.3);
      wake();
      const F = getFog('prem');
      if (F) gsap.to(F, { k: 1.6, duration: 2, delay: 0.6 });
    },
  });

  ScrollTrigger.create({
    trigger: sec, start: 'top bottom', end: 'bottom top',
    onToggle: (s) => {
      inView = s.isActive;
      if (inView) wake();
      else sleep();
    },
    onUpdate: (s) => {
      vRaw = s.getVelocity();
      vT = gsap.ticker.time;
      wake();
    },
  });

  /* ---------- mouse: viento, inclinación y brillo ---------- */
  let lx: number | null = null;
  let lt = 0;
  const onSecMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const now = e.timeStamp / 1000;
    if (lx !== null && now > lt) mRaw = gsap.utils.clamp(-4000, 4000, (e.clientX - lx) / (now - lt));
    lx = e.clientX;
    lt = now;
    mT = gsap.ticker.time;
    wake();
  };
  sec.addEventListener('pointermove', onSecMove, { passive: true });
  offs.push(() => sec.removeEventListener('pointermove', onSecMove));

  if (hover.matches) {
    P.forEach((p) => {
      if (!p.inner) return;
      p.tiltX = gsap.quickTo(p.inner, 'rotationX', { duration: 0.7, ease: 'power3.out' });
      p.tiltY = gsap.quickTo(p.inner, 'rotationY', { duration: 0.7, ease: 'power3.out' });
      const enter = () => { p.rect = p.art.getBoundingClientRect(); };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const r = p.rect ?? (p.rect = p.art.getBoundingClientRect());
        const nx = gsap.utils.clamp(0, 1, (e.clientX - r.left) / r.width);
        const ny = gsap.utils.clamp(0, 1, (e.clientY - r.top) / r.height);
        p.mx = nx * 100;
        p.my = ny * 100;
        if (!p.held) { p.tiltY?.((nx - 0.5) * 10); p.tiltX?.((0.5 - ny) * 8); }
        wake();
      };
      const leave = () => {
        p.mx = p.my = null;
        p.rect = undefined;
        p.tiltX?.(0);
        p.tiltY?.(0);
        wake();
      };
      p.art.addEventListener('pointerenter', enter);
      p.art.addEventListener('pointermove', move, { passive: true });
      p.art.addEventListener('pointerleave', leave);
      offs.push(() => {
        p.art.removeEventListener('pointerenter', enter);
        p.art.removeEventListener('pointermove', move);
        p.art.removeEventListener('pointerleave', leave);
      });
    });
  }

  /* ---------- agarrar, tirar y soltar ---------- */
  {
    let g: { p: Pend; id: number; sx: number; sy: number; touch: boolean; on: boolean; ox: number; oy: number; off: number } | null = null;
    let eat = false;
    // pivote guardado en coordenadas de página (por si la página se mueve mientras se arrastra)
    const angle = (e: PointerEvent) => Math.atan2(e.clientX + window.scrollX - g!.ox, e.clientY + window.scrollY - g!.oy);
    const onMove = (e: PointerEvent) => {
      if (!g || e.pointerId !== g.id) return;
      const dx = e.clientX - g.sx;
      const dy = e.clientY - g.sy;
      if (!g.on) {
        if (Math.hypot(dx, dy) < 6) return;
        if (g.touch && Math.abs(dy) > Math.abs(dx)) { end(); return; }   // gesto vertical: es scroll
        g.on = true;
        const { p } = g;
        measure();
        const rr = rail.getBoundingClientRect();
        g.ox = rr.left + p.px + window.scrollX;
        g.oy = rr.top + p.py + window.scrollY;
        g.off = p.th + angle(e);
        p.held = true;
        p.frozen = false;
        p.w.setAttribute('data-hn-held', '');
        p.tiltX?.(0);
        p.tiltY?.(0);
        try { p.art.setPointerCapture(g.id); } catch { /* el puntero ya no está */ }
        wake();
      }
      g.p.tgt = gsap.utils.clamp(-LIM_HELD, LIM_HELD, g.off - angle(e));
    };
    const end = () => {
      if (!g) return;
      const { p, on } = g;
      g = null;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      if (!on) return;
      p.held = false;
      p.w.removeAttribute('data-hn-held');
      eat = true;
      window.setTimeout(() => { eat = false; }, 0);
      wake();
    };
    P.forEach((p) => {
      const down = (e: PointerEvent) => {
        if (g || (e.pointerType === 'mouse' && e.button !== 0) || p.frozen) return;
        g = { p, id: e.pointerId, sx: e.clientX, sy: e.clientY, touch: e.pointerType !== 'mouse', on: false, ox: 0, oy: 0, off: 0 };
        window.addEventListener('pointermove', onMove, { passive: true });
        window.addEventListener('pointerup', end);
        window.addEventListener('pointercancel', end);
      };
      // un arrastre no es un clic: no abre el zoom
      const click = (e: MouseEvent) => {
        if (!eat) return;
        eat = false;
        e.preventDefault();
        e.stopPropagation();
      };
      p.art.addEventListener('pointerdown', down);
      p.art.addEventListener('click', click, true);
      offs.push(() => {
        p.art.removeEventListener('pointerdown', down);
        p.art.removeEventListener('click', click, true);
      });
    });
    offs.push(() => { if (g) { g.on = false; end(); } });
  }

  return () => {
    sleep();
    offs.forEach((f) => f());
    P.forEach((p) => {
      p.sh.remove();
      p.w.removeAttribute('data-hn-held');
      p.art.style.removeProperty('--mx');
      p.art.style.removeProperty('--my');
      gsap.set(p.w, { clearProps: 'transform' });
      if (p.inner) gsap.set(p.inner, { clearProps: 'transform' });
    });
    delete sec.dataset.hnPhys;
  };
}
