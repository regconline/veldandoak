import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { convertToBooking, deleteEnquiry, updateEnquiry } from "../../../actions";
import { Badge, Card, Flash, H1, dt } from "../../../ui";

const STATUSES = ["new", "contacted", "quotation_sent", "awaiting_client", "approved", "declined", "completed"];
export default async function Enquiry({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<any> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const { sb } = await requireAdmin();
  const { data: e } = await sb.from("enquiries").select("*").eq("id", id).maybeSingle();
  if (!e) notFound();
  const { data: files } = await sb.from("enquiry_files").select("*").eq("enquiry_id", id);
  const signed = await Promise.all((files || []).map(async (f) => ({ ...f, url: (await sb.storage.from("enquiry-uploads").createSignedUrl(f.storage_path, 600)).data?.signedUrl })));
  const rows: [string, any][] = [["Service", e.service], ["Package", e.package_name], ["Organisation", e.organisation], ["Email", e.email], ["Phone", e.phone], ["Description", e.project_description], ["Intended use", e.intended_use], ["Location", e.preferred_location], ["Budget", e.estimated_budget], ["Preferred date", e.preferred_date], ["Additional", e.additional_requirements], ["Creative direction", e.creative_direction], ["Type", e.ongoing_monthly ? "Ongoing monthly" : "Once-off"], ["Received", dt(e.created_at)]];
  return (
    <>
      <H1>{e.reference} <span className="text-lg align-middle"><Badge s={e.status} /></span></H1>
      <Flash sp={sp} />
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2"><h2 className="text-2xl mb-3">{e.full_name}</h2>
          <dl className="grid sm:grid-cols-[150px_1fr] gap-y-2 text-sm">{rows.filter(([, v]) => v).map(([k, v]) => <><dt key={k} className="text-charcoal/55">{k}</dt><dd key={k + "v"} className="whitespace-pre-line">{String(v)}</dd></>)}</dl>
          {signed.length > 0 && <div className="mt-5"><h3 className="text-xl mb-2">Files</h3><ul className="text-sm space-y-1">{signed.map((f) => <li key={f.id}>{f.url ? <a className="underline" href={f.url} target="_blank" rel="noopener noreferrer">{f.file_name}</a> : f.file_name} <span className="text-charcoal/50">({Math.round((f.size_bytes || 0) / 1024)} KB, link valid 10 min)</span></li>)}</ul></div>}
          <div className="mt-6 flex flex-wrap gap-3 text-sm"><a className="btn btn-outline !py-2" href={`mailto:${e.email}?subject=${encodeURIComponent(`Your quotation request ${e.reference}`)}`}>Email client</a><a className="btn btn-outline !py-2" href={`https://wa.me/${String(e.phone).replace(/\D/g, "").replace(/^0/, "27")}`} target="_blank" rel="noopener noreferrer">WhatsApp client</a></div>
        </Card>
        <div className="space-y-6">
          <Card><form action={updateEnquiry} className="space-y-3"><input type="hidden" name="id" value={e.id} />
            <label className="label">Status</label><select name="status" defaultValue={e.status} className="input">{STATUSES.map((s) => <option key={s} value={s}>{s.replace(/_/g, " ")}</option>)}</select>
            <label className="label">Internal notes</label><textarea name="internal_notes" rows={5} defaultValue={e.internal_notes || ""} className="input" />
            <button className="btn btn-dark w-full">Save</button></form></Card>
          <Card>{e.converted_booking_id ? <a className="underline" href={`/admin/bookings/${e.converted_booking_id}`}>View linked booking</a> : <form action={convertToBooking}><input type="hidden" name="id" value={e.id} /><button className="btn btn-primary w-full">Convert to booking</button></form>}</Card>
          <Card><form action={deleteEnquiry}><input type="hidden" name="id" value={e.id} /><button className="text-sm text-orange-deep underline">Delete enquiry</button></form></Card>
        </div>
      </div>
    </>
  );
}
