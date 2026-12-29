import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { content, getSettings } from "@/lib/data";
import { AUDIENCES, SITE } from "@/lib/site";
import { paragraphs } from "@/lib/util";

export const metadata: Metadata = pageMeta({ title: "About Us", description: "VELD AND OAK (Pty) Ltd runs websites, Google listings, social media and adverts that bring South African construction companies and solar installers more calls and paying jobs. Based in Bloemhof, North West, working nationwide.", path: "/about" });
export const revalidate = 60;

const SYMBOLS = [
  ["The Veld", "Open land, honest light and room to grow. The place our work starts."],
  ["The Oak", "Strength, patience and longevity. Work built to last."],
  ["The Acacia", "A South African landmark: resilient, rooted and recognisable."],
  ["The Mountain", "Ambition and perspective. The long view on every project."],
  ["The Rising Sun", "A new day and a new chapter for businesses telling their story."],
];

export default async function About() {
  const s = await getSettings();
  return (
    <>
      <PageHero eyebrow="About us" title="Rooted in the veld. Built to last." text="Websites, Google listings, social media and adverts that bring in paying work, done online." />
      <section className="py-24">
        <div className="container-x grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-5"><p className="eyebrow mb-4">Our story</p><h2 className="text-4xl md:text-5xl">Good work deserves a full order book.</h2></Reveal>
          <Reveal className="md:col-span-7" delay={0.1}>{paragraphs(content(s, "content.about.story")).map((p, i) => <p key={i} className="text-lg leading-relaxed text-charcoal/80 mb-5">{p}</p>)}</Reveal>
        </div>
      </section>

      <section className="bg-charcoal text-ivory on-dark py-24">
        <div className="container-x grid md:grid-cols-12 gap-12 items-center">
          <Reveal className="md:col-span-4 flex justify-center"><Image src="/brand/logo-full.png" alt="VELD AND OAK logo" width={1123} height={790} style={{ width: 280, height: "auto" }} /></Reveal>
          <div className="md:col-span-8">
            <Reveal><p className="eyebrow mb-4">Our identity</p><h2 className="text-4xl md:text-5xl mb-10">What the logo stands for</h2></Reveal>
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-7">
              {SYMBOLS.map(([t, d], i) => <Reveal key={t} delay={i * 0.05}><h3 className="font-sans text-sm tracking-[0.2em] uppercase text-orange font-semibold">{t}</h3><p className="mt-2 text-ivory/75 leading-relaxed">{d}</p></Reveal>)}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x grid md:grid-cols-12 gap-12 items-start">
          <Reveal className="md:col-span-4">
            <div className="aspect-[4/5] bg-sand border border-charcoal/10 grid place-items-center text-center p-6 text-sm text-charcoal/50">Founder portrait to be added</div>
          </Reveal>
          <Reveal className="md:col-span-8" delay={0.1}>
            <p className="eyebrow mb-4">{SITE.directorTitle}</p>
            <h2 className="text-4xl md:text-5xl">{SITE.director}</h2>
            <p className="mt-6 text-lg leading-relaxed text-charcoal/80 max-w-2xl">{content(s, "content.about.founder")}</p>
            <p className="mt-6 text-sm text-charcoal/60">{SITE.legalName} · Registration {SITE.registration} · Established {SITE.established}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="container-x grid md:grid-cols-3 gap-10">
          {[["Our vision", content(s, "content.about.vision")], ["Our mission", content(s, "content.about.mission")]].map(([t, d]) => (
            <Reveal key={t}><h3 className="text-3xl">{t}</h3><p className="mt-4 text-charcoal/80 leading-relaxed">{d}</p></Reveal>
          ))}
          <Reveal delay={0.1}><h3 className="text-3xl">Our values</h3><ul className="mt-4 space-y-2 text-charcoal/80">{content(s, "content.about.values").split("\n").filter(Boolean).map((v) => <li key={v} className="flex gap-2"><span className="text-olive-deep">—</span>{v}</li>)}</ul></Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <Reveal><p className="eyebrow mb-4">Who we work with</p><h2 className="text-4xl md:text-5xl mb-12">Built for businesses that are busy doing the work.</h2></Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AUDIENCES.map((a, i) => <Reveal key={a.title} delay={i * 0.04}><div className="border-t border-charcoal/25 pt-4 h-full"><h3 className="text-2xl">{a.title}</h3><p className="mt-2 text-sm text-charcoal/70 leading-relaxed">{a.text}</p></div></Reveal>)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
