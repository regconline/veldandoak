import { NextRequest, NextResponse } from "next/server";
import { createAnonClient } from "./supabase/server";
import { ipHash, sameOrigin } from "./security";

const MESSAGES: Record<string, string> = {
  rate_limited: "Too many submissions from your connection. Please try again in an hour or contact us on WhatsApp.",
  consent_required: "Please accept the privacy consent to continue.",
  invalid_email: "Please enter a valid email address.",
  invalid_name: "Please enter your full name.",
  invalid_phone: "Please enter a valid phone number.",
  invalid_description: "Please describe your project in at least 10 characters.",
  invalid_service: "Please choose a service.",
  invalid_date: "Please choose a valid future date.",
};

export async function handleRpc(req: NextRequest, fn: "submit_enquiry" | "submit_booking", payload: Record<string, unknown>) {
  if (!sameOrigin(req)) return { error: NextResponse.json({ error: "Request blocked." }, { status: 403 }) };
  const { data, error } = await createAnonClient().rpc(fn, { p: payload, p_ip_hash: ipHash(req) });
  if (error) {
    const key = Object.keys(MESSAGES).find((k) => error.message.includes(k));
    return { error: NextResponse.json({ error: key ? MESSAGES[key] : "Something went wrong. Please try again or contact us directly." }, { status: key === "rate_limited" ? 429 : key ? 400 : 500 }) };
  }
  return { result: data as { id: string; reference: string } };
}
