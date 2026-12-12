import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { PROCESS_STEPS } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "Our Process", description: "How VELD AND OAK works, from brief to delivery: discover, plan, book, create, refine and deliver.", path: "/process" });

export default function Process() {
  return (
    <>
      <PageHero eyebrow="Our process" title="Good content starts long before the camera rolls." text="A clear six-step process so you always know what happens next." />
      <section className="py-20">
        <div className="container-x max-w-4xl">
          {PROCESS_STEPS.map((s, i) => (
            <Reveal key={s.n} delay={0.03} className="grid grid-cols-[4.5rem_1fr] md:grid-cols-[7rem_1fr] gap-4 md:gap-8 py-10 border-t border-charcoal/20 first:border-t-0">
              <span className="font-display text-5xl md:text-7xl text-orange-deep leading-none">{s.n}</span>
              <div><h2 className="font-sans text-sm tracking-[0.22em] font-semibold">{s.title}</h2><p className="mt-3 font-display text-3xl leading-tight">{s.text}</p><p className="mt-4 text-charcoal/70 leading-relaxed">{s.detail}</p></div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
