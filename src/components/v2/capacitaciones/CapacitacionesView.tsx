/* /[locale]/capacitaciones (sitio v2, 2026-11-28), hecha desde cero. Server component: todo el texto sale en el HTML del
   servidor, sin escena ni Three.js. El motion GSAP (U6m) vive en ./CapMotion sobre los data-c2; el texto no se anima.
   Lenguaje del sitio (02-brand.md): negro #080808, rojo #E8272A solo en la señal, los marcadores y el segundo tramo del
   titular, hueso #E8E4DE; Bebas para titulares, Barlow Condensed para texto, JetBrains Mono para rótulos; radio 0.
   El recorrido es el de la señal del sitio: abre con la recta roja quieta bajo el titular y cierra con la misma recta
   latiendo (la traza del hero) antes del pie. Copy textual: content/v2/capacitaciones.ts. */

import type { CSSProperties } from 'react';
import { CAP_SUBJECT, CAP_V2 } from '../../../content/v2/capacitaciones';
import { SOCIAL_LINKS } from '../../../lib/content';
import type { Locale } from '../../../lib/person';
import CapMotion from './CapMotion';
import './capacitaciones-v2.css';

/* Las anclas de los 6 temas del /es/capacitaciones publicado (los slugs de content/capacitaciones.ts, mismo orden que
   los temas del v2): un link viejo a /es/capacitaciones#agentes-y-flujos sigue saltando al tema (geo m4). */
const TOPIC_IDS = ['claude-code-desde-cero', 'planillas-pdfs-y-facturas', 'conectar-tus-herramientas', 'agentes-y-flujos', 'pedidos-y-skills', 'datos-con-criterio'] as const;

const pad2 = (n: number) => String(n).padStart(2, '0');
/* la traza del hero (static-trace en Hero.tsx), plana, viewBox 0 0 1000 120 */
const TRACE_D = 'M0 90 H340 l10 -6 l8 6 H372 l5 5 l9 -86 l9 96 l6 -15 H470 q22 -18 44 0 H1000';

export default function CapacitacionesView({ locale, photoAlt }: { locale: Locale; photoAlt: string }) {
  const C = CAP_V2[locale];
  const mailto = `mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(CAP_SUBJECT)}`;

  return (
    <div className="c2">
      {/* ---------- apertura: rótulo, titular aprobado, la recta, bajada y Escribime ---------- */}
      <header className="c2-open" data-c2="open">
        <p className="c2-label"><span className="c2-sq" aria-hidden="true" />{C.label}</p>
        <h1 className="c2-h1">
          <span>{C.h1[0]}</span>{' '}
          <span className="c2-red">{C.h1[1]}</span>
        </h1>
        {/* la recta y la chispa que la traza al cargar (CapMotion); oculta por CSS solo si va a haber motion */}
        <span className="c2-line" aria-hidden="true">
          <span className="c2-rail" data-sig-intro />
          <span className="c2-spark" data-sig-spark />
        </span>
        <div className="c2-open-foot">
          <p className="c2-lede">{C.lede}</p>
          <a className="c2-btn" href={mailto}><span>{C.cta}</span></a>
        </div>
      </header>

      {/* ---------- qué son: una sola frase grande ---------- */}
      <section className="c2-what" aria-labelledby="c2-what-h" data-c2="what">
        <h2 id="c2-what-h" className="c2-label"><span className="c2-sq" aria-hidden="true" />{C.what.h2}</h2>
        <p className="c2-statement">{C.what.text}</p>
      </section>

      {/* ---------- temas: el titular queda fijo a la izquierda, los seis temas corren a la derecha ---------- */}
      <section id="temas" className="c2-topics" aria-labelledby="c2-topics-h" data-c2="topics">
        <div className="c2-topics-head">
          <h2 id="c2-topics-h" className="c2-h2">{C.topicsH2}</h2>
        </div>
        <ol className="c2-topic-list">
          {C.topics.map((t, i) => (
            <li key={t.title} id={TOPIC_IDS[i]} className="c2-topic">
              <span className="c2-n" aria-hidden="true">{pad2(i + 1)}</span>
              <h3 className="c2-topic-t">{t.title}</h3>
              <p className="c2-topic-s">{t.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- formato: una semana del curso sobre la recta, cuatro marcas ---------- */}
      <section className="c2-format" aria-labelledby="c2-format-h" data-c2="format">
        <h2 id="c2-format-h" className="c2-label"><span className="c2-sq" aria-hidden="true" />{C.formatH2}</h2>
        <ul className="c2-format-list">
          {C.format.map((f, i) => (
            <li key={f.strong} style={{ '--i': i } as CSSProperties}>
              <span className="c2-tick" aria-hidden="true" />
              <p><b>{f.strong}</b>{f.rest}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- quiénes ya confiaron: una fila por empresa, logo oficial, el caso y su sitio ---------- */}
      <section id="confiaron" className="c2-clients" aria-labelledby="c2-clients-h" data-c2="clients">
        <h2 id="c2-clients-h" className="c2-h2">{C.clientsH2}</h2>
        <ul className="c2-client-list">
          {C.clients.map((c) => (
            <li key={c.slug} id={c.slug} className="c2-client">
              <h3 className="c2-client-mark" style={{ '--k': c.logo.k } as CSSProperties}>
                {/* eslint-disable-next-line @next/next/no-img-element -- logo chico y estático (SVG/PNG/WebP oficiales) */}
                <img src={c.logo.src} width={c.logo.width} height={c.logo.height} alt={c.name} loading="lazy" decoding="async" />
              </h3>
              <p className="c2-client-text">{c.text}</p>
              <a className="c2-client-link" href={c.url} target="_blank" rel="noopener">
                <span>{c.domain}</span><span className="c2-arr" aria-hidden="true">↗</span>
                <span className="sr-only"> ({C.clientsLinkSr})</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- quién enseña: la foto del sitio (Juan en el escenario) y el texto ---------- */}
      <section className="c2-teacher" aria-labelledby="c2-teacher-h" data-c2="teacher">
        <figure className="c2-photo">
          <picture>
            <source type="image/avif" srcSet="/images/about-foto-m-480.avif 480w, /images/about-foto-m-800.avif 800w" sizes="(min-width: 1024px) 30vw, 88vw" />
            <source type="image/webp" srcSet="/images/about-foto-m-480.webp 480w, /images/about-foto-m-800.webp 800w" sizes="(min-width: 1024px) 30vw, 88vw" />
            {/* eslint-disable-next-line @next/next/no-img-element -- variantes ya optimizadas en public/images */}
            <img src="/images/about-foto-m-800.webp" width={800} height={1000} alt={photoAlt} loading="lazy" decoding="async" />
          </picture>
        </figure>
        <div className="c2-teacher-body">
          <h2 id="c2-teacher-h" className="c2-label"><span className="c2-sq" aria-hidden="true" />{C.teacher.h2}</h2>
          <p className="c2-teacher-text">{C.teacher.text}</p>
        </div>
      </section>

      {/* ---------- cierre: la pregunta, Escribime y la recta que late ---------- */}
      <section className="c2-close" aria-labelledby="c2-close-h" data-c2="close">
        <h2 id="c2-close-h" className="c2-close-h">{C.close.h2}</h2>
        <div className="c2-close-foot">
          <p className="c2-close-text">{C.close.text}</p>
          <a className="c2-btn" href={mailto}><span>{C.cta}</span></a>
        </div>
        <div className="c2-trace" aria-hidden="true">
          <svg viewBox="0 0 1000 120" preserveAspectRatio="none" focusable="false">
            <path className="c2-trace-glow" d={TRACE_D} />
            <path d={TRACE_D} />
          </svg>
          {/* el tapón negro y la pluma: CapMotion dibuja la traza con el punto en la punta; sin JS no hacen nada */}
          <span className="c2-trace-cover" />
          <span className="c2-trace-pen"><span className="c2-trace-dot" /></span>
        </div>
      </section>
      <CapMotion />
    </div>
  );
}
