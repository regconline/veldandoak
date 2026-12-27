import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { AiStudioTeaser } from "@/components/AiStudioTeaser";
import { SocialTeaser } from "@/components/SocialTeaser";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = pageMeta({ title: "Packages & Pricing", description: "Prices for AI video adverts, monthly content plans, social media management and ads management from VELD AND OAK. All done online. In South African Rand, with no VAT added.", path: "/packages" });
export const revalidate = 60;

function termsOf(v: unknown): string[] {
  if (Array.isArray(v)) return v.map(String);
  if (v && typeof v === "object" && Array.isArray((v as any).items)) return (v as any).items.map(String);
  return [];
}

export default async function Packages() {
  const settings = await getSettings();
  const terms = termsOf(settings["pricing.terms"]);
  return (
    <>
      <PageHero eyebrow="Packages & pricing" title="Clear pricing. No surprises." text="Every service is delivered online, anywhere in South Africa. Prices are in South African Rand and every project is confirmed in a written quotation." />
      <AiStudioTeaser />
      <SocialTeaser />
      {terms.length > 0 && (
        <section className="bg-sand py-20">
          <div className="container-x max-w-4xl">
            <h2 className="text-4xl mb-8">Pricing terms</h2>
            <ul className="space-y-3 text-charcoal/80">{terms.map((t) => <li key={t} className="flex gap-3"><span className="text-olive-deep">—</span><span>{t}</span></li>)}</ul>
          </div>
        </section>
      )}
      <CtaBand heading="NOT SURE WHICH PACKAGE FITS?" text="Tell us about your project and we will recommend the right option and quote it in writing." />
    </>
  );
}
