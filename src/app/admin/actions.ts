"use server";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath, revalidateTag } from "next/cache";
import { createSessionClient } from "@/lib/supabase/server";
import { getCtx, logActivity, requireAdmin, requireSuper } from "@/lib/admin";
import { slugify } from "@/lib/util";

const attempts = new Map<string, { n: number; t: number }>();

export async function login(formData: FormData) {
  const h = await headers();
  const ip = createHash("sha256").update(h.get("x-forwarded-for")?.split(",")[0] || "x").digest("hex");
  const rec = attempts.get(ip);
  const now = Date.now();
  if (rec && now - rec.t < 15 * 60_000 && rec.n >= 8) redirect("/admin/login?error=rate");
  const sb = await createSessionClient();
  const { error } = await sb.auth.signInWithPassword({ email: String(formData.get("email") || "").trim(), password: String(formData.get("password") || "") });
  if (error) {
    attempts.set(ip, { n: rec && now - rec.t < 15 * 60_000 ? rec.n + 1 : 1, t: rec && now - rec.t < 15 * 60_000 ? rec.t : now });
    redirect("/admin/login?error=1");
  }
  attempts.delete(ip);
  const c = await getCtx();
  await logActivity(c.sb, c.user, "login");
  redirect("/admin");
}
export async function logout() {
  const sb = await createSessionClient();
  await sb.auth.signOut();
  redirect("/admin/login");
}
const bust = () => { revalidateTag("content"); };
const s = (f: FormData, k: string) => { const v = String(f.get(k) ?? "").trim(); return v === "" ? null : v; };
const b = (f: FormData, k: string) => f.get(k) === "on";

export async function updateEnquiry(f: FormData) {
  const { sb, user } = await requireAdmin();
  const id = String(f.get("id"));
  const { error } = await sb.from("enquiries").update({ status: s(f, "status"), internal_notes: s(f, "internal_notes") }).eq("id", id);
  if (error) redirect(`/admin/enquiries/${id}?error=${encodeURIComponent(error.message)}`);
  await logActivity(sb, user, "update_enquiry", "enquiry", id, { status: s(f, "status") });
  revalidatePath("/admin/enquiries");
  redirect(`/admin/enquiries/${id}?saved=1`);
}
export async function deleteEnquiry(f: FormData) {
  const { sb, user } = await requireAdmin();
  const id = String(f.get("id"));
  await sb.from("enquiries").delete().eq("id", id);
  await logActivity(sb, user, "delete_enquiry", "enquiry", id);
  redirect("/admin/enquiries");
}
export async function convertToBooking(f: FormData) {
  const { sb, user } = await requireAdmin();
  const id = String(f.get("id"));
  const { data: e } = await sb.from("enquiries").select("*").eq("id", id).single();
  if (!e) redirect("/admin/enquiries");
  const date = e.preferred_date || new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10);
  const reference = `VB-${new Date().getFullYear()}-${Date.now().toString().slice(-6)}`;
  const { data: bk, error } = await sb.from("bookings").insert({ reference, enquiry_id: id, service: e.service, package_name: e.package_name, full_name: e.full_name, organisation: e.organisation, email: e.email, phone: e.phone, preferred_date: date, shoot_location: e.preferred_location, project_description: e.project_description, status: "pending", consent_privacy: true }).select("id").single();
  if (error || !bk) redirect(`/admin/enquiries/${id}?error=${encodeURIComponent(error?.message || "Could not create booking")}`);
  await sb.from("enquiries").update({ converted_booking_id: bk.id, status: "approved" }).eq("id", id);
  await logActivity(sb, user, "convert_enquiry", "enquiry", id, { booking: bk.id });
  redirect(`/admin/bookings/${bk.id}`);
}

export async function updateBooking(f: FormData) {
  const { sb, user } = await requireAdmin();
  const id = String(f.get("id"));
  const intent = String(f.get("intent"));
  const patch: Record<string, unknown> = { internal_notes: s(f, "internal_notes") };
  if (intent === "approve") {
    const day = s(f, "day"), st = s(f, "start"), en = s(f, "end");
    if (!day || !st || !en) redirect(`/admin/bookings/${id}?error=${encodeURIComponent("Choose a date, start time and end time to approve.")}`);
    patch.status = "approved";
    patch.start_at = new Date(`${day}T${st}:00+02:00`).toISOString();
    patch.end_at = new Date(`${day}T${en}:00+02:00`).toISOString();
  } else if (intent === "decline") patch.status = "declined";
  else if (intent === "suggest") { patch.status = "alternative_suggested"; patch.suggested_date = s(f, "suggested_date"); }
  else if (intent === "complete") patch.status = "completed";
  else if (intent === "cancel") patch.status = "cancelled";
  else if (intent === "deposit") { patch.deposit_received = true; patch.deposit_received_at = new Date().toISOString(); }
  const { error } = await sb.from("bookings").update(patch).eq("id", id);
  if (error) {
    const msg = error.code === "23P01" ? "That time overlaps with another approved booking. Choose a different slot." : error.message;
    redirect(`/admin/bookings/${id}?error=${encodeURIComponent(msg)}`);
  }
  await logActivity(sb, user, `booking_${intent}`, "booking", id);
  revalidatePath("/book"); revalidatePath("/admin/bookings");
  redirect(`/admin/bookings/${id}?saved=1`);
}

export async function savePackage(f: FormData) {
  const { sb, user } = await requireAdmin();
  const id = String(f.get("id"));
  const price = s(f, "price_amount");
  const { error } = await sb.from("packages").update({
    name: s(f, "name"), price_label: s(f, "price_label"), price_amount: price ? Number(price) : null, price_note: s(f, "price_note"), summary: s(f, "summary"),
    deliverables: String(f.get("deliverables") || "").split("\n").map((x) => x.trim()).filter(Boolean), is_featured: b(f, "is_featured"), is_active: b(f, "is_active"),
  }).eq("id", id);
  if (error) redirect(`/admin/packages?error=${encodeURIComponent(error.message)}`);
  await logActivity(sb, user, "update_package", "package", id);
  bust(); revalidatePath("/admin/packages");
  redirect("/admin/packages?saved=1");
}

export async function savePortfolio(f: FormData) {
  const { sb, user } = await getCtx();
  const id = String(f.get("id"));
  const title = String(f.get("title") || "").trim();
  const row = { title, slug: slugify(s(f, "slug") || title), client_name: s(f, "client_name"), show_client_name: b(f, "show_client_name"), category_id: s(f, "category_id"), description: s(f, "description"), project_date: s(f, "project_date"), featured: b(f, "featured"), published: b(f, "published"), cover_image_path: s(f, "cover_image_path"), seo_title: s(f, "seo_title"), seo_description: s(f, "seo_description") };
  if (!title) redirect(`/admin/portfolio/${id}?error=Title is required`);
  let itemId = id;
  if (id === "new") {
    const { data, error } = await sb.from("portfolio_items").insert(row).select("id").single();
    if (error || !data) redirect(`/admin/portfolio/new?error=${encodeURIComponent(error?.message || "Failed")}`);
    itemId = data.id;
  } else {
    const { error } = await sb.from("portfolio_items").update(row).eq("id", id);
    if (error) redirect(`/admin/portfolio/${id}?error=${encodeURIComponent(error.message)}`);
  }
  const paths = String(f.get("new_images") || "").split("\n").map((x) => x.trim()).filter(Boolean);
  if (paths.length) await sb.from("portfolio_images").insert(paths.map((p, i) => ({ item_id: itemId, storage_path: p, alt_text: title, sort_order: i })));
  const embed = s(f, "embed_url");
  if (embed && /^https:\/\/(www\.)?(youtube\.com\/embed|player\.vimeo\.com\/video|www\.youtube-nocookie\.com\/embed)\//.test(embed)) await sb.from("portfolio_videos").insert({ item_id: itemId, embed_url: embed, title });
  await logActivity(sb, user, id === "new" ? "create_portfolio" : "update_portfolio", "portfolio", itemId);
  bust();
  redirect(`/admin/portfolio/${itemId}?saved=1`);
}
export async function deletePortfolio(f: FormData) {
  const { sb, user } = await requireAdmin();
  const id = String(f.get("id"));
  await sb.from("portfolio_items").delete().eq("id", id);
  await logActivity(sb, user, "delete_portfolio", "portfolio", id);
  bust(); redirect("/admin/portfolio");
}
export async function deletePortfolioImage(f: FormData) {
  const { sb } = await getCtx();
  const id = String(f.get("id")), item = String(f.get("item"));
  await sb.from("portfolio_images").delete().eq("id", id);
  bust(); redirect(`/admin/portfolio/${item}`);
}

export async function saveTestimonial(f: FormData) {
  const { sb, user } = await getCtx();
  const id = String(f.get("id") || "");
  const approved = f.get("approved") === "on";
  const row = { client_name: String(f.get("client_name") || "").trim(), business_name: s(f, "business_name"), quote: String(f.get("quote") || "").trim(), service: s(f, "service"), testimonial_date: s(f, "testimonial_date"), approved };
  if (!row.client_name || !row.quote) redirect("/admin/testimonials?error=Name and quote are required");
  const { error } = id ? await sb.from("testimonials").update(row).eq("id", id) : await sb.from("testimonials").insert(row);
  if (error) redirect(`/admin/testimonials?error=${encodeURIComponent(error.code === "42501" ? "Only an Administrator can approve testimonials." : error.message)}`);
  await logActivity(sb, user, "save_testimonial", "testimonial", id || undefined);
  bust(); redirect("/admin/testimonials?saved=1");
}
export async function deleteTestimonial(f: FormData) {
  const { sb } = await getCtx();
  await sb.from("testimonials").delete().eq("id", String(f.get("id")));
  bust(); redirect("/admin/testimonials");
}

export async function savePost(f: FormData) {
  const { sb, user } = await getCtx();
  const id = String(f.get("id"));
  const title = String(f.get("title") || "").trim();
  const published = b(f, "published");
  const row: Record<string, unknown> = { title, slug: slugify(s(f, "slug") || title), excerpt: s(f, "excerpt"), body: String(f.get("body") || ""), category_id: s(f, "category_id"), author: s(f, "author") || "VELD AND OAK", published, seo_title: s(f, "seo_title"), seo_description: s(f, "seo_description"), updated_at: new Date().toISOString() };
  if (published) row.published_at = s(f, "published_at") ? new Date(String(f.get("published_at"))).toISOString() : new Date().toISOString();
  if (!title) redirect(`/admin/journal/${id}?error=Title is required`);
  let pid = id;
  if (id === "new") {
    const { data, error } = await sb.from("blog_posts").insert(row).select("id").single();
    if (error || !data) redirect(`/admin/journal/new?error=${encodeURIComponent(error?.message || "Failed")}`);
    pid = data.id;
  } else {
    const { error } = await sb.from("blog_posts").update(row).eq("id", id);
    if (error) redirect(`/admin/journal/${id}?error=${encodeURIComponent(error.message)}`);
  }
  await logActivity(sb, user, "save_post", "post", pid);
  bust(); redirect(`/admin/journal/${pid}?saved=1`);
}
export async function deletePost(f: FormData) {
  const { sb } = await requireAdmin();
  await sb.from("blog_posts").delete().eq("id", String(f.get("id")));
  bust(); redirect("/admin/journal");
}

export async function saveContent(f: FormData) {
  const { sb, user } = await getCtx();
  const rows: { key: string; value: unknown; is_public: boolean }[] = [];
  for (const [k, v] of f.entries()) if (k.startsWith("content.")) rows.push({ key: k, value: String(v), is_public: true });
  const { error } = await sb.from("site_settings").upsert(rows, { onConflict: "key" });
  if (error) redirect(`/admin/content?error=${encodeURIComponent(error.message)}`);
  await logActivity(sb, user, "update_content", "settings");
  bust(); redirect("/admin/content?saved=1");
}
export async function saveSettings(f: FormData) {
  const { sb, user } = await requireAdmin();
  const url = (k: string) => { const v = String(f.get(k) || "").trim(); return /^https?:\/\//.test(v) ? v : ""; };
  const social = Object.fromEntries(["facebook", "instagram", "tiktok", "youtube", "linkedin"].map((k) => [k, url(`social_${k}`)]));
  const hero = { video_url: url("hero_video_url"), poster_url: "" };
  const maps = { verified: f.get("maps_verified") === "on", embed_url: url("maps_embed"), link: url("maps_link") };
  const { data: cur } = await sb.from("site_settings").select("value").eq("key", "hero").maybeSingle();
  hero.poster_url = (cur?.value as any)?.poster_url || "";
  const { error } = await sb.from("site_settings").upsert([{ key: "social", value: social, is_public: true }, { key: "hero", value: hero, is_public: true }, { key: "maps", value: maps, is_public: true }], { onConflict: "key" });
  if (error) redirect(`/admin/content?error=${encodeURIComponent(error.message)}`);
  await logActivity(sb, user, "update_settings", "settings");
  bust(); redirect("/admin/content?saved=1");
}

export async function createUser(f: FormData) {
  const { sb, user } = await requireSuper();
  const email = String(f.get("email") || "").trim(), password = String(f.get("password") || ""), name = String(f.get("name") || "").trim(), role = String(f.get("role"));
  if (password.length < 12) redirect("/admin/users?error=Password must be at least 12 characters");
  const { error } = await sb.rpc("create_staff_user", { p_email: email, p_password: password, p_name: name, p_role: role });
  if (error) redirect(`/admin/users?error=${encodeURIComponent(error.message)}`);
  await logActivity(sb, user, "create_user", "user", email, { role });
  redirect("/admin/users?saved=1");
}
export async function updateUser(f: FormData) {
  const { sb, user } = await requireSuper();
  const id = String(f.get("id"));
  if (id === user.id) redirect("/admin/users?error=You cannot change your own role or status.");
  const { error } = await sb.from("profiles").update({ role: String(f.get("role")), active: f.get("active") === "on" }).eq("id", id);
  if (error) redirect(`/admin/users?error=${encodeURIComponent(error.message)}`);
  await logActivity(sb, user, "update_user", "user", id);
  redirect("/admin/users?saved=1");
}
export async function changePassword(f: FormData) {
  const { sb, user } = await getCtx();
  const pw = String(f.get("password") || "");
  if (pw.length < 12) redirect("/admin/account?error=Password must be at least 12 characters");
  const { error } = await sb.auth.updateUser({ password: pw });
  if (error) redirect(`/admin/account?error=${encodeURIComponent(error.message)}`);
  await logActivity(sb, user, "change_password");
  redirect("/admin/account?saved=1");
}
