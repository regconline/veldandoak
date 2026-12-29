"use client";
import { useMemo, useState } from "react";
import { createBrowserSupabase } from "@/lib/supabase/client";
import { ONLINE_TOPICS, serviceForPackage } from "@/lib/site";
import { JOB_PACKAGES, VIDEO_ADDONS, priceLabel, type Package } from "@/lib/packages";
import type { Pkg } from "@/lib/types";
import { Field, Success } from "./Field";
import { safeFileName } from "@/lib/util";

const STEPS = ["Service", "Package", "Your details", "Extra info", "Confirm"];
const BUDGETS = ["Under R5,000", "R5,000 to R10,000", "R10,000 to R25,000", "R25,000 to R50,000", "Over R50,000", "Not sure yet"];
const TOPIC_PACKAGES: Record<string, Package[]> = {
  "A monthly package": JOB_PACKAGES,
  "A video advert": VIDEO_ADDONS,
};
const label = (p: Package) => `${p.name} (${priceLabel(p)})`;
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "application/pdf", "video/mp4", "text/plain"];

export function QuoteForm({ packages, initialSlug, initialNote, initialTopic, initialPkgName }: { packages: Pkg[]; initialSlug?: string; initialNote?: string; initialTopic?: string; initialPkgName?: string }) {
  const initPkg = packages.find((p) => p.slug === initialSlug);
  const [step, setStep] = useState(initPkg || initialNote ? 2 : 0);
  const [f, setF] = useState({
    service: initPkg ? serviceForPackage(initPkg.slug, initPkg.category) : initialNote ? "Content Creation" : "", package_id: initPkg?.id || "", full_name: "", organisation: "", email: "", phone: "",
    project_description: initialNote || "", intended_use: "", preferred_location: "", estimated_budget: "", preferred_date: "", additional_requirements: "", creative_direction: "",
    has_references: false, ongoing_monthly: initialTopic === "A monthly package", once_off: initialTopic !== "A monthly package", consent: false, website: "",
  });
  const [topic, setTopic] = useState(initialTopic || "");
  const [pkgName, setPkgName] = useState(initialPkgName || "");
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState("");
  const [done, setDone] = useState("");
  const set = (k: string, v: any) => setF((s) => ({ ...s, [k]: v }));
  const pkgOptions = useMemo(() => TOPIC_PACKAGES[topic] || [], [topic]);

  function validate(s: number) {
    const e: Record<string, string> = {};
    if (s === 0 && !topic) e.service = "Please choose a service.";
    if (s === 2) {
      if (f.full_name.trim().length < 2) e.full_name = "Please enter your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email.";
      if (f.phone.replace(/[^\d+]/g, "").length < 7) e.phone = "Please enter a valid phone number.";
      if (f.project_description.trim().length < 10) e.project_description = "Please tell us a little about your business (at least 10 characters).";
    }
    if (s === 3) for (const x of files) { if (!ALLOWED.includes(x.type)) e.files = `${x.name}: file type not allowed.`; else if (x.size > 10_000_000) e.files = `${x.name} is larger than 10 MB.`; }
    if (s === 4 && !f.consent) e.consent = "Please accept to continue.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  const next = () => { if (validate(step)) setStep(step + 1); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const back = () => { setStep(Math.max(0, step - 1)); setErrors({}); };

  async function submit() {
    if (!validate(4)) return;
    setBusy(true); setServerError("");
    try {
      const uploaded: { path: string; name: string; type: string; size: number }[] = [];
      if (files.length) {
        const sb = createBrowserSupabase();
        for (const file of files) {
          const path = `incoming/${crypto.randomUUID()}-${safeFileName(file.name)}`;
          const { error } = await sb.storage.from("enquiry-uploads").upload(path, file, { contentType: file.type, upsert: false });
          if (error) throw new Error(`Could not upload ${file.name}. You can submit without files and email them to us.`);
          uploaded.push({ path, name: file.name, type: file.type, size: file.size });
        }
      }
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        service: f.service, package_id: null, package_name: pkgName || topic || null, full_name: f.full_name, organisation: f.organisation || null, email: f.email, phone: f.phone,
        project_description: f.project_description, intended_use: f.intended_use || null, preferred_location: f.preferred_location || null, estimated_budget: f.estimated_budget || null,
        preferred_date: f.preferred_date || null, additional_requirements: f.additional_requirements || null, creative_direction: f.creative_direction || null,
        has_references: f.has_references || files.length > 0, ongoing_monthly: f.ongoing_monthly, once_off: f.once_off, consent_privacy: true, files: uploaded }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed.");
      setDone(data.reference);
    } catch (e: any) { setServerError(e.message || "Something went wrong."); }
    finally { setBusy(false); }
  }

  if (done) return <Success reference={done} kind="quotation request" />;
  return (
    <div>
      <ol className="flex flex-wrap gap-x-5 gap-y-2 mb-10 text-xs tracking-[0.14em] uppercase" aria-label="Progress">
        {STEPS.map((s, i) => <li key={s} aria-current={i === step ? "step" : undefined} className={i === step ? "text-orange-deep font-bold" : i < step ? "text-olive-deep" : "text-charcoal/40"}>{i + 1}. {s}</li>)}
      </ol>
      <div className="space-y-6 bg-white border border-charcoal/10 p-6 md:p-10">
        {step === 0 && (
          <fieldset><legend className="font-display text-3xl mb-5">What do you need?</legend>
            <div className="grid sm:grid-cols-2 gap-3">{ONLINE_TOPICS.map((t) => (
              <label key={t.label} className={`flex items-center gap-3 border p-4 cursor-pointer ${topic === t.label ? "border-orange-deep bg-ivory" : "border-charcoal/20"}`}>
                <input type="radio" name="service" checked={topic === t.label} onChange={() => { setTopic(t.label); set("service", t.service); setPkgName(""); const monthly = t.label === "A monthly package"; set("ongoing_monthly", monthly); set("once_off", !monthly); }} className="accent-[#bf4b0b]" />{t.label}
              </label>))}</div>
            <p className="mt-4 text-sm text-charcoal/65">Everything is done online. We work from the photos and details you send us on WhatsApp.</p>
            {errors.service && <p role="alert" className="mt-2 text-sm text-orange-deep">{errors.service}</p>}
          </fieldset>
        )}
        {step === 1 && (
          <fieldset><legend className="font-display text-3xl mb-2">Choose a package (optional)</legend>
            <p className="text-sm text-charcoal/65 mb-5">We confirm everything in a written quotation. Ad spend is extra, your choice, paid by you to the platform.</p>
            <div className="grid gap-3">
              <label className={`flex items-center gap-3 border p-4 cursor-pointer ${!pkgName ? "border-orange-deep bg-ivory" : "border-charcoal/20"}`}><input type="radio" name="pkg" checked={!pkgName} onChange={() => setPkgName("")} className="accent-[#bf4b0b]" />Not sure yet</label>
              {pkgOptions.map((p) => <label key={p.slug} className={`flex items-center justify-between gap-3 border p-4 cursor-pointer ${pkgName === label(p) ? "border-orange-deep bg-ivory" : "border-charcoal/20"}`}><span className="flex items-center gap-3"><input type="radio" name="pkg" checked={pkgName === label(p)} onChange={() => setPkgName(label(p))} className="accent-[#bf4b0b]" />{p.name}</span><span className="text-sm text-charcoal/60 text-right">{priceLabel(p)}</span></label>)}
            </div>
          </fieldset>
        )}
        {step === 2 && (
          <div className="grid sm:grid-cols-2 gap-5">
            <h2 className="sm:col-span-2 font-display text-3xl">Your details</h2>
            <Field label="Full name *" error={errors.full_name}><input className="input" autoComplete="name" value={f.full_name} onChange={(e) => set("full_name", e.target.value)} /></Field>
            <Field label="Business / organisation"><input className="input" autoComplete="organization" value={f.organisation} onChange={(e) => set("organisation", e.target.value)} /></Field>
            <Field label="Email *" error={errors.email}><input type="email" className="input" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></Field>
            <Field label="Phone / WhatsApp *" error={errors.phone}><input type="tel" className="input" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
            <div className="sm:col-span-2"><Field label="Tell us about your business *" error={errors.project_description}><textarea rows={5} className="input" value={f.project_description} onChange={(e) => set("project_description", e.target.value)} /></Field></div>
            <Field label="What jobs do you want more of?"><input className="input" placeholder="New builds, roofing, paving, home solar, commercial solar…" value={f.intended_use} onChange={(e) => set("intended_use", e.target.value)} /></Field>
            <Field label="Estimated budget"><select className="input" value={f.estimated_budget} onChange={(e) => set("estimated_budget", e.target.value)}><option value="">Select…</option>{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select></Field>
            <Field label="Preferred start date" hint="A preference only."><input type="date" className="input" min={new Date().toISOString().slice(0, 10)} value={f.preferred_date} onChange={(e) => set("preferred_date", e.target.value)} /></Field>
          </div>
        )}
        {step === 3 && (
          <div className="space-y-5">
            <h2 className="font-display text-3xl">Anything else we should know?</h2>
            <Field label="Areas you work in, and anything else"><textarea rows={3} className="input" value={f.additional_requirements} onChange={(e) => set("additional_requirements", e.target.value)} /></Field>
            <Field label="Do you have a website or Facebook page already?"><textarea rows={3} className="input" value={f.creative_direction} onChange={(e) => set("creative_direction", e.target.value)} /></Field>
            <div className="flex flex-wrap gap-6 text-sm">
              <label className="flex items-center gap-2"><input type="radio" name="freq" checked={f.once_off} onChange={() => { set("once_off", true); set("ongoing_monthly", false); }} className="accent-[#bf4b0b]" />Once-off video advert</label>
              <label className="flex items-center gap-2"><input type="radio" name="freq" checked={f.ongoing_monthly} onChange={() => { set("once_off", false); set("ongoing_monthly", true); }} className="accent-[#bf4b0b]" />Monthly package</label>
            </div>
            <Field label="Reference files (optional)" error={errors.files} hint="Up to 5 files, 10 MB each. JPG, PNG, WebP, PDF, MP4 or TXT.">
              <input type="file" multiple accept=".jpg,.jpeg,.png,.webp,.pdf,.mp4,.txt" className="input" onChange={(e) => setFiles(Array.from(e.target.files || []).slice(0, 5))} />
            </Field>
          </div>
        )}
        {step === 4 && (
          <div className="space-y-5">
            <h2 className="font-display text-3xl">Check and confirm</h2>
            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
              {([["Service", topic || f.service], ["Package", pkgName || "Custom / not sure"], ["Name", f.full_name], ["Organisation", f.organisation], ["Email", f.email], ["Phone", f.phone], ["Preferred date", f.preferred_date], ["Files", files.length ? `${files.length} attached` : ""]] as [string, string][]).filter(([, v]) => v).map(([k, v]) => <div key={k}><dt className="text-charcoal/55">{k}</dt><dd className="font-medium">{v}</dd></div>)}
            </dl>
            <p className="text-sm bg-sand p-4">We will review your request and send a written quotation. Nothing here is a confirmed price.</p>
            <div className="hidden" aria-hidden><input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} /></div>
            <label className="flex gap-3 text-sm items-start"><input type="checkbox" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 accent-[#bf4b0b]" /><span>I consent to VELD AND OAK (Pty) Ltd processing my personal information to respond to this request, as described in the <a href="/privacy-policy" target="_blank" className="underline">Privacy Policy</a>. *</span></label>
            {errors.consent && <p role="alert" className="text-sm text-orange-deep">{errors.consent}</p>}
            {serverError && <p role="alert" className="text-sm text-orange-deep bg-orange/10 p-3">{serverError}</p>}
          </div>
        )}
        <div className="flex justify-between pt-4 gap-3">
          <button type="button" onClick={back} disabled={step === 0 || busy} className="btn btn-outline disabled:opacity-30">Back</button>
          {step < 4 ? <button type="button" onClick={next} className="btn btn-dark">Continue</button> : <button type="button" onClick={submit} disabled={busy || f.website !== ""} className="btn btn-primary disabled:opacity-60">{busy ? "Sending…" : "Submit request"}</button>}
        </div>
      </div>
    </div>
  );
}
