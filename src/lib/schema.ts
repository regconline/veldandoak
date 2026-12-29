import { SITE, siteUrl } from "@/lib/site";
import type { Package } from "@/lib/packages";

const priceNumber = (p: string) => Number(p.replace(/[^0-9.]/g, ""));

export function faqSchema(faqs: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

export function packageServiceSchema({ name, description, path, packages, audience, serviceType = "Marketing for construction companies and solar installers" }: { name: string; description: string; path: string; packages: Package[]; audience?: string; serviceType?: string }) {
  const u = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${u}${path}#service`,
    name,
    serviceType,
    description,
    url: `${u}${path}`,
    provider: { "@id": `${u}/#business` },
    areaServed: { "@type": "Country", name: "South Africa" },
    availableChannel: { "@type": "ServiceChannel", serviceUrl: `${u}${path}`, availableLanguage: ["English"] },
    ...(audience ? { audience: { "@type": "BusinessAudience", audienceType: audience } } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${name} packages`,
      itemListElement: packages.map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: p.oneLine,
        url: `${u}/quote?studio=${p.slug}`,
        priceCurrency: "ZAR",
        price: priceNumber(p.price),
        ...(p.unit ? { priceSpecification: { "@type": "UnitPriceSpecification", price: priceNumber(p.price), priceCurrency: "ZAR", unitText: "MON" } } : {}),
        availability: "https://schema.org/InStock",
        seller: { "@id": `${u}/#business` },
      })),
    },
  };
}

export function breadcrumbSchema(items: [string, string][]) {
  const u = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${u}${path}` })),
  };
}

export const SITE_NAME = SITE.name;
