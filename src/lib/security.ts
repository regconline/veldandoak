import { createHash } from "node:crypto";
import { headers } from "next/headers";
import type { NextRequest } from "next/server";

export function clientIp(req: NextRequest): string {
  const xf = req.headers.get("x-forwarded-for");
  return (xf?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim();
}
export function ipHash(req: NextRequest): string {
  const salt = process.env.IP_HASH_SALT || "veldandoak";
  return createHash("sha256").update(`${salt}:${clientIp(req)}`).digest("hex");
}
export function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non-browser or same-origin GET-style
  try {
    return new URL(origin).host === (req.headers.get("x-forwarded-host") || req.headers.get("host"));
  } catch {
    return false;
  }
}
export async function requestIpHash(): Promise<string> {
  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "unknown").trim();
  return createHash("sha256").update(`${process.env.IP_HASH_SALT || "veldandoak"}:${ip}`).digest("hex");
}
