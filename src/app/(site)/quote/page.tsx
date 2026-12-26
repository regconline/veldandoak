import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { getPackages } from "@/lib/data";
import { findStudioPackage } from "@/lib/aiStudio";
import { SOCIAL_ADS, SOCIAL_MANAGEMENT } from "@/lib/socialPackages";

export const metadata: Metadata = pageMeta({ title: "Get a Quote", description: "Request a written quote for an AI video advert, monthly content, social media management or ads management from VELD AND OAK. All delivered online.", path: "/quote" });
export const dynamic = "force-dynamic";

export default async function Quote({ searchParams }: { searchParams: Promise<{ package?: string; studio?: string; offer?: string }> }) {
  const [packages, sp] = await Promise.all([getPackages(), searchParams]);
  const social = SOCIAL_MANAGEMENT.find((p) => p.slug === sp.studio);
  const ads = SOCIAL_ADS.find((p) => p.slug === sp.studio);
  const studio = social || ads || findStudioPackage(sp.studio);
  const group = social ? "Social Media Management" : ads ? "Social Ads Management" : "AI Content Studio";
  const studioText = studio ? `${group}: ${studio.name} (${studio.price}${studio.unit ? " " + studio.unit : ""}). ` : undefined;
  const studioNote = sp.offer === "free-30-days" ? "Launch offer: free first 30 days on a monthly package. " + (studioText || "") : studioText;
  return (
    <>
      <PageHero eyebrow="Get a quote" title="Tell us about your project." text="Five short steps. We review every request and reply with a written quotation. Nothing is priced automatically." />
      <section className="py-16"><div className="container-x max-w-4xl"><QuoteForm packages={packages} initialSlug={sp.package} initialNote={studioNote} /></div></section>
    </>
  );
}
