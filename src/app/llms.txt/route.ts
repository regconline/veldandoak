import { AI_ADVERTS, REEL_PACKS, STUDIO_RETAINERS } from "@/lib/aiStudio";
import { AI_FAQS, INDUSTRIES } from "@/lib/aiIndustries";
import { SOCIAL_ADS, SOCIAL_MANAGEMENT } from "@/lib/socialPackages";
import { SITE, siteUrl } from "@/lib/site";

// Plain-language summary of the business for AI assistants and AI search (llmstxt.org format).
export const dynamic = "force-static";

export function GET() {
  const u = siteUrl();
  const pk = (list: typeof AI_ADVERTS) => list.map((p) => `- ${p.name}: ${p.price}${p.unit ? " " + p.unit : ""}. ${p.oneLine}`).join("\n");
  const body = `# ${SITE.name}

> ${SITE.legalName} is a South African company that makes AI video adverts, reels and promo videos for businesses from their own photos, monthly content, and runs social media pages and Meta and TikTok adverts. Every service is delivered online; it does not offer photography or film shoots. Based in ${SITE.city}, ${SITE.province}, and serving businesses anywhere in South Africa.

- Registered company: ${SITE.legalName}, CIPC registration ${SITE.registration}, registered ${SITE.registeredOn}.
- Address: ${SITE.fullAddress}.
- Phone and WhatsApp: ${SITE.phone}. Email: ${SITE.email}.
- Hours: ${SITE.hours}
- Prices are in South African Rand. ${SITE.name} is not VAT-registered, so no VAT is added.

## AI video production (AI Content Studio)

Clients send photos of their products, projects or premises. ${SITE.name} writes the script, uses AI tools to animate the photos, and edits finished adverts with music, on-screen text, the client's logo and, from the Signature Ad up, a voiceover. Adverts are made for Facebook, Instagram, TikTok, YouTube Shorts and WhatsApp Status. The service runs online through WhatsApp and email.

### Once-off AI video adverts
${pk(AI_ADVERTS)}

### Reel packs
${pk(REEL_PACKS)}

### Monthly content plans (3-month minimum)
${pk(STUDIO_RETAINERS)}

### Honest AI rules
- No realistic video of a real, identifiable person without their signed consent.
- No made-up testimonials, reviews or celebrity endorsements.
- Products are shown as they really are. Health, money and similar claims must be backed by the client.

## Social media management (monthly)
${pk(SOCIAL_MANAGEMENT)}

## Social ads management on Meta and TikTok (monthly fee, ad budget extra)
${pk(SOCIAL_ADS)}
- The client chooses the ad budget, any amount, and pays it straight to Meta or TikTok with their own card. AI video adverts are an add-on to any ads package.
- ${SITE.name} works with every industry except healthcare.

## Common questions
${AI_FAQS.map(([q, a]) => `- ${q} ${a}`).join("\n")}

## Pages
- [AI Video Ads and prices](${u}/ai-video-ads): all AI advert packages, add-ons and studio terms
${INDUSTRIES.map((i) => `- [${i.title}](${u}/ai-video-ads/${i.slug}): ${i.description}`).join("\n")}
- [Social media and ads management](${u}/social-media): monthly social media management and Meta and TikTok ads packages
- [Services](${u}/services): the four online services
- [Packages and pricing](${u}/packages): all prices and pricing terms
- [Get a quote](${u}/quote)
- [Contact](${u}/contact)
- [About](${u}/about)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
