import Link from "next/link";
import { nav, site } from "@/lib/site";

export function SiteFooter() {
  const links = [
    ...nav.map((n) => ({ ...n, external: false })),
    { href: site.github, label: "GitHub", external: true },
    { href: site.linkedin, label: "LinkedIn", external: true },
  ];
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-6 py-10 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-sm text-muted">{site.name}, {site.role}</p>
        <ul className="flex flex-wrap gap-x-6 text-[0.9375rem]">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-10 items-center text-body hover:text-ink" {...(l.external && { target: "_blank", rel: "noopener noreferrer" })}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
