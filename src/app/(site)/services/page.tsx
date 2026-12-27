import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { AiStudioTeaser } from "@/components/AiStudioTeaser";
import { SocialTeaser } from "@/components/SocialTeaser";
import { getServices } from "@/lib/data";

export const metadata: Metadata = pageMeta({ title: "Services", description: "AI video adverts, video production, photography and content creation for businesses across South Africa, from VELD AND OAK in Bloemhof, North West.", path: "/services" });
export const revalidate = 60;

export default async function Services() {
  const services = await getServices();
  const main = services.filter((s) => s.slug !== "specialist-services");
  const spec = services.find((s) => s.slug === "specialist-services");
  return (
    <>
      <PageHero eyebrow="Services" title="Content that works as hard as you do." text="Three disciplines, planned and delivered together or on their own." />
      <section className="py-20">
        <div className="container-x space-y-px bg-charcoal/15 border border-charcoal/15">
          {main.map((s, i) => (
            <Reveal key={s.id} className="bg-ivory p-8 md:p-12 grid md:grid-cols-12 gap-8">
              <div className="md:col-span-5"><span className="font-display text-5xl text-orange-deep">0{i + 1}</span><h2 className="text-4xl md:text-5xl mt-3">{s.name}</h2>{s.tagline && <p className="mt-3 text-olive-deep font-medium">{s.tagline}</p>}</div>
              <div className="md:col-span-7">
                <p className="text-lg text-charcoal/80 leading-relaxed">{s.summary}</p>
                <ul className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-charcoal/75">{(s.offerings || []).map((o) => <li key={o} className="flex gap-2"><span className="text-olive-deep">—</span>{o}</li>)}</ul>
                <Link href={`/services/${s.slug}`} className="btn btn-outline mt-8">{s.cta_label || "Learn more"}</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <AiStudioTeaser />
      <SocialTeaser />
      {spec && (
        <section className="bg-sand py-20">
          <div className="container-x max-w-4xl">
            <Reveal>
              <p className="eyebrow mb-4">Specialist services</p>
              <h2 className="text-4xl md:text-5xl">{spec.name}</h2>
              <p className="mt-5 text-lg text-charcoal/80 leading-relaxed">{spec.summary}</p>
              <ul className="mt-6 space-y-2 text-charcoal/75">{(spec.offerings || []).map((o) => <li key={o} className="flex gap-2"><span className="text-olive-deep">—</span>{o}</li>)}</ul>
              <p className="mt-6 text-sm text-charcoal/65 border-l-2 border-orange-deep pl-4">Specialist services such as aerial photography and videography are delivered only through appropriately licensed partners and subject to availability. VELD AND OAK does not claim any aviation licence of its own.</p>
              <Link href="/quote" className="btn btn-primary mt-8">{spec.cta_label || "Ask about specialist services"}</Link>
            </Reveal>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
