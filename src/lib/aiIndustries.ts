// Industry pages for the AI Content Studio. Each page has its own advert ideas, brief checklist,
// recommended packages and questions, so it is genuinely useful to that kind of business.
// Keep claims honest: no invented results, clients, reviews or statistics.

export type Industry = {
  slug: string;
  name: string; // short label, e.g. "Construction"
  title: string; // page title (search)
  description: string; // meta description
  h1: string;
  intro: string;
  ideas: [string, string][];
  send: string[];
  packages: { slug: string; why: string }[];
  faqs: [string, string][];
  waMessage: string;
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "construction",
    name: "Construction",
    title: "AI Video Adverts for Construction Companies in South Africa",
    description:
      "Turn your site and project photos into video adverts that win tenders and private clients. AI video adverts for South African builders and contractors, from R2,950.",
    h1: "Video adverts for construction companies, made from your site photos.",
    intro:
      "Most building and civil contractors already have hundreds of photos on their phones: foundations, slabs, roofs, finished houses and handovers. We turn those photos into short, professional video adverts that show clients and tender committees what your team can build, without stopping work for a film shoot. We work online with contractors anywhere in South Africa.",
    ideas: [
      ["From slab to handover", "A 30-second advert that follows one project from groundwork to the finished build, using your own progress photos."],
      ["Services showcase", "One advert that lists what you do, such as new builds, extensions, paving, roofing or plastering, with a clear call to action."],
      ["Company profile in 60 seconds", "A short brand film for your website, tender submissions and LinkedIn, showing your track record and your team at work."],
      ["Recruitment or supplier notice", "A simple vertical video for WhatsApp Status and Facebook when you are hiring or looking for subcontractors."],
    ],
    send: [
      "10 to 20 clear photos of finished and in-progress projects (no faces needed)",
      "Your logo and company colours",
      "What you want the advert to sell, for example house plans and building, renovations or civil work",
      "The areas you work in and how clients should contact you",
      "Your CIDB grading or professional memberships, if you want them shown, so we can show them exactly as they are",
    ],
    packages: [
      { slug: "signature-ad", why: "Best first advert for most contractors: 30 seconds with voiceover, in all three formats." },
      { slug: "campaign-pack", why: "For contractors running Facebook or Instagram ads who want three versions to test." },
      { slug: "hero-brand-film", why: "A 60-second company film for tenders, the website and presentations." },
      { slug: "studio-lite", why: "Four videos and four posts a month to stay visible between projects." },
    ],
    faqs: [
      ["Do you need to come to site?", "No. The adverts are made from photos you already have, so there is no film crew and no disruption to the site. If you want real drone or on-site footage, we can quote that separately."],
      ["Can the advert show workers on site?", "Yes, if they appear in your own photos and you have their permission. We do not create realistic AI video of real, identifiable people without signed consent."],
      ["Can you show projects we have not built yet?", "We can show architectural plans or 3D renders you supply, clearly as plans. We do not invent finished projects or make it look like you built something you did not."],
      ["Can I use the video in a tender submission?", "Yes. After full payment you may use the final videos in your own marketing in South Africa, including on your website, in tender documents and in presentations."],
    ],
    waMessage: "Hello VELD AND OAK. I run a construction company and would like an AI video advert made from our project photos.",
  },
  {
    slug: "solar",
    name: "Solar installers",
    title: "AI Video Adverts for Solar Installers in South Africa",
    description:
      "Video adverts for solar, inverter and battery backup installers in South Africa, made from your installation photos. Ready for Facebook, Instagram, TikTok and WhatsApp, from R2,950.",
    h1: "Video adverts for solar installers, made from your installation photos.",
    intro:
      "Homeowners and businesses compare several solar installers before they choose one. A clear video advert that shows your real installations, the brands you work with and how to get a quote helps you stand out in that comparison. We make these adverts from your own installation photos and work online with installers anywhere in South Africa.",
    ideas: [
      ["Real installation walkthrough", "Roof panels, inverter, batteries and the neat cabling on one of your own jobs, in 30 seconds."],
      ["Home backup offer", "A short vertical advert for a specific package you sell, with the price and what is included, as you set it."],
      ["Business and farm solar", "An advert aimed at shops, offices and farms, using photos of your commercial and agricultural installations."],
      ["Maintenance and panel cleaning", "A simple reminder advert for existing customers on WhatsApp Status and Facebook."],
    ],
    send: [
      "10 to 20 clear photos of completed installations: panels, inverters, batteries and the finished DB board",
      "Your logo and company colours",
      "The packages or price points you want to promote",
      "The areas you install in and how clients should contact you",
      "Any accreditation or registration you hold, if you want it shown, exactly as it is",
    ],
    packages: [
      { slug: "spark-ad", why: "A quick 15-second advert for one package or a seasonal special." },
      { slug: "signature-ad", why: "A 30-second advert with voiceover explaining what you install and how to get a quote." },
      { slug: "campaign-pack", why: "Three advert versions with different opening hooks for paid Facebook and Instagram ads." },
      { slug: "studio-lite", why: "Four videos and four posts a month to keep your pages active." },
    ],
    faqs: [
      ["Can the advert mention savings on electricity bills?", "Only savings you can back up for that system. Under our honest AI rules we do not add savings figures, guarantees or claims that you cannot support."],
      ["Can you show brands like the panels and inverters we install?", "Yes, as they appear in your own photos. We show products as they really are and do not suggest that a manufacturer endorses you unless you have that in writing."],
      ["Do you need to visit an installation?", "No. We make the advert from your photos. Drone or on-site filming can be quoted separately if you want it."],
      ["Which platforms are the adverts made for?", "Facebook, Instagram, TikTok, YouTube Shorts and WhatsApp Status. Signature Ads and up come in vertical, square-style 4:5 and landscape formats."],
    ],
    waMessage: "Hello VELD AND OAK. I run a solar installation business and would like an AI video advert made from our installation photos.",
  },
];

export function findIndustry(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug);
}

// Questions for the main AI Video Ads page. Answers match the studio terms and price list.
export const AI_FAQS: [string, string][] = [
  ["What is an AI video advert?", "It is a short video advert made from your own photos. We write the script, use AI tools to bring your photos to life with movement and scenes, then edit it with music, on-screen text, your logo and, from the Signature Ad up, a voiceover. Every advert is scripted and directed for your business, not a template."],
  ["How much does an AI video advert cost?", "A 15-second Spark Ad is R2,950. A 30-second Signature Ad with voiceover is R6,950, a three-advert Campaign Pack is R15,950 and a 60-second Hero Brand Film is R22,500. Monthly content plans start at R8,950 a month. VELD AND OAK is not VAT-registered, so no VAT is added."],
  ["How long does it take?", "A Spark Ad takes 3 to 5 working days and a Signature Ad 5 to 7 working days. The time starts once the deposit, the brief and your photos are in. Rush delivery in 48 hours is available on once-off packages for 50% extra."],
  ["Do you work with businesses outside the North West?", "Yes. We are based in Bloemhof, North West, but the whole AI Content Studio runs online through WhatsApp and email, so we work with businesses anywhere in South Africa."],
  ["What do I need to send you?", "Clear photos of your products, projects or premises (five or more is ideal), your logo, and a short note on what you want to promote and how customers should contact you. We take it from there."],
  ["Where can I use the videos?", "After full payment you may use the final videos in your own organic and paid marketing, online and in South Africa, with no time limit: Facebook, Instagram, TikTok, YouTube Shorts, WhatsApp Status and your website. TV, cinema and billboards need a usage upgrade."],
  ["Can the advert include me or my staff?", "Yes, but we never make realistic video of a real, identifiable person without their signed consent, and we never make up testimonials, reviews or celebrity endorsements."],
  ["How do I pay?", "Once-off packages need a 50% deposit to book, and the balance before the final files are released. You review a watermarked preview first. Monthly plans are billed in advance with a 3-month minimum."],
];
