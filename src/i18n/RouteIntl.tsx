import type { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import en from '../../messages/en.json';
import es from '../../messages/es.json';

/* Messages que viajan al cliente (perf C-02, 2026-12-04). Antes el layout pasaba el JSON entero del idioma al provider y
   quedaba serializado en el HTML de cada página (~33 KB de 110 KB en /es), aunque casi todo lo leen Server Components con
   getTranslations (que no pasan por acá). Ahora:
   - el layout pasa solo BASE_NS: lo que usan los componentes cliente de todas las páginas (Navbar y LanguageSelector:
     nav y hero; el 404 «Señal»: notfound);
   - cada pestaña que tiene más componentes cliente con useTranslations envuelve su contenido con <RouteIntl ns={…}>,
     que repite BASE_NS (un provider anidado reemplaza los messages, no los suma) y agrega los namespaces de la pestaña.
   Al sumar un useTranslations('x') en un componente cliente, agregá 'x' a la pestaña que lo monta (o a BASE_NS si va en
   todas): si falta, next-intl lo avisa con MISSING_MESSAGE en el build y en la consola. */

type Messages = typeof es;
export type Namespace = keyof Messages;

export const BASE_NS = ['nav', 'hero', 'notfound'] as const satisfies readonly Namespace[];

export function pickMessages(messages: Messages, ns: readonly Namespace[]) {
  return Object.fromEntries(ns.map((k) => [k, messages[k]])) as Partial<Messages>;
}

export function messagesOf(locale: string): Messages {
  return (locale === 'en' ? en : es) as unknown as Messages;
}

export default function RouteIntl({ locale, ns, children }: { locale: string; ns: readonly Namespace[]; children: ReactNode }) {
  return (
    <NextIntlClientProvider locale={locale} messages={pickMessages(messagesOf(locale), [...BASE_NS, ...ns])}>
      {children}
    </NextIntlClientProvider>
  );
}
