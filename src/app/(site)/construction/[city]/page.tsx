import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustryCity } from "@/components/industry/IndustryCity";
import { CITIES, cityDescription, cityTitle, findCity, findIndustry } from "@/lib/industries";
import { pageMeta } from "@/lib/seo";

const i = findIndustry("construction")!;
type P = { params: Promise<{ city: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = findCity((await params).city);
  if (!c) return {};
  return pageMeta({ title: cityTitle(i, c), description: cityDescription(i, c), path: `/construction/${c.slug}` });
}

export default async function Page({ params }: P) {
  const c = findCity((await params).city);
  if (!c) notFound();
  return <IndustryCity i={i} c={c} />;
}
