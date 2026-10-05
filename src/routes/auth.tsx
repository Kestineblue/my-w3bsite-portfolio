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
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin" });
    });
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setError(null); setInfo(null);
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return setError(error.message);
      await supabase.rpc("claim_admin");
      navigate({ to: "/admin" });
    } else {
      const { error } = await supabase.auth.signUp({
        email, password,
        options: { emailRedirectTo: `${window.location.origin}/auth` },
      });
      setBusy(false);
      if (error) return setError(error.message);
      setInfo("Account created. Check your email to confirm, then sign in.");
      setMode("signin");
    }
  };

  return (
    <div className="min-h-dvh bg-background blueprint text-foreground">
      <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-5 py-16">
        <Link to="/" className="tick-label inline-flex items-center gap-2 !text-muted-foreground hover:!text-foreground">
          <ArrowLeft className="h-3 w-3" /> Back to site
        </Link>
        <p className="tick-label mt-8">[ OWNER / ACCESS ]</p>
        <h1 className="display-lg mt-3">{mode === "signin" ? "Sign in" : "Create account"}</h1>
        <p className="mt-3 text-sm text-muted-foreground">Private dashboard. Owner only.</p>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <label className="block">
            <span className="tick-label">Email</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none" />
          </label>
          <label className="block">
            <span className="tick-label">Password</span>
            <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none" />
          </label>

          {error && <p className="text-xs text-primary">{error}</p>}
          {info && <p className="text-xs text-foreground/70">{info}</p>}

          <button type="submit" disabled={busy}
            className="glow-cta inline-flex w-full items-center justify-center gap-2 border border-primary bg-primary px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-primary-foreground disabled:opacity-50">
            {busy ? <DotLoader tone="invert" label="Working" /> : mode === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <button
          onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(null); setInfo(null); }}
          className="mt-6 text-xs uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground">
          {mode === "signin" ? "Need an account? Create one" : "Have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}
