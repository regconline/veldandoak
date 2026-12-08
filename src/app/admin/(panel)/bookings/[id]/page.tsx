import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { updateBooking } from "../../../actions";
import { Badge, Card, Flash, H1, dt } from "../../../ui";

export default async function Booking({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<any> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const { sb } = await requireAdmin();
  const { data: b } = await sb.from("bookings").select("*").eq("id", id).maybeSingle();
  if (!b) notFound();
  const rows: [string, any][] = [["Service", b.service], ["Package", b.package_name], ["Organisation", b.organisation], ["Email", b.email], ["Phone", b.phone], ["Requested date", b.preferred_date], ["Alternative date", b.alternative_date], ["Preferred time", b.preferred_time], ["Location", b.shoot_location], ["Details", b.project_description], ["Approved slot", b.start_at ? `${dt(b.start_at)} to ${dt(b.end_at)}` : ""], ["Suggested date", b.suggested_date], ["Deposit", b.deposit_received ? `Received ${dt(b.deposit_received_at)}` : "Not received"]];
  const Btn = ({ intent, label, cls = "btn-outline" }: { intent: string; label: string; cls?: string }) => <button name="intent" value={intent} className={`btn ${cls} !py-2 !px-3 !text-[0.68rem]`}>{label}</button>;
  return (
    <>
      <H1>{b.reference} <span className="text-lg align-middle"><Badge s={b.status} /></span></H1>
      <Flash sp={sp} />
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2"><h2 className="text-2xl mb-3">{b.full_name}</h2>
          <dl className="grid sm:grid-cols-[150px_1fr] gap-y-2 text-sm">{rows.filter(([, v]) => v).map(([k, v]) => <><dt key={k} className="text-charcoal/55">{k}</dt><dd key={k + "v"} className="whitespace-pre-line">{String(v)}</dd></>)}</dl></Card>
        <Card>
          <form action={updateBooking} className="space-y-3"><input type="hidden" name="id" value={b.id} />
            <h3 className="text-xl">Approve with a time slot</h3>
            <input type="date" name="day" defaultValue={b.preferred_date} className="input" />
            <div className="grid grid-cols-2 gap-2"><input type="time" name="start" defaultValue="09:00" className="input" /><input type="time" name="end" defaultValue="17:00" className="input" /></div>
            <p className="text-xs text-charcoal/55">Times are South African time. Overlapping approved slots are blocked automatically.</p>
            <Btn intent="approve" label="Approve" cls="btn-primary" />
            <hr className="border-charcoal/10" />
            <h3 className="text-xl">Suggest another date</h3>
            <input type="date" name="suggested_date" defaultValue={b.suggested_date || ""} className="input" /><Btn intent="suggest" label="Suggest date" />
            <hr className="border-charcoal/10" />
            <label className="label">Internal notes</label><textarea name="internal_notes" rows={4} defaultValue={b.internal_notes || ""} className="input" />
            <div className="flex flex-wrap gap-2"><Btn intent="note" label="Save notes" cls="btn-dark" /><Btn intent="deposit" label="Mark deposit received" /><Btn intent="decline" label="Decline" /><Btn intent="complete" label="Complete" /><Btn intent="cancel" label="Cancel" /></div>
          </form>
        </Card>
      </div>
    </>
  );
}
