import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '../../../i18n';
import { BASE_NS, pickMessages } from '../../i18n/RouteIntl';
import { SITE_URL } from '../../lib/site';
import { jsonLdString, personJsonLd, type Locale } from '../../lib/person';
import { HOME } from '../../content/v2/home';
import '../globals.css';

// Fuentes locales (public/fonts, las mismas woff2 que la maqueta «Señal»), mismas variables CSS de siempre.
const bebasNeue = localFont({
  src: [{ path: '../../../public/fonts/BebasNeue-400.woff2', weight: '400', style: 'normal' }],
  variable: '--font-bebas-neue',
  display: 'swap',
});

const barlowCondensed = localFont({
  src: [
    { path: '../../../public/fonts/BarlowCondensed-400.woff2', weight: '400', style: 'normal' },
    { path: '../../../public/fonts/BarlowCondensed-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const jetBrainsMono = localFont({
  src: [{ path: '../../../public/fonts/JetBrainsMono-400.woff2', weight: '400', style: 'normal' }],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const SPECULATION_RULES = JSON.stringify({
  prefetch: [
    {
      where: {
        and: [
          { href_matches: '/*' },
          { selector_matches: '.jnav-link, .jnav-sheet-link, .jnav-lang a, .jnav-logo' },
        ],
      },
      eagerness: 'moderate',
    },
  ],
});

type Props = {
  children: React.ReactNode;
  params: { locale: string };
};

// Celular: el contenido llega hasta los bordes (notch, indicador de inicio) y cada capa usa env(safe-area-inset-*).
// themeColor pinta la barra del navegador del mismo negro del sitio. Escritorio no usa ninguno de los dos.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#080808',
};

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const isEn = locale === 'en';
  // Por defecto, la meta aprobada de la home (content/v2/home.ts; cada página pisa la suya con routeMetadata). geo N-03
  // (2026-12-02): antes salía de messages/*.json → meta, con el título viejo «Ingeniería Biomédica · IA aplicada», y
  // como el provider de abajo recibe todos los messages, ese texto viajaba en el payload de cada página.
  const { title, description } = (HOME[locale as Locale] ?? HOME.en).meta;
  const siteUrl = SITE_URL;

  return {
    title: title,
    description: description,
    metadataBase: new URL(siteUrl),
    // Iconos: convenciones de archivo en src/app (favicon.ico, icon.svg, apple-icon.png). Logo A «Asta».
    manifest: '/manifest.json',
    openGraph: {
      title: title,
      description: description,
      url: `${siteUrl}/${locale}`,
      siteName: 'Juan Pablo Rojo',
      type: 'website',
      locale: isEn ? 'en_US' : 'es_AR',
      images: [
        {
          url: '/og/og-image.png',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      images: ['/og/og-image.png'],
      title: title,
      description: description,
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        'en': `${siteUrl}/en`,
        'es': `${siteUrl}/es`,
        // La raíz / redirige (308) siempre a /es: es la versión por defecto (geo C-1).
        'x-default': `${siteUrl}/es`,
      },
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
// Solo /es y /en (perf C-01, 2026-12-04): con las páginas estáticas, un «idioma» inventado (/x.php, que no pasa por el
// middleware) ya no renderiza la home con un locale que no existe (daba 500): va directo al 404 raíz, como antes.
export const dynamicParams = false;

export default async function LocaleLayout({ children, params: { locale } }: Props) {
  // Validate locale
  if (!routing.locales.includes(locale as 'en' | 'es')) {
    notFound();
  }

  // Required by next-intl v4 so getMessages() and useTranslations() read the correct locale
  setRequestLocale(locale);

  // Messages para los componentes cliente: solo lo común a todas las páginas (perf C-02, ver src/i18n/RouteIntl.tsx);
  // las pestañas con más componentes cliente traducidos suman los suyos con <RouteIntl>.
  const messages = pickMessages((await getMessages()) as unknown as Parameters<typeof pickMessages>[0], BASE_NS);

  // Datos estructurados: el Person sale de lib/person.ts (fase C, 2026-11-20), desacoplado de messages/*.json.
  // jobTitle «AI engineer» (Juan lo permite desde el 29/11; nunca founder ni «ingeniero biomédico»); formación = «Ingeniería Biomédica (UNC)».
  const personLd = personJsonLd(locale as Locale);

  return (
    <html
      lang={locale}
      className={`${bebasNeue.variable} ${barlowCondensed.variable} ${jetBrainsMono.variable}`}
    >
      <body className="bg-bg text-white font-ui">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(personLd) }}
        />
        {/* Perf C-05 (2026-12-04): los links del menú son <a> planos (cada pestaña es un documento nuevo, a propósito:
            ver LanguageSelector). El navegador baja por adelantado el HTML de la pestaña cuando el puntero se queda
            sobre el link o al apretarlo (eagerness moderate). Solo prefetch, nunca prerender: un prerender arrancaría la
            escena WebGPU en segundo plano. Navegadores sin soporte lo ignoran. */}
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{ __html: SPECULATION_RULES }}
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
        {/* Vercel Web Analytics (sin cookies, sin banner): sólo en producción de Vercel. Juan, 2026-10-20: «Activa». */}
        {process.env.VERCEL_ENV === 'production' && (
          <>
            <Script id="va-init" strategy="afterInteractive">
              {`window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments);};`}
            </Script>
            <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
          </>
        )}
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
