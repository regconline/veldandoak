import { redirect } from "next/navigation";
import { createSessionClient } from "./supabase/server";

export type Role = "super_admin" | "admin" | "editor";
export async function getCtx() {
  const sb = await createSessionClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: profile } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle();
  if (!profile || profile.active === false || !["super_admin", "admin", "editor"].includes(profile.role)) {
    await sb.auth.signOut();
    redirect("/admin/login?error=access");
  }
  return { sb, user, profile: profile as { id: string; full_name: string | null; email: string; role: Role } };
}
export const isAdmin = (r: Role) => r === "admin" || r === "super_admin";
export async function requireAdmin() {
  const c = await getCtx();
  if (!isAdmin(c.profile.role)) redirect("/admin?denied=1");
  return c;
}
export async function requireSuper() {
  const c = await getCtx();
  if (c.profile.role !== "super_admin") redirect("/admin?denied=1");
  return c;
}
export async function logActivity(sb: Awaited<ReturnType<typeof createSessionClient>>, user: { id: string; email?: string }, action: string, entity?: string, entityId?: string, details?: unknown) {
  await sb.from("admin_activity_logs").insert({ user_id: user.id, user_email: user.email, action, entity, entity_id: entityId, details: details ?? null });
}
