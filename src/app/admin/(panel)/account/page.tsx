import { getCtx } from "@/lib/admin";
import { changePassword } from "../../actions";
import { Card, Flash, H1 } from "../../ui";

export default async function Account({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams;
  const { profile } = await getCtx();
  return (
    <>
      <H1>My account</H1><Flash sp={sp} />
      <Card className="max-w-md"><p className="text-sm mb-4">{profile.email} · {profile.role.replace("_", " ")}</p>
        <form action={changePassword} className="space-y-3"><label className="label">New password (12+ characters)</label><input type="password" name="password" minLength={12} required autoComplete="new-password" className="input" /><button className="btn btn-dark">Change password</button></form></Card>
    </>
  );
}
