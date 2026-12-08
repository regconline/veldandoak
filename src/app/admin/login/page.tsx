import Image from "next/image";
import { login } from "../actions";

export const dynamic = "force-dynamic";
const MSG: Record<string, string> = { "1": "Incorrect email or password.", rate: "Too many attempts. Please wait 15 minutes.", access: "This account does not have admin access." };

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="min-h-screen grid place-items-center bg-charcoal px-5">
      <form action={login} className="w-full max-w-sm bg-ivory p-8 space-y-5">
        <Image src="/brand/logo-full.png" alt="VELD AND OAK" width={1123} height={790} style={{ width: 130, height: "auto", margin: "0 auto" }} className="bg-charcoal p-3" />
        <h1 className="text-3xl text-center">Admin sign in</h1>
        {error && <p role="alert" className="text-sm bg-orange/15 text-orange-deep p-3">{MSG[error] || MSG["1"]}</p>}
        <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="username" className="input" /></div>
        <div><label className="label" htmlFor="password">Password</label><input id="password" name="password" type="password" required autoComplete="current-password" className="input" /></div>
        <button className="btn btn-dark w-full">Sign in</button>
      </form>
    </main>
  );
}
