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
  const u = siteUrl();
  const ld = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${u}/#business`,
    name: SITE.legalName,
    alternateName: SITE.name,
    url: u,
    logo: `${u}/brand/logo-full.png`,
    image: `${u}/og.jpg`,
    telephone: c.phone,
    email: c.email,
    description: "Websites, Google Business Profiles, social media and adverts that bring South African construction companies and solar installers more calls and paying jobs, delivered online from Bloemhof, North West.",
    slogan: SITE.tagline,
    foundingDate: "2026-12-01",
    priceRange: "R2,950 to R14,950 a month",
    currenciesAccepted: "ZAR",
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" }],
    address: { "@type": "PostalAddress", streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.province, postalCode: SITE.postal, addressCountry: "ZA" },
    areaServed: { "@type": "Country", name: "South Africa" },
    knowsAbout: ["Marketing for construction companies", "Marketing for solar installers", "Websites for builders", "Google Business Profile", "Social media management", "Facebook and Instagram advertising", "Google Ads", "TikTok advertising", "Video adverts", "Lead follow-up"],
    makesOffer: [{ "@type": "Offer", itemOffered: { "@id": `${u}/construction#service` } }, { "@type": "Offer", itemOffered: { "@id": `${u}/solar#service` } }],
    founder: { "@type": "Person", name: SITE.director },
    ...(sameAs.length ? { sameAs } : {}),
  };
  const site = { "@context": "https://schema.org", "@type": "WebSite", "@id": `${u}/#website`, name: SITE.name, url: u, inLanguage: "en-ZA", publisher: { "@id": `${u}/#business` } };
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-orange-deep focus:text-white focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer social={social} />
      <WhatsAppFab />
      <CookieBanner gaId={process.env.NEXT_PUBLIC_GA_ID} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(site) }} />
    </>
  );
}
