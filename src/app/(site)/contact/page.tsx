import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { SITE, waLink } from "@/lib/site";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = pageMeta({ title: "Contact", description: "Contact VELD AND OAK about websites, Google listings, social media and adverts for construction companies and solar installers. Call or WhatsApp +27 61 308 7018, or send a message. Serving businesses across South Africa.", path: "/contact" });
export const revalidate = 60;

export default async function Contact() {
  const s = await getSettings();
  const social = (s.social || {}) as Record<string, string>;
  const socials = Object.entries(social).filter(([, u]) => /^https?:\/\//.test(u || ""));
  const maps = (s.maps || {}) as { verified?: boolean; embed_url?: string; link?: string };
  const mapLink = maps.link || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.fullAddress)}`;
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk about your project." text="Call, message on WhatsApp, email or send the form. We reply as soon as we can." />
      <section className="py-20">
        <div className="container-x grid md:grid-cols-12 gap-14">
          <div className="md:col-span-5 space-y-8">
            <div><h2 className="text-3xl mb-3">Get in touch</h2>
              <ul className="space-y-3">
                <li><a className="font-medium hover:text-orange-deep" href={SITE.phoneHref} data-track="call_click">Call {SITE.phone}</a></li>
                <li><a className="btn btn-primary" href={waLink()} target="_blank" rel="noopener noreferrer" data-track="whatsapp_contact">WhatsApp us</a></li>
                <li><a className="hover:text-orange-deep" href={`mailto:${SITE.email}`} data-track="email_click">{SITE.email}</a></li>
              </ul>
            </div>
            <div><h2 className="text-3xl mb-3">Visit</h2><address className="not-italic text-charcoal/80 leading-relaxed">{SITE.street}<br />{SITE.city}, {SITE.postal}<br />{SITE.province}, {SITE.country}</address>
              <p className="text-sm text-charcoal/60 mt-2">Visits are by appointment. {SITE.hours}</p>
              {maps.verified && maps.embed_url ? <iframe title="VELD AND OAK location" src={maps.embed_url} className="mt-4 w-full h-64 border-0" loading="lazy" /> : <a className="inline-block mt-3 underline text-olive-deep" href={mapLink} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>}
            </div>
            <div><h2 className="text-3xl mb-3">Social</h2><p className="text-charcoal/80">{SITE.handle}</p>
              {socials.length > 0 && <ul className="mt-2 flex flex-wrap gap-4 text-sm">{socials.map(([k, u]) => <li key={k}><a className="underline capitalize" href={u} target="_blank" rel="noopener noreferrer">{k}</a></li>)}</ul>}
            </div>
          </div>
          <div className="md:col-span-7 bg-white border border-charcoal/10 p-6 md:p-10"><h2 className="text-3xl mb-6">Send a message</h2><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
