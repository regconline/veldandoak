"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SampleFrame } from "./SampleFrame";

export type GridItem = { key: string; title: string; category: string; categorySlug: string; href?: string; image?: string; seed: number; sample?: boolean };

export function PortfolioGrid({ items, categories }: { items: GridItem[]; categories: { slug: string; name: string }[] }) {
  const [cat, setCat] = useState("all");
  const [light, setLight] = useState<GridItem | null>(null);
  const list = items.filter((i) => cat === "all" || i.categorySlug === cat);
  useEffect(() => {
    if (!light) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setLight(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [light]);
  const chip = (active: boolean) => `px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase border transition-colors ${active ? "bg-charcoal text-ivory border-charcoal" : "border-charcoal/30 hover:border-charcoal"}`;
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter by category">
        <button className={chip(cat === "all")} aria-pressed={cat === "all"} onClick={() => setCat("all")}>All</button>
        {categories.map((c) => <button key={c.slug} className={chip(cat === c.slug)} aria-pressed={cat === c.slug} onClick={() => setCat(c.slug)}>{c.name}</button>)}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
        {list.map((it) => {
          const inner = (
            <>
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                {it.image ? <Image src={it.image} alt={it.title} fill sizes="(max-width:768px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /> : <SampleFrame seed={it.seed} label={it.title} className="absolute inset-0" />}
              </div>
              <p className="mt-3 text-xs tracking-[0.18em] uppercase text-olive-deep">{it.category}</p>
              <h3 className="text-2xl mt-1">{it.title}</h3>
            </>
          );
          return it.href ? <Link key={it.key} href={it.href} className="group block">{inner}</Link> : <button key={it.key} className="group block text-left" onClick={() => setLight(it)} aria-label={`Open ${it.title}`}>{inner}</button>;
        })}
      </div>
      {list.length === 0 && <p className="text-charcoal/60">No projects in this category yet.</p>}
      {light && (
        <div role="dialog" aria-modal="true" aria-label={light.title} className="fixed inset-0 z-[70] bg-charcoal/95 grid place-items-center p-4" onClick={() => setLight(null)}>
          <button className="absolute top-4 right-4 text-ivory p-2" aria-label="Close" onClick={() => setLight(null)}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 5l14 14M19 5L5 19" /></svg></button>
          <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[4/3]">{light.image ? <Image src={light.image} alt={light.title} fill className="object-contain" /> : <SampleFrame seed={light.seed} label={light.title} className="absolute inset-0" />}</div>
            <p className="mt-4 text-ivory text-center font-display text-3xl">{light.title}</p>
            <p className="text-center text-xs tracking-[0.18em] uppercase text-muted">{light.category}{light.sample ? " · Sample placeholder, not client work" : ""}</p>
          </div>
        </div>
      )}
    </div>
  );
}
