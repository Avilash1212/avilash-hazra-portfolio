import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeading({ title, text, href, link }: { title: string; text: string; href?: string; link?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <div className="max-w-2xl">
        <h2 className="text-3xl tracking-[-0.025em] sm:text-[2.5rem] sm:leading-tight">{title}</h2>
        <p className="mt-3 text-lg">{text}</p>
      </div>
      {href && (
        <Link href={href} className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent hover:text-accent-strong">
          {link} <ArrowRight className="size-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}
