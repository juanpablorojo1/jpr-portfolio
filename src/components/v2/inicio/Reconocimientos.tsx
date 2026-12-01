import { getTranslations } from 'next-intl/server';

/* 03 · Reconocimientos (maqueta noche-5, #prem). UNIDAD 1: sólo el esqueleto con todo el texto en el HTML del servidor
   (geo B-02); el diseño (credenciales colgadas de la correa, dorso, zoom con Flip) lo construye la unidad 2.
   Ya va con un H3 por credencial con el nombre completo (geo M-04) y los alts de logos corregidos (geo m-04).
   La correa «JUAN PABLO ROJO ·» y la marca de agua del número van por CSS, no en el HTML (geo m-01).
   Orden en el DOM: 02 · 01 · 03 (el podio de la maqueta, el primero al centro). */

type Badge = {
  n: string; top: string; result: string; event: string; org: string; name: string; logos: string[];
  back_top: string; detail: string; podium: string;
};

/** logos por credencial (en el orden de `logos` de messages); sin archivo, el nombre en texto (Emprende U) */
const LOGO_SRC: Record<string, string[]> = {
  '02': ['/logos/premios/endeavor-negro.svg', '/logos/premios/aws.svg'],
  '01': ['/logos/premios/rts-group.svg'],
  '03': [],
};

export default async function Reconocimientos({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'inicio.prem' });
  const badges = t.raw('badges') as Badge[];
  return (
    <section id="reconocimientos" className="hn-sec hn-prem" data-hn="prem" aria-labelledby="hn-prem-h">
      <div className="hn-head">
        <div>
          <p className="hn-k"><b>{t('num')}</b> — {t('kicker')}</p>
          <h2 id="hn-prem-h" className="hn-h2">{t('title')}<span className="hn-dot">.</span></h2>
        </div>
        <p className="hn-k">{t('hint')}</p>
      </div>
      <div className="hn-sk-grid">
        {badges.map((b) => (
          <article key={b.n} className="hn-sk-card" data-hn-badge={b.n}>
            <p className="hn-k">{b.top}</p>
            <h3 className="hn-sk-ttl">{b.name}</h3>
            <p className="hn-k">{b.org}</p>
            <div className="hn-sk-logos">
              {b.logos.map((alt, j) => LOGO_SRC[b.n][j]
                ? <img key={alt} src={LOGO_SRC[b.n][j]} alt={alt} height={20} loading="lazy" decoding="async" />
                : <span key={alt} className="hn-sk-lgt">{alt}</span>)}
            </div>
            <p className="hn-k">{b.back_top}</p>
            <p className="hn-dsc">{b.detail}</p>
            <p className="hn-k">{t('signature')}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
