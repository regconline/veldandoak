// Social media management and social ads management packages (set by Petrus, 27 Dec 2026).
// Prices in South African Rand, per month. VELD AND OAK is not VAT-registered, so no VAT is added.
// VELD AND OAK serves businesses outside healthcare only.

import type { StudioPackage } from "./aiStudio";

export const SOCIAL_MANAGEMENT: StudioPackage[] = [
  {
    slug: "social-starter",
    name: "Starter",
    price: "R3,500",
    unit: "a month",
    oneLine: "A steady, professional presence on two platforms.",
    includes: [
      "2 platforms",
      "12 posts a month",
      "Scheduling",
    ],
  },
  {
    slug: "social-growth",
    name: "Growth",
    price: "R6,500",
    unit: "a month",
    oneLine: "More content, reels and replies to your customers.",
    includes: [
      "3 platforms",
      "20 posts a month, including 4 reels",
      "Replies to comments and messages",
      "Monthly report",
    ],
    featured: true,
  },
  {
    slug: "social-pro",
    name: "Pro",
    price: "R11,000",
    unit: "a month",
    oneLine: "Full management on four platforms, including TikTok.",
    includes: [
      "4 platforms, including TikTok",
      "30 posts a month, including 8 reels",
      "Daily engagement",
      "Monthly report and strategy call",
    ],
  },
];

export const SOCIAL_ADS: StudioPackage[] = [
  {
    slug: "ads-launch",
    name: "Launch",
    price: "R2,500",
    unit: "a month",
    oneLine: "One campaign on one platform to get your first leads.",
    includes: [
      "1 platform",
      "1 campaign",
      "Ad spend: any amount you choose",
    ],
  },
  {
    slug: "ads-scale",
    name: "Scale",
    price: "R4,500",
    unit: "a month",
    oneLine: "Meta and TikTok campaigns working together.",
    includes: [
      "Meta (Facebook and Instagram) and TikTok",
      "Up to 3 campaigns",
      "Ad spend: any amount you choose",
    ],
    featured: true,
  },
  {
    slug: "ads-performance",
    name: "Performance",
    price: "R7,500",
    unit: "a month",
    oneLine: "Unlimited campaigns with weekly improvements.",
    includes: [
      "Meta (Facebook and Instagram) and TikTok",
      "Unlimited campaigns",
      "Ad spend: any amount you choose",
      "Weekly tweaks and a report",
    ],
  },
];

export const SOCIAL_TERMS: [string, string][] = [
  ["Prices", "Monthly fees in South African Rand. VELD AND OAK is not VAT-registered, so no VAT is charged."],
  ["Ad budget", "How much you spend on ads is up to you, with no minimum and no maximum. The ad budget is not included in the ads management fee. You pay it straight to Meta or TikTok with your own card, so it never passes through us and you always see exactly what was spent."],
  ["Who we work with", "Every industry except healthcare: construction, solar, retail, food, beauty, property, professional services and more."],
  ["AI video ads", "Add AI video adverts made from your photos to any ads package, from R2,950 per advert."],
  ["In writing", "Every package is confirmed in a written quotation before we start."],
];

export const SOCIAL_FAQS: [string, string][] = [
  ["What is the difference between social media management and ads management?", "Social media management covers your normal posts, reels and replies on your pages. Ads management covers paid campaigns on Meta and TikTok that reach people who do not follow you yet. Many businesses use one of each."],
  ["Is the ad budget included in the ads packages?", "No. The monthly fee pays for us to plan, set up and manage your campaigns. You choose how much to spend, any amount you like, and pay it straight to Meta or TikTok with your own card."],
  ["Which platforms do you manage?", "We agree the platforms with you, for example Facebook, Instagram, TikTok and LinkedIn. Starter covers 2 platforms, Growth covers 3 and Pro covers 4, including TikTok."],
  ["Can I add video adverts?", "Yes. AI video adverts made from your own photos are an add-on to any ads package, from R2,950 for a 15-second Spark Ad."],
  ["Do you work with healthcare practices?", "No. VELD AND OAK works only with businesses outside healthcare."],
];

export const ALL_SOCIAL = [...SOCIAL_MANAGEMENT, ...SOCIAL_ADS];
