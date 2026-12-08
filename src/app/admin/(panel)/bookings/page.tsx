import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { Badge, H1 } from "../../ui";

export default async function Bookings({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const { sb } = await requireAdmin();
  let q = sb.from("bookings").select("id,reference,full_name,service,preferred_date,start_at,status,deposit_received").order("preferred_date", { ascending: true }).limit(200);
  if (status) q = q.eq("status", status);
  const { data } = await q;
  return (
    <>
      <H1>Bookings</H1>
      <div className="flex gap-2 mb-5 flex-wrap text-xs">{["", "pending", "approved", "alternative_suggested", "declined", "completed", "cancelled"].map((s) => <Link key={s} href={s ? `/admin/bookings?status=${s}` : "/admin/bookings"} className={`px-3 py-1.5 border ${status === s || (!status && !s) ? "bg-charcoal text-ivory" : "border-charcoal/30"}`}>{s ? s.replace(/_/g, " ") : "all"}</Link>)}</div>
      <div className="bg-white border border-charcoal/10 overflow-x-auto"><table className="w-full text-sm min-w-[600px]">
        <thead><tr className="text-left text-xs uppercase tracking-wider text-charcoal/60"><th className="p-3">Reference</th><th>Client</th><th>Service</th><th>Requested date</th><th>Status</th><th>Deposit</th></tr></thead>
        <tbody>{(data || []).map((b) => <tr key={b.id} className="border-t border-charcoal/10"><td className="p-3"><Link className="underline" href={`/admin/bookings/${b.id}`}>{b.reference}</Link></td><td>{b.full_name}</td><td>{b.service}</td><td>{b.preferred_date}</td><td><Badge s={b.status} /></td><td>{b.deposit_received ? "Received" : "—"}</td></tr>)}</tbody>
      </table>{(data || []).length === 0 && <p className="p-5 text-sm text-charcoal/60">No bookings found.</p>}</div>
    </>
  );
}
