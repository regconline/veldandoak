import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { PackagesSection } from "@/components/PackagesSection";
import { JOB_PACKAGES, PARTS } from "@/lib/packages";

export const metadata: Metadata = pageMeta({ title: "Services", description: "Website, Google Business Profile, Facebook and Instagram posts, adverts, lead follow-ups and reviews, run for you every month by VELD AND OAK. Built for construction companies and solar installers across South Africa.", path: "/services" });

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Everything that brings in the calls, in one place." text="Builders and solar installers are on site all day, with no time for websites, posts and adverts. We run all of it for you every month, so customers find you and contact you." />
      <section className="py-20">
        <div className="container-x space-y-px bg-charcoal/15 border border-charcoal/15">
          {PARTS.map((s, i) => (
            <Reveal key={s.name} className="bg-ivory p-8 md:p-10 grid md:grid-cols-12 gap-6">
              <div className="md:col-span-5"><span className="font-display text-4xl text-orange-deep">{String(i + 1).padStart(2, "0")}</span><h2 className="text-3xl md:text-4xl mt-2">{s.name}</h2></div>
              <div className="md:col-span-7">
                <p className="text-lg text-charcoal/80 leading-relaxed">{s.text}</p>
                <p className="mt-3 text-sm font-semibold text-olive-deep">In: {JOB_PACKAGES.filter((_, k) => s.in[k]).map((p) => p.name).join(", ")}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="container-x mt-8"><Link href="/packages#video-adverts" className="underline underline-offset-4 text-olive-deep">Need an extra video advert? See the add-on</Link></div>
      </section>
      <div className="bg-sand"><PackagesSection showLink /></div>
      <CtaBand />
    </>
  );
}
