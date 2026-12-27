import type { MetadataRoute } from "next";
import { getEvaluations, getProjects, getTeardowns } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/products",
    "/product-thinking",
    "/evaluations",
    "/about",
    ...getProjects().map((p) => `/products/${p.slug}`),
    ...getTeardowns().map((t) => `/product-thinking/${t.slug}`),
    ...getEvaluations().map((e) => `/evaluations/${e.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
