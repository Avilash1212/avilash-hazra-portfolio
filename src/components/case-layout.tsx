import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { getHeadings, readingMinutes } from "@/lib/content";
import { formatDate } from "@/lib/utils";

type Props = {
  parent: { href: string; label: string };
  title: string;
  summary: string;
  meta: string[];
  date?: string;
  body: string;
  actions?: React.ReactNode;
  media?: React.ReactNode;
  highlight?: { label: string; text: string };
  facts?: { label: string; text: string }[];
  extraHeading?: { id: string; text: string };
  footer?: React.ReactNode;
  next: { href: string; title: string };
};

export function CaseLayout({ parent, title, summary, meta, date, body, actions, media, highlight, facts, extraHeading, footer, next }: Props) {
  const headings = [...getHeadings(body), ...(extraHeading ? [extraHeading] : [])];
  const toc = (
    <ol className="space-y-0.5 text-[0.9375rem]">
      {headings.map((h) => (
        <li key={h.id}><a href={`#${h.id}`} className="block py-1.5 leading-snug text-muted transition-colors hover:text-ink">{h.text}</a></li>
      ))}
    </ol>
  );
  return (
    <article>
      <header className="container-page pt-8 sm:pt-12">
        <Link href={parent.href} className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] text-muted hover:text-ink"><ArrowLeft className="size-4" aria-hidden /> {parent.label}</Link>
        <h1 className="mt-4 max-w-4xl text-4xl leading-[1.08] tracking-[-0.03em] sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed sm:text-xl">{summary}</p>
        <p className="mt-5 text-sm text-muted">
          {[...meta, ...(date ? [formatDate(date)] : []), `${readingMinutes(body)} min read`].join(" · ")}
        </p>
        {actions && <div className="mt-7">{actions}</div>}
        {media && <div className="mt-10 overflow-hidden rounded-xl border border-line sm:mt-12 sm:rounded-2xl">{media}</div>}
        {facts && (
          <dl className="mt-10 grid border-y border-line md:grid-cols-3 md:divide-x md:divide-line">
            {facts.map((f) => (
              <div key={f.label} className="border-b border-line py-5 last:border-b-0 md:border-b-0 md:px-6 md:first:pl-0 md:last:pr-0"><dt className="font-medium text-ink">{f.label}</dt><dd className="mt-1.5">{f.text}</dd></div>
            ))}
          </dl>
        )}
        {highlight && (
          <div className="mt-10 max-w-3xl"><p className="text-sm font-medium text-accent">{highlight.label}</p><p className="mt-1.5 text-xl leading-snug tracking-tight text-ink sm:text-2xl">{highlight.text}</p></div>
        )}
      </header>
      <div className="container-page grid gap-x-16 pb-20 pt-10 sm:pt-14 lg:grid-cols-[14rem_minmax(0,46rem)]">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto"><p className="mb-2 text-sm font-medium text-ink">On this page</p>{toc}</div>
        </nav>
        <div className="min-w-0">
          <details className="mb-8 rounded-xl border border-line px-4 lg:hidden"><summary className="flex min-h-12 cursor-pointer items-center font-medium text-ink">On this page</summary><nav aria-label="On this page, mobile" className="pb-4">{toc}</nav></details>
          <Markdown>{body}</Markdown>
          {footer}
        </div>
      </div>
      <Link href={next.href} className="group block border-t border-line bg-surface">
        <div className="container-page flex items-center justify-between gap-6 py-10 sm:py-14">
          <div><p className="text-sm text-muted">Next</p><p className="mt-1 text-xl font-semibold tracking-tight text-ink group-hover:text-accent sm:text-2xl">{next.title}</p></div>
          <ArrowRight className="size-6 shrink-0 text-ink transition-transform group-hover:translate-x-1 group-hover:text-accent" aria-hidden />
        </div>
      </Link>
    </article>
  );
}
