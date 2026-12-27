import Link from "next/link";
import { SOCIAL_ADS, SOCIAL_MANAGEMENT } from "@/lib/socialPackages";
import { Reveal } from "./Reveal";

export function SocialTeaser() {
  const groups = [
    { title: "Social media management", from: SOCIAL_MANAGEMENT[0].price, text: "Posts, reels and replies on your pages, from 2 to 4 platforms.", href: "/social-media#management" },
    { title: "Social ads management", from: SOCIAL_ADS[0].price, text: "Meta and TikTok campaigns. Your ad budget goes straight to the platform.", href: "/social-media#ads" },
  ];
  return (
    <section className="py-20 bg-sand">
      <div className="container-x grid gap-10 lg:grid-cols-12 items-center">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-4">Social media & ads</p>
          <h2 className="text-4xl md:text-5xl">Monthly social media and ads management.</h2>
          <p className="mt-5 text-charcoal/75 leading-relaxed">For every industry except healthcare, anywhere in South Africa. Add AI video adverts to any ads package.</p>
          <Link href="/social-media" data-track="cta_social_teaser" className="btn btn-primary mt-8">See social media &amp; ads pricing</Link>
        </Reveal>
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-charcoal/15 border border-charcoal/15">
          {groups.map((g) => (
            <Link key={g.title} href={g.href} className="bg-ivory p-7 hover:bg-white transition-colors">
              <h3 className="text-2xl">{g.title}</h3>
              <p className="mt-2 text-orange-deep font-semibold">From {g.from} a month</p>
              <p className="mt-2 text-sm text-charcoal/75">{g.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
