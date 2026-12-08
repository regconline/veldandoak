import { getCtx, isAdmin } from "@/lib/admin";
import { deleteTestimonial, saveTestimonial } from "../../actions";
import { Card, Flash, H1 } from "../../ui";

export default async function Testimonials({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams;
  const { sb, profile } = await getCtx();
  const { data } = await sb.from("testimonials").select("*").order("created_at", { ascending: false });
  const admin = isAdmin(profile.role);
  const form = (t?: any) => (
    <form action={saveTestimonial} className="grid sm:grid-cols-2 gap-3">
      <input type="hidden" name="id" value={t?.id || ""} />
      <input name="client_name" placeholder="Client name *" defaultValue={t?.client_name} required className="input" />
      <input name="business_name" placeholder="Business" defaultValue={t?.business_name || ""} className="input" />
      <textarea name="quote" placeholder="Testimonial text * (real, permitted quotes only)" rows={3} defaultValue={t?.quote} required className="input sm:col-span-2" />
      <input name="service" placeholder="Service" defaultValue={t?.service || ""} className="input" />
      <input type="date" name="testimonial_date" defaultValue={t?.testimonial_date || ""} className="input" />
      {admin && <label className="flex gap-2 text-sm"><input type="checkbox" name="approved" defaultChecked={t?.approved} />Approved (shown on site)</label>}
      <div className="sm:col-span-2 flex gap-3"><button className="btn btn-dark !py-2.5">Save</button></div>
    </form>
  );
  return (
    <>
      <H1>Testimonials</H1><Flash sp={sp} />
      <p className="text-sm text-charcoal/65 mb-5">Only add genuine testimonials with the client’s permission. They appear on the site only after an Administrator approves them.</p>
      <Card className="mb-6"><h2 className="text-2xl mb-3">Add testimonial</h2>{form()}</Card>
      <div className="space-y-4">{(data || []).map((t) => <Card key={t.id}><details><summary className="cursor-pointer">{t.client_name} <span className="text-sm text-charcoal/55">· {t.approved ? "Approved" : "Awaiting approval"}</span></summary><div className="mt-4">{form(t)}<form action={deleteTestimonial} className="mt-3"><input type="hidden" name="id" value={t.id} /><button className="text-sm underline text-orange-deep">Delete</button></form></div></details></Card>)}</div>
    </>
  );
}
