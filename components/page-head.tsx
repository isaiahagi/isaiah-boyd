export function PageHead({ number, label, title, intro }: { number: string; label: string; title: string; intro: string }) {
  return (
    <header className="page-head">
      <p className="eyebrow">
        <b>{number}</b> {label}
      </p>
      <h1>{title}</h1>
      <p className="intro">{intro}</p>
    </header>
  );
}
