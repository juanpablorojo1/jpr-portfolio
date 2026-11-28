'use client';

/* Menú «Señal» (rediseño 2026). Estilos en ./navbar.css.
   - En reposo sobre el hero: transparente (frame aprobado por Juan, 607f16a: «A, menú así»).
   - Al scrollear (cuando la tarjeta About llega al borde del menú): fondo sólido sin blur + borde de 1 px,
     y la sección activa con un punto rojo que late (IntersectionObserver, scroll nativo, aria-current).
   - Celular (<1400 desde Capacitaciones; antes <1200): menú a pantalla completa en un <dialog> modal (foco atrapado por el navegador, Escape cierra,
     el foco vuelve al botón), links grandes en Barlow Condensed y la traza del hero cruzando el fondo, plana.
     Entrada con @starting-style en navbar.css; sin soporte, abre sin animar.
   El logo vive en <LogoSlot> con <LogoMark> inline (logo A «Asta»): la barra lleva los ids canónicos (#jpr-*)
   y el menú de celular los lleva con sufijo «-menu». */

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import LanguageSelector from '../ui/LanguageSelector';
import LogoSlot from './LogoSlot';
import LogoMark from './LogoMark';
import { playSound } from '../../lib/sound';
import './navbar.css';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Sitio v2 (2026-11-28): el sitio pasa de una página con secciones a pestañas. Cada ítem es una ruta (/[locale]/…) y el
   de la página en la que se está lleva aria-current="page". Capacitaciones y Recursos existen sólo en español: desde /en
   van directo a /es/… (hrefLang="es"; /en/capacitaciones y /en/recursos son 308 a /es). Contacto es el ancla del pie de
   la home (#contact). Mismo look de siempre (navbar.css). */
export type NavRoute = 'home' | 'capacitaciones' | 'proyectos' | 'videos' | 'experiencia' | 'recursos';
type SectionKey = NavRoute | 'contact';


/* Capacitaciones (C1, Juan 2026-11-23: «Va C1»): primer ítem del menú (01), en la barra ancha, el menú de pantalla
   completa y el dock, porque en /es es la primera sección después del About.
   - /es (home): es una sección más (#capacitaciones): salta con scroll como las demás y se marca activa en la banda.
   - /es/capacitaciones (page): el ítem es la página misma (aria-current="page"); los demás van a la home con #ancla.
   - /en: la sección no existe (las capacitaciones son solo en español): el ítem lleva a la página en español, directo
     a /es/capacitaciones (no a /en/capacitaciones, que es un 308), con hrefLang="es" y el rótulo «Training (ES)».
   Con un ítem más, el menú ancho pisaba el pelo de la foto del hero entre 1200 y ~1385 px (QA F-01 del 21/11): el menú
   compacto (hamburguesa) llega hasta 1399 px (navbar.css). */
const TRAINING_HREF = '/es/capacitaciones';
/* Recursos (Juan 2026-11-24): las guías del bot de @jrojo.ia. Siempre es una página (solo ES). */
const RESOURCES_HREF = '/es/recursos';
/* Slugs: los mismos en los dos idiomas (/en/proyectos…), como /capacitaciones y /recursos (03-tech §25). */
const ROUTE_PATH: Record<NavRoute, string> = {
  home: '', capacitaciones: '/capacitaciones', proyectos: '/proyectos', videos: '/videos', experiencia: '/experiencia', recursos: '/recursos',
};
const ES_ONLY: ReadonlySet<SectionKey> = new Set<SectionKey>(['capacitaciones', 'recursos']);
const WIDE_MIN = 1400;

/* La misma traza que el hero (static-trace en Hero.tsx), plana y 2D. */
const TRACE_D = 'M0 90 H340 l10 -6 l8 6 H372 l5 5 l9 -86 l9 96 l6 -15 H470 q22 -18 44 0 H1000';

function CvLink({ href, label }: { href: string; label: string }) {
  return (
    <a className="jnav-cv" href={href} target="_blank" rel="noopener noreferrer" onClick={() => playSound('ui-click')}>
      <span>{label}</span>
      <svg viewBox="0 0 9 11" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
        <path d="M4.5 0v9M1 5.5l3.5 3.5L8 5.5M0 10.5h9" />
      </svg>
    </a>
  );
}

/** route: la pestaña actual. `page` queda por compatibilidad con /capacitaciones y /recursos (true = capacitaciones). */
export default function Navbar({ page = false, route }: { page?: boolean | 'recursos'; route?: NavRoute } = {}) {
  const t = useTranslations('nav');
  const tHero = useTranslations('hero');
  const locale = useLocale();
  const current: NavRoute = route ?? (page === 'recursos' ? 'recursos' : page ? 'capacitaciones' : 'home');
  const cvHref = locale === 'es' ? '/CV_Juan_Pablo_Rojo_ES.pdf' : '/CV_Juan_Pablo_Rojo_EN.pdf';
  const [scrolled, setScrolled] = useState(false);
  const active: SectionKey = current;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const dockBtnRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dockCloseRef = useRef<HTMLButtonElement>(null);
  /* Celular: el menú se abre desde la barra de arriba (sobre el hero) o desde el dock de abajo (pasado el hero).
     Barre desde ese borde y el botón de cerrar queda en el mismo lugar que el que lo abrió. */
  const [openedFrom, setOpenedFrom] = useState<'top' | 'dock'>('top');
  const openerRef = useRef<HTMLButtonElement | null>(null);
  // C-06 (teléfono): la sección a la que se navegó desde el menú abierto con la barra de arriba. Esa barra se va al pasar
  // el hero (visibility: hidden), así que el foco no vuelve a su botón sino a la sección de destino.
  const navTargetRef = useRef<string | null>(null);
  const panelId = useId();
  const closeLabel = t('close_aria');

  /* Estado al scrollear (sitio v2: ninguna pestaña tiene el hero de antes): sólido apenas se scrollea; en el teléfono,
     desde ahí manda el dock de abajo. */
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  /* ---------- menú de celular ---------- */
  const unlockScroll = useCallback(() => {
    const html = document.documentElement;
    html.style.overflow = '';
    html.style.paddingRight = '';
  }, []);

  const closeSheet = useCallback(() => {
    sheetRef.current?.close(); // dispara 'close': ahí se sincroniza el estado y vuelve el foco
    unlockScroll();
  }, [unlockScroll]);

  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet || !menuOpen || sheet.open) return;
    const html = document.documentElement;
    const gutter = window.innerWidth - html.clientWidth; // sin salto de layout al sacar la barra de scroll
    html.style.overflow = 'hidden';
    if (gutter > 0) html.style.paddingRight = `${gutter}px`;
    sheet.showModal();
    (openedFrom === 'dock' ? dockCloseRef : closeBtnRef).current?.focus();
  }, [menuOpen, openedFrom]);

  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    // Escape (cancel → close), el botón de cerrar o un link: siempre pasa por acá.
    const onClose = () => {
      playSound('ui-close');
      setMenuOpen(false);
      unlockScroll();
      const target = navTargetRef.current ? document.getElementById(navTargetRef.current) : null;
      navTargetRef.current = null;
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.setAttribute('data-nav-focus', '');
        target.focus({ preventScroll: true });
        target.addEventListener('blur', () => { target.removeAttribute('tabindex'); target.removeAttribute('data-nav-focus'); }, { once: true });
        return;
      }
      (openerRef.current ?? menuBtnRef.current)?.focus({ preventScroll: true });
    };
    sheet.addEventListener('close', onClose);
    // Si la ventana pasa a ≥1400 con el menú abierto, el botón desaparece: se cierra.
    const mq = window.matchMedia(`(min-width: ${WIDE_MIN}px)`);
    const onMq = () => { if (mq.matches && sheet.open) sheet.close(); };
    mq.addEventListener('change', onMq);
    return () => {
      sheet.removeEventListener('close', onClose);
      mq.removeEventListener('change', onMq);
      unlockScroll();
    };
  }, [unlockScroll]);

  const navLinks: { id: SectionKey; label: string }[] = [
    { id: 'home', label: t('home') },
    { id: 'capacitaciones', label: t('training') },
    { id: 'proyectos', label: t('projects') },
    { id: 'videos', label: t('video') },
    { id: 'experiencia', label: t('experience') },
    { id: 'recursos', label: t('resources') },
    { id: 'contact', label: t('contact') },
  ];

  /* a dónde va cada link: una ruta por pestaña; Capacitaciones y Recursos siempre en español; Contacto, el pie de la home
     (en la home, salta con scroll) */
  const homeHref = `/${locale}`;
  const hrefOf = (id: SectionKey) =>
    id === 'contact' ? (current === 'home' ? '#contact' : `${homeHref}#contact`)
      : id === 'capacitaciones' ? TRAINING_HREF
        : id === 'recursos' ? RESOURCES_HREF
          : `${homeHref}${ROUTE_PATH[id]}`;
  const isJump = (id: SectionKey) => id === 'contact' && current === 'home';
  const currentOf = (id: SectionKey) => (id === current ? ('page' as const) : undefined);
  const langOf = (id: SectionKey) => (ES_ONLY.has(id) && locale !== 'es' ? 'es' : undefined);

  const scrollToSection = (id: string) => {
    playSound('air-jump');   // un solo aire; la escena calla mientras viaja (lib/sound.ts)
    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
    document.getElementById(id)?.scrollIntoView({ behavior });
  };

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, id: SectionKey) => {
    // fuera de la home (o a la página): navega de verdad, con el sonido del otro link que sale de la página (el CV)
    if (!isJump(id)) { playSound('ui-click'); return; }
    e.preventDefault();
    scrollToSection(id);
  };

  const handleSheetNavClick = (e: MouseEvent<HTMLAnchorElement>, id: SectionKey) => {
    // cierra el menú (sin preventDefault) y navega: al volver con «atrás» no queda abierto
    if (!isJump(id)) { closeSheet(); return; }
    e.preventDefault();
    if (openerRef.current === menuBtnRef.current && window.matchMedia('(max-width: 1023px)').matches) navTargetRef.current = id;
    closeSheet();
    scrollToSection(id);
  };

  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (current !== 'home') return;   // fuera de la home, el logo vuelve a la home
    e.preventDefault();
    if (sheetRef.current?.open) closeSheet();
    playSound('air-jump');
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  const logoLabel = `${tHero('title')} ${tHero('surname')}`;
  // EN / ES: a la misma pestaña en el otro idioma (las que existen en los dos); Capacitaciones y Recursos, a la home
  const langPath = ES_ONLY.has(current) ? '' : ROUTE_PATH[current];

  const openMenu = (from: 'top' | 'dock') => {
    openerRef.current = from === 'dock' ? dockBtnRef.current : menuBtnRef.current;
    playSound('ui-open');
    setOpenedFrom(from);
    setMenuOpen(true);
  };
  const activeIdx = navLinks.findIndex((l) => l.id === active);

  return (
    <header className={`jnav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="jnav-bar">
        <div className="jnav-left">
          <LogoSlot href={homeHref} label={logoLabel} onClick={handleLogoClick} svg={<LogoMark idSuffix="-pg" />} />
          <span className="jnav-rule" aria-hidden="true" />
          <nav aria-label={t('menu_aria')}>
            <ul className="jnav-links">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    className="jnav-link"
                    href={hrefOf(link.id)}
                    hrefLang={langOf(link.id)}
                    aria-current={currentOf(link.id)}
                    onClick={(e) => handleNavClick(e, link.id)}
                  >
                    <span className="jnav-dot" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <span className="jnav-rule" aria-hidden="true" />
          <div className="jnav-lang-wide"><LanguageSelector path={langPath} /></div>
        </div>

        <div className="jnav-right">
          <div className="jnav-lang-compact"><LanguageSelector path={langPath} /></div>
          <CvLink href={cvHref} label={t('downloadCV')} />
          <button
            ref={menuBtnRef}
            type="button"
            className="jnav-menu"
            aria-label={t('menu_aria')}
            aria-expanded={menuOpen && openedFrom === 'top'}
            aria-controls={panelId}
            onClick={() => openMenu('top')}
          >
            <i /><i />
          </button>
        </div>
      </div>

      {/* Dock de celular (< 1024, navbar.css): pasado el hero la navegación baja al pulgar. Lectura del canal (la sección
          en pantalla, con el punto que late), el CV y el menú. Sobre el hero no está: ahí manda la barra de arriba. */}
      <div className="jnav-dock" data-shown={scrolled ? '' : undefined}>
        <p className="jnav-dock-ch" aria-hidden="true">
          <span className="jnav-dock-dot" />
          <span className="jnav-dock-num">{activeIdx >= 0 ? String(activeIdx + 1).padStart(2, '0') : '00'}</span>
          <span className="jnav-dock-label" key={active ?? 'none'}>{activeIdx >= 0 ? navLinks[activeIdx].label : logoLabel}</span>
        </p>
        <a className="jnav-dock-cv" href={cvHref} target="_blank" rel="noopener noreferrer" aria-label={t('downloadCV')}>
          <span aria-hidden="true">CV</span>
          <svg viewBox="0 0 9 11" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
            <path d="M4.5 0v9M1 5.5l3.5 3.5L8 5.5M0 10.5h9" />
          </svg>
        </a>
        <button
          ref={dockBtnRef}
          type="button"
          className="jnav-menu jnav-dock-menu"
          aria-label={t('menu_aria')}
          aria-expanded={menuOpen && openedFrom === 'dock'}
          aria-controls={panelId}
          onClick={() => openMenu('dock')}
        >
          <i /><i />
        </button>
      </div>

      {/* Menú de celular. Modal: el resto de la página queda inerte mientras está abierto. */}
      <dialog ref={sheetRef} id={panelId} className="jnav-sheet" data-from={openedFrom} aria-label={t('menu_aria')}>
        <div className="jnav-bar jnav-sheet-bar">
          <LogoSlot href={homeHref} label={logoLabel} onClick={handleLogoClick} svg={<LogoMark idSuffix="-menu" />} />
          <div className="jnav-right">
            <LanguageSelector path={langPath} />
            <button ref={closeBtnRef} type="button" className="jnav-menu jnav-close" aria-label={closeLabel} onClick={closeSheet}>
              <i /><i />
            </button>
          </div>
        </div>

        <div className="jnav-sheet-signal" aria-hidden="true">
          <svg viewBox="0 0 1000 120" preserveAspectRatio="none" focusable="false">
            <path d={TRACE_D} />
          </svg>
        </div>

        <nav className="jnav-sheet-nav" aria-label={t('menu_aria')}>
          <ol className="jnav-sheet-links">
            {navLinks.map((link, i) => (
              <li key={link.id} style={{ ['--i' as string]: i }}>
                <a
                  className={`jnav-sheet-link${link.id === 'contact' ? '' : ' jnav-sheet-link--page'}`}
                  href={hrefOf(link.id)}
                  hrefLang={langOf(link.id)}
                  aria-current={currentOf(link.id)}
                  onClick={(e) => handleSheetNavClick(e, link.id)}
                >
                  <span className="jnav-sheet-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="jnav-sheet-label">{link.label}</span>
                  <span className="jnav-dot" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="jnav-sheet-foot">
          <CvLink href={cvHref} label={t('downloadCV')} />
          {/* celular, abierto desde el dock: cerrar abajo, donde estaba el botón que lo abrió */}
          <button ref={dockCloseRef} type="button" className="jnav-menu jnav-close jnav-close-dock" aria-label={closeLabel} onClick={closeSheet}>
            <i /><i />
          </button>
        </div>
      </dialog>
    </header>
  );
}
