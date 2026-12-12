import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { content, getSettings } from "@/lib/data";
import { DEFAULT_PRIVACY } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "Privacy Policy", description: "How VELD AND OAK collects and protects personal information under POPIA.", path: "/privacy-policy" });
export const revalidate = 60;

export default async function Page() {
  const s = await getSettings();
  const text = content(s, "content.legal.privacy") || DEFAULT_PRIVACY;
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="py-16"><div className="container-x max-w-3xl">
        <p className="mb-8 border-l-4 border-orange-deep bg-sand p-4 text-sm">This document is a draft and is pending legal review before final publication.</p>
        <div className="prose-vo">{text.split(/\n{2,}/).map((b, i) => <p key={i} className="whitespace-pre-line">{b}</p>)}</div>
      </div></section>
    </>
  );
}
