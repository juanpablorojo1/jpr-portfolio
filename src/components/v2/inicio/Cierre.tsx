import { getTranslations } from 'next-intl/server';
import { HOME } from '../../../content/v2/home';
import { SOCIAL_LINKS } from '../../../lib/content';
import type { Locale } from '../../../lib/person';

/* 05 · Cierre / contacto (maqueta noche-5, #fin). UNIDAD 1: esqueleto con todo el texto en el HTML del servidor; la
   palabra gigante con relleno al scroll, la recta y la niebla los construye la unidad 2.
   id="contact" (ancla del menú «Escribime» y de la home vieja) e id="about" en el párrafo «quién es» (ancla vieja).
   El párrafo sale de HOME[locale].answer.text: el mismo texto que Person.description y llms.txt (geo I-03); en ES es
   messages/es.json inicio.fin.geo. Contactos: Email, LinkedIn, WhatsApp, Instagram profesional (jrojo.ia) y GitHub
   (geo m-06: cada sameAs del Person se enlaza desde la página). */

export default async function Cierre({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'inicio.fin' });
  const mail = `mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(t('mega_subject'))}`;
  const out = { target: '_blank', rel: 'noopener' } as const;
  return (
    <section id="contact" className="hn-sec hn-fin" data-hn="fin" aria-labelledby="hn-fin-h">
      <div className="hn-fin-hd">
        <p className="hn-k"><b>{t('num')}</b> — {t('kicker')}</p>
        <h2 id="hn-fin-h" className="hn-h2 hn-fin-q">{t('q')}<span className="hn-dot">.</span></h2>
      </div>
      <a className="hn-sk-mega" href={mail} data-hn-mega>{t('mega')}</a>
      <p className="hn-k hn-fin-hint">{t('hint')}</p>
      <div className="hn-fin-btm">
        <p id="about" className="hn-dsc">{HOME[locale as Locale].answer.text}</p>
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
