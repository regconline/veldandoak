"use client";
import Link from "next/link";
import { useState } from "react";
import type { Pkg } from "@/lib/types";

const TABS = [["photography", "Photography"], ["video", "Video Production"], ["retainer", "Monthly Retainers"]] as const;

export function PackageTabs({ packages }: { packages: Pkg[] }) {
  const [tab, setTab] = useState<string>("photography");
  const list = packages.filter((p) => p.category === tab);
  return (
    <div>
      <div role="tablist" aria-label="Package categories" className="flex flex-wrap gap-2 border-b border-charcoal/20">
        {TABS.map(([k, label]) => (
          <button key={k} role="tab" id={`tab-${k}`} aria-selected={tab === k} aria-controls="pkg-panel" onClick={() => setTab(k)}
            className={`px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase border-b-2 -mb-px transition-colors ${tab === k ? "border-orange-deep text-charcoal" : "border-transparent text-charcoal/55 hover:text-charcoal"}`}>{label}</button>
        ))}
      </div>
      <div id="pkg-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((p) => (
          <article key={p.id} className={`flex flex-col p-7 border ${p.is_featured ? "bg-olive-dark text-ivory border-olive-dark" : "bg-white border-charcoal/15"}`}>
            {p.is_featured && <p className="text-[0.65rem] tracking-[0.22em] uppercase font-semibold text-orange mb-2">Recommended</p>}
            <h3 className="text-3xl">{p.name}</h3>
            <p className={`mt-3 text-xl font-semibold ${p.is_featured ? "text-orange" : "text-orange-deep"}`}>{p.price_label}</p>
            {p.price_note && <p className="text-xs mt-1 opacity-70">{p.price_note}</p>}
            {p.summary && <p className="mt-4 text-sm leading-relaxed opacity-85">{p.summary}</p>}
            <ul className="mt-5 space-y-2 text-sm flex-1">
              {p.deliverables.map((d) => <li key={d} className="flex gap-2"><span className={p.is_featured ? "text-orange" : "text-olive-deep"}>✓</span><span className="opacity-90">{d}</span></li>)}
            </ul>
            <Link href={`/quote?package=${p.slug}`} data-track={`quote_${p.slug}`} className={`btn mt-7 ${p.is_featured ? "btn-primary" : "btn-outline"}`}>Request a Quote</Link>
          </article>
        ))}
      </div>
      {tab === "retainer" && (
        <div className="mt-14 overflow-x-auto">
          <table className="w-full text-sm border-collapse min-w-[560px]">
            <caption className="text-left font-display text-3xl mb-4">Compare retainers</caption>
            <thead><tr className="border-b-2 border-charcoal"><th className="text-left py-3 pr-4">&nbsp;</th>{list.map((p) => <th key={p.id} scope="col" className="text-left py-3 pr-4">{p.name.replace(" Retainer", "")}</th>)}</tr></thead>
            <tbody>
              <tr className="border-b border-charcoal/15"><th scope="row" className="text-left py-3 pr-4 font-medium">Price</th>{list.map((p) => <td key={p.id} className="py-3 pr-4">{p.price_label}</td>)}</tr>
              {Array.from({ length: Math.max(0, ...list.map((p) => p.deliverables.length)) }).map((_, i) => (
                <tr key={i} className="border-b border-charcoal/15 align-top"><th scope="row" className="text-left py-3 pr-4 font-medium text-charcoal/60">Includes</th>{list.map((p) => <td key={p.id} className="py-3 pr-4">{p.deliverables[i] || "—"}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
