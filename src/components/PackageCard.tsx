import Link from "next/link";
import type { Package } from "@/lib/packages";

export function PackageCard({ p }: { p: Package }) {
  return (
    <article className={`flex flex-col p-7 border ${p.featured ? "bg-olive-dark text-ivory border-olive-dark" : "bg-white border-charcoal/15"}`}>
      {p.featured && <p className="text-[0.65rem] tracking-[0.22em] uppercase font-semibold text-orange mb-2">Most popular</p>}
      <h3 className="text-3xl">{p.name}</h3>
      <p className={`mt-3 text-2xl font-semibold ${p.featured ? "text-orange" : "text-orange-deep"}`}>
        {p.price}{p.unit && <span className="text-sm font-medium opacity-75"> {p.unit}</span>}
      </p>
      {p.setup && <p className="text-sm mt-1 opacity-75">plus {p.setup} once-off setup</p>}
      <p className="mt-4 text-sm leading-relaxed opacity-85">{p.oneLine}</p>
      <ul className="mt-5 space-y-2 text-sm flex-1">
        {p.includes.map((d) => <li key={d} className="flex gap-2"><span className={p.featured ? "text-orange" : "text-olive-deep"}>✓</span><span className="opacity-90">{d}</span></li>)}
      </ul>
      {p.turnaround && <p className="mt-5 text-xs uppercase tracking-[0.14em] opacity-70">Ready in {p.turnaround}</p>}
      <Link href={`/quote?studio=${p.slug}`} data-track={`quote_${p.slug}`} className={`btn mt-7 ${p.featured ? "btn-primary" : "btn-outline"}`}>{p.unit ? `Choose ${p.name}` : "Order this advert"}</Link>
    </article>
  );
}
