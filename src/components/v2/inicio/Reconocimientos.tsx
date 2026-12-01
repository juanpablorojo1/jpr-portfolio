import { getTranslations } from 'next-intl/server';
import Fog from './Fog';

/* 03 · Reconocimientos (maqueta noche-5, #prem). Server Component: las tres credenciales de acrílico colgadas de la
   correa, en podio (02 · 01 · 03, la primera al centro y más alta), con frente y dorso en el HTML del servidor.
   - geo M-04: UN solo H3 por credencial con el nombre completo («Finalista · AI Founders Lab 2026»): el resultado y el
     evento del frente van dentro del H3 (el « · » del medio es sólo para lectores y bots, .hn-vh). El dorso, todo en <p>.
   - geo m-01: la cinta roja, las correas «JUAN PABLO ROJO ·» y la marca de agua del número van por CSS (content:).
   - geo m-04: alts de logos «Endeavor», «Amazon Web Services (AWS)», «RTS Group».
   - El zoom (role="dialog", aria-labelledby) está en el HTML con `hidden` y vacío: lo llena y lo abre el motion.

   GANCHOS para motion-designer (sin JS en esta unidad):
     [data-hn-fog="prem"]       niebla (getFog('prem')); la maqueta sube k a 1,6 cuando caen las credenciales
     [data-hn-rail]             la fila con la cinta roja
     [data-hn-hang="02|01|03"]  lo que cuelga (correa + credencial); transform-origin 50% 0. Caída y balanceo
                                (maqueta: y -120vh → 0 y rotation elástica; balanceo espejado con la velocidad del scroll)
     [data-hn-badge="02|01|03"] la credencial (perspective 1000px); --mx/--my mueven el borde iridiscente y el brillo
     [data-hn-badge-inner]      la caja 3D (preserve-3d) que gira para mostrar el dorso
     [data-hn-front] / [data-hn-back]  las dos caras (el dorso ya está rotado 180°)
     [data-hn-open]             botón «Tocá para dar vuelta ↻» (su ::after cubre toda la credencial): abre el zoom
     [data-hn-zoom]             diálogo (hidden). Adentro: [data-hn-zoom-slot] (lugar de la credencial, 300×420),
                                [data-hn-zoom-title] (= texto del H3 de la credencial), [data-hn-zoom-text] (= .hn-pj del
                                dorso), [data-hn-zoom-close] («Cerrar»). Escape y clic en el fondo también cierran; el foco
                                vuelve al botón que lo abrió. Con prefers-reduced-motion el zoom abre igual, sin Flip.
     [data-hn-podium]           la fila del podio debajo de las credenciales
   Ojo: React es dueño del DOM; si el Flip mueve la credencial al slot, devolverla a su [data-hn-hang] al cerrar. */

type Badge = {
  n: string; top: string; result: string; event: string; org: string; name: string; logos: string[];
  back_top: string; detail: string; podium: string;
};

/** logos por credencial (en el orden de `logos` de messages; alt = ese nombre); sin archivo, el nombre en texto (Emprende U) */
const LOGO_SRC: Record<string, { src: string; w: number; h: number }[]> = {
  '02': [
    { src: '/logos/premios/endeavor-negro.svg', w: 1200, h: 157 },
    { src: '/logos/premios/aws.svg', w: 304, h: 182 },
  ],
  '01': [{ src: '/logos/premios/rts-group.svg', w: 102, h: 50 }],
  '03': [],
};

export default async function Reconocimientos({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'inicio.prem' });
  const badges = t.raw('badges') as Badge[];
  return (
    <section id="reconocimientos" className="hn-sec hn-prem" data-hn="prem" aria-labelledby="hn-prem-h">
      <Fog id="prem" />
      <div className="hn-prem-hd">
        <p className="hn-k"><b>{t('num')}</b> — {t('kicker')}</p>
        <h2 id="hn-prem-h" className="hn-h2">{t('title')}<span className="hn-dot">.</span></h2>
        <p className="hn-k">{t('hint')}</p>
      </div>

      <div className="hn-rail" data-hn-rail>
        {badges.map((b) => (
          <div key={b.n} className={`hn-bw${b.n === '01' ? ' is-c' : ''}`} data-hn-hang={b.n}>
            <article className="hn-badge" data-hn-badge={b.n} aria-labelledby={`hn-badge-${b.n}`}>
              <div className="hn-badge-in" data-hn-badge-inner>
                <div className="hn-face hn-front" data-n={b.n} data-hn-front>
                  <i className="hn-hole" aria-hidden="true" />
                  <i className="hn-edge" aria-hidden="true" />
                  <i className="hn-shine" aria-hidden="true" />
                  <p className="hn-top">{b.top}</p>
                  <h3 id={`hn-badge-${b.n}`} className="hn-badge-h">
                    <span className="hn-res">{b.result}</span>
                    <span className="hn-vh"> · </span>
                    <span className="hn-ev">{b.event}</span>
                  </h3>
                  <p className="hn-org">{b.org}</p>
                  <div className="hn-logos">
                    {b.logos.map((alt, j) => {
                      const l = LOGO_SRC[b.n][j];
                      return l
                        ? <img key={alt} className="hn-lg" src={l.src} alt={alt} width={l.w} height={l.h} loading="lazy" decoding="async" />
                        : <span key={alt} className="hn-lgt">{alt}</span>;
                    })}
                  </div>
                  <div className="hn-bars" aria-hidden="true" />
                  <button type="button" className="hn-flip" data-hn-open={b.n} aria-haspopup="dialog" aria-controls="hn-zoom">
                    {t('flip')}
                  </button>
                </div>
                <div className="hn-face hn-back" data-hn-back>
                  <i className="hn-hole" aria-hidden="true" />
                  <p className="hn-top">{b.back_top}</p>
                  <p className="hn-res">{b.event}</p>
                  <p className="hn-pj">{b.detail}</p>
                  <p className="hn-org">{t('signature')}</p>
                  <p className="hn-flip">{t('back')}</p>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>

      <div className="hn-podio" data-hn-podium>
        {badges.map((b) => (
          <span key={b.n}><b>{b.n}</b> · {b.podium}</span>
        ))}
      </div>

      <div id="hn-zoom" className="hn-zoom" role="dialog" aria-modal="true" aria-labelledby="hn-zoom-t" hidden data-hn-zoom>
        <div className="hn-zoom-slot" data-hn-zoom-slot />
        <div className="hn-zoom-det">
          <p id="hn-zoom-t" className="hn-zoom-t" data-hn-zoom-title />
          <p className="hn-zoom-p" data-hn-zoom-text />
          <button type="button" className="hn-zoom-x" data-hn-zoom-close>{t('close')}</button>
        </div>
      </div>
    </section>
  );
}
