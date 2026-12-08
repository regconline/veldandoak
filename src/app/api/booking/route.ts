import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { handleRpc } from "@/lib/forms";
import { notifyAndConfirm } from "@/lib/email";
import { SERVICE_CHOICES } from "@/lib/site";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const schema = z.object({
  service: z.enum(SERVICE_CHOICES),
  package_name: z.string().max(120).optional().nullable(),
  full_name: z.string().trim().min(2).max(120),
  organisation: z.string().max(160).optional().nullable(),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(7).max(30),
  preferred_date: date,
  alternative_date: date.optional().nullable().or(z.literal("")),
  preferred_time: z.string().max(60).optional().nullable(),
  shoot_location: z.string().max(300).optional().nullable(),
  project_description: z.string().trim().min(10).max(4000),
  consent_privacy: z.literal(true),
});

export async function POST(req: NextRequest) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check the form and try again.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  const d = parsed.data;
  const { result, error } = await handleRpc(req, "submit_booking", { ...d, consent_privacy: "true" });
  if (error) return error;
  notifyAndConfirm({ kind: "booking", id: result!.id, reference: result!.reference, name: d.full_name, email: d.email, summary: [
    ["Name", d.full_name], ["Organisation", d.organisation || ""], ["Email", d.email], ["Phone", d.phone], ["Service", d.service], ["Package", d.package_name || ""],
    ["Preferred date", d.preferred_date], ["Alternative date", d.alternative_date || ""], ["Time", d.preferred_time || ""], ["Location", d.shoot_location || ""], ["Details", d.project_description] ] }).catch(() => {});
  return NextResponse.json({ ok: true, reference: result!.reference });
}
