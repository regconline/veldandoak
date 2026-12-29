import type { Metadata } from "next";
import { IndustryHub } from "@/components/industry/IndustryHub";
import { findIndustry } from "@/lib/industries";
import { pageMeta } from "@/lib/seo";

const i = findIndustry("construction")!;
export const metadata: Metadata = pageMeta({ title: i.title, description: i.description, path: "/construction" });

export default function Page() {
  return <IndustryHub i={i} />;
}
