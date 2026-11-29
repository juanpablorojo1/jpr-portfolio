/* /[locale]/experiencia (sitio v2, 2026-11-28). Juan prefiere el diseño original: la base es la sección Experiencia en
   vivo, su electrocardiograma vertical con una ficha por latido (ExperienceStage: fecha en mono con la marca roja, la
   organización en Bebas, el rol en Barlow 700 y el texto), del lado contrario a cada pico. Acá, sin escena ni Three.js:
   la traza es HTML/SVG en el flujo de la página, un latido por trabajo, y el texto sale entero en el HTML del servidor.
   Escritorio: la traza baja por el centro y las fichas alternan de lado. Teléfono: la traza va por el canal izquierdo
   (el diseño de teléfono en vivo, experience-phone.css) y las fichas a la derecha.
   Después: formación y reconocimientos (las dos columnas de la sección en vivo), herramientas y el CV.
   Motion (./ExperienciaMotion, D-03): la apertura se traza al cargar y la traza de Trabajo baja con el scroll; cada
   latido (.x2-beat) y la marca de su fecha laten cuando la punta los cruza. El texto no se anima. */

import type { CSSProperties } from 'react';
import { EXP_V2, type ExpEntry } from '../../../content/v2/experiencia';
import type { Locale } from '../../../lib/person';
import ExperienciaMotion from './ExperienciaMotion';
import './experiencia-v2.css';

const pad2 = (n: number) => String(n).padStart(2, '0');

/* un latido (P-QRS-T) sobre la recta vertical, centrada en x = 36 de un cuadro de 72 × 96; el pico R apunta a la
   derecha (la ficha). Las fichas de la izquierda lo espejan con CSS. R en y = 52: a esa altura va la fecha. */
const BEAT_D = 'M36 0 V22 q6 4 0 9 V44 L31 48 L64 52 L28 61 L36 66 V74 q8 7 0 13 V96';

function Beat() {
  return (
    <svg className="x2-beat" viewBox="0 0 72 96" focusable="false" aria-hidden="true">
      <rect className="x2-beat-mask" x="0" y="0" width="72" height="96" />
      <path className="x2-beat-glow" d={BEAT_D} />
      <path d={BEAT_D} />
    </svg>
  );
}

function EntryList({ items, kind }: { items: ExpEntry[]; kind: 'edu' | 'rec' }) {
  return (
    <ol className="x2-entries" data-kind={kind}>
      {items.map((it) => (
        <li key={it.name} className="x2-entry">
          <p className="x2-date"><span className="x2-tick" aria-hidden="true" />{it.year}</p>
          <h3 className="x2-entry-name">{it.name}</h3>
          <p className="x2-entry-title">{it.title}</p>
          {it.detail && <p className="x2-entry-detail">{it.detail}</p>}
        </li>
      ))}
    </ol>
  );
}

export default function ExperienciaView({ locale }: { locale: Locale }) {
  const X = EXP_V2[locale];
  return (
    <div className="x2">
      {/* ---------- apertura ---------- */}
      <header className="x2-open" data-x2="open">
        <p className="x2-label"><span className="x2-sq" aria-hidden="true" />{X.label}</p>
        <h1 className="x2-h1">{X.h1}</h1>
        <p className="x2-lede">{X.lede}</p>
        {/* D-04: la recta de borde a borde de las aperturas (2 px, como la home). Gancho para motion-designer:
            data-x2-rail (escalar en x desde la izquierda; puede ser el origen de la traza vertical de Trabajo) */}
        <span className="x2-line" aria-hidden="true">
          <span className="x2-rail" data-x2-rail data-sig-intro />
          <span className="x2-spark" data-sig-spark />
        </span>
        <ul className="x2-index" aria-label={X.label}>
          <li><a href="#trabajo"><b>{pad2(X.work.length)}</b>{X.workLabel}</a></li>
          <li><a href="#formacion"><b>{pad2(X.education.length)}</b>{X.educationLabel}</a></li>
          <li><a href="#reconocimientos"><b>{pad2(X.recognition.length)}</b>{X.recognitionLabel}</a></li>
        </ul>
      </header>

      {/* ---------- trabajo: un latido por lugar ---------- */}
      <section id="trabajo" className="x2-work" aria-labelledby="x2-work-h" data-x2="work">
        <h2 id="x2-work-h" className="x2-ghead"><span>{X.workLabel}</span><i aria-hidden="true" /></h2>
        <ol className="x2-roles">
          {X.work.map((w, k) => {
            const [org, ...rest] = w.whole ? [w.place] : w.place.split(' · ');
            const context = rest.join(' · ');
            return (
              <li key={`${w.place}-${k}`} className="x2-role" data-side={k % 2 ? 'l' : 'r'} style={{ '--i': k } as CSSProperties}>
                <Beat />
                <article className="x2-card" aria-labelledby={`x2-org-${k}`}>
                  <p className="x2-date"><span className="x2-tick" aria-hidden="true" />{w.year}</p>
                  <h3 id={`x2-org-${k}`} className="x2-org" data-long={org.length > 22 || undefined}>{org}</h3>
                  {context && <p className="x2-context">{context}</p>}
                  <p className="x2-role-t">{w.role}</p>
                  <p className="x2-desc">{w.description}</p>
                </article>
              </li>
            );
          })}
        </ol>
        {/* la traza llega al final y sigue derecho: se apaga hacia la formación */}
        <span className="x2-spine-end" aria-hidden="true" />
      </section>

      {/* ---------- formación y reconocimientos ---------- */}
      <div className="x2-side">
        <section id="formacion" className="x2-group" aria-labelledby="x2-edu-h" data-x2="edu">
          <h2 id="x2-edu-h" className="x2-ghead"><span>{X.educationLabel}</span><i aria-hidden="true" /></h2>
          <EntryList items={X.education} kind="edu" />
        </section>
        <section id="reconocimientos" className="x2-group" aria-labelledby="x2-rec-h" data-x2="rec">
          <h2 id="x2-rec-h" className="x2-ghead"><span>{X.recognitionLabel}</span><i aria-hidden="true" /></h2>
          <EntryList items={X.recognition} kind="rec" />
        </section>
      </div>

      {/* ---------- herramientas y CV ---------- */}
      <section className="x2-tools" aria-labelledby="x2-tools-h" data-x2="tools">
        <h2 id="x2-tools-h" className="x2-h2">{X.toolsH2}</h2>
        <dl className="x2-tool-list">
          {X.tools.map((g) => (
            <div key={g.group} className="x2-tool-row">
              <dt>{g.group}</dt>
              <dd>
                <ul>
                  {g.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
        <a className="x2-btn" href={X.cv.href} download><span>{X.cv.label}</span><span className="x2-btn-arr" aria-hidden="true">↓</span></a>
      </section>
      <ExperienciaMotion />
    </div>
  );
}
