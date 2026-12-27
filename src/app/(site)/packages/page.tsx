import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { PackageTabs } from "@/components/PackageTabs";
import { CtaBand } from "@/components/CtaBand";
import { AiStudioTeaser } from "@/components/AiStudioTeaser";
import { SocialTeaser } from "@/components/SocialTeaser";
import { getPackages, getSettings } from "@/lib/data";

export const metadata: Metadata = pageMeta({ title: "Packages & Pricing", description: "Prices for AI video adverts, photography, video production and monthly content plans from VELD AND OAK. In South African Rand, with no VAT added. Every project is confirmed in writing.", path: "/packages" });
export const revalidate = 60;

function termsOf(v: unknown): string[] {
  if (Array.isArray(v)) return v.map(String);
  if (v && typeof v === "object" && Array.isArray((v as any).items)) return (v as any).items.map(String);
  return [];
}

export default async function Packages() {
  const [packages, settings] = await Promise.all([getPackages(), getSettings()]);
  const terms = termsOf(settings["pricing.terms"]);
  return (
    <>
      <PageHero eyebrow="Packages & pricing" title="Clear pricing. No surprises." text="These are starting guides in South African Rand. Every project is reviewed and confirmed in a written quotation." />
      <section className="py-20"><div className="container-x"><PackageTabs packages={packages} /></div></section>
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
