import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { handleRpc } from "@/lib/forms";
import { notifyAndConfirm } from "@/lib/email";
import { SERVICE_CHOICES } from "@/lib/site";

const schema = z.object({
  service: z.enum(SERVICE_CHOICES),
  package_id: z.string().uuid().optional().nullable(),
  package_name: z.string().max(120).optional().nullable(),
  full_name: z.string().trim().min(2).max(120),
  organisation: z.string().max(160).optional().nullable(),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(7).max(30),
  project_description: z.string().trim().min(10).max(4000),
  intended_use: z.string().max(300).optional().nullable(),
  preferred_location: z.string().max(300).optional().nullable(),
  estimated_budget: z.string().max(100).optional().nullable(),
  preferred_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().nullable().or(z.literal("")),
  additional_requirements: z.string().max(2000).optional().nullable(),
  creative_direction: z.string().max(2000).optional().nullable(),
  has_references: z.boolean().optional(),
  ongoing_monthly: z.boolean().optional(),
  once_off: z.boolean().optional(),
  consent_privacy: z.literal(true),
  files: z.array(z.object({ path: z.string().startsWith("incoming/").max(300), name: z.string().max(200), type: z.string().max(100), size: z.number().max(10_000_000) })).max(5).optional(),
});

export async function POST(req: NextRequest) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check the form and try again.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  const d = parsed.data;
  const { result, error } = await handleRpc(req, "submit_enquiry", { ...d, consent_privacy: "true", has_references: String(d.has_references ?? false), ongoing_monthly: String(d.ongoing_monthly ?? false), once_off: String(d.once_off ?? true) });
  if (error) return error;
  notifyAndConfirm({ kind: "enquiry", id: result!.id, reference: result!.reference, name: d.full_name, email: d.email, summary: [
    ["Name", d.full_name], ["Organisation", d.organisation || ""], ["Email", d.email], ["Phone", d.phone], ["Service", d.service], ["Package", d.package_name || ""],
    ["Description", d.project_description], ["Intended use", d.intended_use || ""], ["Location", d.preferred_location || ""], ["Budget", d.estimated_budget || ""], ["Preferred date", d.preferred_date || ""],
    ["Extra", d.additional_requirements || ""], ["Files", String(d.files?.length || 0)] ] }).catch(() => {});
  return NextResponse.json({ ok: true, reference: result!.reference });
}
