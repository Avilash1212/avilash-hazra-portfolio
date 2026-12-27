import { notFound } from "next/navigation";
import { CaseLayout } from "@/components/case-layout";
import { getTeardowns, withNeighbours } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getTeardowns().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const t = getTeardowns().find((x) => x.slug === slug);
  if (!t) return {};
  return pageMetadata({ title: t.title, description: t.summary, path: `/product-thinking/${slug}`, image: t.cover, imageAlt: t.coverAlt });
}

export default async function TeardownPage({ params }: Props) {
  const { slug } = await params;
  const found = withNeighbours(getTeardowns(), slug);
  if (!found) notFound();
  const { item: t, next } = found;
  return (
    <CaseLayout
      parent={{ href: "/product-thinking", label: "Product Thinking" }}
      title={t.title}
      summary={t.summary}
      meta={[t.product, t.category]}
      date={t.date}
      body={t.body}
      facts={[
        { label: "Key problem", text: t.problem },
        { label: "Main insight", text: t.insight },
        { label: "Evidence", text: t.evidence },
      ]}
      next={{ href: `/product-thinking/${next.slug}`, title: next.title }}
      footer={<p className="mt-14 border-t border-line pt-6 text-sm text-muted">Independent work, not affiliated with {t.product}. Market figures reflect what was public when it was written.</p>}
    />
  );
}
