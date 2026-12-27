import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Teardown } from "@/lib/types";

export function TeardownCard({ teardown: t }: { teardown: Teardown }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-colors hover:border-[#b9b9c4]">
      <div className="relative aspect-[16/10] border-b border-line bg-white">
        <Image src={t.cover} alt={t.coverAlt} fill sizes="(min-width: 1024px) 370px, (min-width: 768px) 50vw, 100vw" className="object-contain p-2" />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm text-muted">{t.product}, {t.category.toLowerCase()}</p>
        <h3 className="mt-1.5 text-xl leading-snug"><Link href={`/product-thinking/${t.slug}`} className="after:absolute after:inset-0">{t.title.replace(/^[^:]+:\s*/, "").replace(/^./, (c) => c.toUpperCase())}</Link></h3>
        <p className="mt-2 text-[0.9375rem]">{t.summary}</p>
        <dl className="mt-5 space-y-4 border-t border-line pt-4 text-[0.9375rem]">
          <div><dt className="font-medium text-ink">Key problem</dt><dd>{t.problem}</dd></div>
          <div><dt className="font-medium text-ink">Main insight</dt><dd>{t.insight}</dd></div>
        </dl>
        <p aria-hidden className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.9375rem] font-medium text-accent">Read the full teardown <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></p>
      </div>
    </article>
  );
}

export function TeardownRow({ teardown: t }: { teardown: Teardown }) {
  return (
    <li className="group relative grid gap-x-10 gap-y-3 border-b border-line py-7 md:grid-cols-[9rem_1fr_1fr_1.25rem]">
      <p className="text-sm text-muted md:pt-1">{t.product}<br className="hidden md:block" /><span className="md:hidden">, </span>{t.category}</p>
      <h3 className="text-xl leading-snug"><Link href={`/product-thinking/${t.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-accent">{t.title.replace(/^[^:]+:\s*/, "").replace(/^./, (c) => c.toUpperCase())}</Link></h3>
      <p>{t.insight}</p>
      <ArrowRight aria-hidden className="hidden size-5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent md:mt-1 md:block" />
    </li>
  );
}
