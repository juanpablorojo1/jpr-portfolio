/* Niebla de la home noche (a partir de maquetas/2026-11-29-noche-5/js/fog.js). Fondo oscuro con un resplandor rojo
   que sigue al mouse y que el motion puede mover desde GSAP.

   Diferencias con la maqueta (geo I-08):
   - UN solo contexto WebGL2 para todas las secciones con niebla. El canvas WebGL no está en el DOM: dibuja la sección
     visible en un rincón de su buffer y cada sección copia su cuadro a su propio <canvas> 2D (drawImage, en la GPU).
     Con dos secciones en pantalla dibuja las dos; sin ninguna visible, no corre el requestAnimationFrame.
   - El contexto se crea recién cuando una sección con niebla se acerca (IntersectionObserver con margen) y se suelta
     (WEBGL_lose_context) cuando ya no queda ninguna montada.
   - Cada cuadro sombrea y copia sólo la franja de la sección que está en pantalla (+160 px, más con scroll rápido), con scissor; el resultado
     es el mismo píxel a píxel (perf 2026-12-04: en el pase entre dos secciones dibujaba los dos buffers enteros).
   - powerPreference 'high-performance'. Con prefers-reduced-motion no arranca (el canvas queda transparente y se ve el
     fondo #080808 de la sección); si el usuario lo activa con la página abierta, se apaga.
   - El seguimiento del mouse no usa GSAP: suavizado exponencial en el mismo frame (~ power3.out de 1,4 s).

   API para motion (gancho): getFog(id) devuelve el estado vivo de esa sección, un objeto plano que GSAP puede tweenear:
     { x, y }  posición del resplandor (0-1, y hacia arriba), { k } intensidad (1 = reposo), { s } tamaño (0,75 = reposo),
     follow    false mientras el motion lo lleva a mano (p. ej. hacia la columna con hover); true vuelve a seguir al mouse.
   Ej. (maqueta, hover de una columna): F.follow=false; gsap.to(F,{x,y,k:1.7,s:.6,duration:.9,ease:'expo.out'}). */

export type FogState = { x: number; y: number; k: number; s: number; follow: boolean };

type Inst = {
  id: string;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D | null;
  section: HTMLElement;
  state: FogState;
  tx: number;
  ty: number;
  w: number;
  h: number;
  visible: boolean;
  shown: boolean;
  /** el próximo cuadro se dibuja entero (al arrancar y después de cada cambio de tamaño) */
  full: boolean;
};

const VS = `#version 300 es
in vec2 p; out vec2 uv; void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FS = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform float t,k,s; uniform vec2 m,res;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int j=0;j<5;j++){v+=a*n(p);p*=2.02;a*=.5;}return v;}
void main(){
  vec2 a=vec2(res.x/res.y,1.); vec2 q=uv*a;
  float f=fbm(q*2.2+vec2(t*.03,t*.02)+fbm(q*3.-t*.02));
  float g=smoothstep(s,0.,distance(q,m*a));
  vec3 col=vec3(.031)+vec3(.035)*f+vec3(.91,.15,.16)*g*(.10+.08*f)*k;
  col+=(h(uv*res+t)-.5)*.018;
  o=vec4(col,1.);
}`;

/** densidad de píxeles máxima del canvas (la de la maqueta). Bajarla es la primera palanca de rendimiento. */
const DPR_CAP = 1.5;
/** constante de tiempo del seguimiento del mouse, en segundos */
const FOLLOW_TAU = 0.32;
/** px CSS mínimos que se dibujan de más arriba y abajo de la pantalla: cubren el scroll que el compositor adelanta
    antes del próximo cuadro; frame() le suma 4 × el scroll del último cuadro (perf 2026-12-04, ver draw) */
const STRIP_MARGIN = 160;

const registry = new Map<string, FogState>();
const insts = new Set<Inst>();
let gl: WebGL2RenderingContext | null = null;
let glCanvas: HTMLCanvasElement | null = null;
let U: Record<'t' | 'k' | 's' | 'm' | 'res', WebGLUniformLocation | null> | null = null;
let raf = 0;
let last = 0;
let lastY = -1;
const t0 = typeof performance !== 'undefined' ? performance.now() : 0;

/** Estado vivo de la niebla de una sección (el id que se le pasó a <Fog id=…>), o undefined si no arrancó. */
export function getFog(id: string): FogState | undefined {
  return registry.get(id);
}

function initGL(): boolean {
  if (gl) return true;
  glCanvas = document.createElement('canvas');
  const ctx = glCanvas.getContext('webgl2', {
    powerPreference: 'high-performance',
    premultipliedAlpha: false,
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
  });
  if (!ctx) { glCanvas = null; return false; }
  const sh = (type: number, src: string) => { const x = ctx.createShader(type)!; ctx.shaderSource(x, src); ctx.compileShader(x); return x; };
  const pr = ctx.createProgram()!;
  ctx.attachShader(pr, sh(ctx.VERTEX_SHADER, VS));
  ctx.attachShader(pr, sh(ctx.FRAGMENT_SHADER, FS));
  ctx.linkProgram(pr);
  if (!ctx.getProgramParameter(pr, ctx.LINK_STATUS)) { glCanvas = null; return false; }
  ctx.useProgram(pr);
  ctx.bindBuffer(ctx.ARRAY_BUFFER, ctx.createBuffer());
  ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), ctx.STATIC_DRAW);
  const l = ctx.getAttribLocation(pr, 'p');
  ctx.enableVertexAttribArray(l);
  ctx.vertexAttribPointer(l, 2, ctx.FLOAT, false, 0, 0);
  ctx.enable(ctx.SCISSOR_TEST);
  U = { t: ctx.getUniformLocation(pr, 't'), k: ctx.getUniformLocation(pr, 'k'), s: ctx.getUniformLocation(pr, 's'), m: ctx.getUniformLocation(pr, 'm'), res: ctx.getUniformLocation(pr, 'res') };
  glCanvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); releaseGL(false); });
  gl = ctx;
  return true;
}

function releaseGL(lose = true) {
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
  if (gl && lose) gl.getExtension('WEBGL_lose_context')?.loseContext();
  gl = null; glCanvas = null; U = null;
}

function draw(i: Inst, now: number, dt: number, margin: number) {
  if (!gl || !glCanvas || !U || !i.ctx || i.w < 2 || i.h < 2) return;
  const st = i.state;
  if (st.follow) {
    const a = 1 - Math.exp(-dt / FOLLOW_TAU);
    st.x += (i.tx - st.x) * a;
    st.y += (i.ty - st.y) * a;
  }
  // el buffer compartido crece hasta la sección más grande; cada una dibuja en su rincón de abajo a la izquierda
  if (glCanvas.width < i.w || glCanvas.height < i.h) {
    glCanvas.width = Math.max(glCanvas.width, i.w);
    glCanvas.height = Math.max(glCanvas.height, i.h);
  }
  // sólo la franja que se ve (+ margin arriba y abajo, ver frame): el viewport y `res` siguen siendo los de la sección
  // entera, así que cada píxel sale idéntico; el scissor sólo evita sombrear (y copiar) lo que está fuera de pantalla.
  // Filas del buffer de arriba hacia abajo [y0, y1). La primera vez y después de cada cambio de tamaño (asignar
  // width/height borra el canvas 2D) se dibuja entero, así ninguna parte del canvas queda en negro.
  let y0 = 0, y1 = i.h;
  if (!i.full) {
    const r = i.canvas.getBoundingClientRect();
    if (r.height > 0) {
      const k = i.h / r.height;   // filas del buffer por px CSS (en #capa el buffer se estira sobre la sección)
      y0 = Math.max(0, Math.floor((-r.top - margin) * k));
      y1 = Math.min(i.h, Math.ceil((window.innerHeight - r.top + margin) * k));
    }
    if (y1 <= y0) return;
  }
  i.full = false;
  gl.viewport(0, 0, i.w, i.h);
  gl.scissor(0, i.h - y1, i.w, y1 - y0);
  gl.uniform1f(U.t, (now - t0) / 1000);
  gl.uniform2f(U.m, st.x, st.y);
  gl.uniform1f(U.k, st.k);
  gl.uniform1f(U.s, st.s);
  gl.uniform2f(U.res, i.w, i.h);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  i.ctx.drawImage(glCanvas, 0, glCanvas.height - i.h + y0, i.w, y1 - y0, 0, y0, i.w, y1 - y0);
  if (!i.shown) { i.shown = true; i.canvas.classList.add('is-on'); }
}

function frame(now: number) {
  raf = 0;
  const dt = Math.min(0.1, last ? (now - last) / 1000 : 0.016);
  last = now;
  // margen de la franja: fijo + 4 veces lo que se scrolleó desde el cuadro anterior (con scroll rápido el compositor
  // adelanta más antes de que llegue el cuadro nuevo), hasta una pantalla
  const sy = window.scrollY;
  const margin = Math.min(window.innerHeight, STRIP_MARGIN + 4 * (lastY < 0 ? 0 : Math.abs(sy - lastY)));
  lastY = sy;
  let any = false;
  insts.forEach((i) => { if (i.visible) { any = true; draw(i, now, dt, margin); } });
  if (any) raf = requestAnimationFrame(frame);
  else { last = 0; lastY = -1; }
}

function kick() {
  if (!raf && gl) raf = requestAnimationFrame(frame);
}

/** Monta la niebla en un canvas (dentro de la sección que la contiene). Devuelve la función de limpieza. */
export type FogOpts = {
  mouse?: boolean;
  /** Selector (dentro de la sección) del bloque que da el ALTO del buffer, en vez del canvas. Para la sección pineada
      (#capa): el buffer y `res` quedan con el alto del bloque pineado (100vh, min 640) y el CSS los estira sobre la
      sección con el pin-spacer, como en la maqueta (que dimensiona antes de que ScrollTrigger sume el spacer). Si el
      buffer tomara el alto de la sección entera (≈ 2,4 vistas), el resplandor sale redondo y enorme y tiñe de bordó
      todo el cuadro (design-critic D-02, 2026-12-01). */
  heightFrom?: string;
};

export function mountFog(id: string, canvas: HTMLCanvasElement, opts: FogOpts = {}): () => void {
  const section = (canvas.closest('section') ?? canvas.parentElement) as HTMLElement | null;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!section || reduce.matches) return () => {};

  const i: Inst = {
    id, canvas, ctx: null, section,
    state: { x: 0.7, y: 0.5, k: 1, s: 0.75, follow: true },
    tx: 0.7, ty: 0.5, w: 0, h: 0, visible: false, shown: false, full: true,
  };
  const cleanups: (() => void)[] = [];

  const hostH = opts.heightFrom ? section.querySelector<HTMLElement>(opts.heightFrom) : null;
  const size = () => {
    const r = canvas.getBoundingClientRect();
    const d = Math.min(window.devicePixelRatio || 1, DPR_CAP);
    const cssH = hostH ? hostH.getBoundingClientRect().height : r.height;
    const w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(cssH * d));
    if (w === i.w && h === i.h) return;   // asignar width/height borra el canvas: sólo si cambió
    i.w = w; i.h = h; i.full = true;
    canvas.width = w;
    canvas.height = h;
  };

  let started = false;
  const start = () => {
    if (started) return;
    if (!initGL()) return;
    started = true;
    i.ctx = canvas.getContext('2d', { alpha: false });
    size();
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    if (hostH) ro.observe(hostH);
    cleanups.push(() => ro.disconnect());
    if (opts.mouse !== false) {
      const move = (e: PointerEvent) => {
        const b = section.getBoundingClientRect();
        i.tx = (e.clientX - b.left) / b.width;
        i.ty = 1 - (e.clientY - b.top) / b.height;
      };
      section.addEventListener('pointermove', move, { passive: true });
      cleanups.push(() => section.removeEventListener('pointermove', move));
    }
    insts.add(i);
    registry.set(id, i.state);
    kick();
  };

  // se crea al acercarse (media pantalla antes) y dibuja sólo mientras se ve
  const near = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { start(); near.disconnect(); } }, { rootMargin: '50% 0px' });
  near.observe(section);
  const vis = new IntersectionObserver((es) => { i.visible = es[es.length - 1].isIntersecting; if (i.visible) { start(); kick(); } });
  vis.observe(section);

  const stop = () => {
    near.disconnect();
    vis.disconnect();
    cleanups.splice(0).forEach((f) => f());
    insts.delete(i);
    if (registry.get(id) === i.state) registry.delete(id);
    canvas.classList.remove('is-on');
    if (insts.size === 0) releaseGL();
  };
  const onReduce = () => { if (reduce.matches) stop(); };
  reduce.addEventListener('change', onReduce);
  return () => { reduce.removeEventListener('change', onReduce); stop(); };
}
