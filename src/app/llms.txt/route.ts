import { JOB_PACKAGES, MIN_TERM, PACKAGE_FAQS, VIDEO_ADDONS, priceLabel } from "@/lib/packages";
import { SITE, siteUrl } from "@/lib/site";
import { CITIES, INDUSTRIES } from "@/lib/industries";

// Plain-language summary of the business for AI assistants and AI search (llmstxt.org format).
export const dynamic = "force-static";

export function GET() {
  const u = siteUrl();
  const body = `# ${SITE.name}

> ${SITE.legalName} runs the website, Google Business Profile, Facebook and Instagram pages, adverts and lead follow-ups for South African construction companies and solar installers, so customers find them and call. It works with these two industries only. It sells three monthly packages and one video advert add-on. Every service is delivered online. Based in ${SITE.city}, ${SITE.province}, and serving construction companies and solar installers anywhere in South Africa, including ${CITIES.map((c) => c.name).join(", ")}.

- Registered company: ${SITE.legalName}, CIPC registration ${SITE.registration}, registered ${SITE.registeredOn}.
- Address: ${SITE.fullAddress}.
- Phone and WhatsApp: ${SITE.phone}. Email: ${SITE.email}.
- Hours: ${SITE.hours}
- Prices are in South African Rand. ${SITE.name} is not VAT-registered, so no VAT is added. Prices are fixed, with no discounts or free offers.

## Monthly packages (${MIN_TERM} minimum, once-off setup fee)
${JOB_PACKAGES.map((p) => `- ${p.name}: ${priceLabel(p)}. ${p.oneLine} Includes: ${p.includes.join("; ")}.`).join("\n")}
- Ad spend is not included. The client chooses any amount, with no minimum, and pays it straight to Meta, Google or TikTok with their own card.

## Video advert add-on (once-off)
${VIDEO_ADDONS.map((p) => `- ${p.name}: ${p.price}. ${p.oneLine}`).join("\n")}

## Common questions
${PACKAGE_FAQS.map(([q, a]) => `- ${q} ${a}`).join("\n")}

## Pages
${INDUSTRIES.map((i) => `- [${i.title}](${u}/${i.slug}): ${i.description}`).join("\n")}
${INDUSTRIES.map((i) => `- ${i.menu} by city: ${CITIES.map((c) => `[${c.name}](${u}/${i.slug}/${c.slug})`).join(", ")}`).join("\n")}
- [Packages and pricing](${u}/packages): the three packages, the video advert add-on, terms and questions
- [Services](${u}/services): what is in each package
- [Get a quote](${u}/quote)
- [Contact](${u}/contact)
- [About](${u}/about)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
