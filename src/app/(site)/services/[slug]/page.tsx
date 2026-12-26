import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { getPackages, getServices } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import { jsonLd, paragraphs } from "@/lib/util";

export const revalidate = 60;

// Launch offer runs 1 to 15 January 2027 (SAST). The section hides itself after that.
const launchOfferOpen = () => Date.now() < Date.parse("2027-01-16T00:00:00+02:00");
type P = { params: Promise<{ slug: string }> };

export async function generateStaticParams() { return (await getServices()).map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const s = (await getServices()).find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({ title: s.seo_title || `${s.name} for Businesses in South Africa`, description: s.seo_description || s.summary || "", path: `/services/${s.slug}` });
}

const CAT: Record<string, string> = { photography: "photography", "video-production": "video", "content-creation": "retainer" };

export default async function ServicePage({ params }: P) {
  const { slug } = await params;
  const [services, packages] = await Promise.all([getServices(), getPackages()]);
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const pk = packages.filter((p) => p.category === CAT[slug]);
  const ld = [
    { "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.summary, provider: { "@id": `${siteUrl()}/#business` }, areaServed: "South Africa", url: `${siteUrl()}/services/${s.slug}` },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl() }, { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl()}/services` }, { "@type": "ListItem", position: 3, name: s.name, item: `${siteUrl()}/services/${s.slug}` }] },
  ];
  return (
    <>
      <PageHero eyebrow="Service" title={s.name} text={s.tagline || s.summary || undefined} />
      <section className="py-20">
        <div className="container-x grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-7">
            <p className="text-xl leading-relaxed text-charcoal/85">{s.summary}</p>
            {s.body && paragraphs(s.body).map((p, i) => <p key={i} className="mt-5 text-lg leading-relaxed text-charcoal/75">{p}</p>)}
            <Link href="/quote" className="btn btn-primary mt-10">{s.cta_label || "Request a quote"}</Link>
          </Reveal>
          <Reveal className="md:col-span-5" delay={0.1}>
            <div className="bg-sand p-8"><h2 className="text-3xl mb-5">What we offer</h2><ul className="space-y-2.5 text-charcoal/80">{(s.offerings || []).map((o) => <li key={o} className="flex gap-2"><span className="text-olive-deep">—</span>{o}</li>)}</ul></div>
          </Reveal>
        </div>
      </section>
      {slug === "content-creation" && launchOfferOpen() && (
        <section id="free-30-days" className="pb-16 scroll-mt-24">
          <div className="container-x">
            <div className="border-2 border-orange-deep bg-ivory p-8 md:p-10 grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8">
                <p className="eyebrow mb-3 text-orange-deep">Launch offer · 1 to 15 January 2027</p>
                <h2 className="text-3xl md:text-4xl">Get started free for 30 days</h2>
                <p className="mt-4 text-lg leading-relaxed text-charcoal/80">Sign up for any monthly package between 1 and 15 January 2027 and your first 30 days are free. That covers social media management, social ads management and the AI Content Studio, plus a website built for you and hosted for 12 months.</p>
                <p className="mt-3 text-lg leading-relaxed text-charcoal/80">You pay only R150 for your domain and R150 for the first month of hosting when you sign.</p>
                <p className="mt-3 text-sm text-charcoal/60">Once per business. Ad budget and add-ons are not included. Your signed agreement sets out exactly what your free month includes and what happens from day 31.</p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <Link href="/quote?offer=free-30-days" data-track="free_30_days" className="btn btn-primary">Start my free 30 days</Link>
              </div>
            </div>
          </div>
        </section>
      )}
      {slug === "content-creation" && (
        <section className="pb-16">
          <div className="container-x">
            <Link href="/ai-video-ads" data-track={`ai_from_${slug}`} className="block bg-charcoal text-ivory on-dark p-8 md:p-10 hover:bg-coal transition-colors">
              <p className="eyebrow mb-3">AI Content Studio</p>
              <p className="text-2xl md:text-3xl">See our monthly content plans from R8,950 a month, and social media management from R3,500 a month. →</p>
            </Link>
          </div>
        </section>
      )}
      {pk.length > 0 && (
        <section className="bg-sand py-20">
          <div className="container-x">
            <h2 className="text-4xl mb-10">Packages and pricing</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {pk.map((p) => (
                <div key={p.id} className="bg-ivory p-6 border border-charcoal/10 flex flex-col">
                  <h3 className="text-2xl">{p.name}</h3><p className="mt-2 text-orange-deep font-semibold">{p.price_label}</p>
                  <p className="mt-3 text-sm text-charcoal/70 flex-1">{p.summary}</p>
                  <Link href={`/quote?package=${p.slug}`} className="mt-5 text-xs font-semibold tracking-[0.18em] uppercase text-orange-deep">Request a quote →</Link>
                </div>
              ))}
            </div>
            <Link href="/packages" className="inline-block mt-8 underline text-olive-deep">See all packages and pricing terms</Link>
          </div>
        </section>
      )}
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
    </>
  );
}
