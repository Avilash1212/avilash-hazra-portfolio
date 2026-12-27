import type { Chart } from "@/lib/types";

export function BarChart({ chart }: { chart: Chart }) {
  const hasBefore = chart.bars.some((b) => b.before !== undefined);
  const lowest = Math.min(...chart.bars.map((b) => b.value));
  return (
    <figure>
      <figcaption>
        <p className="font-medium text-ink">{chart.title}</p>
        <p className="text-sm text-muted">{chart.n}{hasBefore && ". Pale bars show the score before the changes."}</p>
      </figcaption>
      <dl className="mt-6 space-y-4">
        {chart.bars.map((b) => (
          <div key={b.label} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 sm:grid-cols-[11.5rem_1fr_6.5rem] sm:items-center">
            <dt className="text-[0.9375rem] text-ink">{b.label}</dt>
            <dd className="text-right text-[0.9375rem] tabular-nums text-ink sm:order-3">{b.before !== undefined && <span className="text-muted">{b.before} to </span>}{b.value}</dd>
            <div aria-hidden className="relative col-span-2 h-3 overflow-hidden rounded-sm bg-surface ring-1 ring-inset ring-line sm:order-2 sm:col-span-1">
              <div className={`absolute inset-y-0 left-0 rounded-sm ${!hasBefore && b.value === lowest ? "bg-accent" : hasBefore ? "bg-accent" : "bg-ink"}`} style={{ width: `${(b.value / chart.max) * 100}%` }} />
              {b.before !== undefined && <div className="absolute inset-y-0 left-0 rounded-l-sm bg-[#bdb6fb]" style={{ width: `${(b.before / chart.max) * 100}%` }} />}
            </div>
          </div>
        ))}
      </dl>
    </figure>
  );
}
