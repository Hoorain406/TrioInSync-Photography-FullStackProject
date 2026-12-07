import Link from "next/link";
import { loginAction } from "@/app/actions/auth";

type Props = { searchParams: Promise<{ error?: string; callbackUrl?: string }> };
export default async function LoginPage({ searchParams }: Props) {
  const query = await searchParams;
  return <section className="page-section section-cream"><div className="auth-card form-card"><p className="eyebrow">WELCOME BACK</p><h1>Log in to the studio.</h1><p>Use your client, photographer, or administrator account.</p>
    {query.error && <p className="field-error" role="alert">{query.error}</p>}
    {process.env.GOOGLE_CLIENT_ID && <p><a className="button button-outline" href="/api/auth/google">Continue with Google</a></p>}
    <form action={loginAction}><input type="hidden" name="callbackUrl" value={query.callbackUrl || "/dashboard"} /><label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Password<input name="password" type="password" autoComplete="current-password" required /></label><button className="button button-dark" type="submit">Log in</button></form>
    <p>New client? <Link href="/register">Create an account</Link></p>
  </div></section>;
}
