import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { Tag } from "@/components/tag";
import type { Project } from "@/lib/types";

export function ProjectCard({ project: p, compact = false }: { project: Omit<Project, "body">; compact?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-colors hover:border-[#b9b9c4]">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface">
        <Image src={p.cover} alt={p.coverAlt} fill sizes="(min-width: 1024px) 370px, (min-width: 768px) 50vw, 100vw" className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]" />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm text-muted">{p.category}</p>
        <h3 className="mt-1.5 text-xl"><Link href={`/products/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
        <p className="mt-2 text-[0.9375rem]">{p.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">{p.tags.slice(0, 3).map((t) => <li key={t}><Tag>{t}</Tag></li>)}</ul>
        {!compact && (
          <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-5 pt-5 text-[0.9375rem] font-medium">
            <Link href={`/products/${p.slug}`} aria-label={`${p.title} case study`} className="inline-flex min-h-10 items-center text-accent hover:text-accent-strong">Case study</Link>
            {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} live demo`} className="inline-flex min-h-10 items-center gap-1 text-ink hover:text-accent">Live demo <ArrowUpRight className="size-4" aria-hidden /></a>}
            {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`} className="inline-flex min-h-10 items-center gap-1.5 text-ink hover:text-accent"><GitHubIcon className="size-4" /> GitHub</a>}
          </div>
        )}
      </div>
    </article>
  );
}
