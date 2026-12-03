import { redirect } from 'next/navigation';

export default function RootPage() {
  // No se llega: next.config.mjs manda / a /es (308) antes. Queda como respaldo coherente.
  redirect('/es');
}
