export type Service = {
  id: string; slug: string; name: string; tagline: string | null; summary: string | null; body: string | null;
  offerings: string[]; cta_label: string | null; sort_order: number; is_active: boolean;
  seo_title: string | null; seo_description: string | null;
};
export type Pkg = {
  id: string; category: "photography" | "video" | "retainer"; slug: string; name: string; price_label: string;
  price_amount: number | null; price_note: string | null; summary: string | null; deliverables: string[];
  is_featured: boolean; is_active: boolean; sort_order: number;
};
export type PortfolioCategory = { id: string; slug: string; name: string; description: string | null; sort_order: number };
export type PortfolioItem = {
  id: string; slug: string; title: string; client_name: string | null; show_client_name: boolean; category_id: string | null;
  description: string | null; cover_image_path: string | null; project_date: string | null; featured: boolean; published: boolean;
  seo_title: string | null; seo_description: string | null;
  portfolio_categories?: { name: string; slug: string } | null;
  portfolio_images?: { id: string; storage_path: string; alt_text: string | null; sort_order: number }[];
  portfolio_videos?: { id: string; embed_url: string | null; storage_path: string | null; title: string | null; sort_order: number }[];
};
export type Testimonial = {
  id: string; client_name: string; business_name: string | null; photo_path: string | null; quote: string;
  service: string | null; testimonial_date: string | null; approved: boolean;
};
export type BlogPost = {
  id: string; slug: string; title: string; excerpt: string | null; body: string; category_id: string | null;
  featured_image_path: string | null; author: string; published: boolean; published_at: string | null;
  seo_title: string | null; seo_description: string | null; blog_categories?: { name: string; slug: string } | null;
};
export type Settings = Record<string, any>;
