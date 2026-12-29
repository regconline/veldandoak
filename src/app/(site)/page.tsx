import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { PackagesSection } from "@/components/PackagesSection";
import type { Metadata } from "next";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, pageMeta } from "@/lib/seo";
import { SampleFrame } from "@/components/SampleFrame";
import { content, getPortfolio, getSettings, getTestimonials } from "@/lib/data";
import { PROCESS_STEPS, SHOW_PORTFOLIO } from "@/lib/site";
import { PARTS } from "@/lib/packages";
import { INDUSTRIES } from "@/lib/industries";
import { SAMPLE_PORTFOLIO } from "@/lib/samples";
import { publicStorageUrl } from "@/lib/supabase/server";
import { paragraphs } from "@/lib/util";

export const revalidate = 60;
export const metadata: Metadata = pageMeta({ title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path: "/", absoluteTitle: true });

export default async function Home() {
  const [settings, portfolio, testimonials] = await Promise.all([getSettings(), SHOW_PORTFOLIO ? getPortfolio() : Promise.resolve([]), getTestimonials()]);
  const hero = (settings.hero || {}) as { video_url?: string };
  const featured = portfolio.filter((p) => p.featured).concat(portfolio.filter((p) => !p.featured)).slice(0, 6);
  return (
    <>
      <Hero headline={content(settings, "content.home.hero_headline")} text={content(settings, "content.home.hero_text")} videoUrl={hero.video_url || undefined} />

      <section className="py-20 bg-sand" aria-labelledby="who-heading">
        <div className="container-x">
          <Reveal><p className="eyebrow mb-4">Who we work with</p><h2 id="who-heading" className="text-4xl md:text-5xl max-w-3xl">Two industries. Anywhere in South Africa.</h2></Reveal>
          <div className="mt-10 grid md:grid-cols-2 gap-5">
            {INDUSTRIES.map((i) => (
              <Link key={i.slug} href={`/${i.slug}`} data-track={`home_${i.slug}`} className="group block bg-ivory border border-charcoal/15 p-8 md:p-10 hover:border-orange-deep transition-colors">
                <h3 className="text-3xl md:text-4xl">{i.slug === "construction" ? "Construction companies" : "Solar installers"}</h3>
                <p className="mt-3 text-charcoal/75 leading-relaxed">{i.intro.split(". ")[0]}.</p>
                <span className="mt-6 inline-block text-xs font-semibold tracking-[0.18em] uppercase text-orange-deep group-hover:underline">See how we help {i.name} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-5">
            <p className="eyebrow mb-4">Who we are</p>
            <h2 className="text-4xl md:text-6xl">{content(settings, "content.home.intro_heading")}</h2>
          </Reveal>
          <Reveal className="md:col-span-7 md:pt-10" delay={0.1}>
            {paragraphs(content(settings, "content.home.intro")).map((p, i) => <p key={i} className="text-lg leading-relaxed text-charcoal/80 mb-5">{p}</p>)}
            <Link href="/about" className="btn btn-outline mt-3">About Us</Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="container-x">
          <Reveal><p className="eyebrow mb-4">What we run for you</p><h2 className="text-4xl md:text-5xl mb-14 max-w-3xl">Everything that gets your phone ringing.</h2></Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-charcoal/15 border border-charcoal/15">
            {PARTS.slice(0, 8).map((s, i) => (
              <Reveal key={s.name} delay={(i % 4) * 0.06} className="bg-ivory p-7 flex flex-col">
                <h3 className="text-2xl">{s.name}</h3>
                <p className="mt-3 text-sm text-charcoal/75 leading-relaxed">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PackagesSection showLink />

      {SHOW_PORTFOLIO && <section className="py-24 md:py-32">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div><p className="eyebrow mb-4">Featured work</p><h2 className="text-4xl md:text-5xl">Selected projects</h2></div>
            <Link href="/portfolio" className="btn btn-outline">View Portfolio</Link>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
            {featured.length > 0
              ? featured.map((p, i) => (
                  <Reveal key={p.id} delay={i * 0.05}>
                    <Link href={`/portfolio/${p.slug}`} className="group block">
                      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                        {p.cover_image_path ? <Image src={publicStorageUrl(p.cover_image_path)} alt={p.title} fill sizes="(max-width:768px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /> : <SampleFrame seed={i} className="absolute inset-0" />}
                      </div>
                      <p className="mt-3 text-xs tracking-[0.18em] uppercase text-olive-deep">{p.portfolio_categories?.name}</p>
                      <h3 className="text-2xl mt-1">{p.title}</h3>
                    </Link>
                  </Reveal>
                ))
              : SAMPLE_PORTFOLIO.map((p, i) => (
                  <Reveal key={p.slug} delay={i * 0.05}>
                    <div><SampleFrame seed={i} label={p.title} className="aspect-[4/3]" /><p className="mt-3 text-xs tracking-[0.18em] uppercase text-olive-deep">{p.category}</p><h3 className="text-2xl mt-1">{p.title}</h3></div>
                  </Reveal>
                ))}
          </div>
          {featured.length === 0 && <p className="mt-6 text-sm text-charcoal/60">Sample frames shown while our first client projects are being published. They are not client work.</p>}
        </div>
      </section>}

      <section className="bg-charcoal text-ivory on-dark py-24 md:py-32">
        <div className="container-x">
          <Reveal className="max-w-3xl"><p className="eyebrow mb-4">Our process</p><h2 className="text-4xl md:text-6xl">Good Content Starts With a Clear Plan.</h2></Reveal>
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {PROCESS_STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06}>
                <div className="border-t border-white/20 pt-6">
                  <span className="font-display text-orange text-4xl">{s.n}</span>
                  <h3 className="font-sans text-sm tracking-[0.2em] font-semibold mt-3">{s.title}</h3>
                  <p className="mt-3 text-ivory/70 leading-relaxed">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Link href="/process" className="btn btn-ghost mt-14">See how we work</Link>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="bg-sand py-24">
          <div className="container-x">
            <Reveal><p className="eyebrow mb-4">Client words</p><h2 className="text-4xl md:text-5xl mb-12">What clients say</h2></Reveal>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((t) => (
                <figure key={t.id} className="bg-ivory p-8 border border-charcoal/10">
                  <blockquote className="font-display text-2xl leading-snug">“{t.quote}”</blockquote>
                  <figcaption className="mt-5 text-sm text-charcoal/70">{t.client_name}{t.business_name ? `, ${t.business_name}` : ""}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand heading={content(settings, "content.home.cta_heading")} text={content(settings, "content.home.cta_text")} />
    </>
  );
}
