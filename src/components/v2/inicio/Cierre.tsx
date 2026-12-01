import { getTranslations } from 'next-intl/server';
import { HOME } from '../../../content/v2/home';
import { SOCIAL_LINKS } from '../../../lib/content';
import type { Locale } from '../../../lib/person';
import Fog from './Fog';

/* 05 · Cierre / contacto (maqueta noche-5, #fin). Server Component.
   id="contact" (ancla del menú «Escribime» y de la home vieja) e id="about" en el párrafo «quién es» (ancla vieja).
   El párrafo sale de HOME[locale].answer.text: el mismo texto que Person.description y llms.txt (geo I-03); es
   messages/{es,en}.json inicio.fin.geo. Contactos: Email, LinkedIn, WhatsApp, Instagram profesional (jrojo.ia) y GitHub
   (geo m-06: cada sameAs del Person se enlaza desde la página). El pie es el de la maqueta (sin SiteFoot).

   Estado estático: «ESCRIBIME» en contorno (legible) y la recta roja dibujada. Con prefers-reduced-motion la palabra
   ya está llena de rojo (el estado final de la maqueta con reduce).
   GANCHOS para motion-designer:
     [data-hn-fog="fin"]  niebla (getFog('fin')); al pasar sobre la palabra: follow=false, x .5, y .55, k 2,4, s 1
     [data-hn-q]          la pregunta (H2): la maqueta prende letra por letra con scrub (SplitText; revert() al final, I-09)
     [data-hn-mega]       la palabra gigante: el relleno rojo es background-size '100% 0%' → '100% 100%' con scrub
                          (start 'top 85%', end 'top 22%'); entrada yPercent 18 + opacity
     [data-hn-rl]         la recta roja (scaleX 0 → 1 con scrub)
     [data-hn-btm]        párrafo + contactos (entrada y 26 + opacity, stagger) */

export default async function Cierre({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'inicio.fin' });
  const mail = `mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(t('mega_subject'))}`;
  const out = { target: '_blank', rel: 'noopener' } as const;
  return (
    <section id="contact" className="hn-sec hn-fin" data-hn="fin" aria-labelledby="hn-fin-h">
      <Fog id="fin" />
      <div className="hn-fin-hd">
        <p className="hn-k"><b>{t('num')}</b> — {t('kicker')}</p>
        <h2 id="hn-fin-h" className="hn-h2 hn-fin-q" data-hn-q>{t('q')}<span className="hn-dot">.</span></h2>
      </div>
      <a className="hn-mega" href={mail} data-hn-mega>{t('mega')}</a>
      <p className="hn-k hn-fin-hint">{t('hint')}</p>
      <div className="hn-rl" data-hn-rl />
      <div className="hn-fin-btm" data-hn-btm>
        <p id="about" className="hn-fin-geo">{HOME[locale as Locale].answer.text}</p>
        <ul className="hn-fin-cks">
          <li><a href={mail}>{t('links.email')}</a></li>
          <li><a href={SOCIAL_LINKS.linkedin} {...out}>{t('links.linkedin')}</a></li>
          <li><a href={SOCIAL_LINKS.whatsapp} {...out}>{t('links.whatsapp')}</a></li>
          <li><a href={SOCIAL_LINKS.instagram} {...out}>{t('links.instagram')}</a></li>
          <li><a href={SOCIAL_LINKS.github} {...out}>{t('links.github')}</a></li>
        </ul>
      </div>
      <footer className="hn-fin-foot">
        <span>{t('copyright')}</span>
        <span>{t('place')}</span>
      </footer>
    </section>
  );
}
