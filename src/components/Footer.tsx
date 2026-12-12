import Link from "next/link";
import Image from "next/image";
import { NAV, SITE, waLink } from "@/lib/site";

const SOCIALS: [string, string][] = [["facebook", "Facebook"], ["instagram", "Instagram"], ["tiktok", "TikTok"], ["youtube", "YouTube"], ["linkedin", "LinkedIn"]];

export function Footer({ social = {} as Record<string, string> }) {
  const links = SOCIALS.filter(([k]) => /^https?:\/\//.test(social[k] || ""));
  return (
    <footer className="bg-charcoal text-ivory/80 on-dark">
      <div className="container-x py-16 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Image src="/brand/logo-full.png" alt="VELD AND OAK" width={1123} height={790} style={{ width: 170, height: "auto" }} />
          <p className="mt-5 text-sm leading-relaxed max-w-xs">AI Video Adverts | Video Production | Photography | Content Creation</p>
          <p className="mt-2 text-sm text-muted">Based in North West. Available across South Africa.</p>
        </div>
        <div className="md:col-span-3">
          <h3 className="eyebrow !text-orange mb-4 font-sans">Explore</h3>
          <ul className="space-y-2 text-sm">
            {NAV.map((n) => <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>)}
            <li><Link className="hover:text-white" href="/ai-video-ads/construction">AI adverts for construction</Link></li>
            <li><Link className="hover:text-white" href="/ai-video-ads/solar">AI adverts for solar installers</Link></li>
            <li><Link className="hover:text-white" href="/journal">The Creative Journal</Link></li>
            <li><Link className="hover:text-white" href="/quote">Get a Quote</Link></li>
            <li><Link className="hover:text-white" href="/book">Book a Session</Link></li>
          </ul>
        </div>
        <div className="md:col-span-5">
          <h3 className="eyebrow !text-orange mb-4 font-sans">Contact</h3>
          <address className="not-italic text-sm space-y-2">
            <p>{SITE.street}<br />{SITE.city}, {SITE.postal}<br />{SITE.province}, {SITE.country}</p>
            <p><a className="hover:text-white" href={SITE.phoneHref}>{SITE.phone}</a></p>
            <p><a className="hover:text-white" href={waLink()} target="_blank" rel="noopener noreferrer" data-track="whatsapp_footer">WhatsApp us</a></p>
            <p><a className="hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p className="text-muted">Social: {SITE.handle}</p>
          </address>
          {links.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-4 text-sm">
              {links.map(([k, n]) => <li key={k}><a className="hover:text-white underline underline-offset-4" href={social[k]} target="_blank" rel="noopener noreferrer">{n}</a></li>)}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-xs text-muted">
          <p>© 2026 VELD AND OAK (Pty) Ltd. All Rights Reserved.<br className="md:hidden" /> <span className="md:ml-2">Registration Number: {SITE.registration}</span></p>
          <p className="flex gap-5"><Link className="hover:text-white" href="/privacy-policy">Privacy Policy</Link><Link className="hover:text-white" href="/terms">Terms &amp; Conditions</Link></p>
        </div>
      </div>
    </footer>
  );
}
