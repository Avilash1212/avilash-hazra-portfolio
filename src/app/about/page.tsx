import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { ContactBand } from "@/components/contact-band";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { Tag } from "@/components/tag";
import { Button } from "@/components/ui/button";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { about, site } from "@/lib/site";

const description = "Avilash Hazra is an AI Product Manager and AI builder with an MBA in Operations & Analytics and experience in solar project operations.";
export const metadata = pageMetadata({ title: "About", description, path: "/about" });

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-12 gap-y-6 border-t border-line py-12 md:grid-cols-[14rem_1fr]">
      <h2 className="text-xl">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function AboutPage() {
  const built = getProjects().filter((p) => p.featured);
  return (
    <>
      <PageHeader title="About" text="I’m Avilash, an early-career product manager who builds. Before AI products I worked in solar operations, where a missing part can hold up a whole project.">
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild><a href={site.resume} download><Download aria-hidden /> Download résumé</a></Button>
          <Button asChild variant="outline"><a href={site.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon /> LinkedIn</a></Button>
          <Button asChild variant="outline"><a href={site.github} target="_blank" rel="noopener noreferrer"><GitHubIcon /> GitHub</a></Button>
        </div>
      </PageHeader>
      <div className="container-page pb-16">
        <Block title="How I work">
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed">
            <p>I start with a problem people already complain about. Then I build a small version that can prove or disprove the idea, and test it until I can explain where it fails.</p>
            <p>AI is one option among several. SolarReady runs on a visible formula because project managers need to check it. KnowledgeHub uses a language model, with code deciding whether its answer is allowed through.</p>
          </div>
        </Block>
        <Block title="Experience">
          <ol className="space-y-10">
            {about.experience.map((e) => (
              <li key={e.role}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <h3 className="text-lg">{e.role}</h3>
                  <p className="text-sm text-muted">{e.period}</p>
                </div>
                <p>{e.org}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-muted">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            ))}
          </ol>
        </Block>
        <Block title="AI products I’ve built">
          <ul className="border-t border-line">
            {built.map((p) => (
              <li key={p.slug} className="relative border-b border-line py-4">
                <Link href={`/products/${p.slug}`} className="font-medium text-ink after:absolute after:inset-0 hover:text-accent">{p.title}</Link>
                <p className="mt-0.5">{p.takeaway}</p>
              </li>
            ))}
          </ul>
          <Link href="/products" className="mt-5 inline-flex min-h-10 items-center gap-1.5 font-medium text-accent hover:text-accent-strong">See all products <ArrowRight className="size-4" aria-hidden /></Link>
        </Block>
        <Block title="Skills">
          <div className="grid gap-8 sm:grid-cols-2">
            {about.skills.map((s) => (
              <div key={s.title}>
                <h3 className="text-base">{s.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">{s.items.map((i) => <li key={i}><Tag>{i}</Tag></li>)}</ul>
              </div>
            ))}
          </div>
        </Block>
        <Block title="Education">
          <ul className="space-y-6">
            {about.education.map((e) => (
              <li key={e.name} className="flex flex-wrap items-baseline justify-between gap-x-6">
                <div><h3 className="text-lg">{e.name}</h3><p>{e.org}</p></div>
                <p className="text-sm text-muted">{e.period}</p>
              </li>
            ))}
          </ul>
        </Block>
      </div>
      <ContactBand />
    </>
  );
}
