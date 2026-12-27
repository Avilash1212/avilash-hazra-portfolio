"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BarChart } from "@/components/bar-chart";
import type { Chart } from "@/lib/types";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "explore", label: "Explore", text: "Two complaints about Zomato turned out to share one cause, so I proposed one fix.", href: "/product-thinking/zomato-order-preview", link: "Read the teardown" },
  { id: "build", label: "Build", text: "KnowledgeHub answers from cited evidence and flags sources that disagree.", href: "/products/knowledgehub-ai", link: "Read the case study" },
  { id: "evaluate", label: "Evaluate", text: "Perplexity got the facts right. Its choice of sources was the weak point.", href: "/evaluations/perplexity-answer-engine", link: "Read the evaluation" },
];

export function HeroProof({ chart }: { chart: Chart }) {
  const [active, setActive] = useState(1);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <div className="mt-14 overflow-hidden rounded-2xl border border-line bg-surface sm:mt-16">
      <div className="flex flex-col gap-4 border-b border-line bg-white p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="How I work" onKeyDown={onKeyDown} className="grid grid-cols-3 rounded-lg bg-surface p-1 ring-1 ring-inset ring-line lg:w-96">
          {tabs.map((t, i) => (
            <button key={t.id} ref={(el) => { refs.current[i] = el; }} id={`tab-${t.id}`} role="tab" type="button" aria-selected={active === i} aria-controls={`panel-${t.id}`} tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)} className={cn("relative min-h-10 rounded-md text-[0.9375rem] font-medium transition-colors", active === i ? "text-white" : "text-muted hover:text-ink")}>
              {active === i && (
                <MotionConfig reducedMotion="user">
                  <motion.span layoutId="hero-tab" className="absolute inset-0 rounded-md bg-ink" transition={{ duration: 0.25, ease: "easeOut" }} />
                </MotionConfig>
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
          <p className="text-ink">{tabs[active].text}</p>
          <Link href={tabs[active].href} className="inline-flex min-h-10 shrink-0 items-center gap-1.5 font-medium text-accent hover:text-accent-strong">{tabs[active].link} <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </div>
      <div className="relative aspect-[4/5] sm:aspect-[16/9]">
        <div role="tabpanel" id="panel-explore" aria-labelledby="tab-explore" hidden={active !== 0} className="absolute inset-0 bg-white p-4 sm:p-8">
          <div className="relative size-full"><Image src="/images/teardowns/zomato-order-preview.png" alt="Wireframe comparing the current Zomato checkout with the proposed Order Preview" fill sizes="(min-width: 1184px) 1120px, 100vw" className="object-contain" /></div>
        </div>
        <div role="tabpanel" id="panel-build" aria-labelledby="tab-build" hidden={active !== 1} className="absolute inset-0">
          <Image src="/images/projects/knowledgehub.png" alt="KnowledgeHub AI answering a refund policy question with citations and a warning that two sources conflict" fill priority sizes="(min-width: 1184px) 1120px, (min-width: 640px) 100vw, 250vw" className="object-cover object-[58%_0%] sm:object-top" />
        </div>
        <div role="tabpanel" id="panel-evaluate" aria-labelledby="tab-evaluate" hidden={active !== 2} className="absolute inset-0 bg-white">
          <div className="mx-auto flex h-full max-w-3xl flex-col justify-center p-5 sm:p-10"><BarChart chart={chart} /></div>
        </div>
      </div>
    </div>
  );
}
