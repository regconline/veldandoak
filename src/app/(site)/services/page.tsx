import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { AiStudioTeaser } from "@/components/AiStudioTeaser";
import { SocialTeaser } from "@/components/SocialTeaser";
import { ONLINE_SERVICES } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "Services", description: "AI video adverts, monthly content, social media management and ads management for businesses across South Africa, all delivered online by VELD AND OAK.", path: "/services" });
export const revalidate = 60;

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Content that works as hard as you do." text="Four services, all delivered online. Nobody needs to visit your business." />
      <section className="py-20">
        <div className="container-x space-y-px bg-charcoal/15 border border-charcoal/15">
          {ONLINE_SERVICES.map((s, i) => (
            <Reveal key={s.name} className="bg-ivory p-8 md:p-12 grid md:grid-cols-12 gap-8">
              <div className="md:col-span-5"><span className="font-display text-5xl text-orange-deep">0{i + 1}</span><h2 className="text-4xl md:text-5xl mt-3">{s.name}</h2><p className="mt-3 text-olive-deep font-medium">{s.from}</p></div>
              <div className="md:col-span-7">
                <p className="text-lg text-charcoal/80 leading-relaxed">{s.text}</p>
                <Link href={s.href} className="btn btn-outline mt-8">{s.cta}</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <AiStudioTeaser />
      <SocialTeaser />
      <CtaBand />
    </>
  );
}
