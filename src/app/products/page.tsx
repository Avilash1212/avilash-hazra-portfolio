import { PageHeader } from "@/components/page-header";
import { ProductGallery } from "@/components/product-gallery";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

const description = "AI products, tools and decision labs by Avilash Hazra, each with a case study, screenshots and links to a demo or code where available.";
export const metadata = pageMetadata({ title: "AI Products", description, path: "/products" });

export default function ProductsPage() {
  const projects = getProjects().map(({ body: _body, ...p }) => p);
  return (
    <>
      <PageHeader title="AI Products" text="Working prototypes and simulations. Some use language models and some use plain rules, and each case study says which and why." />
      <ProductGallery projects={projects} />
    </>
  );
}
