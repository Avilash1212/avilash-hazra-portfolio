import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { BarChart } from "@/components/bar-chart";
import { CaseLayout } from "@/components/case-layout";
import { Button } from "@/components/ui/button";
import { getEvaluations, getProjects, withNeighbours } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getEvaluations().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const e = getEvaluations().find((x) => x.slug === slug);
  if (!e) return {};
  return pageMetadata({ title: e.title, description: e.summary, path: `/evaluations/${slug}` });
}

export default async function EvaluationPage({ params }: Props) {
  const { slug } = await params;
  const found = withNeighbours(getEvaluations(), slug);
  if (!found) notFound();
  const { item: e, next } = found;
  const project = getProjects().find((p) => p.slug === e.project);
  return (
    <CaseLayout
      parent={{ href: "/evaluations", label: "AI Evaluations" }}
      title={e.title}
      summary={e.summary}
      meta={[e.status, e.type]}
      date={e.date}
      body={e.body}
      actions={
        <div className="flex flex-wrap gap-3">
          {e.links.map((l) => (
            <Button key={l.href} asChild variant="outline">
              <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label} <ArrowUpRight aria-hidden /></a>
            </Button>
          ))}
          {project && <Button asChild variant="outline"><Link href={`/products/${project.slug}`}>Product case study</Link></Button>}
        </div>
      }
      media={
        <div className={e.chart ? "grid lg:grid-cols-[4fr_7fr]" : ""}>
          <dl className={e.chart ? "divide-y divide-line border-b border-line lg:border-b-0 lg:border-r" : "grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0"}>
            {e.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse p-6">
                <dt className="mt-1 text-sm text-muted">{m.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{m.value}</dd>
              </div>
            ))}
          </dl>
          {e.chart && <div className="p-6 sm:p-8"><BarChart chart={e.chart} /></div>}
        </div>
      }
      highlight={{ label: "Main finding", text: e.finding }}
      next={{ href: `/evaluations/${next.slug}`, title: next.title }}
    />
  );
}
