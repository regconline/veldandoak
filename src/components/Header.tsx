"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { DESKTOP_NAV, NAV } from "@/lib/site";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid || open ? "bg-charcoal/95 backdrop-blur border-b border-white/10" : "bg-gradient-to-b from-charcoal/80 to-transparent"}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="VELD AND OAK home" className="shrink-0">
          <Image src="/brand/logo-wordmark.png" alt="VELD AND OAK" width={1067} height={166} style={{ width: 168, height: "auto" }} priority />
        </Link>
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-3.5 xl:gap-5">
          {DESKTOP_NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined}
              className={`whitespace-nowrap text-[0.72rem] font-medium uppercase tracking-[0.12em] xl:tracking-[0.16em] transition-colors ${active(n.href) ? "text-orange" : "text-ivory/85 hover:text-white"}`}>
              {n.short ?? n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/quote" data-track="cta_get_a_quote" className="btn btn-primary !py-2.5 !px-4 !text-[0.7rem] whitespace-nowrap">Get a Quote</Link>
          <button className="lg:hidden text-ivory p-2 -mr-2" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">{open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}</svg>
          </button>
        </div>
      </div>
    </header>
      {open && (
        <div className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-40 bg-charcoal overflow-y-auto">
          <nav aria-label="Mobile" className="container-x py-8 flex flex-col">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={`font-display text-4xl py-3 border-b border-white/10 ${active(n.href) ? "text-orange" : "text-ivory"}`}>{n.label}</Link>
            ))}
            <Link href="/quote" className="btn btn-primary mt-8">Get a Quote</Link>
          </nav>
        </div>
      )}
    </>
  );
}
