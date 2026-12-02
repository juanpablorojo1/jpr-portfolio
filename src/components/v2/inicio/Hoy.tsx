import { Fragment } from 'react';
import { getTranslations } from 'next-intl/server';
import Fog from './Fog';

/* 02 · «Qué hago hoy» (maqueta noche-5). Server Component; la niebla es el único cliente (<Fog id="hoy" />).
   id="hoy" (geo P1-2, 2026-12-02): antes era id="skills", pero el #skills de la home vieja era el Stack, que ahora vive
   en /experiencia#skills; el HASH_SCRIPT de la page lo manda allá.
   Ganchos para motion:
     [data-hn-line-draw]  la recta roja bajo el encabezado (CSS: scaleX(1), origen a la izquierda; el motion la trae de 0)
     [data-hn-h2]         el H2 (en la maqueta entra con yPercent:60 + opacity)
     [data-hn-col]        cada columna; su recta roja de arriba es ::before con scaleX(var(--p)), --p = 1 en el CSS
                          (el motion la anima de 0 a 1 con scrub; con hover vuelve a 1)
     [data-hn-ttl]        el título de la columna, ya partido en palabras en el servidor (.hn-w > span, --i = orden):
                          el «rodillo» de hover es CSS puro (cada palabra sube 1,06em y aparece su copia roja,
                          text-shadow). Si el motion lo hace por letras con SplitText, que ponga data-hn-roll="js" en la
                          columna: el CSS se apaga (y SplitText por palabras/letras con revert() al terminar, geo I-09)
     [data-hn-more] / [data-hn-ar]  el link y su flecha (en hover la flecha sale por la derecha y entra por la izquierda)
   Hover de la niebla hacia la columna: getFog('hoy') (./fog-engine.ts). */

type Col = { num: string; title: string; text: string; items: string[]; more: string };

/** destino de cada «Ver…» (geo m-03): proyectos, la ficha de Licitaciones (pj-05 en /proyectos, la numeración del vivo),
    capacitaciones y (04 · Fundador de Eleven, 2026-12-01) proyectos */
const MORE_PATH = ['/proyectos', '/proyectos#pj-05', '/capacitaciones', '/proyectos'];

function Rodillo({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="hn-w"><span style={{ ['--i' as string]: i }}>{w}</span></span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  );
}

export default async function Hoy({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'inicio.hoy' });
  const cols = t.raw('cols') as Col[];
  return (
    <section id="hoy" className="hn-sec hn-hoy" data-hn="hoy" aria-labelledby="hn-hoy-h">
      <Fog id="hoy" />
      <div className="hn-head">
        <div>
          <p className="hn-k"><b>{t('num')}</b> — {t('kicker')}</p>
          <h2 id="hn-hoy-h" className="hn-h2" data-hn-h2>{t('title')}<span className="hn-dot">.</span></h2>
        </div>
        <p className="hn-k">{t('place')}</p>
        <span className="hn-line-draw" aria-hidden="true" data-hn-line-draw />
      </div>
      <div className="hn-cols">
        {cols.map((c, i) => (
          <article key={c.num} className="hn-col" data-hn-col>
            <span className="hn-num">{c.num}</span>
            <h3 className="hn-ttl" data-hn-ttl><Rodillo text={c.title} /></h3>
            <p className="hn-dsc">{c.text}</p>
            <ul className="hn-lst">
              {c.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
            <a className="hn-more" href={`/${locale}${MORE_PATH[i]}`} data-hn-more>
              {c.more} <span className="hn-ar" aria-hidden="true" data-hn-ar>→</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
