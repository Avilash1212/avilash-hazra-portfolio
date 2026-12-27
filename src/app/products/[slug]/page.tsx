import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { CaseLayout } from "@/components/case-layout";
import { GitHubIcon } from "@/components/icons";
import { Tag } from "@/components/tag";
import { Button } from "@/components/ui/button";
import { getEvaluations, getProjects, getTeardowns, imageSize, withNeighbours } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = getProjects().find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: p.summary, path: `/products/${slug}`, image: p.cover, imageAlt: p.coverAlt });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const found = withNeighbours(getProjects(), slug);
  if (!found) notFound();
  const { item: p, next } = found;
  const evaluation = getEvaluations().find((e) => e.slug === p.evaluation);
  const teardown = getTeardowns().find((t) => t.slug === p.teardown);

  const actions = (
    <div>
      {(p.demo || p.github) && (
        <div className="flex flex-wrap gap-3">
          {p.demo && (
            <Button asChild>
              <a href={p.demo} target="_blank" rel="noopener noreferrer">Open live demo <ArrowUpRight aria-hidden /></a>
            </Button>
          )}
          {p.github && (
            <Button asChild variant="outline">
              <a href={p.github} target="_blank" rel="noopener noreferrer"><GitHubIcon /> View code</a>
            </Button>
          )}
        </div>
      )}
      {p.demoNote && <p className="mt-3 text-sm text-muted">{p.demoNote}</p>}
      {!p.github && <p className="mt-1 text-sm text-muted">The code repository is private.</p>}
    </div>
  );

  return (
    <CaseLayout
      parent={{ href: "/products", label: "AI Products" }}
      title={p.title}
      summary={p.summary}
      meta={[p.category, p.status]}
      date={p.date}
      body={p.body}
      actions={actions}
      extraHeading={{ id: "links", text: "Links" }}
      media={<Image src={p.cover} alt={p.coverAlt} {...imageSize(p.cover)} priority sizes="(min-width: 1184px) 1120px, 100vw" className="h-auto w-full" />}
      highlight={{ label: "What I took from it", text: p.takeaway }}
      next={{ href: `/products/${next.slug}`, title: next.title }}
      footer={
        <section aria-labelledby="links" className="mt-14 border-t border-line pt-8">
          <h2 id="links" className="text-2xl">Links</h2>
          <div className="mt-5">{actions}</div>
          {(evaluation || teardown) && (
            <ul className="mt-6 space-y-2">
              {evaluation && <li><Link className="font-medium text-accent hover:text-accent-strong" href={`/evaluations/${evaluation.slug}`}>Read the evaluation: {evaluation.title}</Link></li>}
              {teardown && <li><Link className="font-medium text-accent hover:text-accent-strong" href={`/product-thinking/${teardown.slug}`}>Read the case study and PRD</Link></li>}
            </ul>
          )}
          <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">{p.tags.map((t) => <li key={t}><Tag>{t}</Tag></li>)}</ul>
        </section>
      }
    />
  );
}
