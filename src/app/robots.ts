import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Search engines and AI assistants are welcome to read the public site.
// The admin panel and form APIs stay out of every index.
const DISALLOW = ["/admin", "/api"];
const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  const u = siteUrl();
  return {
    rules: [
      { userAgent: AI_AND_SEARCH_BOTS, allow: "/", disallow: DISALLOW },
      { userAgent: "*", allow: "/", disallow: DISALLOW },
    ],
    sitemap: `${u}/sitemap.xml`,
    host: u,
  };
}
