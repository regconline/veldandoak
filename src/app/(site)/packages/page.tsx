import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { FaqList } from "@/components/FaqList";
import { PackageCard } from "@/components/PackageCard";
import { PackagesSection } from "@/components/PackagesSection";
import { JOB_PACKAGES, PACKAGE_FAQS, PACKAGE_TERMS, PARTS, VIDEO_ADDONS, ALL_PACKAGES } from "@/lib/packages";
import { breadcrumbSchema, faqSchema, packageServiceSchema } from "@/lib/schema";
import { waLink } from "@/lib/site";
import { jsonLd } from "@/lib/util";

const DESCRIPTION =
  "Three monthly packages that bring South African construction companies and solar installers more calls and paying jobs: Get Found from R4,950, Get Leads from R8,950 and Get Booked from R14,950 a month. You pay your own ad spend. No VAT added.";

export const metadata: Metadata = pageMeta({ title: "Packages & Pricing", description: DESCRIPTION, path: "/packages" });

const WA_PKG = "Hello VELD AND OAK. I run a construction or solar business and would like more calls and jobs. My business is:";

export default function Packages() {
  return (
    <>
      <PageHero eyebrow="Packages & pricing" title="Three packages. One job: bring you paying work." text="We set up your website, Google listing, social media and adverts, then keep them working every month. You stay on site. We handle the rest.">
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a href="#packages" className="btn btn-primary">See the packages</a>
          <a href={waLink(WA_PKG)} target="_blank" rel="noopener noreferrer" data-track="packages_hero_whatsapp" className="btn btn-ghost">WhatsApp us</a>
        </div>
        <p className="mt-6 text-sm text-ivory/65">Prices in South African Rand. No VAT added. Ad spend is yours to choose and pay.</p>
      </PageHero>

      <PackagesSection />

      <section className="py-20 bg-sand">
        <div className="container-x">
          <h2 className="text-4xl mb-8">Compare the packages</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse min-w-[620px]">
              <thead>
                <tr className="border-b-2 border-charcoal">
                  <th scope="col" className="text-left py-3 pr-4">&nbsp;</th>
                  {JOB_PACKAGES.map((p) => <th key={p.slug} scope="col" className="text-left py-3 pr-4">{p.name}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-charcoal/15"><th scope="row" className="text-left py-3 pr-4 font-medium">Monthly fee</th>{JOB_PACKAGES.map((p) => <td key={p.slug} className="py-3 pr-4 font-semibold">{p.price}</td>)}</tr>
                <tr className="border-b border-charcoal/15"><th scope="row" className="text-left py-3 pr-4 font-medium">Once-off setup</th>{JOB_PACKAGES.map((p) => <td key={p.slug} className="py-3 pr-4">{p.setup}</td>)}</tr>
                {PARTS.map((part) => (
                  <tr key={part.name} className="border-b border-charcoal/15">
                    <th scope="row" className="text-left py-3 pr-4 font-medium">{part.name}</th>
                    {part.in.map((on, i) => <td key={i} className="py-3 pr-4">{on ? <span className="text-olive-deep" aria-label="Included">✓</span> : <span className="text-charcoal/30" aria-label="Not included">—</span>}</td>)}
                  </tr>
                ))}
                <tr><th scope="row" className="text-left py-3 pr-4 font-medium">Ad spend</th>{JOB_PACKAGES.map((p, i) => <td key={p.slug} className="py-3 pr-4">{i === 0 ? "No adverts" : "Your choice, paid by you"}</td>)}</tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="video-adverts" className="py-20 scroll-mt-24">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">Add-on: video adverts</p>
            <h2 className="text-4xl md:text-5xl max-w-3xl">Need an extra video advert?</h2>
            <p className="mt-4 max-w-2xl text-charcoal/75">Add one to any package, or order one on its own. Made from your site or installation photos, ready for Facebook, Instagram, TikTok and WhatsApp.</p>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 gap-5 max-w-4xl">{VIDEO_ADDONS.map((p) => <PackageCard key={p.slug} p={p} />)}</div>
        </div>
      </section>

      <section className="py-20 bg-sand">
        <div className="container-x max-w-4xl">
          <h2 className="text-4xl mb-8">How it works</h2>
          <dl className="space-y-4 text-charcoal/80">
            {PACKAGE_TERMS.map(([k, v]) => (
              <div key={k} className="grid sm:grid-cols-[11rem_1fr] gap-1 sm:gap-6 border-b border-charcoal/10 pb-4">
                <dt className="font-semibold text-charcoal">{k}</dt>
                <dd className="leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FaqList faqs={PACKAGE_FAQS} />

      <CtaBand heading="READY FOR MORE PAYING JOBS?" text="Tell us what you build or install, and where you work. We will tell you which package fits and confirm it in writing." waMessage={WA_PKG} quoteHref="/quote?studio=get-leads" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(packageServiceSchema({ name: "Website, Google, social media and adverts packages", description: DESCRIPTION, path: "/packages", packages: ALL_PACKAGES })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(PACKAGE_FAQS)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema([["Home", "/"], ["Packages & Pricing", "/packages"]])) }} />
    </>
  );
}
