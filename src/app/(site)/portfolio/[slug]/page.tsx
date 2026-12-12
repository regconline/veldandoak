import { SHOW_PORTFOLIO } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { getPortfolio } from "@/lib/data";
import { publicStorageUrl } from "@/lib/supabase/server";
import { fmtDate, paragraphs } from "@/lib/util";

export const revalidate = 60;
type P = { params: Promise<{ slug: string }> };
export async function generateStaticParams() { if (!SHOW_PORTFOLIO) return []; return (await getPortfolio()).map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  if (!SHOW_PORTFOLIO) return {};
  const { slug } = await params;
  const p = (await getPortfolio()).find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.seo_title || p.title, description: p.seo_description || p.description?.slice(0, 155) || undefined, alternates: { canonical: `/portfolio/${p.slug}` }, openGraph: p.cover_image_path ? { images: [publicStorageUrl(p.cover_image_path)] } : undefined };
}

export default async function Project({ params }: P) {
  if (!SHOW_PORTFOLIO) redirect("/");
  const { slug } = await params;
  const p = (await getPortfolio()).find((x) => x.slug === slug);
  if (!p) notFound();
  const images = [...(p.portfolio_images || [])].sort((a, b) => a.sort_order - b.sort_order);
  const videos = [...(p.portfolio_videos || [])].sort((a, b) => a.sort_order - b.sort_order);
  return (
    <>
      <PageHero eyebrow={p.portfolio_categories?.name || "Project"} title={p.title} text={p.show_client_name && p.client_name ? `Client: ${p.client_name}` : undefined} />
      <section className="py-16">
        <div className="container-x max-w-5xl">
          {p.description && <div className="max-w-2xl mb-12">{paragraphs(p.description).map((t, i) => <p key={i} className="text-lg leading-relaxed text-charcoal/80 mb-4">{t}</p>)}{p.project_date && <p className="text-sm text-charcoal/55">{fmtDate(p.project_date, { month: "long", year: "numeric" })}</p>}</div>}
          {videos.map((v) => (
            <div key={v.id} className="mb-8 aspect-video bg-charcoal">
              {v.embed_url ? <iframe src={v.embed_url} title={v.title || p.title} className="h-full w-full" loading="lazy" allow="fullscreen; picture-in-picture" /> : v.storage_path ? <video src={publicStorageUrl(v.storage_path)} controls preload="metadata" className="h-full w-full" /> : null}
            </div>
          ))}
          <div className="grid sm:grid-cols-2 gap-4">
            {images.map((im) => <div key={im.id} className="relative aspect-[4/3] bg-sand"><Image src={publicStorageUrl(im.storage_path)} alt={im.alt_text || p.title} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" /></div>)}
          </div>
          <Link href="/portfolio" className="inline-block mt-12 underline text-olive-deep">← Back to portfolio</Link>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
