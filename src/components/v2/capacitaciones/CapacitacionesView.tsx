/* /[locale]/capacitaciones, dirección «C, Bento» (maqueta aprobada 2026-12-01:
   clients/jpr-portfolio/maquetas/2026-11-29-noche-5/ct2/c.src.html; Juan: «Pasala al sitio»). Server Component: todo
   el texto sale en el HTML del servidor; el motion GSAP vive en ./CapMotion sobre los data-ct-*.
   Bloques, en el orden de la maqueta: encabezado (anillos + tres satélites + fila de logos), 01 Qué son, 02 Temas
   (6 tarjetas con mini animación), 03 Formato (4), 04 Clientes (3, el logo lleva al sitio de cada empresa),
   05 Quién enseña, 06 Contacto y el pie de la maqueta (Email, LinkedIn, WhatsApp, Instagram; reemplaza a SiteFoot).
   La cabecera es la del sitio (Navbar en la page), no la de la maqueta. Copy: content/v2/capacitaciones.ts.
   Estado sin JS / reduced motion = estado final de cada mini animación (texto escrito, barras llenas, contadores en 12
   y 33). Fuentes: las de la home noche (Barlow 300/400, Barlow Condensed 500, JetBrains Mono), locales. */

import { Fragment } from 'react';
import Image from 'next/image';
import { CAP_V2 } from '../../../content/v2/capacitaciones';
import { SOCIAL_LINKS } from '../../../lib/content';
import type { Locale } from '../../../lib/person';
import { inicioFontVars } from '../inicio/fonts';
import CapMotion from './CapMotion';
import './capacitaciones.css';

const pad2 = (n: number) => String(n).padStart(2, '0');
const OUT = { target: '_blank', rel: 'noopener' } as const;

function Arrow() {
  return <span className="ct-ar" aria-hidden="true">→</span>;
}

/** rótulo «02 — Temas» */
function Lab({ n, children, as: Tag = 'p', id }: { n: string; children: string; as?: 'p' | 'h2'; id?: string }) {
  return <Tag className="ct-lab" id={id}><b>{n}</b> — {children}</Tag>;
}

export default function CapacitacionesView({ locale, photoAlt }: { locale: Locale; photoAlt: string }) {
  const C = CAP_V2[locale];
  const D = C.demo;
  /* encodeURIComponent deja el apóstrofo del asunto EN («I'd…»): se codifica igual (%27) */
  const mailto = `mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(C.subject).replace(/'/g, '%27')}`;
  const [t1, t2, t3, t4, t5, t6] = C.topics.items;

  return (
    <div className={`ct ${inicioFontVars}`} data-ct-root>
      <div className="ct-grain" aria-hidden="true" />

      {/* ---------- encabezado: anillos, satélites, titular, bajada, botón y logos ---------- */}
      <section className="ct-hero" data-ct="hero" aria-labelledby="ct-h1">
        <div className="ct-orb" data-ct-orb aria-hidden="true">
          <i className="ct-r" /><i className="ct-r ct-r2" /><i className="ct-r ct-r3" /><i className="ct-core" />
          {C.sats.map((s) => (
            <div className="ct-sat" key={s}><span>{s}</span></div>
          ))}
        </div>
        <p className="ct-lab" data-ct-lb><i className="ct-pt" />{C.label}</p>
        <h1 id="ct-h1" className="ct-hh ct-disp" data-ct-hh>{C.h1}<span className="ct-rd">.</span></h1>
        <p className="ct-hp" data-ct-hp>{C.lede.pre}<b>{C.lede.b}</b>{C.lede.post}</p>
        <div className="ct-hb" data-ct-hb>
          <a className="ct-cta" data-mag href={mailto}>{C.heroCta}<Arrow /></a>
        </div>
        <div className="ct-tr" data-ct-tr>
          <span className="ct-lab">{C.trustLabel}</span>
          {C.clients.items.map((c) => (
            <Fragment key={c.slug}>
              <i />
              {/* eslint-disable-next-line @next/next/no-img-element -- logos oficiales chicos (SVG/PNG/WebP), tamaño fijo por CSS */}
              <img src={c.logo.src} width={c.logo.width} height={c.logo.height} alt={c.name} decoding="async" />
            </Fragment>
          ))}
        </div>
      </section>

      {/* ---------- 01 · qué son: el texto se enciende con el scroll ---------- */}
      <section className="ct-say" aria-labelledby="ct-what">
        <Lab n="01" as="h2" id="ct-what">{C.what.label}</Lab>
        <p className="ct-t" data-ct-say>{C.what.text}</p>
      </section>

      {/* ---------- 02 · temas: 6 tarjetas bento con mini animación ---------- */}
      <section id="temas" className="ct-bt" aria-labelledby="ct-topics-h">
        <div className="ct-bh" data-ct-bh>
          <div><Lab n="02">{C.topics.label}</Lab><h2 id="ct-topics-h" className="ct-disp">{C.topics.h2}<span className="ct-rd">.</span></h2></div>
          <p className="ct-lab">{C.topics.aside}</p>
        </div>
        <div className="ct-grid">
          <article id={t1.id} className="ct-bc ct-w" data-v="term">
            <div className="ct-vz" aria-hidden="true">
              <div className="ct-term ct-mono">
                <b>$</b> <span className="ct-o">claude</span><br />
                <b>›</b> <span className="ct-o" data-ct-type data-text={D.prompt}>{D.prompt}</span><em className="ct-car" /><br />
                <span data-ct-done>{D.done}</span>
              </div>
            </div>
            <div className="ct-bd"><span className="ct-n">01</span><h3 className="ct-disp">{t1.title}</h3><p>{t1.text}</p></div>
          </article>
          <article id={t2.id} className="ct-bc ct-w" data-v="sheet">
            <div className="ct-vz" aria-hidden="true">
              <div className="ct-sh">
                {D.sheetHead.map((h) => <span className="ct-hd" key={h}>{h}</span>)}<span className="ct-hd" />
                {D.sheetRows.map(([a, b]) => (
                  <Fragment key={a}>
                    <span>{a}</span><span>{b}</span><span className="ct-fl"><i /></span><span className="ct-ck">✓</span>
                  </Fragment>
                ))}
              </div>
            </div>
            <div className="ct-bd"><span className="ct-n">02</span><h3 className="ct-disp">{t2.title}</h3><p>{t2.text}</p></div>
          </article>
          <article id={t3.id} className="ct-bc" data-v="conn">
            <div className="ct-vz" aria-hidden="true">
              <svg viewBox="0 0 330 150" focusable="false">
                <path className="ct-ln" d="M70 75H135" /><path className="ct-ln" d="M195 75H260" />
                <circle className="ct-dot" data-d="1" r="3" cx="70" cy="75" /><circle className="ct-dot" data-d="2" r="3" cx="260" cy="75" />
                <rect className="ct-nd" x="10" y="55" width="60" height="40" rx="10" /><text x="40" y="78">Sheets</text>
                <circle className="ct-nr" cx="165" cy="75" r="30" /><text className="ct-on" x="165" y="78">Claude</text>
                <rect className="ct-nd" x="260" y="55" width="60" height="40" rx="10" /><text x="290" y="78">Gmail</text>
              </svg>
            </div>
            <div className="ct-bd"><span className="ct-n">03</span><h3 className="ct-disp">{t3.title}</h3><p>{t3.text}</p></div>
          </article>
          <article id={t4.id} className="ct-bc" data-v="flow">
            <div className="ct-vz" aria-hidden="true">
              <svg viewBox="0 0 330 150" focusable="false">
                <path className="ct-ln" d="M75 75C110 75 110 30 150 30" /><path className="ct-ln" d="M75 75H150" /><path className="ct-ln" d="M75 75C110 75 110 120 150 120" />
                <path className="ct-ln" d="M210 30C250 30 240 75 262 75" /><path className="ct-ln" d="M210 75H262" /><path className="ct-ln" d="M210 120C250 120 240 75 262 75" />
                <rect className="ct-nd" x="15" y="58" width="60" height="34" rx="9" /><text x="45" y="78">{D.task}</text>
                <rect className="ct-nd ct-ag" x="150" y="15" width="60" height="30" rx="9" /><text x="180" y="33">{D.agent}</text>
                <rect className="ct-nd ct-ag" x="150" y="60" width="60" height="30" rx="9" /><text x="180" y="78">{D.agent}</text>
                <rect className="ct-nd ct-ag" x="150" y="105" width="60" height="30" rx="9" /><text x="180" y="123">{D.agent}</text>
                <circle className="ct-nr" cx="285" cy="75" r="23" /><text className="ct-on" x="285" y="78">{D.ready}</text>
              </svg>
            </div>
            <div className="ct-bd"><span className="ct-n">04</span><h3 className="ct-disp">{t4.title}</h3><p>{t4.text}</p></div>
          </article>
          <article id={t5.id} className="ct-bc" data-v="skill">
            <div className="ct-vz" aria-hidden="true">
              <div className="ct-sk"><span className="ct-q">{D.ask}</span><span className="ct-aw">↓</span><span className="ct-ch">{D.skill}</span></div>
            </div>
            <div className="ct-bd"><span className="ct-n">05</span><h3 className="ct-disp">{t5.title}</h3><p>{t5.text}</p></div>
          </article>
          <article id={t6.id} className="ct-bc ct-data" data-v="data">
            <div className="ct-vz" aria-hidden="true">
              <div className="ct-dt">
                <div className="ct-rw"><p>{D.predicts}</p><div className="ct-tk" /></div>
                <div className="ct-rw"><p>{D.real} <b>{D.validated}</b></p><div className="ct-tk ct-s"><i /></div></div>
              </div>
            </div>
            <div className="ct-bd"><span className="ct-n">06</span><h3 className="ct-disp">{t6.title}</h3><p>{t6.text}</p></div>
          </article>
        </div>
      </section>

      {/* ---------- 03 · formato: 4 tarjetas ---------- */}
      <section className="ct-bt" aria-labelledby="ct-format-h">
        <div className="ct-bh" data-ct-bh>
          <div><Lab n="03">{C.format.label}</Lab><h2 id="ct-format-h" className="ct-disp">{C.format.h2}<span className="ct-rd">.</span></h2></div>
        </div>
        <div className="ct-grid ct-g4">
          {C.format.items.map((f, i) => (
            <article className="ct-bc" data-v={['week', 'betw', 'chat', 'keep'][i]} key={f.title}>
              <div className="ct-vz" aria-hidden="true">
                {i === 0 && (
                  <div className="ct-wk">{D.week.map((d, k) => <span key={k} className={k === 2 ? 'ct-lv' : undefined}>{d}</span>)}</div>
                )}
                {i === 1 && (
                  <div className="ct-bw">
                    <svg viewBox="0 0 250 70" focusable="false">
                      <path className="ct-ln" d="M25 30H225" /><circle className="ct-nd" cx="25" cy="30" r="9" />
                      <rect className="ct-nr" x="116" y="21" width="18" height="18" rx="4" transform="rotate(45 125 30)" />
                      <circle className="ct-nd" cx="225" cy="30" r="9" />
                      <text x="25" y="62">{D.klass}</text><text x="125" y="62">{D.delivery}</text><text x="225" y="62">{D.klass}</text>
                    </svg>
                  </div>
                )}
                {i === 2 && (
                  <div className="ct-cht"><i className="ct-me"><b /><b /><b /></i><i><b /><b /><b /></i></div>
                )}
                {i === 3 && (
                  <div className="ct-kp">{[0, 1, 2].map((k) => <span key={k}><b>●</b>{D.keep}</span>)}</div>
                )}
              </div>
              <div className="ct-bd"><span className="ct-n">{pad2(i + 1)}</span><h3 className="ct-disp">{f.title}</h3><p>{f.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- 04 · clientes: el logo lleva al sitio de cada empresa ---------- */}
      <section id="confiaron" className="ct-bt ct-cl" aria-labelledby="ct-clients-h">
        <div className="ct-bh" data-ct-bh>
          <div><Lab n="04">{C.clients.label}</Lab><h2 id="ct-clients-h" className="ct-disp">{C.clients.h2}<span className="ct-rd">.</span></h2></div>
          <p className="ct-lab">{C.clients.aside}</p>
        </div>
        <div className="ct-grid">
          {C.clients.items.map((c) => (
            <article id={c.slug} className="ct-bc" data-v={c.nums ? 'nums' : undefined} key={c.slug}>
              <a className="ct-vz" href={c.url} {...OUT} aria-label={`${C.clients.goTo.replace('{name}', c.name)} (${C.clients.newTab})`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- logos oficiales chicos (SVG/PNG/WebP), tamaño fijo por CSS */}
                <img src={c.logo.src} width={c.logo.width} height={c.logo.height} alt={c.name} loading="lazy" decoding="async" />
                <span className="ct-go" aria-hidden="true">↗</span>
              </a>
              <div className="ct-bd">
                <h3 className="ct-disp">{c.name}</h3>
                <p>{c.text}</p>
                {c.nums && (
                  <div className="ct-nums">
                    {c.nums.map((n) => (
                      <div key={n.label}><b data-to={n.value}>{n.value}</b><span>{n.label}</span></div>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- 05 · quién enseña ---------- */}
      <section className="ct-bt" aria-labelledby="ct-teacher-h">
        <div className="ct-me" data-ct-me>
          <figure className="ct-pic">
            <div className="ct-pic-media" data-ct-pic>
              <Image src="/images/about-foto-d-1280.webp" alt={photoAlt} fill sizes="(max-width: 820px) 100vw, 32vw" />
            </div>
            <figcaption className="ct-lab">{C.teacher.place}</figcaption>
          </figure>
          <div className="ct-who">
            <Lab n="05">{C.teacher.label}</Lab>
            <h2 id="ct-teacher-h" className="ct-disp">{C.teacher.h2}<span className="ct-rd">.</span></h2>
            <p className="ct-b">{C.teacher.text.pre}<b>{C.teacher.text.b}</b>{C.teacher.text.post}</p>
            <a className="ct-cta" data-mag href={`/${locale}/experiencia`}>{C.teacher.cta}<Arrow /></a>
          </div>
        </div>
      </section>

      {/* ---------- 06 · contacto ---------- */}
      <section className="ct-end" aria-labelledby="ct-close-h">
        <div className="ct-eb" data-ct-eb>
          <Lab n="06">{C.close.label}</Lab>
          <h2 id="ct-close-h" className="ct-q ct-disp">{C.close.h2}<span className="ct-rd">.</span></h2>
          <p className="ct-s">{C.close.text}</p>
          <a className="ct-cta" data-mag href={mailto}>{C.close.cta}<Arrow /></a>
        </div>
      </section>

      <footer className="ct-ft">
        <span className="ct-lab">© 2026 Juan Pablo Rojo</span>
        <ul className="ct-lk">
          <li><a href={mailto}>Email</a></li>
          <li><a href={SOCIAL_LINKS.linkedin} {...OUT}>LinkedIn</a></li>
          <li><a href={SOCIAL_LINKS.whatsapp} {...OUT}>WhatsApp</a></li>
          <li><a href={SOCIAL_LINKS.instagram} {...OUT}>Instagram</a></li>
        </ul>
      </footer>

      <CapMotion />
    </div>
  );
}
