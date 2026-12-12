import Link from "next/link";
import { AI_ADVERTS, STUDIO_RETAINERS } from "@/lib/aiStudio";
import { Reveal } from "./Reveal";

export function AiStudioTeaser() {
  const rows = [...AI_ADVERTS.slice(0, 3), STUDIO_RETAINERS[0]];
  return (
    <section className="relative bg-charcoal text-ivory on-dark py-20 overflow-hidden grain">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_100%,rgba(232,96,26,.25),transparent_55%)]" />
      <div className="container-x relative grid gap-10 lg:grid-cols-12 items-center">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-4">New: AI Content Studio</p>
          <h2 className="text-4xl md:text-5xl">AI video adverts for South African businesses.</h2>
          <p className="mt-5 text-ivory/75 leading-relaxed">Send us your product or business photos and get back finished adverts and reels for Facebook, Instagram, TikTok and WhatsApp, from R2,950. We work online with businesses anywhere in South Africa.</p>
          <Link href="/ai-video-ads" data-track="cta_ai_studio" className="btn btn-primary mt-8">See AI Studio pricing</Link>
        </Reveal>
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {rows.map((p) => (
            <Link key={p.slug} href={`/ai-video-ads#${p.unit ? "retainers" : "adverts"}`} className="bg-charcoal p-6 hover:bg-coal transition-colors">
              <h3 className="text-2xl">{p.name}</h3>
              <p className="mt-2 text-orange font-semibold">{p.unit ? "From " : ""}{p.price}{p.unit ? ` ${p.unit}` : ""}</p>
              <p className="mt-2 text-sm text-ivory/70">{p.oneLine}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
