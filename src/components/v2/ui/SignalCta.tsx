/* Sitio v2 (D-04): el único CTA de las aperturas y los cierres (home, /capacitaciones). Bloque rojo con flecha, a la
   izquierda bajo la bajada. Conserva la clase .hm-cta (la home y su motion la nombran así). Sin estado: va en server. */
import './signal-cta.css';

export default function SignalCta({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="hm-cta" href={href}>
      {children}
      <svg className="hm-arrow" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d="M0 6h18M13 1l5 5-5 5" />
      </svg>
    </a>
  );
}
