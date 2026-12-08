import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { CookieBanner } from "@/components/CookieBanner";
import { getSettings, company } from "@/lib/data";
import { SITE, siteUrl } from "@/lib/site";
import { jsonLd } from "@/lib/util";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  const social = (settings.social || {}) as Record<string, string>;
  const c = company(settings);
  const sameAs = Object.values(social).filter((u) => /^https?:\/\//.test(u || ""));
  const ld = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl()}/#business`,
    name: SITE.legalName,
    alternateName: SITE.name,
    url: siteUrl(),
    logo: `${siteUrl()}/brand/logo-full.png`,
    image: `${siteUrl()}/og.jpg`,
    telephone: c.phone,
    email: c.email,
    description: "Photography, video production and content creation for businesses across South Africa, based in Bloemhof, North West.",
    address: { "@type": "PostalAddress", streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.province, postalCode: SITE.postal, addressCountry: "ZA" },
    areaServed: [{ "@type": "AdministrativeArea", name: "North West" }, { "@type": "Country", name: "South Africa" }],
    founder: { "@type": "Person", name: SITE.director },
    ...(sameAs.length ? { sameAs } : {}),
  };
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-orange-deep focus:text-white focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer social={social} />
      <WhatsAppFab />
      <CookieBanner gaId={process.env.NEXT_PUBLIC_GA_ID} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
    </>
  );
}
