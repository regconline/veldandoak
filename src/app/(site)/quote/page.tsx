import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { getPackages } from "@/lib/data";
import { findStudioPackage } from "@/lib/aiStudio";

export const metadata: Metadata = pageMeta({ title: "Get a Quote", description: "Request a written quote for an AI video advert, video production, photography or monthly content from VELD AND OAK.", path: "/quote" });
export const dynamic = "force-dynamic";

export default async function Quote({ searchParams }: { searchParams: Promise<{ package?: string; studio?: string }> }) {
  const [packages, sp] = await Promise.all([getPackages(), searchParams]);
  const studio = findStudioPackage(sp.studio);
  const studioNote = studio ? `AI Content Studio: ${studio.name} (${studio.price}${studio.unit ? " " + studio.unit : ""}). ` : undefined;
  return (
    <>
      <PageHero eyebrow="Get a quote" title="Tell us about your project." text="Five short steps. We review every request and reply with a written quotation. Nothing is priced automatically." />
      <section className="py-16"><div className="container-x max-w-4xl"><QuoteForm packages={packages} initialSlug={sp.package} initialNote={studioNote} /></div></section>
    </>
  );
}
