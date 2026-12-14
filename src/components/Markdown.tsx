import { Fragment, ReactNode } from "react";

const renderInline = (text: string, keyPrefix: string): ReactNode[] => {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    const key = `${keyPrefix}-${i++}`;
    if (token.startsWith("**")) nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    else if (token.startsWith("`")) nodes.push(<code key={key} className="rounded bg-muted px-1.5 py-0.5 text-sm ">{token.slice(1, -1)}</code>);
    else if (token.startsWith("[")) {
      const m = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) {
        const external = /^https?:/.test(m[2]);
        nodes.push(
          <a key={key} href={m[2]} className="text-primary underline underline-offset-2 hover:text-primary/80 " {...(external ? { target: "_blank", rel: "noopener noreferrer " } : {})}>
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

    if (line.trim().startsWith("```")) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) { code.push(lines[i]); i++; }
      i++;
      blocks.push(
        <pre key={key++} className="overflow-x-auto rounded-lg bg-muted p-4 text-sm ">
          <code>{code.join("\n")}</code>
        </pre>
      );
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const content = renderInline(heading[2], `h-${key}`);
      if (level === 1) blocks.push(<h1 key={key++} className="mb-4 mt-8 text-3xl font-bold text-foreground first:mt-0 ">{content}</h1>);
      else if (level === 2) blocks.push(<h2 key={key++} className="mb-3 mt-8 text-2xl font-bold text-foreground first:mt-0 ">{content}</h2>);
      else if (level === 3) blocks.push(<h3 key={key++} className="mb-2 mt-6 text-xl font-semibold text-foreground ">{content}</h3>);
      else blocks.push(<h4 key={key++} className="mb-2 mt-4 text-lg font-semibold text-foreground ">{content}</h4>);
      i++;
      continue;
    }

    if (/^\s*-\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*-\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*-\s+/, "")); i++; }
      blocks.push(
        <ul key={key++} className="my-4 list-disc space-y-2 pl-6 text-muted-foreground ">
          {items.map((item, idx) => <li key={idx}>{renderInline(item, `ul-${key}-${idx}`)}</li>)}
        </ul>
      );
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*\d+\.\s+/, "")); i++; }
      blocks.push(
        <ol key={key++} className="my-4 list-decimal space-y-2 pl-6 text-muted-foreground ">
          {items.map((item, idx) => <li key={idx}>{renderInline(item, `ol-${key}-${idx}`)}</li>)}
        </ol>
      );
      continue;
    }

    if (line.trim().startsWith(">")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) { quote.push(lines[i].replace(/^\s*>\s?/, "")); i++; }
      blocks.push(
        <blockquote key={key++} className="my-4 border-l-4 border-primary/40 pl-4 italic text-muted-foreground ">
          {renderInline(quote.join(""), `q-${key}`)}
        </blockquote>
      );
      continue;
    }

    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|\s*-\s|\s*\d+\.\s|>|```)/.test(lines[i])) { para.push(lines[i]); i++; }
    blocks.push(
      <p key={key++} className="my-3 leading-relaxed text-muted-foreground ">
        {para.map((p, idx) => <Fragment key={idx}>{idx > 0 && ""}{renderInline(p, `p-${key}-${idx}`)}</Fragment>)}
      </p>
    );
  }

  return <div className="max-w-none ">{blocks}</div>;
};

export default Markdown;
