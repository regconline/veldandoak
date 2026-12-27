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
  hours: "Monday to Friday 08:00 to 17:00. Weekend shoots by arrangement.",
  tagline: "Visual stories. Crafted to last.",
  category: "Video Production | Photography | Content Creation",
};

export const WA_MESSAGE =
  "Hello VELD AND OAK. I would like to enquire about your photography, video production and content creation services.";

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
    "Professional photography, cinematic video production and creative content that help businesses and brands stand out.",
  "content.home.intro_heading": "More Than Just Pictures. More Than Just Videos.",
  "content.home.intro":
    "At VELD AND OAK, we believe every business has a story worth telling. Our work is about capturing that story, shaping it into meaningful visual experiences and creating content that connects with the people who matter to your brand.\n\nFrom professional photography and cinematic video production to ongoing social media content, we help businesses communicate with confidence.",
  "content.home.cta_heading": "LET'S MAKE SOMETHING WORTH WATCHING.",
  "content.home.cta_text":
    "Whether you need professional photography, a brand film or consistent monthly content, let's bring your vision to life.",
  "content.about.story":
    "VELD AND OAK was built around a simple belief: good visual content should be intentional, professional and accessible to businesses that want to grow.\n\nInspired by the South African landscape and the enduring strength represented by the oak, we bring together photography, video production and content creation under one creative identity.\n\nWe work with businesses, professional firms, brands, event organisers and individuals to create visual content that communicates clearly and leaves a lasting impression.",
  "content.about.vision": "To be the first call for businesses in our region that want professional, consistent visual content.",
  "content.about.mission":
    "To produce honest, well-crafted photos and videos on time, on brief and at fair prices, and to make content easy for busy business owners.",
  "content.about.values":
    "Craft over shortcuts.\nReliability over big promises.\nClear pricing.\nRespect for every person we photograph.",
  "content.about.founder":
    "Petrus Tlhomedi founded VELD AND OAK to give businesses and individuals a dependable, professional creative partner for photography, video and content.",
  "content.legal.privacy": "",
  "content.legal.terms": "",
};

export const AUDIENCES: { title: string; text: string }[] = [
  { title: "Small and medium-sized businesses", text: "Regular, professional content that makes a growing business look as capable as it is." },
  { title: "Corporate organisations", text: "Company films, team portraits and corporate communication, planned and delivered to schedule." },
  { title: "Professional firms", text: "Respectful, consistent imagery and video for law, accounting, engineering and other professional firms, with consent handled properly." },
  { title: "Retail and product businesses", text: "Clean, consistent product images and short videos that support online and in-store sales." },
  { title: "Restaurants and hospitality", text: "Food, spaces and atmosphere, photographed and filmed to invite people in." },
  { title: "Event organisers and venues", text: "Event coverage and highlight films that capture the day and extend its reach." },
  { title: "Couples and families", text: "Weddings, couple and family portraits made with patience and care." },
  { title: "Personal brands and entrepreneurs", text: "Headshots, brand shoots and short-form video that put a face to your work." },
];

export const PROCESS_STEPS = [
  { n: "01", title: "DISCOVER", text: "We understand your business, objectives, audience and creative direction.", detail: "A short call or meeting to learn what you do, who you want to reach and how the content will be used. You tell us about the look and feel you like." },
  { n: "02", title: "PLAN", text: "We develop a brief, shot list, production schedule and creative approach.", detail: "Locations, people, props, timing and permissions are agreed in advance. For video we outline the story; for retainers we build the monthly content calendar." },
  { n: "03", title: "BOOK", text: "We issue a quotation and agreement and secure the booking with a deposit.", detail: "You receive a written quotation after we review your project. A 50% deposit secures the date, and the agreement sets out deliverables, revisions and usage rights." },
  { n: "04", title: "CREATE", text: "We execute the shoot with professional equipment, lighting and sound.", detail: "We arrive prepared, work to the shot list and look after the people in front of the camera. Where individuals are identifiable, releases are collected." },
  { n: "05", title: "REFINE", text: "We edit, colour-grade and prepare the final content.", detail: "Photos are selected, retouched and graded. Video is edited, graded and mixed. Revision rounds are included where your package specifies them." },
  { n: "06", title: "DELIVER", text: "You receive your completed work through an online gallery or download link.", detail: "Files are delivered in web and print sizes, or in the formats agreed for video. Usage rights are confirmed in your client agreement." },
];

export const DEFAULT_PRIVACY = `Draft for legal review before publication.

1. Who we are
VELD AND OAK (Pty) Ltd (registration number ${SITE.registration}) is a South African video production, photography and content creation company based at ${SITE.fullAddress}. We are the responsible party for personal information collected through this website.

2. Information we collect
When you submit a quotation request, booking request or contact form we collect your name, organisation, email address, phone number, project details, preferred dates and locations, and any reference files you choose to upload. We also record your consent and a one-way hashed form of your IP address to prevent abuse. If you accept analytics cookies, we collect anonymised usage statistics.

3. Why we collect it
We use your information to respond to your enquiry, prepare quotations, manage bookings and projects, deliver completed work, send service-related emails, keep records required by law, and protect the website from abuse.

4. How we use and store it
Information is stored in a secured database and file storage service with access limited to authorised VELD AND OAK staff. Access is controlled by role. Reference files you upload are stored privately.

5. Who can access it
Only authorised staff. We use service providers to host the website, store data and send email. They process information on our behalf under appropriate safeguards. We do not sell personal information.

6. Retention
Enquiries and bookings are kept for as long as needed to respond, deliver services and meet legal and accounting obligations. Enquiries that do not lead to a project are deleted or anonymised after a reasonable period.

7. Photographs and video
Where identifiable people appear in photographs or video we obtain consent or a signed model release, and parental or guardian consent for minors. We do not publish identifiable client images or footage without permission.

8. Your rights
You may ask to access, correct or delete your personal information, object to its processing, or withdraw consent, as provided by the Protection of Personal Information Act, 2013 (POPIA). You may also complain to the Information Regulator.

9. Contact for privacy matters
${SITE.email}, ${SITE.phone}.`;

export const DEFAULT_TERMS = `Draft for legal review before publication.

1. Quotations and bookings
All requests are reviewed before a formal quotation is issued. A booking is confirmed only when we approve it in writing and the deposit is received. A selected date is not reserved until then.

2. Prices and payment
Prices are in South African Rand. VELD AND OAK is not VAT-registered, so no VAT is added. Projects require a 50% deposit to secure the date, and the balance is payable before final delivery or on the agreed date. Monthly retainers are billed in advance and have a three-month minimum commitment.

3. Revisions
Two revision rounds are included where specified. Additional revisions are billed separately.

4. Travel
Travel outside our home area is billed at cost plus a handling fee.

5. Usage rights and copyright
Usage rights are set out in your client agreement. Wider or exclusive usage rights may require additional pricing. Unless agreed otherwise in writing, VELD AND OAK retains copyright in the work it creates.

6. Cancellation and rescheduling
Cancellation and rescheduling terms are set out in your client agreement. Deposits may be non-refundable inside the agreed notice window.

7. Consent and releases
Clients are responsible for ensuring that people appearing in commissioned work have given any consent required for the intended use, unless VELD AND OAK collects releases as part of the agreed scope.

8. Specialist services
Services such as aerial photography and videography are subject to availability and are delivered through appropriately licensed partners. VELD AND OAK does not itself offer these services unless and until it confirms the required approvals.

9. Governing law
These terms are governed by the laws of the Republic of South Africa.`;
