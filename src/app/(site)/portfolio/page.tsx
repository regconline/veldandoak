import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PortfolioGrid, type GridItem } from "@/components/PortfolioGrid";
import { CtaBand } from "@/components/CtaBand";
import { getCategories, getPortfolio } from "@/lib/data";
import { SAMPLE_PORTFOLIO } from "@/lib/samples";
import { publicStorageUrl } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Portfolio", description: "Photography, video and content projects by VELD AND OAK.", alternates: { canonical: "/portfolio" } };
export const revalidate = 60;

export default async function Portfolio() {
  const [cats, items] = await Promise.all([getCategories(), getPortfolio()]);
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
      <CtaBand />
    </>
  );
}
