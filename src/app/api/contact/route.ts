import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { handleRpc } from "@/lib/forms";
import { notifyAndConfirm } from "@/lib/email";

const schema = z.object({
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(7).max(30),
  message: z.string().trim().min(10).max(4000),
  consent_privacy: z.literal(true),
  website: z.string().max(0).optional(), // honeypot
});

export async function POST(req: NextRequest) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  const d = parsed.data;
  const { result, error } = await handleRpc(req, "submit_enquiry", { service: "Other", full_name: d.full_name, email: d.email, phone: d.phone, project_description: `[Contact form message]\n${d.message}`, consent_privacy: "true", once_off: "true" });
  if (error) return error;
  notifyAndConfirm({ kind: "contact", id: result!.id, reference: result!.reference, name: d.full_name, email: d.email, summary: [["Name", d.full_name], ["Email", d.email], ["Phone", d.phone], ["Message", d.message]] }).catch(() => {});
  return NextResponse.json({ ok: true, reference: result!.reference });
}
