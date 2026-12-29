import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { PackagesSection } from "@/components/PackagesSection";
import { CITIES, INDUSTRIES, cityDescription, cityFaqs, cityTitle, type City, type Industry } from "@/lib/industries";
import { JOB_PACKAGES } from "@/lib/packages";
import { breadcrumbSchema, faqSchema, packageServiceSchema } from "@/lib/schema";
import { waLink } from "@/lib/site";
import { jsonLd } from "@/lib/util";

export function IndustryCity({ i, c }: { i: Industry; c: City }) {
  const path = `/${i.slug}/${c.slug}`;
  const faqs = cityFaqs(i, c);
  const other = INDUSTRIES.find((x) => x.slug !== i.slug)!;
  const nearby = CITIES.filter((x) => x.slug !== c.slug && x.province === c.province).concat(CITIES.filter((x) => x.slug !== c.slug && x.province !== c.province)).slice(0, 6);
  const wa = `${i.waMessage} We work in ${c.name}.`;
  const service = packageServiceSchema({ name: cityTitle(i, c), description: cityDescription(i, c), path, packages: JOB_PACKAGES, audience: i.name, serviceType: `Marketing for ${i.name}` });
  const ld = { ...service, areaServed: { "@type": "City", name: c.name, containedInPlace: { "@type": "AdministrativeArea", name: c.province, containedInPlace: { "@type": "Country", name: "South Africa" } } } };
  const heading = i.slug === "construction" ? `More building jobs for construction companies in ${c.name}.` : `More installation jobs for solar installers in ${c.name}.`;

  return (
    <>
      <PageHero eyebrow={`${i.menu} · ${c.name}, ${c.province}`} title={heading} text={`${c.about} ${i.slug === "construction" ? c.construction : c.solar}`}>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a href={waLink(wa)} target="_blank" rel="noopener noreferrer" data-track={`${i.slug}_${c.slug}_whatsapp`} className="btn btn-primary">WhatsApp us</a>
          <a href="#packages" className="btn btn-ghost">See packages</a>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="container-x grid md:grid-cols-12 gap-10">
          <Reveal className="md:col-span-6">
            <p className="eyebrow mb-4">Found where you work</p>
            <h2 className="text-4xl md:text-5xl">Your adverts and Google listing, set to {c.name}.</h2>
            <p className="mt-5 text-lg text-charcoal/80 leading-relaxed">When people in {c.name} search for {i.searchTerms}, they look for someone close by with real work to show. We set up your website and Google Business Profile with the areas you cover, and we show your adverts only to people in those areas, so you don&apos;t pay to reach customers you can&apos;t serve.</p>
            <p className="mt-4 text-charcoal/75 leading-relaxed">We are based in Bloemhof, North West, and do everything online. You send us photos of your work on WhatsApp and we do the rest.</p>
          </Reveal>
          <Reveal className="md:col-span-6" delay={0.1}>
            <div className="bg-sand p-8">
              <h3 className="text-2xl mb-4">Areas we can target in and around {c.name}</h3>
              <ul className="grid grid-cols-2 gap-2 text-charcoal/80">
                {c.areas.map((a) => <li key={a} className="flex gap-2"><span className="text-olive-deep">—</span>{a}</li>)}
              </ul>
              <p className="mt-5 text-sm text-charcoal/65">You choose the exact areas. These are examples.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-sand">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">What we run for you</p>
            <h2 className="text-4xl md:text-5xl max-w-3xl">Everything that gets {i.name} in {c.name} found and called.</h2>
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

      <FaqList faqs={faqs} heading={`Questions from ${i.name} in ${c.name}`} />

      <section className="pb-20">
        <div className="container-x">
          <h2 className="text-3xl">We also work with {i.name} in</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {nearby.map((x) => <Link key={x.slug} href={`/${i.slug}/${x.slug}`} className="btn btn-outline">{x.name}</Link>)}
            <Link href={`/${i.slug}`} className="btn btn-outline">All of South Africa</Link>
          </div>
          <p className="mt-8 text-charcoal/75">Also a {other.slug === "solar" ? "solar installer" : "construction company"} in {c.name}? See <Link href={`/${other.slug}/${c.slug}`} className="underline underline-offset-4">marketing for {other.name} in {c.name}</Link>.</p>
        </div>
      </section>

      <CtaBand heading={`READY FOR MORE JOBS IN ${c.name.toUpperCase()}?`} text="Tell us what you do and the areas you cover. We will tell you which package fits and confirm it in writing." waMessage={wa} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema([["Home", "/"], [i.menu, `/${i.slug}`], [c.name, path]])) }} />
    </>
  );
}
