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
  category: "Marketing for construction companies and solar installers",
};

export const WA_MESSAGE =
  "Hello VELD AND OAK. I would like more calls and paying jobs for my business.";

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

const ALL_NAV: { href: string; label: string; short?: string; mobileOnly?: boolean }[] = [
  { href: "/", label: "Home", mobileOnly: true },
  { href: "/construction", label: "Construction" },
  { href: "/solar", label: "Solar" },
  { href: "/about", label: "About Us", short: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/packages", label: "Packages & Pricing", short: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export const NAV = ALL_NAV.filter((n) => SHOW_PORTFOLIO || n.href !== "/portfolio");
export const DESKTOP_NAV = NAV.filter((n) => !n.mobileOnly);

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

// What the quote form offers. Every service is delivered online; the value is the
// matching database service, and the label is saved as the package name.
export const ONLINE_TOPICS: { label: string; service: ServiceChoice }[] = [
  { label: "A monthly package", service: "Content Creation" },
  { label: "A video advert", service: "Content Creation" },
  { label: "Not sure yet", service: "Other" },
];

export function serviceForPackage(slug: string, category: string): ServiceChoice {
  if (slug === "event-photography" || slug === "event-highlight") return "Event Coverage";
  if (slug === "wedding-photography") return "Wedding Photography";
  if (category === "video") return "Video Production";
  if (category === "retainer") return "Content Creation";
  return "Photography";
}

export const DEFAULT_CONTENT: Record<string, string> = {
  "content.home.hero_headline": "MORE JOBS FOR BUILDERS AND SOLAR INSTALLERS.",
  "content.home.hero_text":
    "We run the website, Google listing, social media and adverts for construction companies and solar installers across South Africa, so customers find you and call. You stay on site. We handle the rest.",
  "content.home.intro_heading": "You do the work. We bring the jobs.",
  "content.home.intro":
    "Construction companies and solar installers are on site all day. There is no time to post, run adverts or chase every enquiry, and good jobs go to whoever answers first.\n\nWe build your website, get your Google listing working, post on your Facebook and Instagram, run your adverts and keep every lead in one list with WhatsApp follow-ups. You send us photos of your builds and installations on WhatsApp. We do the rest online, anywhere in South Africa.",
  "content.home.cta_heading": "READY FOR MORE PAYING JOBS?",
  "content.home.cta_text":
    "Tell us what you do and where you work. We will tell you which package fits and confirm it in writing.",
  "content.about.story":
    "VELD AND OAK was built around a simple belief: a business that does good work should never be short of customers.\n\nInspired by the South African landscape and the enduring strength represented by the oak, we run the websites, Google listings, social media and adverts that bring businesses their calls and jobs, online, anywhere in the country.\n\nWe work with two kinds of business only: construction companies and solar installers, anywhere in South Africa. Focusing on two industries means we know what your customers look for and how they choose.",
  "content.about.vision": "To be the first call for South African construction companies and solar installers that want more paying work without the hassle.",
  "content.about.mission":
    "To bring our clients real enquiries through honest, well-run websites, listings and adverts, so busy owners can stay on the job.",
  "content.about.values":
    "Craft over shortcuts.\nReliability over big promises.\nClear, fixed pricing.\nNo fake reviews or made-up results.",
  "content.about.founder":
    "Petrus Tlhomedi founded VELD AND OAK to give hard-working businesses a dependable partner that brings in the calls, so they can focus on the work.",
  "content.legal.privacy": "",
  "content.legal.terms": "",
};

export const AUDIENCES: { title: string; text: string }[] = [
  { title: "Building contractors", text: "New builds, extensions and renovations, for homeowners, developers and businesses." },
  { title: "Roofing companies", text: "New roofs, re-roofing, waterproofing and repairs." },
  { title: "Paving and civil teams", text: "Driveways, paving, retaining walls and small civil works." },
  { title: "Renovation and finishing teams", text: "Kitchens, bathrooms, tiling, plastering and painting." },
  { title: "Home solar installers", text: "Panels, inverters and batteries for homeowners who want backup power." },
  { title: "Commercial solar installers", text: "Systems for shops, offices, schools and farms." },
  { title: "Backup power specialists", text: "Inverter and battery installs, upgrades and maintenance." },
  { title: "Electrical contractors with solar", text: "Electricians who also install and maintain solar systems." },
];

export const PROCESS_STEPS = [
  { n: "01", title: "DISCOVER", text: "We learn what you do, the jobs you want more of and the areas you cover.", detail: "A short call or WhatsApp chat about your work, your areas and the kind of customers you want." },
  { n: "02", title: "PLAN", text: "We agree the package and you send us your photos and logo.", detail: "You send photos of your work, your logo and your contact details. We plan your website, your Google profile and the first month of posts and adverts." },
  { n: "03", title: "BOOK", text: "We send a written quotation and agreement, and start once they are signed.", detail: "Packages start once the agreement is signed and the setup fee and first month are paid. Video adverts on their own start after a 50% deposit. The agreement sets out what is included." },
  { n: "04", title: "BUILD", text: "We build your website, set up your Google profile and get your pages and adverts ready.", detail: "Everything is done online. Nobody needs to visit your business or your site." },
  { n: "05", title: "GO LIVE", text: "You check everything, then we switch it on.", detail: "You approve the website, posts and adverts before they go live." },
  { n: "06", title: "KEEP IT WORKING", text: "Every month we post, run your adverts, follow up leads and report back.", detail: "Your report shows what came in and what we change next. You answer the calls." },
];

export const DEFAULT_PRIVACY = `Draft for legal review before publication.

1. Who we are
VELD AND OAK (Pty) Ltd (registration number ${SITE.registration}) is a South African digital marketing company based at ${SITE.fullAddress}. We are the responsible party for personal information collected through this website.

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
Prices are in South African Rand. VELD AND OAK is not VAT-registered, so no VAT is added. Monthly packages have a once-off setup fee, are billed in advance and have a six-month minimum commitment. Once-off video adverts require a 50% deposit before work starts, and the balance is payable before final files are delivered. Advertising budgets are chosen by the client and paid by the client directly to the platform.

3. Revisions
Revision rounds are included where specified. Additional revisions are billed separately.

4. How we work
All our services are delivered online. We work from the photographs, logos and information that clients send us, and we do not visit client premises.

5. Usage rights and copyright
Usage rights are set out in your client agreement. Wider or exclusive usage rights may require additional pricing. Unless agreed otherwise in writing, VELD AND OAK retains copyright in the work it creates.

6. Cancellation
Cancellation terms are set out in your client agreement. Deposits may be non-refundable once work has started.

7. Consent and material supplied by the client
Clients are responsible for ensuring that they own or may use the material they send us, and that people appearing in it have given any consent required for the intended use.

8. Governing law
These terms are governed by the laws of the Republic of South Africa.`;
