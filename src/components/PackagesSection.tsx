import Link from "next/link";
import { JOB_PACKAGES, MIN_TERM, VALUE_LINE } from "@/lib/packages";
import { PackageCard } from "./PackageCard";
import { Reveal } from "./Reveal";

export function PackagesSection({ id = "packages", showLink = false }: { id?: string; showLink?: boolean }) {
  return (
    <section id={id} className="py-20 md:py-24 scroll-mt-24">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-4">Three packages</p>
          <h2 className="text-4xl md:text-5xl max-w-3xl">Pick the size that fits your construction or solar business.</h2>
          <p className="mt-4 max-w-2xl text-charcoal/75">Each package builds on the one before it. You pay your own ad spend straight to Meta, Google or TikTok, any amount you choose. Minimum term: {MIN_TERM}.</p>
        </Reveal>
        <div className="mt-10 grid md:grid-cols-3 gap-5">{JOB_PACKAGES.map((p) => <PackageCard key={p.slug} p={p} />)}</div>
        <div className="mt-10 bg-charcoal text-ivory on-dark p-7 md:p-9">
          <p className="text-xl md:text-2xl leading-snug">{VALUE_LINE}</p>
        </div>
        {showLink && <Link href="/packages" className="inline-block mt-8 underline underline-offset-4 text-olive-deep">See the full comparison, video adverts and terms</Link>}
      </div>
    </section>
  );
}
