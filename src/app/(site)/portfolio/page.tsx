import { redirect } from "next/navigation";
import { SHOW_PORTFOLIO } from "@/lib/site";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { PortfolioGrid, type GridItem } from "@/components/PortfolioGrid";
import { CtaBand } from "@/components/CtaBand";
import { getCategories, getPortfolio } from "@/lib/data";
import { SAMPLE_PORTFOLIO } from "@/lib/samples";
import { getSampleImagery } from "@/lib/sampleImagery";
import { publicStorageUrl } from "@/lib/supabase/server";

export const metadata: Metadata = pageMeta({ title: "Portfolio", description: "Photography, video and content projects by VELD AND OAK.", path: "/portfolio" });
export const revalidate = 60;

export default async function Portfolio() {
  if (!SHOW_PORTFOLIO) redirect("/");
  const [cats, items] = await Promise.all([getCategories(), getPortfolio()]);
  const imagery = getSampleImagery();
  const grid: GridItem[] = items.length
    ? items.map((p, i) => ({ key: p.id, title: p.title, category: p.portfolio_categories?.name || "", categorySlug: p.portfolio_categories?.slug || "", href: `/portfolio/${p.slug}`, image: p.cover_image_path ? publicStorageUrl(p.cover_image_path) : undefined, seed: i }))
    : SAMPLE_PORTFOLIO.map((p, i) => {
        const c = cats.find((c) => c.name.toLowerCase().startsWith(p.category.split(" ")[0].toLowerCase())) || cats[i % Math.max(cats.length, 1)];
        return { key: p.slug, title: p.title, category: p.category, categorySlug: c?.slug || "", seed: i, sample: true };
      });
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Work worth looking at." text="A selection of our photography, video and content projects." />
      <section className="py-20">
        <div className="container-x">
          {items.length === 0 && <div className="mb-10 border-l-4 border-orange-deep bg-sand p-5 text-sm text-charcoal/80">Our first client projects are being prepared for publication. The frames below are <strong>clearly labelled sample placeholders</strong> and are not client work.</div>}
          <PortfolioGrid items={grid} categories={cats} />
        </div>
      </section>
      {imagery.items.length > 0 && (
        <section className="py-20 bg-sand/40" aria-labelledby="samples-h">
          <div className="container-x">
            <p className="text-xs tracking-[0.18em] uppercase text-olive-deep">Concept &amp; sample imagery</p>
            <h2 id="samples-h" className="text-4xl md:text-5xl mt-2">The standard we shoot to.</h2>
            <p className="mt-4 max-w-2xl text-charcoal/75">These are illustrative concept images showing the style, lighting and direction we work in. They are <strong>not photographs of past client work</strong>. Real project galleries are added above as they are published.</p>
            <div className="mt-10"><PortfolioGrid items={imagery.items} categories={imagery.categories} /></div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
