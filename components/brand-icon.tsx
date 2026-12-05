/** A single-colour logo from /public/logos, tinted with the current text colour. */
export function BrandIcon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <i
      className={`brand-icon ${className}`}
      style={{ "--logo": `url(/logos/${name}.svg)` } as React.CSSProperties}
      aria-hidden="true"
    />
  );
}
