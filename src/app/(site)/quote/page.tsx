import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { getPackages } from "@/lib/data";
import { findPackage, priceLabel } from "@/lib/packages";

export const metadata: Metadata = pageMeta({ title: "Get a Quote", description: "Ask VELD AND OAK for a written quote on the Get Found, Get Leads or Get Booked package, or a video advert. All done online, anywhere in South Africa.", path: "/quote" });
export const dynamic = "force-dynamic";

export default async function Quote({ searchParams }: { searchParams: Promise<{ package?: string; studio?: string }> }) {
  const [packages, sp] = await Promise.all([getPackages(), searchParams]);
  const chosen = findPackage(sp.studio);
  const note = chosen ? `${chosen.unit ? "Package" : "Video advert"}: ${chosen.name} (${priceLabel(chosen)}). ` : undefined;
  return (
    <>
      <PageHero eyebrow="Get a quote" title="Tell us about your business." text="Five short steps. We read every request and reply with a written quotation." />
      <section className="py-16"><div className="container-x max-w-4xl"><QuoteForm packages={packages} initialSlug={sp.package} initialNote={note} initialTopic={chosen ? (chosen.unit ? "A monthly package" : "A video advert") : undefined} initialPkgName={chosen ? `${chosen.name} (${priceLabel(chosen)})` : undefined} /></div></section>
    </>
  );
}
