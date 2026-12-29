// The three Veld and Oak packages (set by Petrus, 29 Dec 2026), plus video adverts as the one add-on.
// Prices in South African Rand. VELD AND OAK is not VAT-registered, so no VAT is added.
// Nothing is free or discounted. The client pays all ad spend straight to the platform, any amount.
// Sales copy stays plain and short: it talks about calls and paying jobs.
// Audience (Petrus, 29 Dec 2026): construction companies and solar installers only, anywhere in South Africa.

export type Package = {
  slug: string;
  name: string;
  price: string;
  unit?: string;
  setup?: string;
  oneLine: string;
  includes: string[];
  turnaround?: string;
  featured?: boolean;
};

export const MIN_TERM = "6 months";

export const JOB_PACKAGES: Package[] = [
  {
    slug: "get-found",
    name: "Get Found",
    price: "R4,950",
    unit: "a month",
    setup: "R7,500",
    oneLine: "Customers find you on Google and Facebook, and can call or WhatsApp you in one tap.",
    includes: [
      "A website with hosting",
      "Your Google Business Profile set up and kept up to date",
      "12 Facebook and Instagram posts a month",
      "WhatsApp and quote buttons on your website",
      "A monthly report",
    ],
  },
  {
    slug: "get-leads",
    name: "Get Leads",
    price: "R8,950",
    unit: "a month",
    setup: "R7,500",
    oneLine: "Adverts put you in front of people who need your work now, and no enquiry gets lost.",
    includes: [
      "Everything in Get Found",
      "Facebook and Instagram adverts run for you",
      "2 video adverts a month",
      "Every lead kept in one list",
      "WhatsApp follow-ups on every lead",
    ],
    featured: true,
  },
  {
    slug: "get-booked",
    name: "Get Booked",
    price: "R14,950",
    unit: "a month",
    setup: "R9,500",
    oneLine: "Adverts on Google, Facebook, Instagram and TikTok, more videos and more reviews.",
    includes: [
      "Everything in Get Leads",
      "Google and TikTok adverts run for you",
      "4 video adverts a month",
      "Google review requests after every job",
      "A weekly report",
    ],
  },
];

export const VIDEO_ADDONS: Package[] = [
  {
    slug: "spark-ad",
    name: "Spark Ad",
    price: "R2,950",
    oneLine: "One 15-second video advert made from your photos.",
    includes: [
      "1 advert, 15 seconds, made for phones",
      "Made from up to 5 of your photos",
      "Music, on-screen text and your logo",
      "2 rounds of changes",
    ],
    turnaround: "3 to 5 working days",
  },
  {
    slug: "signature-ad",
    name: "Signature Ad",
    price: "R6,950",
    oneLine: "A 30-second video advert with a voiceover, plus a 15-second version.",
    includes: [
      "1 advert, 30 seconds, plus a 15-second version",
      "Script and voiceover",
      "Music and captions",
      "Sized for phones, Facebook feeds and YouTube",
      "3 rounds of changes",
    ],
    turnaround: "5 to 7 working days",
  },
];

export const ALL_PACKAGES = [...JOB_PACKAGES, ...VIDEO_ADDONS];

export function findPackage(slug?: string) {
  return slug ? ALL_PACKAGES.find((p) => p.slug === slug) : undefined;
}

export const priceLabel = (p: Package) => `${p.price}${p.unit ? ` ${p.unit}` : ""}${p.setup ? ` + ${p.setup} setup` : ""}`;

// What sits in the packages, part by part, for the Services page and the comparison table.
export const PARTS: { name: string; text: string; in: [boolean, boolean, boolean] }[] = [
  { name: "Website with hosting", text: "A fast website that shows your builds or installations and the areas you cover, with call, WhatsApp and quote buttons.", in: [true, true, true] },
  { name: "Google Business Profile", text: "Set up properly and kept up to date, so you show up when people search for builders or solar installers nearby.", in: [true, true, true] },
  { name: "Facebook and Instagram posts", text: "12 posts a month from your site and installation photos, so your pages look busy and trusted.", in: [true, true, true] },
  { name: "Monthly report", text: "What came in, where it came from and what we change next month.", in: [true, true, true] },
  { name: "Facebook and Instagram adverts", text: "Adverts shown to homeowners and businesses in your areas who are planning a build or a solar system.", in: [false, true, true] },
  { name: "Video adverts", text: "2 a month on Get Leads and 4 a month on Get Booked, made from your site and installation photos.", in: [false, true, true] },
  { name: "Lead list and WhatsApp follow-ups", text: "Every enquiry in one list, followed up on WhatsApp so none slip through.", in: [false, true, true] },
  { name: "Google and TikTok adverts", text: "Show up at the top of Google when people search for a builder or solar installer, and on TikTok in your areas.", in: [false, false, true] },
  { name: "Google review requests", text: "We ask every customer for a Google review after the job, so new customers trust you faster.", in: [false, false, true] },
  { name: "Weekly report", text: "A short update every week instead of every month.", in: [false, false, true] },
];

export const VALUE_LINE =
  "One roof, extension or home solar system can be worth R45,000 to R110,000. One extra job a month can pay for Get Booked several times over.";

export const PACKAGE_TERMS: [string, string][] = [
  ["Prices", "In South African Rand. VELD AND OAK is not VAT-registered, so no VAT is added. Our prices are fixed."],
  ["Setup fee", "Paid once, before we start. It pays for building your website and setting up your accounts."],
  ["Monthly fee", "Paid in advance, on or before the 25th of each month."],
  ["Minimum term", `${MIN_TERM}, because your website is built up front. After that you can stop with written notice by the 20th of a month, and the package ends at the end of the next month.`],
  ["Ad spend", "Your choice, any amount, with no minimum. You pay it straight to Meta, Google or TikTok with your own card. It is not part of our fee and never passes through us."],
  ["Results", "We do the work in your package with care, but we can't promise a set number of calls or jobs. That depends on your area, your prices, how fast you answer and how much you spend on adverts."],
  ["Your photos", "You send us photos of your work on WhatsApp. You confirm you own them and have permission from anyone who appears in them."],
  ["How videos are made", "Video adverts are made from your photos with editing and AI tools. Where a platform asks for this to be labelled, we label it. We never show work you didn't do or invent reviews."],
  ["Video adverts on their own", "Spark and Signature adverts are once-off. A 50% deposit books the work, and the balance is paid before the final files are sent."],
  ["Who we work with", "Construction companies and solar installers, anywhere in South Africa."],
];

export const PACKAGE_FAQS: [string, string][] = [
  ["Is the ad spend included?", "No. Our monthly fee pays for our work. You decide how much to spend on adverts, any amount, and pay it straight to Meta, Google or TikTok with your own card."],
  ["Why is there a setup fee?", "It pays for building your website and setting up your Google profile, pages and ad accounts. You pay it once, at the start."],
  ["Why is the minimum 6 months?", "Your website is built up front, and Google and adverts take a few months to build up. After 6 months you can stop with written notice."],
  ["Do you need to come to my site?", "No. Send us photos of your builds or installations on WhatsApp and we do everything online, anywhere in South Africa."],
  ["Can I order a video advert on its own?", "Yes. A Spark Ad is R2,950 and a Signature Ad is R6,950, once-off."],
  ["Who do you work with?", "Only construction companies and solar installers, from builders, roofers and paving teams to residential and commercial solar installers, anywhere in South Africa."],
];
