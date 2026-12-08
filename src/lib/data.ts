import { unstable_cache } from "next/cache";
import { createAnonClient } from "./supabase/server";
import { DEFAULT_CONTENT, SITE } from "./site";
import type { BlogPost, Pkg, PortfolioCategory, PortfolioItem, Service, Settings, Testimonial } from "./types";

const TAGS = { tags: ["content"], revalidate: 60 };

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    console.error("data fetch failed", e);
    return fallback;
  }
}

export const getSettings = unstable_cache(
  async (): Promise<Settings> =>
    safe(async () => {
      const { data, error } = await createAnonClient().from("site_settings").select("key,value").eq("is_public", true);
      if (error) throw error;
      const out: Settings = {};
      (data || []).forEach((r) => (out[r.key] = r.value));
      return out;
    }, {}),
  ["settings"],
  TAGS,
);

export function content(settings: Settings, key: string): string {
  const v = settings[key];
  if (typeof v === "string" && v.trim()) return v;
  return DEFAULT_CONTENT[key] ?? "";
}

export function company(settings: Settings) {
  const c = (settings.company || {}) as Record<string, string>;
  return {
    name: c.name || SITE.legalName,
    email: c.email || SITE.email,
    phone: c.phone || SITE.phone,
    handle: c.handle || SITE.handle,
    address: c.address || SITE.fullAddress,
    whatsapp: c.whatsapp || SITE.whatsapp,
    hours: c.hours || SITE.hours,
    registration: c.registration || SITE.registration,
  };
}

export const getServices = unstable_cache(
  async (): Promise<Service[]> =>
    safe(async () => {
      const { data, error } = await createAnonClient().from("services").select("*").eq("is_active", true).order("sort_order");
      if (error) throw error;
      return (data || []) as Service[];
    }, []),
  ["services"],
  TAGS,
);

export const getPackages = unstable_cache(
  async (): Promise<Pkg[]> =>
    safe(async () => {
      const { data, error } = await createAnonClient().from("packages").select("*").eq("is_active", true).order("sort_order");
      if (error) throw error;
      return ((data || []) as Pkg[]).map((p) => ({ ...p, deliverables: Array.isArray(p.deliverables) ? p.deliverables : [] }));
    }, []),
  ["packages"],
  TAGS,
);

export const getCategories = unstable_cache(
  async (): Promise<PortfolioCategory[]> =>
    safe(async () => {
      const { data, error } = await createAnonClient().from("portfolio_categories").select("*").order("sort_order");
      if (error) throw error;
      return (data || []) as PortfolioCategory[];
    }, []),
  ["pcats"],
  TAGS,
);

export const getPortfolio = unstable_cache(
  async (): Promise<PortfolioItem[]> =>
    safe(async () => {
      const { data, error } = await createAnonClient()
        .from("portfolio_items")
        .select("*, portfolio_categories(name,slug), portfolio_images(id,storage_path,alt_text,sort_order), portfolio_videos(id,embed_url,storage_path,title,sort_order)")
        .eq("published", true)
        .order("project_date", { ascending: false, nullsFirst: false });
      if (error) throw error;
      return (data || []) as unknown as PortfolioItem[];
    }, []),
  ["portfolio"],
  TAGS,
);

export const getTestimonials = unstable_cache(
  async (): Promise<Testimonial[]> =>
    safe(async () => {
      const { data, error } = await createAnonClient().from("testimonials").select("*").eq("approved", true).order("testimonial_date", { ascending: false, nullsFirst: false });
      if (error) throw error;
      return (data || []) as Testimonial[];
    }, []),
  ["testimonials"],
  TAGS,
);

export const getPosts = unstable_cache(
  async (): Promise<BlogPost[]> =>
    safe(async () => {
      const { data, error } = await createAnonClient()
        .from("blog_posts")
        .select("*, blog_categories(name,slug)")
        .eq("published", true)
        .lte("published_at", new Date().toISOString())
        .order("published_at", { ascending: false });
      if (error) throw error;
      return (data || []) as unknown as BlogPost[];
    }, []),
  ["posts"],
  TAGS,
);

/** Dates already taken by approved bookings (uncached so availability is always current). */
export async function getBookedDates(): Promise<string[]> {
  return safe(async () => {
    const { data, error } = await createAnonClient().rpc("get_booked_dates");
    if (error) throw error;
    return ((data || []) as unknown as string[]).map((d) => String(d).slice(0, 10));
  }, []);
}
