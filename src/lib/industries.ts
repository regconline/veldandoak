// Veld and Oak works with two industries only (Petrus, 29 Dec 2026): construction companies and
// solar installers, anywhere in South Africa. Each industry has a hub page and a page per city.
// Copy stays plain: no "AI" in sales wording, nothing free or discounted, no invented results,
// clients, reviews or statistics.

export type IndustrySlug = "construction" | "solar";

export type Industry = {
  slug: IndustrySlug;
  menu: string; // menu label
  name: string; // "construction companies"
  short: string; // "construction"
  title: string; // hub page title
  description: string;
  h1: string;
  intro: string;
  problems: [string, string][];
  runs: [string, string][];
  send: string[];
  faqs: [string, string][];
  waMessage: string;
  searchTerms: string; // how customers search, used in city copy: "builders in {city}"
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "construction",
    menu: "Construction",
    name: "construction companies",
    short: "construction",
    title: "Marketing for Construction Companies in South Africa",
    description:
      "Websites, Google listings, Facebook and Instagram posts and adverts for South African construction companies, builders and contractors. Run for you every month, online, nationwide. From R4,950 a month.",
    h1: "More building jobs for construction companies across South Africa.",
    intro:
      "We run the website, Google listing, social media and adverts for builders, contractors and renovation teams, so homeowners and businesses who need building work find you and call. You stay on site and send us photos of your jobs on WhatsApp. We do everything else online, wherever you work in South Africa.",
    problems: [
      ["Work comes in waves", "One project ends and the next one isn't booked yet. Steady posting and adverts keep enquiries coming between big jobs."],
      ["Customers can't find you on Google", "People search for builders by area. Without a proper website and Google listing, the job goes to whoever shows up first."],
      ["No time to chase enquiries", "Calls and messages come in while you are on site. We keep every lead in one list and follow up on WhatsApp so none slip through."],
    ],
    runs: [
      ["A website that shows your builds", "Your projects, the work you do, the areas you cover and call, WhatsApp and quote buttons."],
      ["Your Google Business Profile", "Set up and kept up to date with your photos, services and service areas, so you show up in local searches."],
      ["Facebook and Instagram posts", "12 posts a month made from your site photos: progress shots, finished builds and your team at work."],
      ["Adverts in the areas you work", "Facebook, Instagram, Google and TikTok adverts shown only to people in the towns and suburbs you choose (Get Leads and Get Booked)."],
      ["Video adverts from your photos", "Short videos that take a project from slab to handover, made from the photos on your phone."],
      ["Google reviews after every job", "We ask each finished customer for a review, so new customers trust you faster (Get Booked)."],
    ],
    send: [
      "Photos of finished and in-progress projects",
      "Your logo and company colours",
      "The work you want more of, for example new builds, extensions, renovations, paving or roofing",
      "The towns and suburbs you work in",
      "Your CIDB grading or memberships, if you want them shown, exactly as they are",
    ],
    faqs: [
      ["What kind of construction companies do you work with?", "Builders, general contractors, renovation and extension teams, paving, roofing, plastering, tiling and other building trades. If you build or fix buildings, we can help you get more jobs."],
      ["Do you need to come to my sites?", "No. You send us photos of your work on WhatsApp and we do everything online. Nobody needs to visit you or your sites."],
      ["Can you show my CIDB grading?", "Yes, if you have one. We show gradings, registrations and memberships exactly as they are on your certificates, and never claim anything you don't hold."],
      ["Can you promise a number of jobs?", "No one honestly can. We do the work in your package with care, but the number of jobs depends on your area, your prices, how fast you answer and how much you spend on adverts."],
    ],
    waMessage: "Hello VELD AND OAK. I run a construction company and want more building jobs.",
    searchTerms: "builders, contractors and renovation companies",
  },
  {
    slug: "solar",
    menu: "Solar",
    name: "solar installers",
    short: "solar",
    title: "Marketing for Solar Installers in South Africa",
    description:
      "Websites, Google listings, Facebook and Instagram posts and adverts for South African solar, inverter and battery backup installers. Run for you every month, online, nationwide. From R4,950 a month.",
    h1: "More solar installations for solar installers across South Africa.",
    intro:
      "We run the website, Google listing, social media and adverts for solar, inverter and battery backup installers, so homeowners, farms and businesses who want solar find you and ask for a quote. You stay on the roof and send us photos of your installations on WhatsApp. We do everything else online, wherever you install in South Africa.",
    problems: [
      ["Customers compare several installers", "People get three or four quotes before they choose. A clear website, real installation photos and good reviews help you win that comparison."],
      ["Enquiries go cold", "Solar buyers ask many questions before they decide. We keep every lead in one list and follow up on WhatsApp so they don't drift to someone else."],
      ["Busy one month, quiet the next", "Steady posting and adverts in your areas keep quote requests coming in all year."],
    ],
    runs: [
      ["A website that shows your installs", "Your packages, the brands you install, real installation photos, the areas you cover and quote buttons."],
      ["Your Google Business Profile", "Set up and kept up to date, so you show up when people search for solar installers nearby."],
      ["Facebook and Instagram posts", "12 posts a month made from your installation photos: panels, inverters, batteries and neat DB boards."],
      ["Adverts in the areas you install", "Facebook, Instagram, Google and TikTok adverts shown only to homeowners and businesses in the towns you choose (Get Leads and Get Booked)."],
      ["Video adverts from your photos", "Short videos that walk through one of your real installations, made from the photos on your phone."],
      ["Google reviews after every install", "We ask each finished customer for a review, so new customers trust you faster (Get Booked)."],
    ],
    send: [
      "Photos of completed installations: panels, inverters, batteries and the finished DB board",
      "Your logo and company colours",
      "The packages or systems you want to sell more of",
      "The towns and suburbs you install in",
      "Your registrations or accreditations, if you want them shown, exactly as they are",
    ],
    faqs: [
      ["What kind of solar businesses do you work with?", "Solar PV installers, inverter and battery backup installers, and electrical contractors who install solar for homes, farms and businesses."],
      ["Will you put savings figures in my adverts?", "Only figures you can back up for that system. We don't add savings promises, guarantees or claims you can't support."],
      ["Can you show the brands I install?", "Yes, as they appear in your own photos. We don't suggest a manufacturer endorses you unless you have that in writing."],
      ["Can you promise a number of installations?", "No one honestly can. We do the work in your package with care, but results depend on your area, your prices, how fast you answer and how much you spend on adverts."],
    ],
    waMessage: "Hello VELD AND OAK. I run a solar installation business and want more installation jobs.",
    searchTerms: "solar installers and backup power companies",
  },
];

export type City = {
  slug: string;
  name: string;
  province: string;
  about: string; // one plain, factual line about the place
  areas: string[]; // suburbs and nearby towns
  construction: string; // a line on building work there
  solar: string; // a line on solar there
};

export const CITIES: City[] = [
  {
    slug: "johannesburg",
    name: "Johannesburg",
    province: "Gauteng",
    about: "Johannesburg is South Africa's largest city, spread across hundreds of suburbs, so customers usually search for help by suburb.",
    areas: ["Sandton", "Soweto", "Randburg", "Roodepoort", "Midrand", "Fourways", "Johannesburg South"],
    construction: "Home extensions, renovations, new builds and commercial fit-outs all compete for attention here, and many homeowners pick the builder whose work they can see online first.",
    solar: "Homeowners, offices and small factories across the city look for backup power and solar, and they compare several installers before they sign.",
  },
  {
    slug: "pretoria",
    name: "Pretoria",
    province: "Gauteng",
    about: "Pretoria, in the City of Tshwane, is the country's administrative capital, with large suburbs and growing estates to the east and south.",
    areas: ["Centurion", "Pretoria East", "Montana", "Mamelodi", "Soshanguve", "Hatfield", "Silver Lakes"],
    construction: "New estates, home additions and renovations keep builders busy, and buyers want to see finished work before they ask for a quote.",
    solar: "Families in the suburbs and estates, and businesses in Centurion and the east, compare solar and battery installers on Google and Facebook.",
  },
  {
    slug: "cape-town",
    name: "Cape Town",
    province: "Western Cape",
    about: "Cape Town is the Western Cape's largest city, stretching from the Atlantic seaboard to the northern and southern suburbs and the Cape Flats.",
    areas: ["Bellville", "Durbanville", "Somerset West", "Table View", "Mitchells Plain", "Khayelitsha", "Southern Suburbs"],
    construction: "Renovations, extensions and new builds are common across the metro, and customers often look for builders in their own suburb.",
    solar: "Homes and businesses across the metro install solar and battery backup, and customers want installers who work in their area.",
  },
  {
    slug: "durban",
    name: "Durban",
    province: "KwaZulu-Natal",
    about: "Durban, in eThekwini, is KwaZulu-Natal's largest city, with busy suburbs running from Umhlanga in the north to Amanzimtoti in the south.",
    areas: ["Umhlanga", "Ballito", "Westville", "Pinetown", "Chatsworth", "Umlazi", "Amanzimtoti"],
    construction: "Home building, renovations and repairs are in demand across the metro and the North Coast, and customers search for builders close to them.",
    solar: "Households and businesses from the North Coast to the South Coast look for solar and backup power and ask several installers for quotes.",
  },
  {
    slug: "gqeberha",
    name: "Gqeberha",
    province: "Eastern Cape",
    about: "Gqeberha, in Nelson Mandela Bay, is the Eastern Cape's largest city and a manufacturing centre.",
    areas: ["Summerstrand", "Walmer", "Newton Park", "Kariega", "Motherwell", "Despatch"],
    construction: "Homeowners and businesses across Nelson Mandela Bay need builders for renovations, extensions and new work, and many find them through Google and Facebook.",
    solar: "Homes, factories and small businesses across the metro look for solar and battery backup installers they can trust.",
  },
  {
    slug: "bloemfontein",
    name: "Bloemfontein",
    province: "Free State",
    about: "Bloemfontein, in Mangaung, is the capital of the Free State and the country's judicial capital, serving a wide farming region around it.",
    areas: ["Langenhovenpark", "Universitas", "Bayswater", "Fichardt Park", "Botshabelo", "Thaba Nchu"],
    construction: "Builders here work on homes in the city as well as farm buildings and projects across the surrounding area.",
    solar: "Homes, farms and businesses around the city install solar and battery backup, and farms often look for installers who will travel to them.",
  },
  {
    slug: "east-london",
    name: "East London",
    province: "Eastern Cape",
    about: "East London, in Buffalo City, is a port city on the Eastern Cape coast with Mdantsane and Qonce nearby.",
    areas: ["Beacon Bay", "Gonubie", "Vincent", "Nahoon", "Mdantsane", "Qonce"],
    construction: "Homeowners in East London and the towns around it look for builders for new homes, extensions and repairs.",
    solar: "Households and businesses across Buffalo City look for solar and backup power installers who work in their area.",
  },
  {
    slug: "polokwane",
    name: "Polokwane",
    province: "Limpopo",
    about: "Polokwane is the capital of Limpopo and the main business centre for towns and villages across the province.",
    areas: ["Bendor", "Seshego", "Flora Park", "Mankweng", "Westenburg", "Moletjie"],
    construction: "New homes, extensions and commercial buildings are going up in and around the city, and customers want builders they can see are busy.",
    solar: "Homes, farms and businesses around Polokwane look for solar installers, often from towns some distance away.",
  },
  {
    slug: "mbombela",
    name: "Mbombela",
    province: "Mpumalanga",
    about: "Mbombela, formerly Nelspruit, is the capital of Mpumalanga and the gateway to the Lowveld.",
    areas: ["White River", "KaNyamazane", "Sonheuwel", "Riverside Park", "Barberton", "Hazyview"],
    construction: "Homes, lodges and commercial projects across the Lowveld need builders, and customers look for contractors who work in their town.",
    solar: "Homes, farms and lodges across the Lowveld look for solar and battery backup installers who will come to them.",
  },
  {
    slug: "rustenburg",
    name: "Rustenburg",
    province: "North West",
    about: "Rustenburg is one of the biggest towns in North West, at the centre of the platinum mining belt.",
    areas: ["Tlhabane", "Phokeng", "Boitekong", "Geelhoutpark", "Waterfall East", "Mogwase"],
    construction: "Homes and businesses in Rustenburg and the surrounding townships need builders for new homes, extensions and repairs.",
    solar: "Households and businesses around Rustenburg look for solar and backup power installers they can trust.",
  },
  {
    slug: "klerksdorp",
    name: "Klerksdorp",
    province: "North West",
    about: "Klerksdorp, in the City of Matlosana, is a regional centre in North West with Jouberton, Orkney and Stilfontein nearby.",
    areas: ["Jouberton", "Orkney", "Stilfontein", "Flamwood", "Wilkoppies", "Wolmaransstad"],
    construction: "Builders in Matlosana work on homes, shops and farm buildings across a wide area, and customers often search for builders by town.",
    solar: "Homes, farms and businesses across Matlosana and nearby towns look for solar and backup power installers.",
  },
  {
    slug: "kimberley",
    name: "Kimberley",
    province: "Northern Cape",
    about: "Kimberley, in Sol Plaatje, is the capital of the Northern Cape and the main centre for a large, sunny region.",
    areas: ["Galeshewe", "Hadison Park", "Royldene", "Monument Heights", "Ritchie", "Barkly West"],
    construction: "Homeowners and businesses in Kimberley and the towns around it need builders for new homes, extensions and repairs.",
    solar: "Homes, farms and businesses across the Northern Cape look for solar installers, and many will choose one who travels to them.",
  },
  {
    slug: "pietermaritzburg",
    name: "Pietermaritzburg",
    province: "KwaZulu-Natal",
    about: "Pietermaritzburg, in Msunduzi, is the capital of KwaZulu-Natal, with the Midlands towns close by.",
    areas: ["Scottsville", "Hilton", "Howick", "Edendale", "Northdale", "Imbali"],
    construction: "Builders here work on homes in the city and the Midlands, and customers look for contractors they can see have done similar work.",
    solar: "Homes, farms and businesses in the city and the Midlands look for solar and battery backup installers nearby.",
  },
];

export function findIndustry(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug);
}
export function findCity(slug: string) {
  return CITIES.find((c) => c.slug === slug);
}

export function cityTitle(i: Industry, c: City) {
  return i.slug === "construction" ? `Marketing for Construction Companies in ${c.name}` : `Marketing for Solar Installers in ${c.name}`;
}

export function cityDescription(i: Industry, c: City) {
  return i.slug === "construction"
    ? `More building jobs for construction companies in ${c.name} and ${c.areas.slice(0, 3).join(", ")}. Website, Google listing, posts and adverts run for you every month. From R4,950 a month.`
    : `More installation jobs for solar installers in ${c.name} and ${c.areas.slice(0, 3).join(", ")}. Website, Google listing, posts and adverts run for you every month. From R4,950 a month.`;
}

export function cityFaqs(i: Industry, c: City): [string, string][] {
  return [
    [`Do I need to be based in ${c.name} to work with you?`, `No. We are based in Bloemhof, North West, and do all our work online, so we work with ${i.name} in ${c.name}, ${c.province} and anywhere else in South Africa.`],
    [`Can my adverts show only in the ${c.name} areas I work in?`, `Yes. We set your adverts to show only in the towns and suburbs you choose, for example ${c.areas.slice(0, 4).join(", ")}, and we list those areas on your Google profile and website.`],
    [`How do customers in ${c.name} find ${i.short === "solar" ? "solar installers" : "builders"}?`, `Most search on Google for ${i.short === "solar" ? "solar installers" : "builders"} near them, ask on Facebook, or respond to adverts they see on Facebook, Instagram or TikTok. Our packages cover all of these.`],
    ...i.faqs.slice(0, 2),
  ];
}
