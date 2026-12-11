import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { AI_ADVERTS, REEL_PACKS, STUDIO_ADDONS, STUDIO_RETAINERS, STUDIO_TERMS, type StudioPackage } from "@/lib/aiStudio";

export const metadata: Metadata = {
  title: "AI Video Adverts & Content Pricing",
  description: "AI video adverts made from your own photos, from R2,950, plus reel packs and monthly content retainers from R8,950 a month. VELD AND OAK AI Content Studio.",
  alternates: { canonical: "/ai-video-ads" },
};

const STEPS = [
  ["01", "Send your photos", "Share product or business photos and a short brief about what you want to promote."],
  ["02", "We script and direct", "We write the concept, script and storyboard, then generate and edit every shot."],
  ["03", "Review and refine", "You review a watermarked preview and ask for changes within your revision rounds."],
  ["04", "Post everywhere", "You receive finished files for Facebook, Instagram, TikTok, YouTube Shorts and WhatsApp Status."],
];

function Card({ p }: { p: StudioPackage }) {
  return (
    <article className={`flex flex-col p-7 border ${p.featured ? "bg-olive-dark text-ivory border-olive-dark" : "bg-white border-charcoal/15"}`}>
      {p.featured && <p className="text-[0.65rem] tracking-[0.22em] uppercase font-semibold text-orange mb-2">Most popular</p>}
      <h3 className="text-3xl">{p.name}</h3>
      <p className={`mt-3 text-2xl font-semibold ${p.featured ? "text-orange" : "text-orange-deep"}`}>
        {p.price}{p.unit && <span className="text-sm font-medium opacity-75"> {p.unit}</span>}
      </p>
      <p className="mt-4 text-sm leading-relaxed opacity-85">{p.oneLine}</p>
      <ul className="mt-5 space-y-2 text-sm flex-1">
        {p.includes.map((d) => <li key={d} className="flex gap-2"><span className={p.featured ? "text-orange" : "text-olive-deep"}>✓</span><span className="opacity-90">{d}</span></li>)}
      </ul>
      {p.turnaround && <p className="mt-5 text-xs uppercase tracking-[0.14em] opacity-70">Turnaround: {p.turnaround}</p>}
      <Link href={`/quote?studio=${p.slug}`} data-track={`quote_${p.slug}`} className={`btn mt-7 ${p.featured ? "btn-primary" : "btn-outline"}`}>Request this package</Link>
    </article>
  );
}

export default function AiVideoAds() {
  return (
    <>
      <PageHero
        eyebrow="AI Content Studio"
        title="Your photos, turned into adverts that sell."
        text="Send us your product or business photos and get back finished video adverts and reels, scripted, directed and edited for social media. Prices are in South African Rand, with no VAT added."
      >
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a href="#adverts" className="btn btn-primary">See advert prices</a>
          <a href="#retainers" className="btn btn-ghost">Monthly content plans</a>
        </div>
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

      <CtaBand heading="READY FOR YOUR FIRST AD?" text="Tell us what you want to promote and we will recommend the right package and confirm it in writing." />
    </>
  );
}
