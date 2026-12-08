import Link from "next/link";
import { getCtx, isAdmin } from "@/lib/admin";
import { Badge, Card, Flash, H1, dt } from "../ui";

export default async function Dashboard({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams;
  const { sb, profile } = await getCtx();
  const admin = isAdmin(profile.role);
  const since = new Date(Date.now() - 180 * 864e5).toISOString();
  const [enq, bk, recent, pkgCount, items, testi] = admin ? await Promise.all([
    sb.from("enquiries").select("status,service,created_at").gte("created_at", since),
    sb.from("bookings").select("status,created_at"),
    sb.from("enquiries").select("id,reference,full_name,service,status,created_at").order("created_at", { ascending: false }).limit(6),
    sb.from("packages").select("id", { count: "exact", head: true }),
    sb.from("portfolio_items").select("id", { count: "exact", head: true }),
    sb.from("testimonials").select("id", { count: "exact", head: true }).eq("approved", false),
  ]) : [null, null, null, null, null, null];
  const months: { k: string; label: string; n: number }[] = [];
  for (let i = 5; i >= 0; i--) { const d = new Date(); d.setMonth(d.getMonth() - i, 1); months.push({ k: d.toISOString().slice(0, 7), label: d.toLocaleString("en-ZA", { month: "short" }), n: 0 }); }
  (enq?.data || []).forEach((e: any) => { const m = months.find((x) => x.k === String(e.created_at).slice(0, 7)); if (m) m.n++; });
  const max = Math.max(1, ...months.map((m) => m.n));
  const byService: Record<string, number> = {};
  (enq?.data || []).forEach((e: any) => (byService[e.service] = (byService[e.service] || 0) + 1));
  const newEnq = (enq?.data || []).filter((e: any) => e.status === "new").length;
  const pending = (bk?.data || []).filter((b: any) => b.status === "pending").length;
  const approved = (bk?.data || []).filter((b: any) => b.status === "approved").length;
  return (
    <>
      <H1>Dashboard</H1>
      <Flash sp={sp} />
      {!admin && <Card>You are signed in as an Editor. You can manage portfolio, journal, testimonials (drafts) and site content from the menu.</Card>}
      {admin && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[["New enquiries", newEnq], ["Pending bookings", pending], ["Approved bookings", approved], ["Portfolio items", items?.count ?? 0], ["Testimonials to review", testi?.count ?? 0]].map(([l, n]) => <Card key={String(l)}><p className="text-xs uppercase tracking-wider text-charcoal/60">{l}</p><p className="font-display text-5xl mt-1">{n as number}</p></Card>)}
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <h2 className="text-2xl mb-4">Enquiries, last 6 months</h2>
              <svg viewBox="0 0 360 160" role="img" aria-label="Enquiries per month bar chart" className="w-full">
                {months.map((m, i) => { const h = (m.n / max) * 110; return <g key={m.k}><rect x={14 + i * 58} y={125 - h} width="38" height={h} fill="#4e5526" /><text x={33 + i * 58} y={120 - h} textAnchor="middle" fontSize="11" fill="#10110d">{m.n}</text><text x={33 + i * 58} y="145" textAnchor="middle" fontSize="11" fill="#555">{m.label}</text></g>; })}
                <line x1="8" x2="352" y1="125" y2="125" stroke="#bbb" />
              </svg>
            </Card>
            <Card>
              <h2 className="text-2xl mb-4">Enquiries by service</h2>
              <ul className="space-y-2 text-sm">{Object.entries(byService).sort((a, b) => b[1] - a[1]).map(([k, n]) => <li key={k}><div className="flex justify-between"><span>{k}</span><span>{n}</span></div><div className="h-2 bg-sand"><div className="h-2 bg-orange-deep" style={{ width: `${(n / Math.max(...Object.values(byService))) * 100}%` }} /></div></li>)}{Object.keys(byService).length === 0 && <li className="text-charcoal/60">No enquiries yet.</li>}</ul>
            </Card>
          </div>
          <Card>
            <h2 className="text-2xl mb-3">Latest enquiries</h2>
            <table className="w-full text-sm"><tbody>{(recent?.data || []).map((e: any) => <tr key={e.id} className="border-t border-charcoal/10"><td className="py-2"><Link className="underline" href={`/admin/enquiries/${e.id}`}>{e.reference}</Link></td><td>{e.full_name}</td><td className="hidden sm:table-cell">{e.service}</td><td><Badge s={e.status} /></td><td className="text-charcoal/60 hidden md:table-cell">{dt(e.created_at)}</td></tr>)}</tbody></table>
            {(recent?.data || []).length === 0 && <p className="text-sm text-charcoal/60">Nothing yet. Submissions from the quote, booking and contact forms appear here.</p>}
          </Card>
        </div>
      )}
    </>
  );
}
