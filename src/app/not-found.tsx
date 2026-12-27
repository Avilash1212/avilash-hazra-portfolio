import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="container-page py-28 sm:py-40">
      <h1 className="text-4xl sm:text-5xl">This page doesn’t exist</h1>
      <p className="mt-4 max-w-lg text-lg">The link may be old, or the address may have a typo.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild><Link href="/">Go to the homepage</Link></Button>
        <Button asChild variant="outline"><Link href="/products">See the products</Link></Button>
      </div>
    </section>
  );
}
