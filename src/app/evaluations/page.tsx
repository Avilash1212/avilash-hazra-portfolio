import Link from "next/link";
import { EvaluationCard } from "@/components/evaluation-card";
import { PageHeader } from "@/components/page-header";
import { getEvaluations } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { evaluationNotes } from "@/lib/site";

const description = "AI evaluations by Avilash Hazra: methodology, test scenarios, criteria, findings, failure cases and recommendations for Perplexity, Grammarly, a RAG assistant and a recommendation prototype.";
export const metadata = pageMetadata({ title: "AI Evaluations", description, path: "/evaluations" });

export default function EvaluationsPage() {
  const all = getEvaluations();
  const groups = [
    { title: "Completed evaluations", text: "Run, scored and written up, with failures included.", items: all.filter((e) => e.status === "Completed") },
    { title: "Ongoing and proposed", text: "Not finished. Treat any numbers as provisional.", items: all.filter((e) => e.status === "Ongoing" || e.status === "Proposed") },
    { title: "Learning exercises", text: "Done to learn a method. The results don’t support conclusions about a product.", items: all.filter((e) => e.status === "Learning exercise") },
  ].filter((g) => g.items.length);

  return (
    <>
      <PageHeader title="AI Evaluations" text="A score means little without the method behind it. Each evaluation shows what was tested, how it was judged, what failed and what the result can’t tell you." />
      <div className="container-page space-y-20 pb-24">
        {groups.map((g) => (
          <section key={g.title}>
            <h2 className="text-2xl">{g.title}</h2>
            <p className="mt-1.5">{g.text}</p>
            <div className="mt-7 space-y-6">{g.items.map((e) => <EvaluationCard key={e.slug} evaluation={e} />)}</div>
          </section>
        ))}
        <section>
          <h2 className="text-2xl">Smaller checks and work in progress</h2>
          <p className="mt-1.5 max-w-2xl">These aren’t full evaluations. They are listed so the state of the work is clear.</p>
          <dl className="mt-7 border-t border-line">
            {evaluationNotes.map((n) => (
              <div key={n.name} className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[16rem_9rem_1fr]">
                <dt><Link href={n.href} className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent">{n.name}</Link></dt>
                <dd className="text-sm text-muted md:pt-0.5">{n.state}</dd>
                <dd>{n.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
