import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { getPackages } from "@/lib/data";

export const metadata: Metadata = { title: "Get a Quote", description: "Request a written quotation for photography, video production or content creation from VELD AND OAK.", alternates: { canonical: "/quote" } };
export const dynamic = "force-dynamic";

export default async function Quote({ searchParams }: { searchParams: Promise<{ package?: string }> }) {
  const [packages, sp] = await Promise.all([getPackages(), searchParams]);
  return (
    <>
      <PageHero eyebrow="Get a quote" title="Tell us about your project." text="Five short steps. We review every request and reply with a written quotation. Nothing is priced automatically." />
      <section className="py-16"><div className="container-x max-w-4xl"><QuoteForm packages={packages} initialSlug={sp.package} /></div></section>
    </>
  );
}
