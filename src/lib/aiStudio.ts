// AI Content Studio price list (draft approved for the website, 11 Dec 2026).
// Prices in South African Rand. VELD AND OAK is not VAT-registered, so no VAT is added.

export type StudioPackage = {
  slug: string;
  name: string;
  price: string;
  unit?: string;
  oneLine: string;
  includes: string[];
  turnaround?: string;
  featured?: boolean;
};

export const AI_ADVERTS: StudioPackage[] = [
  {
    slug: "spark-ad",
    name: "Spark Ad",
    price: "R2,950",
    oneLine: "One 15-second vertical advert made from your photos.",
    includes: [
      "1 advert, 15 seconds, vertical 9:16",
      "Made from up to 5 of your photos",
      "Licensed music and on-screen text",
      "Logo end card",
      "2 revision rounds",
    ],
    turnaround: "3 to 5 working days",
  },
  {
    slug: "signature-ad",
    name: "Signature Ad",
    price: "R6,950",
    oneLine: "A 30-second advert with voiceover, plus a 15-second cut, in three formats.",
    includes: [
      "1 advert, 30 seconds, plus a 15-second cut-down",
      "Script and storyboard",
      "AI voiceover in English",
      "Licensed music and captions",
      "3 formats: 9:16, 4:5 and 16:9",
      "3 revision rounds",
    ],
    turnaround: "5 to 7 working days",
    featured: true,
  },
  {
    slug: "campaign-pack",
    name: "Campaign Pack",
    price: "R15,950",
    oneLine: "Three adverts with different hooks, ready to test as paid ads.",
    includes: [
      "One 30-second main advert",
      "Two 15-second versions with different opening hooks",
      "All 3 formats and voiceover",
      "3 static ad images",
      "3 revision rounds per advert",
    ],
    turnaround: "7 to 10 working days",
  },
  {
    slug: "hero-brand-film",
    name: "Hero Brand Film",
    price: "R22,500",
    oneLine: "A 60-second cinematic brand film with cut-downs.",
    includes: [
      "1 cinematic brand film, 60 seconds",
      "Concept, script and storyboard",
      "Voiceover and 4K master",
      "3 formats, plus 30-second and 15-second cut-downs",
      "3 revision rounds",
    ],
    turnaround: "10 to 15 working days",
  },
];

export const REEL_PACKS: StudioPackage[] = [
  {
    slug: "reel-pack-4",
    name: "Reel Pack 4",
    price: "R10,950",
    oneLine: "Four vertical reels for a launch or a sale.",
    includes: [
      "4 vertical reels, 15 to 30 seconds",
      "Made from your photos or clips",
      "Strong opening hooks, captions and licensed music",
      "2 revision rounds per reel",
    ],
    turnaround: "7 working days",
  },
  {
    slug: "reel-pack-8",
    name: "Reel Pack 8",
    price: "R19,950",
    oneLine: "Eight reels plus a simple four-week posting calendar.",
    includes: [
      "8 vertical reels, 15 to 30 seconds",
      "Strong opening hooks, captions and licensed music",
      "2 revision rounds per reel",
      "A simple 4-week posting calendar",
    ],
    turnaround: "10 working days",
  },
];

export const STUDIO_RETAINERS: StudioPackage[] = [
  {
    slug: "studio-lite",
    name: "Studio Lite",
    price: "R8,950",
    unit: "a month",
    oneLine: "Steady weekly content for a small business.",
    includes: [
      "4 videos (AI adverts or reels, up to 30 seconds)",
      "4 static or carousel posts",
      "Captions and hashtags",
      "Monthly content plan",
    ],
  },
  {
    slug: "studio-growth",
    name: "Studio Growth",
    price: "R16,950",
    unit: "a month",
    oneLine: "Eight videos and eight posts every month.",
    includes: [
      "8 videos, including 2 Signature-level adverts with voiceover",
      "8 static posts",
      "Monthly content plan",
      "30-minute planning call",
    ],
    featured: true,
  },
  {
    slug: "studio-pro",
    name: "Studio Pro",
    price: "R27,500",
    unit: "a month",
    oneLine: "A full content engine for busy brands.",
    includes: [
      "12 videos, including 4 Signature-level adverts",
      "12 static posts",
      "Monthly strategy call",
      "48-hour turnaround on one reactive post a week",
      "Monthly results review from your page insights",
    ],
  },
];

export const STUDIO_ADDONS: [string, string][] = [
  ["Rush delivery in 48 hours (once-off packages)", "+50% of the package"],
  ["Extra revision round", "R650 per video"],
  ["Extra format (for example square or landscape)", "R450 per video"],
  ["Extra 15-second cut-down of an advert", "R1,250"],
  ["AI voiceover in English (included from Signature Ad up)", "R650 per video"],
  ["Subtitles in a second language", "R450 per video"],
  ["Human voice artist (English, Afrikaans, Setswana, Sesotho, isiZulu and others)", "From R1,800, quoted per script"],
  ["AI product image set: 6 studio-style stills from your photos", "R1,950"],
  ["Brand avatar: a made-up presenter character reused across videos", "R2,950 once-off setup"],
  ["Featuring a real person, such as the owner or staff", "Quoted; signed consent required"],
  ["Scheduling and posting to your pages", "R1,950 a month, up to 2 platforms"],
  ["TV, cinema or billboard use (music and usage upgrade)", "Quoted"],
];

export const STUDIO_TERMS: [string, string][] = [
  ["Prices", "In South African Rand. VELD AND OAK is not VAT-registered, so no VAT is charged."],
  ["Payment", "Once-off packages need a 50% deposit to book, and the balance before final files are released. Previews are watermarked."],
  ["Retainers", "Billed monthly in advance, with a 3-month minimum. Videos not used in a month carry over one month only. Retainers deliver ready-to-post files; posting to your pages is an add-on."],
  ["Turnaround", "Starts once the deposit, the brief and all photos are in."],
  ["Revisions", "A revision changes text, timing, music, order or voice within the agreed concept. A new concept is a new job."],
  ["Your material", "You confirm that you own, or may use, every photo, logo and product image you send."],
  ["Usage rights", "After full payment you may use the final videos in your own organic and paid marketing, online and in South Africa, with no time limit. TV, cinema and billboards need the usage upgrade. We may show the work in our portfolio unless you ask in writing that we don't. Working and generation files are not handed over."],
  ["Honest AI", "No realistic video of a real, identifiable person without their signed consent. No made-up testimonials, reviews or celebrity endorsements. Products are shown as they really are. Health, money and similar claims must be backed by you."],
  ["AI labels", "Some platforms, such as TikTok, YouTube and Meta, ask for AI-made content to be labelled. We tell you which label applies when we deliver."],
];

export const ALL_STUDIO = [...AI_ADVERTS, ...REEL_PACKS, ...STUDIO_RETAINERS];

export function findStudioPackage(slug?: string) {
  return slug ? ALL_STUDIO.find((p) => p.slug === slug) : undefined;
}
