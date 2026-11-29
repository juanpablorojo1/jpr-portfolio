/* «Señal» · Projects: la vitrina en el vacío (escritorio ≥1024 con la escena viva). Port de la maqueta A
   (clients/jpr-portfolio/maquetas/2026-10-11-projects/a/), elegida por Juan el 2026-10-12 con un cambio: sin despiece,
   cada proyecto es UNA laptop íntegra con el home real del producto nítido.
   Un solo guion compartido por la escena 3D (vitrina.js dentro de corridor.js: cámara, laptops, señal) y el HTML
   (ProjectsGallery.tsx: bloque de texto, caso, alto de la sección). Las unidades son viewports de scroll contados desde
   el aterrizaje del About (L): u = (scrollY − L) / innerHeight. La zona de Projects llega arriba en u = 1 y queda
   pegada hasta que la tapa Video (entra por abajo en u = GAL_SECTION_VH).

   Coreografía: el About se despide (0,35); la recta del About se recoge y dibuja la vitrina; adentro aparece la laptop
   de TraumaVision cerrada, la señal la abre y la pantalla se enciende desde la línea roja hacia arriba. Estadía = la
   cámara orbita ~28° alrededor del objeto entero, el nombre gigante se desliza detrás. Relevo = la tapa se entorna, la
   señal sale del canto como un cometa, cruza el vacío y la laptop siguiente llega girando desde la profundidad y abre la
   tapa; el layout se espeja. Salida: la última laptop se cierra en una línea roja que corre por el riel hasta el
   umbral: el cabezal queda solo y Frame by Frame lo recibe (frames.ts, sin cambios). */

export const GAL_ABOUT_OUT = 0.35;          // el About se va y la recta empieza a recogerse
/** estadía de la cámara frente a cada laptop [entra, sale], en el orden del sitio */
/* Sitio v2 (2026-11-28): cinco laptops, en el orden de contenido/2026-11-23-proyectos-nuevos.md (TraumaVision ·
   Licitaciones LEEX · Sitio web LEEX · Sitio web KIBBO · Eleven; el bot de LEEX no tiene captura y va al final, en el
   DOM). Mismo ritmo de antes (estadía 1,2 u cada 2,2 u; la última más corta); todo lo que viene después (Video, Stack…)
   se corre GAL_END − 10 (frames.ts). */
export const GAL_DWELLS: ReadonlyArray<readonly [number, number]> = [
  [1.35, 2.55],   // TraumaVision (texto a la izquierda)
  [3.55, 4.75],   // Licitaciones LEEX (texto a la derecha)
  [5.75, 6.95],   // Sitio web LEEX (izquierda)
  [7.95, 9.15],   // Sitio web KIBBO (derecha)
  [10.15, 11.2],  // Eleven (izquierda)
];
/** franja vertical del bloque de texto de cada proyecto (px): arriba, debajo del menú; abajo, ≥ 16 px sobre el
    interruptor global de sonido (bottom 28 + alto 36) más el parallax vertical. vitrina.js lo ubica ahí y
    ProjectsGallery.tsx lo compacta (--fit) si no entra (D-01). */
export const GAL_TAG_Y = { top: 96, foot: 88 } as const;
export const GAL_END = 12.2;                // la línea roja llega al final del riel: el cabezal solo
export const GAL_SECTION_VH = GAL_END + 0.3; // alto de la sección en viewports (Video entra por abajo en u = GAL_END + 0,3)
/** sitio v2, pestaña /proyectos (D-05): sin Video detrás, la salida no viaja hasta el umbral. La última laptop se cierra
    en la línea roja, la señal cruza hasta el centro del cuadro y ahí se detiene el guion (GAL_TAB_END); «Más proyectos»
    entra por abajo desde GAL_TAB_VH, así la cabeza de la señal queda justo sobre el borde de su degradé (40 vh). */
export const GAL_TAB_END = 11.9;
/** R-01: entre que la línea de Eleven sale por abajo del cuadro (u ≈ 11,42) y la cabeza vuelve a entrar (≈ 11,62) el
    cuadro queda negro (~150 px de scroll a 1440×860). En la pestaña ese tramo se recorre casi 5 veces más rápido: 0,04 vh
    de scroll cubren 0,19 de guion (11,43 → 11,62), sin saltos (continuo, monótono; la cámara además lo suaviza con su
    damp) y sin tocar la vitrina. Después, guion = scroll + GAL_TAB_GAP. */
const WARP_A = 11.43, WARP_W = 0.04;
export const GAL_TAB_GAP = 0.15;
export const galTabWarp = (s: number) =>
  s <= WARP_A ? s : s >= WARP_A + WARP_W ? s + GAL_TAB_GAP : WARP_A + (s - WARP_A) * (WARP_W + GAL_TAB_GAP) / WARP_W;
/** «Más proyectos» entra por abajo GAL_TAB_GAP antes, para que la cabeza siga quedando sobre el borde de su degradé */
export const GAL_TAB_VH = 11.5 - GAL_TAB_GAP;

/** entrada: la recta se recoge hasta el pie de la notebook; el cenital se enciende de golpe (VIT_OPEN[0]); la tapa se
    abre; la pantalla se enciende. Todo termina antes de que entre el texto (GAL_DWELLS[0][0] − 0,16 = 1,19): así la
    pantalla nunca está negra con el bloque ya armado. */
export const VIT_TRACE: readonly [number, number] = [0.4, 0.88];
export const VIT_OPEN: readonly [number, number] = [0.9, 1.05];
export const VIT_POWER: readonly [number, number] = [1.0, 1.14];

export type GalleryId = 'traumavision' | 'kibbo' | 'eleven' | 'leex' | 'leex_web';
/** side: de qué lado va el texto (−1 izquierda, 1 derecha); la laptop queda del otro. screen: el home real del
    producto (public/projects/<proyecto>/), recortado a 2:1 desde la columna cropX (px de la imagen). word: el nombre
    gigante detrás. pos / yaw: dónde está la laptop en el vacío (coordenadas de la vitrina: x a la derecha del About,
    y arriba, −z hacia la profundidad; TraumaVision en el origen, sobre la recta). */
export const GAL_PROJECTS: ReadonlyArray<{
  id: GalleryId; side: -1 | 1; screen: string; cropX?: number; word: string;
  pos: readonly [number, number, number]; yaw: number;
}> = [
  // las posiciones son las de los cinco lugares (x cada ~12 m; el último en el x de siempre, −47,5, para que la salida
  // hacia el riel y el umbral de Video no cambie); el contenido de cada lugar sigue el orden de arriba
  { id: 'traumavision', side: -1, screen: 'traumavision/tv-01-resultado-revisar.webp', word: 'TRAUMAVISION', pos: [0, 0, 0], yaw: 0 },
  { id: 'leex', side: 1, screen: 'leex/leex-01-deteccion-lote.webp', cropX: 18, word: 'LEEX', pos: [-12, 0.25, -9], yaw: 0.22 },
  { id: 'leex_web', side: -1, screen: 'leex/leex-web-home.webp', word: 'LEEX', pos: [-24, 0.05, -3.5], yaw: -0.16 },
  { id: 'kibbo', side: 1, screen: 'kibbo/kibbo-01-hero.webp', word: 'KIBBO', pos: [-36, 0.2, -9.5], yaw: 0.2 },
  { id: 'eleven', side: -1, screen: 'eleven/eleven-01-hero.webp', word: 'ELEVEN', pos: [-47.5, 0, -5], yaw: -0.18 },
];

/** bloque de texto visible: un poco antes y después de la estadía */
export const tagWanted = (k: number, u: number) => u >= GAL_DWELLS[k][0] - 0.16 && u <= GAL_DWELLS[k][1] + 0.08;
