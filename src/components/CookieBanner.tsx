"use client";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

const KEY = "vo_cookie_consent";
declare global { interface Window { dataLayer: unknown[]; gtag?: (...a: unknown[]) => void } }

export function CookieBanner({ gaId }: { gaId?: string }) {
  const [state, setState] = useState<"unknown" | "accepted" | "declined">("accepted");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let v: string | null = null;
    try { v = localStorage.getItem(KEY); } catch {}
    setState(v === "accepted" || v === "declined" ? v : "unknown");
    setReady(true);
  }, []);
  useEffect(() => {
    if (state !== "accepted" || !gaId) return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement)?.closest?.("[data-track]") as HTMLElement | null;
      if (el && window.gtag) window.gtag("event", el.dataset.track || "click");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [state, gaId]);
  const choose = (v: "accepted" | "declined") => { try { localStorage.setItem(KEY, v); } catch {} setState(v); };
  return (
    <>
      {state === "accepted" && gaId && ready && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}</Script>
        </>
      )}
      {ready && state === "unknown" && (
        <div role="dialog" aria-label="Cookie consent" className="fixed bottom-0 inset-x-0 z-50 bg-charcoal text-ivory border-t border-white/15 p-4 md:p-5">
          <div className="container-x flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-sm leading-relaxed max-w-3xl">We use essential cookies to run this site. With your permission we also use analytics cookies to understand how it is used. See our <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.</p>
            <div className="flex gap-3 shrink-0">
              <button className="btn btn-ghost !py-2.5" onClick={() => choose("declined")}>Essential only</button>
              <button className="btn btn-primary !py-2.5" onClick={() => choose("accepted")}>Accept analytics</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
