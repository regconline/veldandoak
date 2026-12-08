import Link from "next/link";
import { getCtx } from "@/lib/admin";
import { H1 } from "../../ui";

export default async function JournalAdmin() {
  const { sb } = await getCtx();
  const { data } = await sb.from("blog_posts").select("id,title,published,published_at").order("created_at", { ascending: false });
  return (
    <>
      <div className="flex justify-between items-start"><H1>Journal</H1><Link href="/admin/journal/new" className="btn btn-primary !py-2.5">New article</Link></div>
      <div className="bg-white border border-charcoal/10"><table className="w-full text-sm"><tbody>{(data || []).map((p) => <tr key={p.id} className="border-t border-charcoal/10 first:border-0"><td className="p-3"><Link className="underline" href={`/admin/journal/${p.id}`}>{p.title}</Link></td><td>{p.published ? "Published" : "Draft"}</td></tr>)}</tbody></table></div>
    </>
  );
}
