import { getTranslations, setRequestLocale } from 'next-intl/server';
import Navbar from '../../components/layout/Navbar';
import SiteFoot from '../../components/v2/SiteFoot';
import { SOCIAL_LINKS } from '../../lib/content';

/* Home del sitio v2: ESQUELETO TEMPORAL (U1). La home editorial con GSAP la construye el worktree B (U3); acá sólo un
   titular provisorio, los accesos a las pestañas y el contacto (#contact, el ancla de «Contacto» del menú).
   Juan: «En el home vas a poner solamente animaciones GSAP» → la home no monta la escena 3D (ni three ni scene.js).

   Anclas de la home de una sola página (publicada hasta 2026-11): el hash no llega al servidor, así que este script
   (corre al parsear, antes de pintar) manda cada sección mudada a su pestaña con location.replace. #about, #hero,
   #skills y #contact quedan en la home (Stack no tiene pestaña; Contacto es el pie). */
const HASH_SCRIPT = `(function(){var m={'#projects':'/proyectos','#videos':'/videos','#video':'/videos','#experience':'/experiencia'};var h=location.hash;var l=location.pathname.split('/')[1]==='es'?'es':'en';if(h==='#capacitaciones'){location.replace('/es/capacitaciones');return;}var p=m[h];if(p)location.replace('/'+l+p);})();`;

type Props = { params: { locale: string } };

export default async function HomePage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'nav' });
  const th = await getTranslations({ locale, namespace: 'hero' });
  const tc = await getTranslations({ locale, namespace: 'contact' });
  const L = `/${locale}`;
  const links = [
    { href: '/es/capacitaciones', label: t('training'), lang: locale === 'es' ? undefined : 'es' },
    { href: `${L}/proyectos`, label: t('projects') },
    { href: `${L}/videos`, label: t('video') },
    { href: `${L}/experiencia`, label: t('experience') },
    { href: '/es/recursos', label: t('resources'), lang: locale === 'es' ? undefined : 'es' },
  ];
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: HASH_SCRIPT }} />
      <a href="#content" className="skip-link">{t('skip_to_content')}</a>
      <Navbar route="home" />
      <main id="content" className="px-[5.5vw] pt-32 pb-24 lg:pt-40">
        <h1 className="font-display text-white uppercase leading-[.86]" style={{ fontSize: 'clamp(64px, 9vw, 160px)' }}>
          {th('title')} <span className="text-accent">{th('surname')}</span>
        </h1>
        <p className="mt-8 max-w-[34em] font-ui text-off-white text-xl leading-snug">{th('tagline')}</p>
        <nav aria-label={t('menu_aria')} className="mt-16">
          <ol className="border-t border-border">
            {links.map((l, i) => (
              <li key={l.href} className="border-b border-border">
                <a href={l.href} hrefLang={l.lang} className="flex items-baseline gap-6 py-5 text-off-white hover:text-white focus-visible:text-white transition-colors">
                  <span className="font-mono text-xs text-accent tracking-widest">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display uppercase text-4xl">{l.label}</span>
                  <span aria-hidden="true" className="ml-auto font-mono">→</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <section id="contact" aria-labelledby="home-contact-h" className="mt-24">
          <h2 id="home-contact-h" className="font-mono text-xs text-muted tracking-widest uppercase">{tc('label')}</h2>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm">
            <li><a className="text-off-white underline underline-offset-4 hover:text-accent" href={`mailto:${SOCIAL_LINKS.email}`}>{SOCIAL_LINKS.email}</a></li>
            <li><a className="text-off-white underline underline-offset-4 hover:text-accent" href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">{tc('linkedin_label')}</a></li>
            <li><a className="text-off-white underline underline-offset-4 hover:text-accent" href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">{tc('instagram_label')}</a></li>
          </ul>
        </section>
      </main>
      <SiteFoot />
    </>
  );
}
