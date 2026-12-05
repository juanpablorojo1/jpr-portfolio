import Hero from './Hero';
import Hoy from './Hoy';
import Reconocimientos from './Reconocimientos';
import Capacitaciones from './Capacitaciones';
import Cierre from './Cierre';
import InicioMotion from './InicioMotion';
import { inicioFontVars } from './fonts';
import './inicio.css';
import './inicio-motion.css';

/* Home «noche» (maqueta aprobada: clients/jpr-portfolio/maquetas/2026-11-29-noche-5/home/index.html; Juan, 2026-11-30:
   «Sí, pasala al sitio»). Reemplaza a la home editorial de v2 (components/v2/home) en /es y /en.
   Todo es Server Component (geo B-02): el texto sale en el HTML del servidor y el CSS no oculta nada; los estados
   iniciales de las animaciones los pone GSAP (gsap.from / fromTo) al montar. Único cliente por ahora: <Fog> (una por
   sección con niebla: hoy, prem, capa, fin; un solo contexto WebGL).
   Copy: messages/*.json → inicio.* (textual de la maqueta). El párrafo «quién es» y la meta: content/v2/home.ts.

   Secciones e ids (las anclas de la home vieja siguen acá, ver HASH_SCRIPT en app/[locale]/page.tsx):
     01 #hero               Hero «Cámara 3D»              (Hero.tsx)            data-hn="hero"
     02 #hoy                Qué hago hoy                  (Hoy.tsx)             data-hn="hoy"
     03 #reconocimientos    Reconocimientos               (Reconocimientos.tsx) data-hn="prem"
     04 #capa               Capacitaciones en Claude      (Capacitaciones.tsx)  data-hn="capa"
     05 #contact            Cierre (#about = el párrafo)  (Cierre.tsx)          data-hn="fin"

   MOTION: <InicioMotion /> (cliente, no renderiza nada, useGSAP de @gsap/react con cleanup), montado al final de este
   view; una función por sección en motion-hero.ts, motion-hoy.ts (U3), motion-prem.ts, motion-capa.ts y motion-fin.ts
   (U4). La cortina del hero, el rodillo por letras, el cierre del zoom y la pregunta partida tienen su CSS en
   inicio-motion.css.
   - Scroll suave con Lenis SÓLO en esta vista (Juan, 2026-12-05, «C3»; ver InicioMotion.tsx y motion-depth.ts): sólo
     la rueda, teclado y táctil nativos; con reduced motion no se crea. Las otras pestañas siguen con scroll nativo.
     Nada de ScrollSmoother ni scroll-jacking.
   - GSAP: registrar e importar SÓLO los plugins que se usen (ScrollTrigger, CustomEase, SplitText y Flip (zoom de
     las credenciales)). NO importar ScrambleText, DrawSVG, Draggable, Inertia ni depth.js: la maqueta los cargaba sin usarlos
     (63.569 bytes de JS muerto, geo I-08). (El logo del Navbar ya no carga GSAP ni DrawSVG: su motion es lazy y hoy no se usa, perf C-03.)
   - Nada de `transition` CSS sobre propiedades que anime GSAP (congela los .from). Los ganchos de cada sección están
     documentados en su componente (data-hn-*). Con prefers-reduced-motion: sin cortina ni cámara, todo quieto. */

export default function InicioView({ locale }: { locale: string }) {
  return (
    <div className={`hn ${inicioFontVars}`} data-hn-root>
      <Hero locale={locale} />
      <Hoy locale={locale} />
      <Reconocimientos locale={locale} />
      <Capacitaciones locale={locale} />
      <Cierre locale={locale} />
      <InicioMotion />
    </div>
  );
}
