import type { MetadataRoute } from "next";
import { getPortfolio, getPosts } from "@/lib/data";
import { SHOW_PORTFOLIO, siteUrl } from "@/lib/site";
import { CITIES, INDUSTRIES } from "@/lib/industries";

export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const u = siteUrl();
  const [portfolio, posts] = await Promise.all([SHOW_PORTFOLIO ? getPortfolio() : Promise.resolve([]), getPosts()]);
  const fixed = ["", "/about", "/services", ...(SHOW_PORTFOLIO ? ["/portfolio"] : []), "/packages", "/process", "/contact", "/quote", "/journal", "/privacy-policy", "/terms"];
  const now = new Date();
  const prio = (p: string) => (p === "" || p === "/packages" ? 1 : ["/services", "/quote", "/contact"].includes(p) ? 0.8 : 0.6);
  return [
    ...fixed.map((p) => ({ url: `${u}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: prio(p) })),
    ...INDUSTRIES.map((i) => ({ url: `${u}/${i.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 1 })),
    ...INDUSTRIES.flatMap((i) => CITIES.map((c) => ({ url: `${u}/${i.slug}/${c.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 }))),
    ...portfolio.map((p) => ({ url: `${u}/portfolio/${p.slug}`, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${u}/journal/${p.slug}`, lastModified: p.published_at || undefined, priority: 0.6 })),
  ];
}
