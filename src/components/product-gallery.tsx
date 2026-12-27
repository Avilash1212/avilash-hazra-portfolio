"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProductGallery({ projects }: { projects: Omit<Project, "body">[] }) {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  return (
    <section className="container-page pb-24">
      <h2 className="sr-only">Product gallery</h2>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)} className={cn("min-h-11 rounded-lg border px-4 text-[0.9375rem] font-medium transition-colors", filter === c ? "border-ink bg-ink text-white" : "border-line text-body hover:border-ink hover:text-ink")}>
            {c}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 text-sm text-muted">{shown.length} {shown.length === 1 ? "project" : "projects"}</p>
      <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{shown.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
    </section>
  );
}
