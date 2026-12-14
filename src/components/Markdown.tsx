import { Fragment, ReactNode } from "react";
import { cn } from "@/lib/utils";

const isCommentStart = (line: string) => /^\s*<!--/.test(line);
const isTableRow = (line: string) => /^\s*\|/.test(line);
const isSpecialStart = (line: string) =>
  /^(#{1,4}\s|\s*-\s|\s*\d+\.\s|>|```)/.test(line) || isTableRow(line) || isCommentStart(line);

const renderInline = (text: string, keyPrefix: string): ReactNode[] => {
  const nodes: ReactNode[] = [];
  const pattern = /(!\[[^\]]*\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    const key = `${keyPrefix}-${i++}`;
    if (token.startsWith("!")) {
      const m = token.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (m) {
        nodes.push(
          <img
            key={key}
            src={m[2]}
            alt={m[1]}
            loading="lazy"
            decoding="async"
            className="my-8 w-full rounded-lg border border-border bg-white"
          />
        );
      }
    } else if (token.startsWith("**")) nodes.push(<strong key={key} className="font-semibold text-foreground">{token.slice(2, -2)}</strong>);
    else if (token.startsWith("`")) nodes.push(<code key={key} className="break-words rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">{token.slice(1, -1)}</code>);
    else if (token.startsWith("[")) {
      const m = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) {
        const external = /^https?:/.test(m[2]);
        nodes.push(
          <a key={key} href={m[2]} className="text-primary underline underline-offset-2 hover:text-primary/80" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {m[1]}
          </a>
        );
      }
    } else nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
};

const Markdown = ({ content }: { content: string }) => {
  const lines = content.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) { i++; continue; }

    if (isCommentStart(line)) {
      while (i < lines.length && !lines[i].includes("-->")) i++;
      i++;
      continue;
    }

    if (/^\s*(---|\*\*\*)\s*$/.test(line)) {
      blocks.push(<hr key={key++} className="my-10 border-border" />);
      i++;
      continue;
    }

    if (line.trim().startsWith("```")) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) { code.push(lines[i]); i++; }
      i++;
      blocks.push(
        <pre key={key++} className="my-6 overflow-x-auto rounded-lg bg-muted p-4 text-sm">
          <code>{code.join("\n")}</code>
        </pre>
      );
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const content = renderInline(heading[2], `h-${key}`);
      if (level === 1) blocks.push(<h1 key={key++} className="mb-4 mt-10 text-3xl font-bold text-foreground first:mt-0">{content}</h1>);
      else if (level === 2) blocks.push(<h2 key={key++} className="mb-3 mt-12 text-2xl font-bold text-foreground first:mt-0">{content}</h2>);
      else if (level === 3) blocks.push(<h3 key={key++} className="mb-2 mt-8 text-xl font-semibold text-foreground">{content}</h3>);
      else blocks.push(<h4 key={key++} className="mb-2 mt-6 text-base font-semibold uppercase tracking-wide text-muted-foreground">{content}</h4>);
      i++;
      continue;
    }

    if (isTableRow(line)) {
      const rows: string[][] = [];
      while (i < lines.length && isTableRow(lines[i])) {
        rows.push(
          lines[i].trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim())
        );
        i++;
      }
      const head = rows[0] ?? [];
      const body = rows.slice(1).filter((r) => !r.every((c) => /^:?-{2,}:?$/.test(c) || c === ""));
      const cardTitle = (r: string[]) => r.slice(0, 2).filter(Boolean).join(" · ");
      blocks.push(
        <figure key={key++} className="my-8">
          <div className="hidden overflow-x-auto rounded-lg border border-border md:block">
            <table className="w-full border-collapse text-left text-[13px] lg:text-sm">
              <thead className="bg-secondary/60">
                <tr>
                  {head.map((c, idx) => (
                    <th key={idx} scope="col" className="border-b border-border px-4 py-3 font-semibold text-foreground">
                      {renderInline(c, `th-${key}-${idx}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((r, ridx) => (
                  <tr key={ridx} className="align-top even:bg-secondary/20">
                    {r.map((c, cidx) => (
                      <td key={cidx} className={cn("break-words border-t border-border/60 px-4 py-3 text-muted-foreground", cidx === 0 && "whitespace-nowrap font-semibold text-foreground")}>
                        {renderInline(c, `td-${key}-${ridx}-${cidx}`)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="space-y-4 md:hidden">
            {body.map((r, ridx) => (
              <li key={ridx} className="rounded-lg border border-border p-4">
                <p className="mb-3 font-semibold text-foreground">{renderInline(cardTitle(r), `card-t-${key}-${ridx}`)}</p>
                <dl className="space-y-2">
                  {r.slice(2).map((c, cidx) => (
                    <div key={cidx}>
                      <dt className="text-xs font-medium text-muted-foreground">{head[cidx + 2]}</dt>
                      <dd className="text-sm text-muted-foreground">{renderInline(c, `card-${key}-${ridx}-${cidx}`)}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </figure>
      );
      continue;
    }

    if (/^\s*-\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*-\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*-\s+/, "")); i++; }
      blocks.push(
        <ul key={key++} className="my-4 list-disc space-y-2 pl-6 text-muted-foreground">
          {items.map((item, idx) => <li key={idx}>{renderInline(item, `ul-${key}-${idx}`)}</li>)}
        </ul>
      );
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*\d+\.\s+/, "")); i++; }
      blocks.push(
        <ol key={key++} className="my-4 list-decimal space-y-2 pl-6 text-muted-foreground">
          {items.map((item, idx) => <li key={idx}>{renderInline(item, `ol-${key}-${idx}`)}</li>)}
        </ol>
      );
      continue;
    }

    if (line.trim().startsWith(">")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) { quote.push(lines[i].replace(/^\s*>\s?/, "")); i++; }
      blocks.push(
        <blockquote key={key++} className="my-6 border-l-4 border-primary/40 pl-4 italic text-muted-foreground">
          {renderInline(quote.join(" "), `q-${key}`)}
        </blockquote>
      );
      continue;
    }

    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !isSpecialStart(lines[i])) { para.push(lines[i]); i++; }
    blocks.push(
      <p key={key++} className="my-4 leading-7 text-muted-foreground">
        {para.map((p, idx) => <Fragment key={idx}>{idx > 0 && " "}{renderInline(p, `p-${key}-${idx}`)}</Fragment>)}
      </p>
    );
  }

  return <div className="max-w-none">{blocks}</div>;
};

export default Markdown;
