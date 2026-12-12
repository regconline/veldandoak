import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { StudioCard } from "@/components/StudioCard";
import { FaqList } from "@/components/FaqList";
import { findStudioPackage, type StudioPackage } from "@/lib/aiStudio";
import { INDUSTRIES, findIndustry } from "@/lib/aiIndustries";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, studioServiceSchema } from "@/lib/schema";
import { waLink } from "@/lib/site";
import { jsonLd } from "@/lib/util";

type P = { params: Promise<{ industry: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ industry: i.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { industry } = await params;
  const i = findIndustry(industry);
  if (!i) return {};
  return pageMeta({ title: i.title, description: i.description, path: `/ai-video-ads/${i.slug}` });
}

export default async function IndustryPage({ params }: P) {
  const { industry } = await params;
  const i = findIndustry(industry);
  if (!i) notFound();
  const path = `/ai-video-ads/${i.slug}`;
  const picks = i.packages
    .map((x) => ({ p: findStudioPackage(x.slug), why: x.why }))
    .filter((x): x is { p: StudioPackage; why: string } => Boolean(x.p));
  const others = INDUSTRIES.filter((x) => x.slug !== i.slug);

  return (
    <>
      <PageHero eyebrow={`AI video adverts · ${i.name}`} title={i.h1} text={i.intro}>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a href={waLink(i.waMessage)} target="_blank" rel="noopener noreferrer" data-track={`ai_${i.slug}_whatsapp`} className="btn btn-primary">WhatsApp us your photos</a>
          <a href="#packages" className="btn btn-ghost">See packages</a>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">Advert ideas</p>
            <h2 className="text-4xl md:text-5xl max-w-3xl">What we can make for you.</h2>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 gap-px bg-charcoal/15 border border-charcoal/15">
            {i.ideas.map(([t, d]) => (
              <div key={t} className="bg-ivory p-7">
                <h3 className="text-2xl">{t}</h3>
                <p className="mt-2 text-sm text-charcoal/75 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-sand">
        <div className="container-x max-w-4xl">
          <p className="eyebrow mb-4">Your brief</p>
          <h2 className="text-4xl md:text-5xl">What to send us.</h2>
          <ul className="mt-8 space-y-3 text-charcoal/80">
            {i.send.map((x) => <li key={x} className="flex gap-3"><span className="text-olive-deep">✓</span><span>{x}</span></li>)}
          </ul>
          <p className="mt-8 text-charcoal/75">Send it on WhatsApp or by email. We reply with the package we recommend and a written quote. Work starts once the 50% deposit is in.</p>
        </div>
      </section>

      <section id="packages" className="py-20 scroll-mt-24">
        <div className="container-x">
          <p className="eyebrow mb-4">Recommended packages</p>
          <h2 className="text-4xl md:text-5xl max-w-3xl">Where to start.</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {picks.map(({ p, why }) => <StudioCard key={p.slug} p={p} note={why} />)}
          </div>
          <p className="mt-8 text-sm text-charcoal/70">All prices in South African Rand, with no VAT added. See every package, add-on and our studio terms on the <Link href="/ai-video-ads" className="underline underline-offset-4">AI Video Ads page</Link>.</p>
        </div>
      </section>

      <FaqList faqs={i.faqs} heading={`Questions from ${i.name.toLowerCase()}`} />

      {others.length > 0 && (
        <section className="pb-16">
          <div className="container-x flex flex-wrap gap-4 items-center">
            <span className="text-sm text-charcoal/70">Also see:</span>
            {others.map((o) => <Link key={o.slug} href={`/ai-video-ads/${o.slug}`} className="btn btn-outline">{o.title.replace(" in South Africa", "")}</Link>)}
          </div>
        </section>
      )}

      <CtaBand heading="SEND US YOUR PHOTOS." text="Tell us what you want to promote and where you work. We will recommend a package and confirm it in writing." waMessage={i.waMessage} quoteHref="/quote?studio=signature-ad" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(studioServiceSchema({ name: i.title, description: i.description, path, packages: picks.map((x) => x.p), audience: i.name })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(i.faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema([["Home", "/"], ["AI Video Ads", "/ai-video-ads"], [i.name, path]])) }} />
    </>
  );
}
