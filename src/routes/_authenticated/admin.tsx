import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, LogOut, MessageCircle, Check, ShieldAlert, AlertTriangle, FileDown, Lock, Unlock, Eye, PhoneCall } from "lucide-react";
import { downloadBookingPdf } from "@/lib/booking/pdf";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { DotLoader } from "@/components/site/DotLoader";

const OWNER_WHATSAPP = "237680266954"; // digits only, country code first

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Dashboard — Kestine Andrew's" },
      { name: "description", content: "Private enquiry management for Kestine Andrew's." },
      { property: "og:title", content: "Dashboard — Kestine Andrew's" },
      { property: "og:description", content: "Private enquiry management for Kestine Andrew's." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});

type BookingStatus = "new" | "viewed" | "contacted" | "handled";

const STATUS_META: Record<BookingStatus, { label: string; cls: string }> = {
  new: { label: "New", cls: "border-primary text-primary" },
  viewed: { label: "Viewed", cls: "border-border text-muted-foreground" },
  contacted: { label: "Contacted", cls: "border-foreground text-foreground" },
  handled: { label: "Handled", cls: "border-foreground bg-foreground text-background" },
};

const fmt = (v: string | null) => (v ? new Date(v).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }) : "—");

type Booking = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  service: string;
  budget: string | null;
  timeline: string | null;
  scope: string | null;
  red_flags: string[] | null;
  verdict: string;
  score: number;
  notified: boolean;
  status: BookingStatus;
  approved: boolean;
  viewed_at: string | null;
  contacted_at: string | null;
  handled_at: string | null;
  created_at: string;
  answers: Record<string, unknown>;
};

function AdminPage() {
  const navigate = useNavigate();
  const { queryClient } = Route.useRouteContext();
  const [rows, setRows] = useState<Booking[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "fit" | "adjust" | "declined">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | BookingStatus>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [pdfId, setPdfId] = useState<string | null>(null);

  const savePdf = async (b: Booking) => {
    setPdfId(b.id);
    try {
      await downloadBookingPdf(b);
    } finally {
      setPdfId(null);
    }
  };

  const load = async () => {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      navigate({ to: "/auth" });
      return;
    }
    const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", {
      _user_id: userData.user.id,
      _role: "admin",
    });
    if (roleError) { setError(roleError.message); return; }
    if (!isAdmin) {
      setRows([]);
      setError("This account does not have owner access. Enquiries remain private.");
      return;
    }
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) { setError(error.message); return; }
    setError(null);
    setRows(data as Booking[]);
  };

  useEffect(() => { load(); }, []);

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };

  const patch = async (b: Booking, changes: Partial<Booking>) => {
    setRows((r) => r?.map((x) => (x.id === b.id ? { ...x, ...changes } : x)) ?? null);
    const { answers: _omit, ...dbChanges } = changes;
    const { error } = await supabase.from("bookings").update(dbChanges).eq("id", b.id);
    if (error) setError(error.message);
  };

  const setStatus = (b: Booking, status: BookingStatus) => {
    const now = new Date().toISOString();
    const changes: Partial<Booking> = { status };
    if (status === "viewed" && !b.viewed_at) changes.viewed_at = now;
    if (status === "contacted") {
      changes.contacted_at = now;
      if (!b.viewed_at) changes.viewed_at = now;
    }
    if (status === "handled") {
      changes.handled_at = now;
      changes.notified = true;
      if (!b.viewed_at) changes.viewed_at = now;
    }
    if (status === "new") {
      changes.viewed_at = null; changes.contacted_at = null; changes.handled_at = null; changes.notified = false;
    }
    return patch(b, changes);
  };

  const toggleApproved = (b: Booking) => patch(b, { approved: !b.approved });

  const openRow = (b: Booking) => {
    const next = openId === b.id ? null : b.id;
    setOpenId(next);
    if (next && b.status === "new") setStatus(b, "viewed");
  };

  const waLink = (b: Booking) => {
    const msg = [
      `New booking — ${b.verdict.toUpperCase()} (${b.score}/100)`,
      `${b.name} <${b.email}>${b.company ? ` · ${b.company}` : ""}`,
      `Service: ${b.service}`,
      `Budget: ${b.budget ?? "—"} · Timeline: ${b.timeline ?? "—"}`,
      b.scope ? `Scope: ${b.scope}` : "",
      b.red_flags?.length ? `Flags:\n${b.red_flags.join("\n")}` : "",
    ].filter(Boolean).join("\n");
    return `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(msg)}`;
  };

  const filtered = rows?.filter((r) => (filter === "all" || r.verdict === filter) && (statusFilter === "all" || r.status === statusFilter)) ?? [];

  return (
    <div className="min-h-dvh bg-background blueprint text-foreground">
      <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="tick-label">[ OWNER / DASHBOARD ]</p>
            <h1 className="display-lg mt-2">Enquiries</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="tick-label inline-flex items-center gap-2 !text-muted-foreground hover:!text-foreground">
              <ArrowLeft className="h-3 w-3" /> Site
            </Link>
            <Button variant="outline" onClick={signOut}>
              <LogOut /> Sign Out
            </Button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {(["all", "fit", "adjust", "declined"] as const).map((k) => (
            <Button key={k} onClick={() => setFilter(k)} variant={filter === k ? "default" : "outline"}>
              {k} {rows && k !== "all" ? `(${rows.filter((r) => r.verdict === k).length})` : rows && k === "all" ? `(${rows.length})` : ""}
            </Button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="tick-label !text-muted-foreground mr-1">Stage</span>
          {(["all", "new", "viewed", "contacted", "handled"] as const).map((k) => (
            <Button key={k} size="sm" onClick={() => setStatusFilter(k)} variant={statusFilter === k ? "invert" : "secondary"}>
              {k}{rows && k !== "all" ? ` (${rows.filter((r) => r.status === k).length})` : ""}
            </Button>
          ))}
        </div>

        {error && (
          <div className="mt-6 border border-primary p-4">
            <p className="text-xs text-primary">Error: {error}</p>
            <p className="mt-1 text-xs text-muted-foreground">Only the confirmed owner account can load enquiries. Public sign-up and admin claiming are disabled.</p>
            <Button variant="outline" className="mt-3" onClick={() => { setError(null); setRows(null); load(); }}>
              Retry
            </Button>
          </div>
        )}

        {!rows ? (
          <div className="mt-16" role="status" aria-live="polite"><DotLoader label="Loading bookings" /></div>
        ) : filtered.length === 0 ? (
          <div className="mt-16 border border-dashed border-border p-8 text-center">
            <p className="tick-label">[ EMPTY ]</p>
            <p className="mt-3 text-sm text-muted-foreground">
              {rows.length === 0
                ? "No bookings yet. Enquiries from the intake form will land here."
                : "No bookings match these filters."}
            </p>
            {rows.length > 0 && (
              <Button variant="outline" className="mt-4" onClick={() => { setFilter("all"); setStatusFilter("all"); }}>
                Clear filters
              </Button>
            )}
          </div>
        ) : (
          <div className="mt-8 grid gap-3">
            {filtered.map((b) => {
              const open = openId === b.id;
              const Icon = b.verdict === "fit" ? Check : b.verdict === "adjust" ? AlertTriangle : ShieldAlert;
              return (
                <Card key={b.id} className="rounded-none border-border bg-background/60 py-0 shadow-none">
                  <button onClick={() => openRow(b)} className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-3 text-left hover:bg-foreground/5">
                    <Badge variant={b.verdict === "fit" ? "secondary" : b.verdict === "adjust" ? "destructive" : "default"}>
                      <Icon /> {b.verdict} · {b.score}
                    </Badge>
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm uppercase">{b.name} <span className="text-muted-foreground">— {b.service}</span></p>
                      <p className="truncate text-xs text-muted-foreground">{b.email} · {b.budget ?? "—"} · {b.timeline ?? "—"}</p>
                    </div>
                    <span className="flex items-center gap-2">
                      <Badge variant="outline" className={`hidden sm:inline-flex ${STATUS_META[b.status].cls}`}>{STATUS_META[b.status].label}</Badge>
                      <span className={`inline-flex items-center gap-1 border px-2 py-1 text-[10px] uppercase tracking-[0.18em] ${b.approved ? "border-foreground text-foreground" : "border-border text-muted-foreground"}`}>
                        {b.approved ? <Unlock className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                      </span>
                      <span className="tick-label !text-muted-foreground">{new Date(b.created_at).toLocaleDateString()}</span>
                    </span>
                  </button>

                  {open && (
                    <div className="border-t border-border px-4 py-4 text-sm">
                      {b.company && <Row k="Company" v={b.company} />}
                      {b.scope && <Row k="Scope" v={b.scope} />}
                      {b.red_flags && b.red_flags.length > 0 && (
                        <div className="mt-3">
                          <p className="tick-label">Red flags</p>
                          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                            {b.red_flags.map((f, i) => <li key={i}>• {f}</li>)}
                          </ul>
                        </div>
                      )}
                      <Collapsible className="mt-3">
                        <CollapsibleTrigger className="tick-label cursor-pointer hover:!text-foreground">Full answers +</CollapsibleTrigger>
                        <CollapsibleContent>
                        <pre className="mt-2 overflow-auto border border-border bg-foreground/5 p-3 text-[11px] text-foreground/80">{JSON.stringify(b.answers, null, 2)}</pre>
                        </CollapsibleContent>
                      </Collapsible>

                      <div className="mt-4 border border-border p-3">
                        <p className="tick-label">Lifecycle</p>
                        <div className="mt-3 grid gap-2 sm:grid-cols-4">
                          <Stamp k="Created" v={fmt(b.created_at)} />
                          <Stamp k="Viewed" v={fmt(b.viewed_at)} />
                          <Stamp k="Contacted" v={fmt(b.contacted_at)} />
                          <Stamp k="Handled" v={fmt(b.handled_at)} />
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {(["new", "viewed", "contacted", "handled"] as const).map((st) => (
                            <Button key={st} size="sm" onClick={() => setStatus(b, st)} variant={b.status === st ? "invert" : "secondary"}>
                              {st === "viewed" ? <Eye className="h-3 w-3" /> : st === "contacted" ? <PhoneCall className="h-3 w-3" /> : st === "handled" ? <Check className="h-3 w-3" /> : null}
                              {st}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border border-border p-3">
                        <div>
                          <p className="tick-label">Credential access</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {b.approved ? "Approved — cleared to receive your WhatsApp / Zoom details." : "Locked — client cannot see your contact channels."}
                          </p>
                        </div>
                        <Button onClick={() => toggleApproved(b)} variant={b.approved ? "invert" : "outline-primary"}>
                          {b.approved ? <><Unlock className="h-3 w-3" /> Approved</> : <><Lock className="h-3 w-3" /> Approve access</>}
                        </Button>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <Button asChild variant="invert">
                          <a href={waLink(b)} target="_blank" rel="noreferrer" onClick={() => setStatus(b, "contacted")}>
                            <MessageCircle /> Send to WhatsApp
                          </a>
                        </Button>
                        <Button variant="outline" onClick={() => savePdf(b)} disabled={pdfId === b.id}>
                          {pdfId === b.id ? <DotLoader /> : <FileDown className="h-3 w-3" />} Download PDF
                        </Button>
                        <Button asChild variant="outline">
                          <a href={`mailto:${b.email}?subject=Re: ${encodeURIComponent(b.service)} inquiry`}>Reply by email</a>
                        </Button>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function Stamp({ k, v }: { k: string; v: string }) {
  return (
    <div className="border border-border/60 p-2">
      <p className="tick-label !text-[9px]">{k}</p>
      <p className="mt-1 text-[11px] text-foreground/80">{v}</p>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="mt-2 grid grid-cols-[120px_1fr] gap-3">
      <span className="tick-label">{k}</span>
      <span className="text-sm text-foreground/80">{v}</span>
    </div>
  );
}
