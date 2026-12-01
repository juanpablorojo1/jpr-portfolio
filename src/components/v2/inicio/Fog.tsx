'use client';

import { useEffect, useRef } from 'react';
import { mountFog } from './fog-engine';

/* <Fog id="skills" />: el canvas de niebla de una sección (decorativo, aria-hidden). Va como primer hijo de la
   <section>, que tiene que ser position:relative y overflow:hidden; el contenido de la sección va con z-index ≥ 1.
   heightFrom: selector del bloque que da el alto del buffer (la sección pineada, ver FogOpts en fog-engine.ts).
   Motor compartido (un solo WebGL2 para todas) y API para motion en ./fog-engine.ts (getFog(id)). */
export default function Fog({ id, mouse = true, heightFrom }: { id: string; mouse?: boolean; heightFrom?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    return c ? mountFog(id, c, { mouse, heightFrom }) : undefined;
  }, [id, mouse, heightFrom]);
  return <canvas ref={ref} className="hn-fx" aria-hidden="true" data-hn-fog={id} />;
}
