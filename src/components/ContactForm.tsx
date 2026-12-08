"use client";
import { useState } from "react";
import { Field, Success } from "./Field";

export function ContactForm() {
  const [f, setF] = useState({ full_name: "", email: "", phone: "", message: "", consent: false, website: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [srv, setSrv] = useState("");
  const [done, setDone] = useState("");
  const set = (k: string, v: any) => setF((s) => ({ ...s, [k]: v }));
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (f.full_name.trim().length < 2) x.full_name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) x.email = "Enter a valid email.";
    if (f.phone.replace(/[^\d+]/g, "").length < 7) x.phone = "Enter a valid phone number.";
    if (f.message.trim().length < 10) x.message = "Please write at least 10 characters.";
    if (!f.consent) x.consent = "Please accept to continue.";
    setErr(x);
    if (Object.keys(x).length) return;
    setBusy(true); setSrv("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ full_name: f.full_name, email: f.email, phone: f.phone, message: f.message, consent_privacy: true, website: f.website }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send.");
      setDone(data.reference);
    } catch (e: any) { setSrv(e.message); } finally { setBusy(false); }
  }
  if (done) return <Success reference={done} kind="message" />;
  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <Field label="Full name *" error={err.full_name}><input className="input" autoComplete="name" value={f.full_name} onChange={(e) => set("full_name", e.target.value)} /></Field>
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Email *" error={err.email}><input type="email" className="input" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></Field>
        <Field label="Phone *" error={err.phone}><input type="tel" className="input" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
      </div>
      <Field label="Message *" error={err.message}><textarea rows={5} className="input" value={f.message} onChange={(e) => set("message", e.target.value)} /></Field>
      <div className="absolute -left-[9999px]" aria-hidden><label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} /></label></div>
      <label className="flex gap-3 text-sm items-start"><input type="checkbox" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 accent-[#bf4b0b]" /><span>I consent to VELD AND OAK (Pty) Ltd processing my personal information as described in the <a href="/privacy-policy" target="_blank" className="underline">Privacy Policy</a>. *</span></label>
      {err.consent && <p role="alert" className="text-sm text-orange-deep">{err.consent}</p>}
      {srv && <p role="alert" className="text-sm text-orange-deep bg-orange/10 p-3">{srv}</p>}
      <button disabled={busy} className="btn btn-primary disabled:opacity-60">{busy ? "Sending…" : "Send message"}</button>
    </form>
  );
}
