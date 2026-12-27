import Image from "next/image";
import Link from "next/link";
import Slugger from "github-slugger";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { imageSize } from "@/lib/content";

type HastNode = { type: string; value?: string; tagName?: string; children?: HastNode[] };
const textOf = (n?: HastNode): string => (!n ? "" : n.type === "text" ? (n.value ?? "") : (n.children ?? []).map(textOf).join(""));

export function Markdown({ children }: { children: string }) {
  const slugger = new Slugger();
  const components: Components = {
    h2: ({ node, children }) => <h2 id={slugger.slug(textOf(node as HastNode))}>{children}</h2>,
    h3: ({ node, children }) => <h3 id={slugger.slug(textOf(node as HastNode))}>{children}</h3>,
    p: ({ node, children }) => {
      const kids = (node as HastNode | undefined)?.children ?? [];
      return kids.length === 1 && kids[0].tagName === "img" ? <>{children}</> : <p>{children}</p>;
    },
    img: ({ src, alt, title }) => {
      if (typeof src !== "string") return null;
      return (
        <figure>
          <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${title ?? alt}`} className="block overflow-hidden rounded-xl border border-line">
            <Image src={src} alt={alt ?? ""} {...imageSize(src)} sizes="(min-width: 1024px) 760px, 100vw" className="h-auto w-full" />
          </a>
          {title && <figcaption className="mt-2.5 text-sm text-muted">{title}</figcaption>}
        </figure>
      );
    },
    a: ({ href = "", children }) =>
      href.startsWith("/") || href.startsWith("#") ? <Link href={href}>{children}</Link> : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
    table: ({ children }) => (
      <div role="region" aria-label="Table" tabIndex={0} className="overflow-x-auto"><table className="min-w-[34rem]">{children}</table></div>
    ),
  };
  return (
    <div className="prose-content">
      <ReactMarkdown remarkPlugins={[[remarkGfm, { singleTilde: false }]]} components={components}>{children}</ReactMarkdown>
    </div>
  );
}
