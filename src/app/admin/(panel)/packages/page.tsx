import { requireAdmin } from "@/lib/admin";
import { savePackage } from "../../actions";
import { Card, Flash, H1 } from "../../ui";

export default async function Packages({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams;
  const { sb } = await requireAdmin();
  const { data } = await sb.from("packages").select("*").order("sort_order");
  return (
    <>
      <H1>Packages &amp; pricing</H1><Flash sp={sp} />
      <div className="space-y-4">{(data || []).map((p) => (
        <Card key={p.id}><details><summary className="cursor-pointer font-medium">{p.name} <span className="text-charcoal/55 text-sm">· {p.price_label} · {p.category}{p.is_active ? "" : " · hidden"}</span></summary>
          <form action={savePackage} className="grid sm:grid-cols-2 gap-3 mt-4"><input type="hidden" name="id" value={p.id} />
            <div><label className="label">Name</label><input name="name" defaultValue={p.name} className="input" required /></div>
            <div><label className="label">Price label (shown publicly)</label><input name="price_label" defaultValue={p.price_label} className="input" required /></div>
            <div><label className="label">Price amount (number, optional)</label><input name="price_amount" type="number" step="0.01" defaultValue={p.price_amount ?? ""} className="input" /></div>
            <div><label className="label">Price note</label><input name="price_note" defaultValue={p.price_note || ""} className="input" /></div>
            <div className="sm:col-span-2"><label className="label">Summary</label><textarea name="summary" rows={2} defaultValue={p.summary || ""} className="input" /></div>
            <div className="sm:col-span-2"><label className="label">Deliverables (one per line)</label><textarea name="deliverables" rows={5} defaultValue={(p.deliverables || []).join("\n")} className="input" /></div>
            <label className="flex gap-2 text-sm"><input type="checkbox" name="is_featured" defaultChecked={p.is_featured} />Recommended</label>
            <label className="flex gap-2 text-sm"><input type="checkbox" name="is_active" defaultChecked={p.is_active} />Visible on website</label>
            <div className="sm:col-span-2"><button className="btn btn-dark !py-2.5">Save package</button></div>
          </form></details></Card>))}</div>
    </>
  );
}
