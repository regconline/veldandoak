import { requireSuper } from "@/lib/admin";
import { createUser, updateUser } from "../../actions";
import { Card, Flash, H1 } from "../../ui";

const ROLES = ["super_admin", "admin", "editor"];
export default async function Users({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams;
  const { sb, user } = await requireSuper();
  const { data } = await sb.from("profiles").select("*").order("created_at");
  const { data: logs } = await sb.from("admin_activity_logs").select("*").order("created_at", { ascending: false }).limit(15);
  return (
    <>
      <H1>Users &amp; roles</H1><Flash sp={sp} />
      <Card className="mb-6"><h2 className="text-2xl mb-3">Add staff user</h2>
        <form action={createUser} className="grid sm:grid-cols-2 gap-3">
          <input name="name" placeholder="Full name" required className="input" /><input name="email" type="email" placeholder="Email" required className="input" />
          <input name="password" type="password" minLength={12} placeholder="Temporary password (12+ characters)" required className="input" autoComplete="new-password" />
          <select name="role" className="input">{ROLES.map((r) => <option key={r} value={r}>{r.replace("_", " ")}</option>)}</select>
          <div className="sm:col-span-2"><button className="btn btn-dark !py-2.5">Create user</button></div>
        </form></Card>
      <div className="space-y-3">{(data || []).map((p) => (
        <Card key={p.id}><form action={updateUser} className="flex flex-wrap items-center gap-3 text-sm"><input type="hidden" name="id" value={p.id} />
          <span className="min-w-[220px]"><b>{p.full_name}</b><br /><span className="text-charcoal/60">{p.email}</span></span>
          <select name="role" defaultValue={p.role} disabled={p.id === user.id} className="input max-w-[160px]">{ROLES.map((r) => <option key={r} value={r}>{r.replace("_", " ")}</option>)}</select>
          <label className="flex gap-2"><input type="checkbox" name="active" defaultChecked={p.active} disabled={p.id === user.id} />Active</label>
          {p.id !== user.id && <button className="btn btn-outline !py-2">Update</button>}
        </form></Card>))}</div>
      <Card className="mt-8"><h2 className="text-2xl mb-3">Recent activity</h2><ul className="text-sm space-y-1">{(logs || []).map((l) => <li key={l.id}>{new Date(l.created_at).toLocaleString("en-ZA", { timeZone: "Africa/Johannesburg" })} · {l.user_email} · {l.action}{l.entity ? ` (${l.entity})` : ""}</li>)}</ul></Card>
    </>
  );
}
