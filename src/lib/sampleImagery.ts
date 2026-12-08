import fs from "node:fs";
import path from "node:path";
import type { GridItem } from "@/components/PortfolioGrid";

// Scans public/portfolio/<NN-FOLDER>/ for image files at build/revalidate time.
// Drop images into the folders (see docs/portfolio-prompts.json) and redeploy; no code change needed.
const EXT = /\.(webp|jpe?g|png|avif)$/i;
const titleCase = (s: string) => s.toLowerCase().replace(/(^|-)(\w)/g, (_, a, b) => (a ? " " : "") + b.toUpperCase());

export function getSampleImagery(): { items: GridItem[]; categories: { slug: string; name: string }[] } {
  const root = path.join(process.cwd(), "public", "portfolio");
  const items: GridItem[] = [];
  const categories: { slug: string; name: string }[] = [];
  let dirs: string[] = [];
  try { dirs = fs.readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort(); } catch { return { items, categories }; }
  let seed = 0;
  for (const dir of dirs) {
    let files: string[] = [];
    try { files = fs.readdirSync(path.join(root, dir)).filter((f) => EXT.test(f)).sort(); } catch { continue; }
    if (!files.length) continue;
    const name = titleCase(dir.replace(/^\d+-/, "")).replace(" And ", " & ");
    categories.push({ slug: `s-${dir}`, name });
    files.forEach((f, i) => items.push({ key: `${dir}/${f}`, title: `${name} ${i + 1}`, category: name, categorySlug: `s-${dir}`, image: `/portfolio/${dir}/${f}`, seed: seed++, sample: true }));
  }
  return { items, categories };
}
