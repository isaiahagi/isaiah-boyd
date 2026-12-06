import { Fragment, type ReactNode } from "react";

// A small renderer for the markdown the papers use: headings, paragraphs, tables,
// lists, indented equations, **bold**, links and arXiv ids. No library needed.

const inline = /\*\*(.+?)\*\*|(https?:\/\/[^\s)]+?)(?=[.,;]?(?:\s|$))|arXiv:(\d{4}\.\d{4,5})/g;

function text(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of line.matchAll(inline)) {
    if (m.index > last) out.push(line.slice(last, m.index));
    if (m[1]) out.push(<strong key={m.index}>{m[1]}</strong>);
    else if (m[2]) out.push(<a key={m.index} href={m[2]}>{m[2]}</a>);
    else out.push(<a key={m.index} href={`https://arxiv.org/abs/${m[3]}`}>{m[0]}</a>);
    last = m.index + m[0].length;
  }
  out.push(line.slice(last));
  return out;
}

const cells = (row: string) => row.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

export function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r/g, "").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const key = blocks.length;

    if (!line.trim()) {
      i++;
    } else if (/^#{1,3} /.test(line)) {
      const level = line.match(/^#+/)![0].length;
      const Tag = (`h${level}` as "h1" | "h2" | "h3");
      blocks.push(<Tag key={key}>{text(line.replace(/^#+ /, ""))}</Tag>);
      i++;
    } else if (line.startsWith("    ")) {
      const eq: string[] = [];
      while (i < lines.length && lines[i].startsWith("    ")) eq.push(lines[i++].trim());
      blocks.push(<p key={key} className="eq">{eq.join("\n")}</p>);
    } else if (line.startsWith("|")) {
      const rows: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++]);
      const [head, , ...body] = rows;
      blocks.push(
        <div key={key} className="table">
          <table>
            <thead>
              <tr>{cells(head).map((c, n) => <th key={n}>{text(c)}</th>)}</tr>
            </thead>
            <tbody>
              {body.map((row, r) => (
                <tr key={r}>{cells(row).map((c, n) => <td key={n}>{text(c)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
    } else if (/^(- |\d+\. )/.test(line)) {
      const ordered = /^\d/.test(line);
      const items: string[] = [];
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i])) items.push(lines[i++].replace(/^(- |\d+\. )/, ""));
      const List = ordered ? "ol" : "ul";
      blocks.push(<List key={key}>{items.map((t, n) => <li key={n}>{text(t)}</li>)}</List>);
    } else {
      const para: string[] = [];
      while (i < lines.length && lines[i].trim() && !/^(#|\||- |\d+\. |    )/.test(lines[i])) para.push(lines[i++]);
      blocks.push(
        <p key={key}>
          {para.map((t, n) => (
            <Fragment key={n}>
              {n > 0 && <br />}
              {text(t)}
            </Fragment>
          ))}
        </p>,
      );
    }
  }

  return <>{blocks}</>;
}
