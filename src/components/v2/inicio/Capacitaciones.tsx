import { getTranslations } from 'next-intl/server';

/* 04 · Capacitaciones (maqueta noche-5, #capa). UNIDAD 1: esqueleto con todo el texto en el HTML del servidor; las
   placas de vidrio que llegan en 3D, el riel rojo y el pin los construye la unidad 2.
   Juan: «No pongas el foco en pymes, decí empresas.» · Salientes directo a www. donde el sitio redirige (geo m-05). */

const PLATES = [
  { url: 'https://leexmedical.com', logo: '/logos/clientes/leex.svg' },
  { url: 'https://kibbo.io', logo: '/logos/clientes/kibbo.svg' },
  { url: 'https://www.fruitlosophy.com', logo: '/logos/clientes/fruitlosophy-logo-blanco.png' },
  { url: 'https://www.rufusocial.com', logo: '/logos/clientes/rufus.svg' },
  { url: 'https://icaro.org.ar/producto/ia-aplicada-automatizacion/', logo: '/logos/clientes/icaro-unc.webp' },
];

export default async function Capacitaciones({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'inicio.capa' });
  const plates = t.raw('plates') as { name: string; aria: string }[];
  const mail = `mailto:juanpablorojo1@gmail.com?subject=${encodeURIComponent(t('cta_subject'))}`;
  return (
    <section id="capa" className="hn-sec hn-capa" data-hn="capa" aria-labelledby="hn-capa-h">
      <p className="hn-k"><b>{t('num')}</b> — {t('kicker')}</p>
      <h2 id="hn-capa-h" className="hn-h2 hn-capa-h">{t('title_a')}<br />{t('title_b')}<span className="hn-dot">.</span></h2>
      <p className="hn-dsc hn-capa-sub">{t('sub')}</p>
      <div className="hn-sk-plates">
        {plates.map((p, i) => (
          <a key={p.name} className="hn-sk-plate" href={PLATES[i].url} target="_blank" rel="noopener" aria-label={p.aria}>
            <img src={PLATES[i].logo} alt={p.name} height={26} loading="lazy" decoding="async" />
          </a>
        ))}
      </div>
      <p className="hn-k">{t('caption')}</p>
      <div className="hn-ctas hn-capa-ctas">
        <a className="hn-btn" href={mail}><span>{t('cta')}</span><span aria-hidden="true">→</span></a>
        <a className="hn-link" href={`/${locale}/capacitaciones`}>{t('link')}</a>
      </div>
    </section>
  );
}
