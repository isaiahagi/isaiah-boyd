import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "./icons";

/** The one list pattern on the site: a label on the left, a quiet note on the right. */
export type RowItem = {
  key: string;
  label: ReactNode;
  meta?: ReactNode;
  href?: string;
  preview?: string; // screenshot that floats above the row on hover
};

const external = (href: string) => /^https?:|^mailto:/.test(href);

export function Rows({ items }: { items: RowItem[] }) {
  return (
    <ul className="rows">
      {items.map(({ key, label, meta, href, preview }) => {
        const out = !!href && external(href);
        const inner = (
          <>
            <span className="label">
              {label}
              {out && <Arrow />}
            </span>
            {meta != null && <span className="meta">{meta}</span>}
            {preview && (
              <span className="preview" aria-hidden="true">
                <img src={preview} alt="" loading="lazy" />
              </span>
            )}
          </>
        );
        return (
          <li key={key}>
            {!href ? (
              <div className="row">{inner}</div>
            ) : out ? (
              <a className="row" href={href} target="_blank" rel="noreferrer">
                {inner}
              </a>
            ) : (
              <Link className="row" href={href}>
                {inner}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function SectionHead({ title, more }: { title: string; more?: ReactNode }) {
  return (
    <div className="head">
      <h2>{title}</h2>
      {more}
    </div>
  );
}
