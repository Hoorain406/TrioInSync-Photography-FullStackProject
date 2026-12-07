import Link from "next/link";
import { registerAction } from "@/app/actions/auth";

type Props = { searchParams: Promise<{ error?: string }> };
export default async function RegisterPage({ searchParams }: Props) {
  const { error } = await searchParams;
  return <section className="page-section section-cream"><div className="auth-card form-card"><p className="eyebrow">CLIENT ACCOUNT</p><h1>Make room for your story.</h1><p>Client registrations can request sessions and contact the studio. Studio roles are assigned by an administrator.</p>
    {error && <p className="field-error" role="alert">{error}</p>}
    {process.env.GOOGLE_CLIENT_ID && <p><a className="button button-outline" href="/api/auth/google">Continue with Google</a></p>}
    <form action={registerAction}><label>Your name<input name="name" autoComplete="name" minLength={2} maxLength={100} required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Password<input name="password" type="password" autoComplete="new-password" minLength={10} maxLength={100} required /></label><button className="button button-dark" type="submit">Create client account</button></form>
    <p>Already registered? <Link href="/login">Log in</Link></p>
  </div></section>;
}
