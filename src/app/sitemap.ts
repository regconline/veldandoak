import type { MetadataRoute } from "next";
import { getPortfolio, getPosts, getServices } from "@/lib/data";
import { SHOW_PORTFOLIO, siteUrl } from "@/lib/site";

export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const u = siteUrl();
  const [services, portfolio, posts] = await Promise.all([getServices(), SHOW_PORTFOLIO ? getPortfolio() : Promise.resolve([]), getPosts()]);
  const fixed = ["", "/about", "/services", "/ai-video-ads", ...(SHOW_PORTFOLIO ? ["/portfolio"] : []), "/packages", "/process", "/contact", "/quote", "/book", "/journal", "/privacy-policy", "/terms"];
  return [
    ...fixed.map((p) => ({ url: `${u}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${u}/services/${s.slug}`, priority: 0.8 })),
    ...portfolio.map((p) => ({ url: `${u}/portfolio/${p.slug}`, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${u}/journal/${p.slug}`, lastModified: p.published_at || undefined, priority: 0.6 })),
  ];
}
