import { getTranslations } from 'next-intl/server';
import Fog from './Fog';

/* 04 · Capacitaciones (maqueta noche-5, #capa). Server Component. Estado estático = el FINAL de la coreografía: las
   cinco placas de acrílico encastradas en fila, el riel rojo dibujado (scaleX 1) y el rótulo visible.
   Juan: «No pongas el foco en pymes, decí empresas.» · Salientes directo a www. donde el sitio redirige (geo m-05).
   Logos: los mismos archivos de la maqueta (icaro-unc.webp es el de la maqueta; /capacitaciones usa el mismo).

   GANCHOS para motion-designer:
     [data-hn-fog="capa"]   niebla (getFog('capa')); la maqueta sube k a 1,9 durante el pin
     [data-hn-pin]          el bloque de 100vh que se pinea (escritorio ≥ 821px): pin + scrub true, end '+=140%'
     [data-hn-plate="0..4"] cada placa (el <a>): llega en 3D desde fuera (gsap.from x/y/z/rotationX/rotationY/opacity,
                            stagger from 'edges'; la fila ya tiene perspective 1300px)
     [data-hn-plate-in]     la cara de la placa: tilt con el mouse (rotationX/Y ±9°, transformPerspective 700)
     [data-hn-dock]         el riel rojo debajo (scaleX 0 → 1, origen al centro)
     [data-hn-dock-label]   «Empresas que confían…» (entra después del riel)
   Celular (≤ 820px): sin pin, la fila se parte en dos columnas y las placas suben con un fade simple. */

const PLATES = [
  { url: 'https://leexmedical.com', logo: '/logos/clientes/leex.svg', w: 2302, h: 859 },
  { url: 'https://kibbo.io', logo: '/logos/clientes/kibbo.svg', w: 2848, h: 844 },
  { url: 'https://www.fruitlosophy.com', logo: '/logos/clientes/fruitlosophy-logo-blanco.png', w: 1200, h: 180 },
  { url: 'https://www.rufusocial.com', logo: '/logos/clientes/rufus.svg', w: 119, h: 22 },
  { url: 'https://icaro.org.ar/producto/ia-aplicada-automatizacion/', logo: '/logos/clientes/icaro-unc.webp', w: 1002, h: 96 },
];

export default async function Capacitaciones({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'inicio.capa' });
  const plates = t.raw('plates') as { name: string; aria: string }[];
  const mail = `mailto:juanpablorojo1@gmail.com?subject=${encodeURIComponent(t('cta_subject'))}`;
  return (
    <section id="capa" className="hn-sec hn-capa" data-hn="capa" aria-labelledby="hn-capa-h">
      <Fog id="capa" heightFrom="[data-hn-pin]" />
      <div className="hn-pinw" data-hn-pin>
        <p className="hn-k"><b>{t('num')}</b> — {t('kicker')}</p>
        <h2 id="hn-capa-h" className="hn-h2 hn-capa-h">{t('title_a')}{' '}<br />{t('title_b')}<span className="hn-dot">.</span></h2>
        <p className="hn-capa-sub">{t('sub')}</p>
        <div className="hn-plrow">
          {plates.map((p, i) => (
            <a key={p.name} className="hn-pl" href={PLATES[i].url} target="_blank" rel="noopener" aria-label={p.aria} data-hn-plate={i}>
              <span className="hn-pli" data-hn-plate-in>
                <img className="hn-pl-lg" src={PLATES[i].logo} alt={p.name} width={PLATES[i].w} height={PLATES[i].h} loading="lazy" decoding="async" />
                <i className="hn-go" aria-hidden="true">↗</i>
              </span>
            </a>
          ))}
        </div>
        <div className="hn-dock" data-hn-dock />
        <p className="hn-k hn-dk" data-hn-dock-label>{t('caption')}</p>
        <div className="hn-ctas hn-capa-ctas">
          <a className="hn-btn" href={mail}><span>{t('cta')}</span><span aria-hidden="true">→</span></a>
          <a className="hn-link" href={`/${locale}/capacitaciones`}>{t('link')}</a>
        </div>
      </div>
    </section>
  );
}
