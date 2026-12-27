import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import type { Evaluation } from "@/lib/types";

export function EvaluationCard({ evaluation: e }: { evaluation: Evaluation }) {
  return (
    <article className="group relative grid overflow-hidden rounded-card border border-line bg-white transition-colors hover:border-[#b9b9c4] lg:grid-cols-[1fr_19rem]">
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted"><StatusBadge status={e.status} /> {e.type}</div>
        <h3 className="mt-3 text-2xl"><Link href={`/evaluations/${e.slug}`} className="after:absolute after:inset-0">{e.title}</Link></h3>
        <p className="mt-3 max-w-2xl">{e.finding}</p>
        <dl className="mt-6 grid gap-x-10 gap-y-4 text-[0.9375rem] sm:grid-cols-2">
          <div><dt className="font-medium text-ink">Objective</dt><dd>{e.objective}</dd></div>
          <div><dt className="font-medium text-ink">Method</dt><dd>{e.method}</dd></div>
        </dl>
        <p aria-hidden className="mt-6 inline-flex items-center gap-1.5 font-medium text-accent">Read the evaluation <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></p>
      </div>
      <dl className="grid divide-y divide-line border-t border-line bg-surface lg:border-l lg:border-t-0">
        {e.metrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse justify-center px-6 py-4">
            <dt className="text-sm text-muted">{m.label}</dt>
            <dd className="text-xl font-semibold tracking-tight text-ink">{m.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export function EvaluationRow({ evaluation: e }: { evaluation: Evaluation }) {
  const [m] = e.metrics;
  return (
    <li className="group relative grid gap-x-10 gap-y-3 border-b border-line py-7 md:grid-cols-[13rem_1fr_1.25rem]">
      <dl className="flex flex-col-reverse justify-end">
        <dt className="text-sm text-muted">{m.label}</dt>
        <dd className="text-3xl font-semibold tracking-tight text-ink">{m.value}</dd>
      </dl>
      <div>
        <h3 className="text-xl leading-snug"><Link href={`/evaluations/${e.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-accent">{e.title}</Link></h3>
        <p className="mt-2 max-w-2xl">{e.finding}</p>
      </div>
      <ArrowRight aria-hidden className="hidden size-5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent md:mt-1 md:block" />
    </li>
  );
}
