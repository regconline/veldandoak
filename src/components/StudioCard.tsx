import Link from "next/link";
import type { StudioPackage } from "@/lib/aiStudio";

export function StudioCard({ p, note }: { p: StudioPackage; note?: string }) {
  return (
    <article className={`flex flex-col p-7 border ${p.featured ? "bg-olive-dark text-ivory border-olive-dark" : "bg-white border-charcoal/15"}`}>
      {p.featured && <p className="text-[0.65rem] tracking-[0.22em] uppercase font-semibold text-orange mb-2">Most popular</p>}
      <h3 className="text-3xl">{p.name}</h3>
      <p className={`mt-3 text-2xl font-semibold ${p.featured ? "text-orange" : "text-orange-deep"}`}>
        {p.price}{p.unit && <span className="text-sm font-medium opacity-75"> {p.unit}</span>}
      </p>
      <p className="mt-4 text-sm leading-relaxed opacity-85">{note || p.oneLine}</p>
      <ul className="mt-5 space-y-2 text-sm flex-1">
        {p.includes.map((d) => <li key={d} className="flex gap-2"><span className={p.featured ? "text-orange" : "text-olive-deep"}>✓</span><span className="opacity-90">{d}</span></li>)}
      </ul>
      {p.turnaround && <p className="mt-5 text-xs uppercase tracking-[0.14em] opacity-70">Turnaround: {p.turnaround}</p>}
      <Link href={`/quote?studio=${p.slug}`} data-track={`quote_${p.slug}`} className={`btn mt-7 ${p.featured ? "btn-primary" : "btn-outline"}`}>Request this package</Link>
    </article>
  );
}
