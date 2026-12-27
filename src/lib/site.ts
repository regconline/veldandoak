export const SITE = {
  name: "VELD AND OAK",
  legalName: "VELD AND OAK (Pty) Ltd",
  registration: "2026/964712/07",
  established: "2026",
  registeredOn: "1 December 2026",
  director: "Petrus Tlhomedi",
  directorTitle: "Founder and Director",
  email: "regconline@gmail.com",
  phone: "+27 61 308 7018",
  phoneHref: "tel:+27613087018",
  whatsapp: "27613087018",
  handle: "@veldandoak",
  street: "6 Keerom Straat, Coverdale",
  city: "Bloemhof",
  province: "North West",
  postal: "2660",
  country: "South Africa",
  fullAddress: "6 Keerom Straat, Coverdale, Bloemhof, 2660, North West, South Africa",
  hours: "Monday to Friday 08:00 to 17:00. We work online with businesses anywhere in South Africa.",
  tagline: "Visual stories. Crafted to last.",
  category: "AI Video Adverts | Social Media Management | Social Ads Management",
};

export const WA_MESSAGE =
  "Hello VELD AND OAK. I would like to enquire about your AI video adverts and social media services.";

export function waLink(message: string = WA_MESSAGE) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function siteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
    "http://localhost:3000";
  return raw.replace(/\/$/, "");
}

// Portfolio is hidden from the public site for now. Set to true to bring back the page,
// menu link, homepage "Selected projects" section and sitemap entries. Admin is unaffected.
export const SHOW_PORTFOLIO = false;

const ALL_NAV: { href: string; label: string; short?: string }[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us", short: "About" },
  { href: "/services", label: "Services" },
  { href: "/ai-video-ads", label: "AI Video Ads", short: "AI Ads" },
  { href: "/social-media", label: "Social Media & Ads", short: "Social & Ads" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/packages", label: "Packages & Pricing", short: "Pricing" },
  { href: "/process", label: "Our Process", short: "Process" },
  { href: "/contact", label: "Contact" },
];

export const NAV = ALL_NAV.filter((n) => SHOW_PORTFOLIO || n.href !== "/portfolio");

// Must match the values accepted by public.submit_enquiry / public.submit_booking
export const SERVICE_CHOICES = [
  "Photography",
  "Video Production",
  "Content Creation",
  "Event Coverage",
  "Wedding Photography",
  "Corporate Projects",
  "Other",
] as const;
export type ServiceChoice = (typeof SERVICE_CHOICES)[number];

// The four services Veld and Oak sells. All are delivered online, with no visit to the client.
export const ONLINE_SERVICES: { name: string; text: string; from: string; href: string; cta: string }[] = [
  { name: "AI Video Adverts", text: "Finished video adverts and reels made from your own photos, for Facebook, Instagram, TikTok and WhatsApp.", from: "From R2,950 once-off", href: "/ai-video-ads#adverts", cta: "See advert prices" },
  { name: "AI Content Studio", text: "A steady supply of ready-to-post videos every month, planned with you and made from your photos.", from: "From R8,950 a month", href: "/ai-video-ads#retainers", cta: "See monthly plans" },
  { name: "Social Media Management", text: "We plan, design, post and reply on your pages, on 2 to 4 platforms.", from: "From R3,500 a month", href: "/social-media#management", cta: "See management prices" },
  { name: "Social Ads Management", text: "We set up and run your Meta and TikTok adverts. Your ad budget goes straight to the platform.", from: "From R2,500 a month", href: "/social-media#ads", cta: "See ads prices" },
];

// What the quote form offers. Every service is delivered online; the value is the
// matching database service, and the label is saved as the package name.
export const ONLINE_TOPICS: { label: string; service: ServiceChoice }[] = [
  { label: "AI video adverts", service: "Content Creation" },
  { label: "AI content studio (monthly)", service: "Content Creation" },
  { label: "Social media management", service: "Content Creation" },
  { label: "Social ads management", service: "Content Creation" },
  { label: "Something else", service: "Other" },
];

export function serviceForPackage(slug: string, category: string): ServiceChoice {
  if (slug === "event-photography" || slug === "event-highlight") return "Event Coverage";
  if (slug === "wedding-photography") return "Wedding Photography";
  if (category === "video") return "Video Production";
  if (category === "retainer") return "Content Creation";
  return "Photography";
}

export const DEFAULT_CONTENT: Record<string, string> = {
  "content.home.hero_headline": "VISUAL STORIES. CRAFTED TO LAST.",
  "content.home.hero_text":
    "AI video adverts, monthly content and social media management for South African businesses, made from the photos you already have. Everything is done online.",
  "content.home.intro_heading": "Professional content. No shoot day needed.",
  "content.home.intro":
    "VELD AND OAK makes video adverts, reels and social media content for businesses across South Africa. You send us your photos, logo and details, and we turn them into content that is ready to post.\n\nWe also run your social media pages and your Meta and TikTok adverts every month, so your business keeps showing up without taking up your time. All of it is done online, so it does not matter where you are.",
  "content.home.cta_heading": "LET'S MAKE SOMETHING WORTH WATCHING.",
  "content.home.cta_text":
    "Whether you need one advert, a month of content or someone to run your pages and ads, tell us what you need and we will quote it in writing.",
  "content.about.story":
    "VELD AND OAK was built around a simple belief: good content should be professional, consistent and within reach of every business that wants to grow.\n\nInspired by the South African landscape and the enduring strength represented by the oak, we bring AI video adverts, monthly content and social media management together under one creative identity, delivered online to businesses anywhere in the country.\n\nWe work with businesses in every industry except healthcare, from construction and solar to retail, food, beauty, property and professional services.",
  "content.about.vision": "To be the first call for South African businesses that want professional, consistent content and social media without the hassle.",
  "content.about.mission":
    "To deliver honest, well-crafted adverts and content on time, on brief and at fair prices, and to make social media easy for busy business owners.",
  "content.about.values":
    "Craft over shortcuts.\nReliability over big promises.\nClear pricing.\nHonesty about what is made with AI.",
  "content.about.founder":
    "Petrus Tlhomedi founded VELD AND OAK to give businesses a dependable, professional partner for video adverts, content and social media, delivered online.",
  "content.legal.privacy": "",
  "content.legal.terms": "",
};

export const AUDIENCES: { title: string; text: string }[] = [
  { title: "Small and medium-sized businesses", text: "Regular, professional content that makes a growing business look as capable as it is." },
  { title: "Construction and building companies", text: "Adverts and posts made from your site photos, so your best projects keep winning work." },
  { title: "Solar and electrical installers", text: "Clear adverts that show your installations and bring in enquiries from homeowners and businesses." },
  { title: "Professional firms", text: "Steady, professional social media for law, accounting, engineering and other professional firms." },
  { title: "Retail and product businesses", text: "Product adverts and reels that support online and in-store sales." },
  { title: "Restaurants and hospitality", text: "Menu, special and venue adverts that bring people through the door." },
  { title: "Property and real estate", text: "Listing videos and social posts made from your property photos." },
  { title: "Personal brands and entrepreneurs", text: "Short-form video and steady posting that put your work in front of the right people." },
];

export const PROCESS_STEPS = [
  { n: "01", title: "DISCOVER", text: "We learn about your business, your goals, your audience and the look you like.", detail: "A short call or WhatsApp chat to understand what you do, who you want to reach and where the content will be used." },
  { n: "02", title: "PLAN", text: "We agree the brief, the package and, for monthly work, the content calendar.", detail: "You send your photos, logo, colours and any videos you already have. For monthly packages we plan the month's posts and send the calendar for your approval." },
  { n: "03", title: "BOOK", text: "We issue a quotation and agreement and start once they are signed.", detail: "You receive a written quotation. Once-off work starts after a 50% deposit, and monthly packages are paid in advance. The agreement sets out deliverables, revisions and usage rights." },
  { n: "04", title: "CREATE", text: "We make your adverts and content from the material you send us.", detail: "We edit, animate and write the content online. Nobody needs to visit your business, and there is no shoot day." },
  { n: "05", title: "REFINE", text: "You review a preview and we make the agreed changes.", detail: "Revision rounds are included where your package specifies them." },
  { n: "06", title: "DELIVER", text: "You receive finished files by download link, or we post them for you.", detail: "Files come in the formats agreed for each platform. If your package includes management, we schedule and post the content on your pages." },
];

export const DEFAULT_PRIVACY = `Draft for legal review before publication.

1. Who we are
VELD AND OAK (Pty) Ltd (registration number ${SITE.registration}) is a South African content creation and social media company based at ${SITE.fullAddress}. We are the responsible party for personal information collected through this website.

2. Information we collect
When you submit a quotation request, booking request or contact form we collect your name, organisation, email address, phone number, project details, preferred dates, and any reference files you choose to upload. We also record your consent and a one-way hashed form of your IP address to prevent abuse. If you accept analytics cookies, we collect anonymised usage statistics.

3. Why we collect it
We use your information to respond to your enquiry, prepare quotations, manage bookings and projects, deliver completed work, send service-related emails, keep records required by law, and protect the website from abuse.

4. How we use and store it
Information is stored in a secured database and file storage service with access limited to authorised VELD AND OAK staff. Access is controlled by role. Reference files you upload are stored privately.

5. Who can access it
Only authorised staff. We use service providers to host the website, store data and send email. They process information on our behalf under appropriate safeguards. We do not sell personal information.

6. Retention
Enquiries and bookings are kept for as long as needed to respond, deliver services and meet legal and accounting obligations. Enquiries that do not lead to a project are deleted or anonymised after a reasonable period.

7. Photographs and video
We make content from photographs and video that clients send us. Clients confirm that they have permission to use them, including the consent of any identifiable people, and parental or guardian consent for minors. We do not publish identifiable client images or footage without permission.

8. Your rights
You may ask to access, correct or delete your personal information, object to its processing, or withdraw consent, as provided by the Protection of Personal Information Act, 2013 (POPIA). You may also complain to the Information Regulator.

9. Contact for privacy matters
${SITE.email}, ${SITE.phone}.`;

export const DEFAULT_TERMS = `Draft for legal review before publication.

1. Quotations
All requests are reviewed before a formal quotation is issued. Work starts only once we confirm it in writing and the first payment is received.

2. Prices and payment
Prices are in South African Rand. VELD AND OAK is not VAT-registered, so no VAT is added. Once-off projects require a 50% deposit before work starts, and the balance is payable before final files are delivered. Monthly packages are billed in advance and have a three-month minimum commitment. Advertising budgets are paid by the client directly to the platform.

3. Revisions
Revision rounds are included where specified. Additional revisions are billed separately.

4. How we work
All our services are delivered online. We make content from the photographs, video, logos and information that clients send us, and we do not visit client premises.

5. Usage rights and copyright
Usage rights are set out in your client agreement. Wider or exclusive usage rights may require additional pricing. Unless agreed otherwise in writing, VELD AND OAK retains copyright in the work it creates.

6. Cancellation
Cancellation terms are set out in your client agreement. Deposits may be non-refundable once work has started.

7. Consent and material supplied by the client
Clients are responsible for ensuring that they own or may use the material they send us, and that people appearing in it have given any consent required for the intended use.

8. Governing law
These terms are governed by the laws of the Republic of South Africa.`;
