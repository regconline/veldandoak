import { createAnonClient } from "./supabase/server";
import { SITE } from "./site";

type Mail = { to: string; subject: string; html: string; text: string; kind: string; relatedType?: string; relatedId?: string; replyTo?: string };

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));

export function wrap(title: string, body: string) {
  return `<div style="font-family:Arial,sans-serif;background:#f4f0e6;padding:24px"><div style="max-width:560px;margin:auto;background:#fff;border-top:4px solid #e8601a;padding:28px;color:#10110d"><h2 style="font-family:Georgia,serif;margin:0 0 16px">${esc(title)}</h2>${body}<hr style="border:none;border-top:1px solid #ddd;margin:24px 0"><p style="font-size:12px;color:#666">${esc(SITE.legalName)} · ${esc(SITE.fullAddress)} · ${esc(SITE.phone)} · ${esc(SITE.email)}</p></div></div>`;
}
export { esc };

export async function sendEmail(m: Mail): Promise<"sent" | "skipped" | "failed"> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  let status: "sent" | "skipped" | "failed" = "skipped";
  let error: string | null = null;
  if (key && from) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [m.to], subject: m.subject, html: m.html, text: m.text, reply_to: m.replyTo }),
      });
      if (r.ok) status = "sent";
      else { status = "failed"; error = `${r.status} ${(await r.text()).slice(0, 300)}`; }
    } catch (e) { status = "failed"; error = String(e).slice(0, 300); }
  } else {
    error = "Email provider not configured (RESEND_API_KEY / EMAIL_FROM)";
  }
  try {
    if (process.env.SERVER_SECRET) {
      await createAnonClient().rpc("server_record_email", {
        p_secret: process.env.SERVER_SECRET, p_kind: m.kind, p_to: m.to, p_subject: m.subject, p_status: status,
        p_error: error, p_related_type: m.relatedType ?? null, p_related_id: m.relatedId ?? null,
      });
    }
  } catch { /* logging is best effort */ }
  return status;
}

export async function notifyAndConfirm(opts: { kind: "enquiry" | "booking" | "contact"; id: string; reference: string; name: string; email: string; summary: [string, string][] }) {
  const label = { enquiry: "quotation request", booking: "booking request", contact: "message" }[opts.kind];
  const rows = opts.summary.filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666;vertical-align:top">${esc(k)}</td><td style="padding:4px 0">${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("");
  const text = opts.summary.map(([k, v]) => `${k}: ${v}`).join("\n");
  const notify = process.env.NOTIFY_EMAIL || SITE.email;
  await Promise.all([
    sendEmail({ to: notify, kind: `${opts.kind}_notification`, relatedType: opts.kind, relatedId: opts.id, replyTo: opts.email,
      subject: `New ${label} ${opts.reference} from ${opts.name}`,
      html: wrap(`New ${label}`, `<p>Reference <b>${esc(opts.reference)}</b></p><table>${rows}</table>`), text: `New ${label} ${opts.reference}\n${text}` }),
    sendEmail({ to: opts.email, kind: `${opts.kind}_confirmation`, relatedType: opts.kind, relatedId: opts.id,
      subject: `We received your ${label} (${opts.reference})`,
      html: wrap("Thank you", `<p>Hello ${esc(opts.name)},</p><p>We have received your ${label}. Your reference is <b>${esc(opts.reference)}</b>.</p>${opts.kind === "booking" ? "<p>Your requested date is <b>not confirmed yet</b>. We will review it and reply to confirm, or suggest another date.</p>" : opts.kind === "enquiry" ? "<p>We will review your request and send a written quotation. Please note that no price is confirmed until you receive our quotation.</p>" : "<p>We will reply as soon as we can.</p>"}<p>Regards,<br>${esc(SITE.legalName)}</p>`),
      text: `Hello ${opts.name},\n\nWe received your ${label}. Reference: ${opts.reference}.\n\n${SITE.legalName}` }),
  ]);
}
