import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

export function sized(src: string, w = 1000) {
  return src.includes("squarespace-cdn.com") && !src.includes("?") ? `${src}?format=${w}w` : src;
}

const IMAGE_BLOCK = /^\[?!\[([^\]]*)\]\(([^)\s]+)\)(?:\]\(([^)\s]+)\))?$/;

type Block = { kind: "md"; text: string } | { kind: "gallery"; items: { alt: string; src: string; href?: string }[] };

function toBlocks(md: string): Block[] {
  const out: Block[] = [];
  for (const raw of md.split(/\n{2,}/)) {
    const chunk = raw.trim();
    const m = chunk.match(IMAGE_BLOCK);
    const last = out[out.length - 1];
    if (m) {
      const item = { alt: m[1] ?? "", src: m[2] ?? "", ...(m[3] ? { href: m[3] } : {}) };
      if (last?.kind === "gallery") last.items.push(item);
      else out.push({ kind: "gallery", items: [item] });
    } else if (last?.kind === "md") last.text += "\n\n" + chunk;
    else out.push({ kind: "md", text: chunk });
  }
  return out;
}

const components: Components = {
  a: ({ href = "", children }) => {
    if (href.startsWith("/") && !href.startsWith("//")) {
      return <a href={href}>{children}</a>;
    }
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  },
  img: ({ src, alt }) => (
    <img src={typeof src === "string" ? sized(src) : undefined} alt={alt ?? ""} loading="lazy" />
  ),
};

export function Markdown({ source }: { source: string }) {
  return (
    <div className="prose-club">
      {toBlocks(source).map((b, i) => {
        if (b.kind === "md")
          return (
            <ReactMarkdown key={i} remarkPlugins={[remarkGfm]} components={components}>
              {b.text}
            </ReactMarkdown>
          );
        if (b.items.length === 1) {
          const it = b.items[0]!;
          const img = <img src={sized(it.src)} alt={it.alt} loading="lazy" className="single-img" />;
          return (
            <figure key={i} className="my-8">
              {it.href ? (
                <a href={it.href} target="_blank" rel="noreferrer">
                  {img}
                </a>
              ) : (
                img
              )}
            </figure>
          );
        }
        return (
          <div key={i} className="my-8 grid grid-cols-2 gap-3 md:grid-cols-3">
            {b.items.map((it, j) => {
              const img = (
                <img
                  src={sized(it.src, 750)}
                  alt={it.alt}
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full rounded-md object-cover transition-transform duration-500 group-hover:scale-105"
                />
              );
              return (
                <a
                  key={j}
                  href={it.href ?? it.src}
                  target="_blank"
                  rel="noreferrer"
                  className="group block overflow-hidden rounded-md bg-muted ring-1 ring-border"
                >
                  {img}
                </a>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

