import Link from "next/link";
import { getCtx, isAdmin } from "@/lib/admin";
import { logout } from "../actions";

export const dynamic = "force-dynamic";
const LINKS: [string, string, "all" | "admin" | "super"][] = [
  ["/admin", "Dashboard", "all"], ["/admin/enquiries", "Enquiries", "admin"], ["/admin/bookings", "Bookings", "admin"], ["/admin/packages", "Packages", "admin"],
  ["/admin/portfolio", "Portfolio", "all"], ["/admin/testimonials", "Testimonials", "all"], ["/admin/journal", "Journal", "all"], ["/admin/content", "Site content", "all"], ["/admin/users", "Users", "super"], ["/admin/account", "My account", "all"],
];
export default async function Panel({ children }: { children: React.ReactNode }) {
  const { profile } = await getCtx();
  const ok = (l: string) => l === "all" || (l === "admin" && isAdmin(profile.role)) || (l === "super" && profile.role === "super_admin");
  return (
    <div className="md:flex min-h-screen">
      <aside className="md:w-60 bg-charcoal text-ivory md:min-h-screen p-5 shrink-0">
        <p className="font-display text-2xl">VELD AND OAK</p>
        <p className="text-xs text-muted mb-5">{profile.full_name || profile.email} · {profile.role.replace("_", " ")}</p>
        <nav className="flex md:flex-col flex-wrap gap-x-4 gap-y-1 text-sm">
          {LINKS.filter(([, , l]) => ok(l)).map(([h, n]) => <Link key={h} href={h} className="py-1.5 hover:text-orange">{n}</Link>)}
          <Link href="/" target="_blank" className="py-1.5 text-muted hover:text-orange">View site ↗</Link>
        </nav>
        <form action={logout} className="mt-6"><button className="text-sm underline text-muted hover:text-ivory">Sign out</button></form>
      </aside>
      <div className="flex-1 p-5 md:p-10 overflow-x-auto">{children}</div>
    </div>
  );
}
