import type { Metadata } from "next";
import { site } from "./site";

type Input = { title: string; description: string; path: string; image?: string; imageAlt?: string };

export function pageMetadata({ title, description, path, image, imageAlt }: Input): Metadata {
  const images = [image ? { url: image, alt: imageAlt } : { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}, ${site.role}` }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: "website", locale: "en_GB", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
