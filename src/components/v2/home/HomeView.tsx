/* Home editorial del sitio v2 (U3, 2026-11-28). Server Component: todo el texto sale en el HTML del servidor (GEO) y
   la página no carga three, la escena ni canvas (Juan: «En el home vas a poner solamente animaciones GSAP»).
   El motion GSAP (U6m) vive en ./HomeMotion (cliente, no renderiza nada) sobre los ganchos data-home-*; el texto no
   se anima. Cada gancho marca una pieza que se puede animar sola:
     data-home="hero|story|work|clients|tabs|contact"  la sección (trigger)
     data-home-rail                                      la recta roja (escalar en x desde la izquierda)
     data-home-reveal                                    bloques de texto que pueden entrar al scrollear
   Estilos en ./home.css (tokens de 02-brand.md: #080808, #E8272A, #E8E4DE; Bebas, Barlow Condensed, JetBrains Mono;
   radio 0). Scroll nativo: nada de Lenis ni scroll-jacking. */

import type { HomeCopy } from '../../../content/v2/home';
import { SOCIAL_LINKS } from '../../../lib/content';
import HomeMotion from './HomeMotion';
import SignalCta from '../ui/SignalCta';
import './home.css';

export type TabLink = { href: string; label: string; hrefLang?: string };

const D_W = [640, 960, 1280];
const M_W = [480, 800, 1160];
const srcSet = (base: string, widths: number[], ext: string) =>
  widths.map((w) => `/images/${base}-${w}.${ext} ${w}w`).join(', ');

function Arrow() {
  return (
    <svg className="hm-arrow" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M0 6h18M13 1l5 5-5 5" />
    </svg>
  );
}

function Out() {
  return (
    <svg className="hm-out" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M2 8L8 2M3.5 2H8v4.5" />
    </svg>
  );
}

type Props = {
  c: HomeCopy;
  locale: 'es' | 'en';
  /** rótulo y destino de cada acceso, en el orden de c.tabs.items (rótulos = menú) */
  tabLinks: Record<HomeCopy['tabs']['items'][number]['key'], TabLink>;
};

export default function HomeView({ c, locale, tabLinks }: Props) {
  const mailto = (subject: string) => `mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(subject)}`;
  const cvHref = locale === 'es' ? '/CV_Juan_Pablo_Rojo_ES.pdf' : '/CV_Juan_Pablo_Rojo_EN.pdf';

  return (
    <>
      {/* 1. Hero: el titular apoyado en la recta roja (la firma del sitio), abajo la bajada con el CTA y la
          respuesta directa (GEO: la frase que cita un buscador o una IA) */}
      <section id="hero" className="hm-hero" data-home="hero" aria-labelledby="hm-h1">
        <div className="hm-hero-top">
          <p className="hm-kicker" data-home-reveal><span className="hm-dot" aria-hidden="true" />{c.hero.eyebrow}</p>
          <h1 id="hm-h1" className="hm-h1">{c.hero.h1}</h1>
        </div>
        {/* la recta y la chispa que la traza (HomeMotion); data-sig-intro: oculta por CSS solo si hay JS, sin
            reduced motion y hasta que GSAP la toma (con un seguro a los 3,5 s) */}
        <span className="hm-line" aria-hidden="true">
          <span className="hm-rail" data-home-rail data-sig-intro />
          <span className="hm-spark" data-sig-spark />
        </span>
        <div className="hm-hero-below">
          <div className="hm-hero-lead" data-home-reveal>
            <p className="hm-lede">{c.hero.lede}</p>
            <SignalCta href={mailto(c.hero.ctaSubject)}><span>{c.hero.cta}</span></SignalCta>
          </div>
          <section className="hm-answer" aria-labelledby="hm-answer-h" data-home-reveal>
            <h2 id="hm-answer-h" className="hm-answer-q">{c.answer.label}</h2>
            <p className="hm-answer-a">{c.answer.text}</p>
          </section>
        </div>
      </section>

      {/* 2. Trayectoria: foto fija a la izquierda mientras corre el texto (≥ 1024) */}
      <section id="about" className="hm-sec hm-story" data-home="story" aria-labelledby="hm-story-h">
        <header className="hm-head">
          <p className="hm-label">{c.story.label}</p>
          <h2 id="hm-story-h" className="hm-h2" data-home-reveal>{c.story.h2}</h2>
        </header>
        <div className="hm-story-body">
          <figure className="hm-photo">
            <picture>
              <source media="(min-width: 1024px)" type="image/avif" srcSet={srcSet('about-foto-d', D_W, 'avif')} sizes="30vw" />
              <source media="(min-width: 1024px)" type="image/webp" srcSet={srcSet('about-foto-d', D_W, 'webp')} sizes="30vw" />
              <source type="image/avif" srcSet={srcSet('about-foto-m', M_W, 'avif')} sizes="(min-width: 640px) 60vw, 80vw" />
              <source type="image/webp" srcSet={srcSet('about-foto-m', M_W, 'webp')} sizes="(min-width: 640px) 60vw, 80vw" />
              {/* eslint-disable-next-line @next/next/no-img-element -- picture con fuentes por breakpoint (recorte 4:5 en el teléfono) */}
              <img src="/images/about-foto-m-800.webp" alt={c.story.photoAlt} width={800} height={1000} loading="lazy" decoding="async" />
            </picture>
            <figcaption>{c.story.photoCaption}</figcaption>
          </figure>
          <div className="hm-parts">
            {c.story.parts.map((p) => (
              <div key={p.tag} className="hm-part" data-home-reveal>
                <h3 className="hm-tag">{p.tag}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="hm-quote" data-home-reveal>{c.story.pullquote}</p>
      </section>

      {/* 3. Qué hago: cuatro trabajos en una grilla de 2 × 2 con filetes, sin tarjetas */}
      <section id="skills" className="hm-sec hm-work" data-home="work" aria-labelledby="hm-work-h">
        <header className="hm-head">
          <p className="hm-label">{c.work.label}</p>
          <h2 id="hm-work-h" className="hm-h2" data-home-reveal>{c.work.h2}</h2>
        </header>
        <ul className="hm-work-grid">
          {c.work.items.map((w) => (
            <li key={w.title} className="hm-work-item" data-home-reveal>
              <h3 className="hm-h3">{w.title}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Empresas que confían en mí: logo oficial monocromo + qué hice + link a su sitio (toda la celda es el link) */}
      <section id="clients" className="hm-sec hm-clients" data-home="clients" aria-labelledby="hm-clients-h">
        <header className="hm-head">
          <p className="hm-label">{c.clients.label}</p>
          <h2 id="hm-clients-h" className="hm-h2" data-home-reveal>{c.clients.h2}</h2>
        </header>
        <ul className="hm-cl-list">
          {c.clients.items.map((cl) => (
            <li key={cl.slug} className="hm-cl" data-home-reveal>
              {/* la marca de la columna sobre el filete de arriba: late cuando pasa la señal (HomeMotion) */}
              <span className="hm-cl-tick" aria-hidden="true" />
              <h3 className="hm-cl-mark">
                {cl.logo ? (
                  <span className="hm-cl-logo" style={{ ['--k' as string]: cl.logo.k }}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- logo chico y estático */}
                    <img src={cl.logo.src} width={cl.logo.width} height={cl.logo.height} alt={cl.name} loading="lazy" decoding="async" />
                  </span>
                ) : (
                  <span className="hm-cl-name">{cl.name}</span>
                )}
              </h3>
              <p className="hm-cl-line">{cl.line}</p>
              <a className="hm-cl-link" href={cl.url} target="_blank" rel="noopener noreferrer">
                {cl.domain}
                <Out />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Accesos a las pestañas: el índice grande de la home original (Juan, 24/11: «me gusta más el diseño
          original»), ahora con una línea de qué hay en cada una */}
      <nav className="hm-sec hm-tabs" data-home="tabs" aria-labelledby="hm-tabs-h">
        <header className="hm-head hm-head--tight">
          <h2 id="hm-tabs-h" className="hm-label">{c.tabs.label}</h2>
        </header>
        <ol className="hm-tab-list">
          {c.tabs.items.map((tab, i) => {
            const l = tabLinks[tab.key];
            return (
              <li key={tab.key} data-home-reveal>
                <a className="hm-tab" href={l.href} hrefLang={l.hrefLang}>
                  {/* D-07: el número del menú y del dock (01 es Inicio): Capacitaciones 02 … Recursos 06 */}
                  <span className="hm-tab-n" aria-hidden="true">{String(i + 2).padStart(2, '0')}</span>
                  <span className="hm-tab-label">{l.label}</span>
                  <span className="hm-tab-text">{tab.text}</span>
                  <Arrow />
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* 6. Contacto (#contact: el ítem «Contacto» del menú). Cierra con la misma recta del hero. */}
      <section id="contact" className="hm-sec hm-contact" data-home="contact" aria-labelledby="hm-contact-h">
        <div className="hm-contact-top">
          <p className="hm-label">{c.contact.label}</p>
          <h2 id="hm-contact-h" className="hm-h2 hm-contact-h" data-home-reveal>{c.contact.h2}</h2>
        </div>
        <span className="hm-line" aria-hidden="true">
          <span className="hm-rail" data-home-rail />
          <span className="hm-spark" data-sig-spark />
        </span>
        <div className="hm-contact-below">
          <div className="hm-contact-lead" data-home-reveal>
            <p className="hm-lede">{c.contact.text}</p>
            <SignalCta href={mailto(c.hero.ctaSubject)}><span>{c.contact.cta}</span></SignalCta>
          </div>
          <ul className="hm-links" data-home-reveal>
            <li><a href={`mailto:${SOCIAL_LINKS.email}`}><span>Email</span><span className="hm-links-v">{SOCIAL_LINKS.email}</span></a></li>
            <li><a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><Out /></a></li>
            <li><a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><Out /></a></li>
            <li><a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer"><span>Instagram</span><Out /></a></li>
            <li><a href={cvHref} target="_blank" rel="noopener noreferrer"><span>{c.contact.cv}</span><span className="hm-links-v">PDF</span></a></li>
          </ul>
        </div>
      </section>
      <HomeMotion />
    </>
  );
}
