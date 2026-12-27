import { PageHeader } from "@/components/page-header";
import { TeardownCard } from "@/components/teardown-card";
import { getTeardowns } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

const description = "Product teardowns of Zomato, PhonePe, Instagram, WhatsApp, Rapido, Cricbuzz, Blinkit and YouTube: user problems, prioritisation, proposals and success metrics.";
export const metadata = pageMetadata({ title: "Product Thinking", description, path: "/product-thinking" });

export default function ProductThinkingPage() {
  return (
    <>
      <PageHeader title="Product Thinking" text="Independent teardowns. Each one names a user problem, says where the evidence came from, and proposes what to build and how to tell if it worked." />
      <section className="container-page pb-24">
        <h2 className="sr-only">Teardowns</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{getTeardowns().map((t) => <TeardownCard key={t.slug} teardown={t} />)}</div>
        <p className="mt-10 max-w-2xl text-sm text-muted">I have no affiliation with these companies. Market figures were gathered at the time of writing, and reach estimates are my own.</p>
      </section>
    </>
  );
}
