"use client";
import { useState } from "react";
import { SERVICE_CHOICES } from "@/lib/site";
import { Field, Success } from "./Field";

export function BookingForm({ booked, packageNames }: { booked: string[]; packageNames: string[] }) {
  const [f, setF] = useState({ service: "", package_name: "", full_name: "", organisation: "", email: "", phone: "", preferred_date: "", alternative_date: "", preferred_time: "", shoot_location: "", project_description: "", consent: false });
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [srv, setSrv] = useState("");
  const [done, setDone] = useState("");
  const set = (k: string, v: any) => setF((s) => ({ ...s, [k]: v }));
  const today = new Date().toISOString().slice(0, 10);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (!f.service) x.service = "Choose a service.";
    if (f.full_name.trim().length < 2) x.full_name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) x.email = "Enter a valid email.";
    if (f.phone.replace(/[^\d+]/g, "").length < 7) x.phone = "Enter a valid phone number.";
    if (!f.preferred_date || f.preferred_date < today) x.preferred_date = "Choose a future date.";
    else if (booked.includes(f.preferred_date)) x.preferred_date = "That date is already taken. Please choose another.";
    if (f.alternative_date && booked.includes(f.alternative_date)) x.alternative_date = "That date is already taken.";
    if (f.project_description.trim().length < 10) x.project_description = "Tell us a little about the shoot (10+ characters).";
    if (!f.consent) x.consent = "Please accept to continue.";
    setErr(x);
    if (Object.keys(x).length) return;
    setBusy(true); setSrv("");
    try {
      const res = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, package_name: f.package_name || null, consent_privacy: true, alternative_date: f.alternative_date || null }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed.");
      setDone(data.reference);
    } catch (e: any) { setSrv(e.message); } finally { setBusy(false); }
  }
  if (done) return <Success reference={done} kind="booking request" />;
  return (
    <form onSubmit={submit} noValidate className="bg-white border border-charcoal/10 p-6 md:p-10 grid sm:grid-cols-2 gap-5">
      <Field label="Service *" error={err.service}><select className="input" value={f.service} onChange={(e) => set("service", e.target.value)}><option value="">Select…</option>{SERVICE_CHOICES.map((s) => <option key={s}>{s}</option>)}</select></Field>
      <Field label="Package (optional)"><select className="input" value={f.package_name} onChange={(e) => set("package_name", e.target.value)}><option value="">Not sure / custom</option>{packageNames.map((s) => <option key={s}>{s}</option>)}</select></Field>
      <Field label="Full name *" error={err.full_name}><input className="input" autoComplete="name" value={f.full_name} onChange={(e) => set("full_name", e.target.value)} /></Field>
      <Field label="Business / organisation"><input className="input" value={f.organisation} onChange={(e) => set("organisation", e.target.value)} /></Field>
      <Field label="Email *" error={err.email}><input type="email" className="input" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></Field>
      <Field label="Phone / WhatsApp *" error={err.phone}><input type="tel" className="input" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
      <Field label="Preferred date *" error={err.preferred_date} hint="Dates already approved for other clients are unavailable."><input type="date" min={today} className="input" value={f.preferred_date} onChange={(e) => set("preferred_date", e.target.value)} /></Field>
      <Field label="Alternative date" error={err.alternative_date}><input type="date" min={today} className="input" value={f.alternative_date} onChange={(e) => set("alternative_date", e.target.value)} /></Field>
      <Field label="Preferred time"><input className="input" placeholder="Morning, afternoon, 09:00…" value={f.preferred_time} onChange={(e) => set("preferred_time", e.target.value)} /></Field>
      <Field label="Shoot location"><input className="input" value={f.shoot_location} onChange={(e) => set("shoot_location", e.target.value)} /></Field>
      <div className="sm:col-span-2"><Field label="Project details *" error={err.project_description}><textarea rows={4} className="input" value={f.project_description} onChange={(e) => set("project_description", e.target.value)} /></Field></div>
      <div className="sm:col-span-2 space-y-4">
        <p className="text-sm bg-sand p-4">This is a booking <strong>request</strong>. Your date is held as pending and is only confirmed once we approve it in writing and the deposit is received.</p>
        <label className="flex gap-3 text-sm items-start"><input type="checkbox" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 accent-[#bf4b0b]" /><span>I consent to VELD AND OAK (Pty) Ltd processing my personal information as described in the <a href="/privacy-policy" target="_blank" className="underline">Privacy Policy</a>. *</span></label>
        {err.consent && <p role="alert" className="text-sm text-orange-deep">{err.consent}</p>}
        {srv && <p role="alert" className="text-sm text-orange-deep bg-orange/10 p-3">{srv}</p>}
        <button disabled={busy} className="btn btn-primary disabled:opacity-60">{busy ? "Sending…" : "Send booking request"}</button>
      </div>
    </form>
  );
}
