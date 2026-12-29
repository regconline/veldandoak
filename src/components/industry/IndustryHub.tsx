import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { PackagesSection } from "@/components/PackagesSection";
import { CITIES, type Industry } from "@/lib/industries";
import { JOB_PACKAGES } from "@/lib/packages";
import { breadcrumbSchema, faqSchema, packageServiceSchema } from "@/lib/schema";
import { waLink } from "@/lib/site";
import { jsonLd } from "@/lib/util";

export function IndustryHub({ i }: { i: Industry }) {
  const path = `/${i.slug}`;
  return (
    <>
      <PageHero eyebrow={`${i.menu} · South Africa`} title={i.h1} text={i.intro}>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a href={waLink(i.waMessage)} target="_blank" rel="noopener noreferrer" data-track={`${i.slug}_hero_whatsapp`} className="btn btn-primary">WhatsApp us</a>
          <a href="#packages" className="btn btn-ghost">See packages</a>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">What gets in the way</p>
            <h2 className="text-4xl md:text-5xl max-w-3xl">Good work alone doesn&apos;t fill the diary.</h2>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-3 gap-8">
            {i.problems.map(([t, d]) => (
              <div key={t} className="border-t border-charcoal/25 pt-5">
                <h3 className="text-2xl">{t}</h3>
                <p className="mt-2 text-charcoal/75 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-sand">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">What we run for you</p>
            <h2 className="text-4xl md:text-5xl max-w-3xl">Everything that gets {i.name} found and called.</h2>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-charcoal/15 border border-charcoal/15">
            {i.runs.map(([t, d]) => (
              <div key={t} className="bg-ivory p-7">
                <h3 className="text-2xl">{t}</h3>
                <p className="mt-2 text-sm text-charcoal/75 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PackagesSection showLink />

      <section className="py-20 bg-charcoal text-ivory on-dark">
        <div className="container-x">
          <p className="eyebrow mb-4">Where we work</p>
          <h2 className="text-4xl md:text-5xl max-w-3xl">For {i.name} anywhere in South Africa.</h2>
          <p className="mt-4 max-w-2xl text-ivory/75">Everything is done online, so your town doesn&apos;t matter. These are the cities we set up most often. Your adverts and Google listing cover the exact areas you work in.</p>
          <ul className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {CITIES.map((c) => (
              <li key={c.slug}>
                <Link href={`${path}/${c.slug}`} className="block border border-white/15 px-4 py-3 hover:bg-white/5">
                  <span className="block text-lg">{c.name}</span>
                  <span className="block text-xs text-ivory/60">{c.province}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x max-w-4xl">
          <p className="eyebrow mb-4">Getting started</p>
          <h2 className="text-4xl md:text-5xl">What to send us.</h2>
          <ul className="mt-8 space-y-3 text-charcoal/80">
            {i.send.map((x) => <li key={x} className="flex gap-3"><span className="text-olive-deep">✓</span><span>{x}</span></li>)}
          </ul>
        </div>
      </section>

      <FaqList faqs={i.faqs} heading="Common questions" />

      <CtaBand heading="READY FOR MORE JOBS?" text="Tell us what you do and where you work. We will tell you which package fits and confirm it in writing." waMessage={i.waMessage} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(packageServiceSchema({ name: i.title, description: i.description, path, packages: JOB_PACKAGES, audience: i.name, serviceType: `Marketing for ${i.name}` })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(i.faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema([["Home", "/"], [i.menu, path]])) }} />
    </>
  );
}
