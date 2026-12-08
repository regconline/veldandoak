import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { Badge, H1, dt } from "../../ui";

const STATUSES = ["new", "contacted", "quotation_sent", "awaiting_client", "approved", "declined", "completed"];
export default async function Enquiries({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const { q, status } = await searchParams;
  const { sb } = await requireAdmin();
  let query = sb.from("enquiries").select("id,reference,full_name,organisation,email,service,package_name,status,created_at").order("created_at", { ascending: false }).limit(200);
  if (status) query = query.eq("status", status);
  if (q) { const t = q.replace(/[,()%]/g, " "); query = query.or(`full_name.ilike.%${t}%,email.ilike.%${t}%,reference.ilike.%${t}%,organisation.ilike.%${t}%`); }
  const { data } = await query;
  return (
    <>
      <H1>Enquiries</H1>
      <form className="flex flex-wrap gap-3 mb-5">
        <input name="q" defaultValue={q} placeholder="Search name, email, reference" className="input max-w-xs" />
        <select name="status" defaultValue={status || ""} className="input max-w-[200px]"><option value="">All statuses</option>{STATUSES.map((s) => <option key={s} value={s}>{s.replace(/_/g, " ")}</option>)}</select>
        <button className="btn btn-dark !py-2.5">Filter</button>
      </form>
      <div className="bg-white border border-charcoal/10 overflow-x-auto"><table className="w-full text-sm min-w-[640px]">
        <thead><tr className="text-left text-xs uppercase tracking-wider text-charcoal/60"><th className="p-3">Reference</th><th>Name</th><th>Service</th><th>Package</th><th>Status</th><th>Received</th></tr></thead>
        <tbody>{(data || []).map((e) => <tr key={e.id} className="border-t border-charcoal/10"><td className="p-3"><Link className="underline" href={`/admin/enquiries/${e.id}`}>{e.reference}</Link></td><td>{e.full_name}<div className="text-xs text-charcoal/55">{e.email}</div></td><td>{e.service}</td><td>{e.package_name}</td><td><Badge s={e.status} /></td><td className="text-charcoal/60">{dt(e.created_at)}</td></tr>)}</tbody>
      </table>{(data || []).length === 0 && <p className="p-5 text-sm text-charcoal/60">No enquiries found.</p>}</div>
    </>
  );
}
