import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft } from "lucide-react";
import { DotLoader } from "@/components/site/DotLoader";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Owner Access — Kestine Andrew's" },
      { name: "description", content: "Private access for the site owner." },
      { property: "og:title", content: "Owner Access — Kestine Andrew's" },
      { property: "og:description", content: "Private access for the site owner." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin" });
    });
  }, [navigate]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (signInError) return setError(signInError.message);
    navigate({ to: "/admin" });
  };

  return (
    <div className="min-h-dvh bg-background blueprint text-foreground">
      <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-5 py-16">
        <Link to="/" search={{ enquiry: undefined }} className="tick-label inline-flex items-center gap-2 !text-muted-foreground hover:!text-foreground"><ArrowLeft className="h-3 w-3" /> Back to site</Link>
        <p className="tick-label mt-8">[OWNER / ACCESS]</p>
        <h1 className="display-lg mt-3">Sign in</h1>
        <p className="mt-3 text-sm text-muted-foreground">Private dashboard. The confirmed owner account only.</p>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <label className="block">
            <span className="tick-label">Email</span>
            <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" className="mt-2 w-full border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none" />
          </label>
          <label className="block">
            <span className="tick-label">Password</span>
            <input type="password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" className="mt-2 w-full border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none" />
          </label>
          {error && <p role="alert" className="text-xs text-primary">{error}</p>}
          <button type="submit" disabled={busy} className="glow-cta inline-flex w-full items-center justify-center gap-2 border border-primary bg-primary px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-primary-foreground disabled:opacity-50">
            {busy ? <DotLoader tone="invert" label="Working" /> : "Sign In"}
          </button>
        </form>
        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">Public account creation is disabled. Admin access is assigned privately.</p>
      </div>
    </div>
  );
}
