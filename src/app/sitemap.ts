import type { MetadataRoute } from "next";
import { getPortfolio, getPosts, getServices } from "@/lib/data";
import { SHOW_PORTFOLIO, siteUrl } from "@/lib/site";
import { INDUSTRIES } from "@/lib/aiIndustries";

export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const u = siteUrl();
  const [services, portfolio, posts] = await Promise.all([getServices(), SHOW_PORTFOLIO ? getPortfolio() : Promise.resolve([]), getPosts()]);
  const fixed = ["", "/about", "/services", "/ai-video-ads", "/social-media", ...(SHOW_PORTFOLIO ? ["/portfolio"] : []), "/packages", "/process", "/contact", "/quote", "/book", "/journal", "/privacy-policy", "/terms"];
  const now = new Date();
  const prio = (p: string) => (p === "" || p === "/ai-video-ads" ? 1 : ["/services", "/social-media", "/packages", "/quote", "/contact"].includes(p) ? 0.8 : 0.6);
  return [
    ...fixed.map((p) => ({ url: `${u}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: prio(p) })),
    ...INDUSTRIES.map((i) => ({ url: `${u}/ai-video-ads/${i.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...services.map((s) => ({ url: `${u}/services/${s.slug}`, priority: 0.8 })),
    ...portfolio.map((p) => ({ url: `${u}/portfolio/${p.slug}`, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${u}/journal/${p.slug}`, lastModified: p.published_at || undefined, priority: 0.6 })),
  ];
}
