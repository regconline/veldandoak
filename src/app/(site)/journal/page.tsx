import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getPosts } from "@/lib/data";
import { fmtDate } from "@/lib/util";

export const metadata: Metadata = pageMeta({ title: "The Creative Journal", description: "Practical advice on video adverts, photography and social media content for South African businesses.", path: "/journal" });
export const revalidate = 60;

export default async function Journal() {
  const posts = await getPosts();
  return (
    <>
      <PageHero eyebrow="Blog" title="THE CREATIVE JOURNAL" text="Practical thinking on photography, video and content for growing businesses." />
      <section className="py-20"><div className="container-x grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((p) => (
          <article key={p.id} className="border-t-2 border-charcoal pt-5">
            <p className="text-xs tracking-[0.18em] uppercase text-olive-deep">{p.blog_categories?.name} · {fmtDate(p.published_at)}</p>
            <h2 className="text-3xl mt-3"><Link href={`/journal/${p.slug}`} className="hover:text-orange-deep">{p.title}</Link></h2>
            <p className="mt-3 text-charcoal/70 leading-relaxed">{p.excerpt}</p>
            <Link href={`/journal/${p.slug}`} className="inline-block mt-4 text-xs font-semibold tracking-[0.18em] uppercase text-orange-deep">Read article →</Link>
          </article>
        ))}
        {posts.length === 0 && <p>New articles are coming soon.</p>}
      </div></section>
    </>
  );
}
