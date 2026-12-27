import { Download, Mail } from "lucide-react";
import { CopyEmail } from "@/components/copy-email";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function ContactBand() {
  return (
    <section id="contact" className="bg-ink text-white/75">
      <div className="container-page grid gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-2xl">
          <h2 className="text-3xl tracking-[-0.025em] text-white sm:text-5xl">Working on an AI product? Let’s talk.</h2>
          <p className="mt-4 text-lg">I’m interested in AI product roles, and in problems where it isn’t yet clear whether AI is the right answer.</p>
          {site.email && (
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a href={`mailto:${site.email}`} className="text-lg font-medium text-white underline decoration-white/30 underline-offset-4 [overflow-wrap:anywhere] hover:decoration-white">{site.email}</a>
              <CopyEmail email={site.email} />
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          {site.email && <Button asChild variant="inverse"><a href={`mailto:${site.email}`}><Mail aria-hidden /> Send an email</a></Button>}
          <Button asChild variant={site.email ? "inverseOutline" : "inverse"}><a href={site.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon /> Message on LinkedIn</a></Button>
          <Button asChild variant="inverseOutline"><a href={site.github} target="_blank" rel="noopener noreferrer"><GitHubIcon /> GitHub</a></Button>
          <Button asChild variant="inverseOutline"><a href={site.resume} download><Download aria-hidden /> Résumé</a></Button>
        </div>
      </div>
    </section>
  );
}
