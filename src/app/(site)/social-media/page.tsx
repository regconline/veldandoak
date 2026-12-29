import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { StudioCard as Card } from "@/components/StudioCard";
import { FaqList } from "@/components/FaqList";
import { AI_ADVERTS } from "@/lib/aiStudio";
import { SOCIAL_ADS, SOCIAL_FAQS, SOCIAL_MANAGEMENT, SOCIAL_TERMS } from "@/lib/socialPackages";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, studioServiceSchema } from "@/lib/schema";
import { siteUrl, waLink } from "@/lib/site";
import { jsonLd } from "@/lib/util";

const DESCRIPTION =
  "Social media management and Meta and TikTok ads management for South African businesses. Monthly packages from R2,500, with your ad budget paid straight to Meta or TikTok. Add AI video adverts from R2,950.";

export const metadata: Metadata = pageMeta({
  title: "Social Media Management and Social Ads in South Africa",
  description: DESCRIPTION,
  path: "/social-media",
});

const WA_SOCIAL = "Hello VELD AND OAK. I would like help with social media management or social ads for my business. My business is:";

export default function SocialMedia() {
  const addOns = AI_ADVERTS.slice(0, 3);
  return (
    <>
      <PageHero
        eyebrow="Social media & ads · South Africa"
        title="Social media and ads, managed for you."
        text="We run your pages and your paid campaigns on Facebook, Instagram and TikTok, so you can get on with running your business. Monthly packages for every industry except healthcare, from construction and solar to retail, food, beauty and property, anywhere in South Africa."
      >
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a href="#management" className="btn btn-primary">Social media management</a>
          <a href="#ads" className="btn btn-ghost">Social ads management</a>
        </div>
        <p className="mt-6 text-sm text-ivory/65">Prices in South African Rand, per month. No VAT added. Ad budget is your choice, paid by you straight to Meta or TikTok.</p>
      </PageHero>

      <section id="management" className="py-20 scroll-mt-24">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">Social media management</p>
            <h2 className="text-4xl md:text-5xl max-w-3xl">Your pages, posted and looked after every month.</h2>
            <p className="mt-4 max-w-2xl text-charcoal/75">We plan, create and schedule your posts and reels. From Growth up, we also reply to comments and messages and send you a monthly report.</p>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{SOCIAL_MANAGEMENT.map((p) => <Card key={p.slug} p={p} />)}</div>
        </div>
      </section>

      <section id="ads" className="py-20 bg-sand scroll-mt-24">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">Social ads management</p>
            <h2 className="text-4xl md:text-5xl max-w-3xl">Paid campaigns on Meta and TikTok that bring in leads.</h2>
            <p className="mt-4 max-w-2xl text-charcoal/75">A monthly fee for planning, setting up and managing your campaigns. Your ad budget is extra and entirely your choice, any amount you want to spend. You pay it straight to Meta or TikTok with your own card.</p>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{SOCIAL_ADS.map((p) => <Card key={p.slug} p={p} />)}</div>
        </div>
      </section>

      <section id="video-add-on" className="relative bg-charcoal text-ivory on-dark py-20 overflow-hidden grain scroll-mt-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_100%,rgba(232,96,26,.25),transparent_55%)]" />
        <div className="container-x relative grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-4">Add-on: AI video ads</p>
            <h2 className="text-4xl md:text-5xl">Give your ads something worth watching.</h2>
            <p className="mt-5 text-ivory/75 leading-relaxed">Add AI video adverts made from your own photos to any ads package. We script, direct and edit them for Facebook, Instagram and TikTok.</p>
            <Link href="/ai-video-ads" data-track="cta_social_ai_ads" className="btn btn-primary mt-8">See AI video ad prices</Link>
          </Reveal>
          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {addOns.map((p) => (
              <Link key={p.slug} href={`/quote?studio=${p.slug}`} className="bg-charcoal p-6 hover:bg-coal transition-colors">
                <h3 className="text-2xl">{p.name}</h3>
                <p className="mt-2 text-orange font-semibold">{p.price}</p>
                <p className="mt-2 text-sm text-ivory/70">{p.oneLine}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x max-w-4xl">
          <h2 className="text-4xl mb-8">How it works</h2>
          <dl className="space-y-4 text-charcoal/80">
            {SOCIAL_TERMS.map(([k, v]) => (
              <div key={k} className="grid sm:grid-cols-[10rem_1fr] gap-1 sm:gap-6 border-b border-charcoal/10 pb-4">
                <dt className="font-semibold text-charcoal">{k}</dt>
                <dd className="leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FaqList faqs={SOCIAL_FAQS} />

      <CtaBand
        heading="READY TO BE SEEN ONLINE?"
        text="Tell us about your business and your goals. We will recommend the right package and confirm the price in writing."
        waMessage={WA_SOCIAL}
        quoteHref="/quote?studio=social-growth"
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(studioServiceSchema({ name: "Social media management", serviceType: "Social media management", description: DESCRIPTION, path: "/social-media", packages: SOCIAL_MANAGEMENT })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ ...studioServiceSchema({ name: "Social ads management", serviceType: "Social media advertising management", description: DESCRIPTION, path: "/social-media", packages: SOCIAL_ADS }), "@id": `${siteUrl()}/social-media#ads-service` }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(SOCIAL_FAQS)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema([["Home", "/"], ["Social Media & Ads", "/social-media"]])) }} />
    </>
  );
}
