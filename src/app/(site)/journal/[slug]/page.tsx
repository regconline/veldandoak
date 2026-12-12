import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { getPosts } from "@/lib/data";
import { SITE, siteUrl } from "@/lib/site";
import { fmtDate, jsonLd } from "@/lib/util";

export const revalidate = 60;
type P = { params: Promise<{ slug: string }> };
export async function generateStaticParams() { return (await getPosts()).map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getPosts()).find((x) => x.slug === slug);
  if (!p) return {};
  const title = p.seo_title || p.title;
  const description = p.seo_description || p.excerpt || "";
  const path = `/journal/${p.slug}`;
  return {
    ...pageMeta({ title, description, path }),
    openGraph: { type: "article", siteName: "VELD AND OAK", locale: "en_ZA", url: path, title, description, publishedTime: p.published_at || undefined, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  };
}

function Body({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return <div className="prose-vo text-lg text-charcoal/85">{blocks.map((b, i) => {
    if (b.startsWith("## ")) return <h2 key={i}>{b.slice(3)}</h2>;
    if (b.startsWith("### ")) return <h3 key={i}>{b.slice(4)}</h3>;
    const lines = b.split("\n");
    if (lines.every((l) => /^[-*] /.test(l))) return <ul key={i}>{lines.map((l, j) => <li key={j}>{l.slice(2)}</li>)}</ul>;
    return <p key={i}>{b}</p>;
  })}</div>;
}

export default async function Post({ params }: P) {
  const { slug } = await params;
  const p = (await getPosts()).find((x) => x.slug === slug);
  if (!p) notFound();
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.excerpt, datePublished: p.published_at, author: { "@type": "Person", name: p.author || SITE.director }, publisher: { "@id": `${siteUrl()}/#business` }, mainEntityOfPage: `${siteUrl()}/journal/${p.slug}` },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl() }, { "@type": "ListItem", position: 2, name: "The Creative Journal", item: `${siteUrl()}/journal` }, { "@type": "ListItem", position: 3, name: p.title, item: `${siteUrl()}/journal/${p.slug}` }] },
  ];
  return (
    <>
      <PageHero eyebrow={`${p.blog_categories?.name || "Article"} · ${fmtDate(p.published_at)}`} title={p.title} text={p.excerpt || undefined} />
      <article className="py-16"><div className="container-x max-w-3xl"><Body text={p.body} /><p className="mt-10 text-sm text-charcoal/60">By {p.author}</p><Link href="/journal" className="inline-block mt-6 underline text-olive-deep">← All articles</Link></div></article>
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
    </>
  );
}
