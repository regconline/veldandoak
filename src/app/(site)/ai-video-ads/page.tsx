import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { StudioCard as Card } from "@/components/StudioCard";
import { FaqList } from "@/components/FaqList";
import { AI_ADVERTS, REEL_PACKS, STUDIO_ADDONS, STUDIO_RETAINERS, STUDIO_TERMS, ALL_STUDIO } from "@/lib/aiStudio";
import { AI_FAQS, INDUSTRIES } from "@/lib/aiIndustries";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, studioServiceSchema } from "@/lib/schema";
import { waLink } from "@/lib/site";
import { jsonLd } from "@/lib/util";

const DESCRIPTION =
  "AI video production for South African businesses. We turn your photos into scripted video adverts and reels for Facebook, Instagram, TikTok and WhatsApp. From R2,950, delivered online anywhere in South Africa.";

export const metadata: Metadata = pageMeta({
  title: "AI Video Production in South Africa | AI Video Ads",
  description: DESCRIPTION,
  path: "/ai-video-ads",
});

const WA_AI = "Hello VELD AND OAK. I would like an AI video advert for my business. Here is what I want to promote:";

const WHO: [string, string, string?][] = [
  ["Construction and building", "Turn site and project photos into adverts that show what your team builds.", "/ai-video-ads/construction"],
  ["Solar and backup power", "Show your real installations and the packages you sell.", "/ai-video-ads/solar"],
  ["Shops and product brands", "Put your products in motion for launches, specials and online sales."],
  ["Restaurants, takeaways and caterers", "Make your menu and specials look as good as they taste."],
  ["Salons, barbers and beauty", "Show your work, your space and your prices in a short reel."],
  ["Guest houses, venues and property", "Turn room and venue photos into a walk-through advert."],
];

const WHY: [string, string][] = [
  ["No film shoot needed", "We work from photos you already have, so there is no crew, no shoot day and no disruption to your business."],
  ["Scripted for your business", "Every advert has its own concept, script and edit. We do not drop your logo into a template."],
  ["Made for every platform", "Vertical for TikTok, Reels, Shorts and WhatsApp Status, plus 4:5 and landscape from the Signature Ad up."],
  ["Honest AI", "Your products are shown as they really are. No fake reviews, no made-up results and no real people without their signed consent."],
];

const STEPS = [
  ["01", "Send your photos", "Share product or business photos and a short brief about what you want to promote."],
  ["02", "We script and direct", "We write the concept, script and storyboard, then generate and edit every shot."],
  ["03", "Review and refine", "You review a watermarked preview and ask for changes within your revision rounds."],
  ["04", "Post everywhere", "You receive finished files for Facebook, Instagram, TikTok, YouTube Shorts and WhatsApp Status."],
];

export default function AiVideoAds() {
  return (
    <>
      <PageHero
        eyebrow="AI video production · South Africa"
        title="AI video adverts for South African businesses."
        text="Send us photos of your products, projects or premises. We script, direct and edit finished video adverts and reels for Facebook, Instagram, TikTok, YouTube Shorts and WhatsApp Status, from R2,950. Everything runs online, so we work with businesses anywhere in South Africa."
      >
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a href={waLink(WA_AI)} target="_blank" rel="noopener noreferrer" data-track="ai_hero_whatsapp" className="btn btn-primary">WhatsApp us your photos</a>
          <a href="#adverts" className="btn btn-ghost">See advert prices</a>
        </div>
        <p className="mt-6 text-sm text-ivory/65">Prices in South African Rand. No VAT added. You see a watermarked preview before you pay the balance.</p>
      </PageHero>

      <section className="py-16 bg-sand">
        <div className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([n, t, d]) => (
            <Reveal key={n}>
              <span className="font-display text-4xl text-orange-deep">{n}</span>
              <h2 className="text-2xl mt-2">{t}</h2>
              <p className="mt-2 text-sm text-charcoal/75 leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20" aria-labelledby="who-heading">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">Who it is for</p>
            <h2 id="who-heading" className="text-4xl md:text-5xl max-w-3xl">Built for small and growing businesses that need to be seen.</h2>
            <p className="mt-4 max-w-2xl text-charcoal/75">If you have photos of your work and something to sell, we can turn them into an advert. We work with every industry except healthcare, and these are the businesses we make the most adverts for.</p>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-charcoal/15 border border-charcoal/15">
            {WHO.map(([t, d, href]) => (
              <div key={t} className="bg-ivory p-7 flex flex-col">
                <h3 className="text-2xl">{t}</h3>
                <p className="mt-2 text-sm text-charcoal/75 leading-relaxed flex-1">{d}</p>
                {href && <Link href={href} className="mt-4 text-xs font-semibold tracking-[0.18em] uppercase text-orange-deep hover:underline">Adverts for {t.split(" ")[0].toLowerCase()} →</Link>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-charcoal text-ivory on-dark" aria-labelledby="why-heading">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">Why an AI video advert</p>
            <h2 id="why-heading" className="text-4xl md:text-5xl max-w-3xl">A professional advert without a film shoot.</h2>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map(([t, d]) => (
              <div key={t}>
                <h3 className="text-2xl text-orange">{t}</h3>
                <p className="mt-2 text-sm text-ivory/75 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="adverts" className="py-20 scroll-mt-24">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">AI video adverts</p>
            <h2 className="text-4xl md:text-5xl max-w-3xl">Once-off adverts from your photos.</h2>
            <p className="mt-4 max-w-2xl text-charcoal/75">Ready for Facebook, Instagram, TikTok, YouTube Shorts and WhatsApp Status. Every advert is scripted and directed, not a template.</p>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{AI_ADVERTS.map((p) => <Card key={p.slug} p={p} />)}</div>
        </div>
      </section>

      <section id="reels" className="py-20 bg-sand scroll-mt-24">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">Reel packs</p>
            <h2 className="text-4xl md:text-5xl max-w-3xl">Reels for a launch or a sale.</h2>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 gap-5 max-w-4xl">{REEL_PACKS.map((p) => <Card key={p.slug} p={p} />)}</div>
        </div>
      </section>

      <section id="retainers" className="py-20 scroll-mt-24">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">Monthly content retainers</p>
            <h2 className="text-4xl md:text-5xl max-w-3xl">Keep posting every week.</h2>
            <p className="mt-4 max-w-2xl text-charcoal/75">Billed monthly in advance, with a 3-month minimum. You get ready-to-post files with captions and hashtags.</p>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{STUDIO_RETAINERS.map((p) => <Card key={p.slug} p={p} />)}</div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <h2 className="text-3xl md:text-4xl">Adverts for your industry</h2>
          <div className="mt-6 flex flex-wrap gap-4">
            {INDUSTRIES.map((i) => <Link key={i.slug} href={`/ai-video-ads/${i.slug}`} className="btn btn-outline">{i.name}</Link>)}
          </div>
        </div>
      </section>

      <section id="add-ons" className="py-20 bg-sand scroll-mt-24">
        <div className="container-x max-w-4xl">
          <h2 className="text-4xl mb-8">Add-ons</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse min-w-[480px]">
              <thead><tr className="border-b-2 border-charcoal"><th scope="col" className="text-left py-3 pr-4">Add-on</th><th scope="col" className="text-left py-3">Price</th></tr></thead>
              <tbody>
                {STUDIO_ADDONS.map(([a, p]) => (
                  <tr key={a} className="border-b border-charcoal/15 align-top"><td className="py-3 pr-4">{a}</td><td className="py-3 font-medium whitespace-nowrap sm:whitespace-normal">{p}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x max-w-4xl">
          <h2 className="text-4xl mb-8">Studio terms</h2>
          <dl className="space-y-4 text-charcoal/80">
            {STUDIO_TERMS.map(([k, v]) => (
              <div key={k} className="grid sm:grid-cols-[10rem_1fr] gap-1 sm:gap-6 border-b border-charcoal/10 pb-4">
                <dt className="font-semibold text-charcoal">{k}</dt>
                <dd className="leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FaqList faqs={AI_FAQS} />

      <CtaBand
        heading="READY FOR YOUR FIRST AD?"
        text="Send us a few photos and tell us what you want to promote. We will recommend the right package and confirm the price in writing."
        waMessage={WA_AI}
        quoteHref="/quote?studio=signature-ad"
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(studioServiceSchema({ name: "AI video adverts and content", description: DESCRIPTION, path: "/ai-video-ads", packages: ALL_STUDIO })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(AI_FAQS)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema([["Home", "/"], ["AI Video Ads", "/ai-video-ads"]])) }} />
    </>
  );
}
