import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { ContactBand } from "@/components/contact-band";
import { EvaluationRow } from "@/components/evaluation-card";
import { HeroProof } from "@/components/hero-proof";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Tag } from "@/components/tag";
import { TeardownRow } from "@/components/teardown-card";
import { Button } from "@/components/ui/button";
import { getEvaluations, getProjects, getTeardowns } from "@/lib/content";
import { capabilities, site } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const projects = getProjects().filter((p) => p.featured);
  const teardowns = getTeardowns().filter((t) => t.featured);
  const evaluations = getEvaluations().filter((e) => e.featured);
  const [lead, ...rest] = projects;
  const perplexity = evaluations.find((e) => e.slug === "perplexity-answer-engine");

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    sameAs: [site.github, site.linkedin],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />

      <section className="container-page pt-14 sm:pt-20">
        <p className="text-ink">
          <span className="font-semibold">{site.name}</span>
          <span className="text-muted">, {site.role}</span>
        </p>
        <h1 className="mt-5 max-w-4xl text-[2.6rem] leading-[1.05] tracking-[-0.035em] sm:text-6xl lg:text-7xl">{site.headline}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl">{site.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/products">See the products <ArrowRight aria-hidden /></Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={site.resume} download><Download aria-hidden /> Download résumé</a>
          </Button>
        </div>
        {perplexity?.chart && <HeroProof chart={perplexity.chart} />}
      </section>

      <section className="container-page py-20 sm:py-28">
        <SectionHeading title="Selected products" text="Working prototypes, each with a case study covering the problem, the decisions and the limits." href="/products" link="All products" />
        <Reveal>
          <article className="group relative mt-10 grid overflow-hidden rounded-card border border-line bg-surface lg:grid-cols-[5fr_7fr]">
            <div className="flex flex-col p-6 sm:p-9">
              <p className="text-sm text-muted">{lead.category}</p>
              <h3 className="mt-2 text-2xl sm:text-3xl">
                <Link href={`/products/${lead.slug}`} className="after:absolute after:inset-0">{lead.title}</Link>
              </h3>
              <p className="mt-3">{lead.summary}</p>
              <p className="mt-5 font-medium text-ink">{lead.takeaway}</p>
              <ul className="mt-6 flex flex-wrap gap-2 lg:mt-auto lg:pt-8">{lead.tags.map((t) => <li key={t}><Tag>{t}</Tag></li>)}</ul>
            </div>
            <div className="relative min-h-64 overflow-hidden border-t border-line sm:min-h-96 lg:min-h-[27rem] lg:border-l lg:border-t-0">
              <Image src={lead.cover} alt={lead.coverAlt} fill sizes="(min-width: 1024px) 680px, 100vw" className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.015]" />
            </div>
          </article>
        </Reveal>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {rest.map((p) => <ProjectCard key={p.slug} project={p} compact />)}
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="container-page py-20 sm:py-28">
          <SectionHeading title="Product thinking" text="Teardowns of products I use, starting from reviews, surveys and daily use." href="/product-thinking" link="All teardowns" />
          <ul className="mt-10 border-t border-line">{teardowns.map((t) => <TeardownRow key={t.slug} teardown={t} />)}</ul>
        </div>
      </section>

      <section className="container-page py-20 sm:py-28">
        <SectionHeading title="AI evaluations" text="How I check whether an AI system is good enough, and where it breaks." href="/evaluations" link="All evaluations" />
        <ul className="mt-10 border-t border-line">{evaluations.map((e) => <EvaluationRow key={e.slug} evaluation={e} />)}</ul>
      </section>

      <section className="border-t border-line">
        <div className="container-page py-20 sm:py-28">
          <SectionHeading title="What I bring" text="Each capability links to work that shows it." />
          <ul className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {capabilities.map((c) => (
              <li key={c.title} className="border-t border-ink pt-5">
                <h3 className="text-xl">{c.title}</h3>
                <p className="mt-2">{c.text}</p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
                  {c.proof.map((p) => (
                    <li key={p.href}>
                      <Link href={p.href} className="inline-flex min-h-9 items-center gap-1.5 font-medium text-accent hover:text-accent-strong">
                        {p.label} <ArrowRight className="size-4" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
