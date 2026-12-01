import Image from 'next/image';
import { getTranslations } from 'next-intl/server';

/* 01 · Hero «Cámara 3D» (maqueta noche-5, home/index.html). Server Component: todo el texto en el HTML del servidor.
   Dos capas:
   - [data-hn-stage] el escenario 3D (preserve-3d, dentro de la perspectiva del hero): la foto, el «AI» fantasma y el
     halo rojo. Lo que va acá adentro puede ir en translateZ.
   - [data-hn-copy] el texto, FUERA del escenario: nunca dentro de un contenedor con transform 3D (sale borroso; Juan:
     «Che lo veo muy poca calidad o resolucion»). El motion lo mueve sólo en 2D (x/y/yPercent, en px enteros).
   H1 (geo M-01): el rótulo «Juan Pablo Rojo · Córdoba, Argentina» va dentro del H1, la regla roja es un <span> y las
   dos líneas en inglés llevan lang="en". Un solo H1 en la página; se ve igual que la maqueta.
   Foto: public/images/hero-rtsg-2400.jpg (de jpr-web/public/hackathon-stage-2.jpg, 3360×5040, recortada como
   rtsg-hd.webp de la maqueta y con su mismo brillo horneado, 2400×3420). next/image la sirve en AVIF/WebP al ancho que
   pide `sizes`; el 67vw (q88) cubre la caja (~50vw) por el scale(1.15) y el avance en Z del scroll (z 260 con perspectiva
   1100 = ×1,31), así a 1920 baja la de 1920 y al final del zoom no queda subresuelta (design-critic D-03, 2026-12-01). */

export default async function Hero({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'inicio.hero' });
  const mail = `mailto:juanpablorojo1@gmail.com?subject=${encodeURIComponent(t('cta_subject'))}`;
  return (
    <section id="hero" className="hn-hero" data-hn="hero" aria-labelledby="hn-h1">
      <div className="hn-stage" data-hn-stage>
        <div className="hn-photo" data-hn-photo>
          <div className="hn-photo-media" data-hn-photo-media>
            <Image
              src="/images/hero-rtsg-2400.jpg"
              alt={t('photo_alt')}
              fill
              priority
              quality={88}
              sizes="(max-width: 820px) 100vw, 67vw"
            />
          </div>
          <div className="hn-fade" aria-hidden="true" />
        </div>
        {/* «AI» fantasma: el texto lo pone el CSS (::before), no queda en el HTML (geo m-01) */}
        <div className="hn-ghost" aria-hidden="true" data-hn-ghost />
        <div className="hn-halo" aria-hidden="true" data-hn-halo />
      </div>

      <div className="hn-copy" data-hn-copy>
        <h1 id="hn-h1" className="hn-h1">
          <span className="hn-eyebrow" data-hn-eyebrow>{t('eyebrow')}</span>
          {' '}<span className="hn-rule" aria-hidden="true" data-hn-rule />
          <span className="hn-title" lang="en">
            <span className="hn-line" data-hn-h1-line><span className="hn-dim">{t('h1_a')}</span></span>{' '}
            <span className="hn-line" data-hn-h1-line><span>{t('h1_b')}<span className="hn-dot">.</span></span></span>
          </span>
        </h1>
        <p className="hn-lede" data-hn-lede>{t.rich('lede', { b: (c) => <b>{c}</b> })}</p>
        <div className="hn-ctas" data-hn-ctas>
          <a className="hn-btn" href={mail} data-hn-cta>
            <span>{t('cta')}</span>
            <span aria-hidden="true">→</span>
          </a>
          <a className="hn-link" href={`/${locale}/proyectos`}>{t('link')}</a>
        </div>
      </div>
      <p className="hn-meta" data-hn-meta>{t('meta')}</p>
    </section>
  );
}
