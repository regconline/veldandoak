import Link from "next/link";
import { getCtx } from "@/lib/admin";
import { H1 } from "../../ui";

export default async function PortfolioAdmin() {
  const { sb } = await getCtx();
  const { data } = await sb.from("portfolio_items").select("id,title,published,featured,portfolio_categories(name)").order("created_at", { ascending: false });
  return (
    <>
      <div className="flex justify-between items-start"><H1>Portfolio</H1><Link href="/admin/portfolio/new" className="btn btn-primary !py-2.5">Add project</Link></div>
      <div className="bg-white border border-charcoal/10"><table className="w-full text-sm"><tbody>{(data || []).map((p: any) => <tr key={p.id} className="border-t border-charcoal/10 first:border-0"><td className="p-3"><Link className="underline" href={`/admin/portfolio/${p.id}`}>{p.title}</Link></td><td>{p.portfolio_categories?.name}</td><td>{p.published ? "Published" : "Draft"}{p.featured ? " · Featured" : ""}</td></tr>)}</tbody></table>
        {(data || []).length === 0 && <p className="p-5 text-sm text-charcoal/60">No projects yet. Only add real, permitted client work. Until you publish projects, the site shows clearly labelled sample frames.</p>}</div>
    </>
  );
}
