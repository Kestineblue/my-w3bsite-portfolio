import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowRight, ArrowLeft, Check, AlertTriangle, ShieldAlert, Lock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { DotLoader } from "@/components/site/DotLoader";
import { notifyWhatsApp } from "@/lib/booking/notify.functions";
import formLogo from "@/assets/form-logo.png.asset.json";
import {
  SERVICES, evaluate,
  type BookingAnswers, type Eligibility, type ServiceKey,
} from "@/lib/booking/eligibility";



type Props = { open: boolean; onClose: () => void };

const STEPS = ["Service", "About You", "Project", "Budget & Time", "Working Style", "Review"] as const;

const empty: BookingAnswers = {
  service: "brand",
  name: "", email: "", phone: "", company: "",
  audience: "", problem: "",
  budget: 0, timelineWeeks: 0,
  scope: "", hasBrief: "partial",
  upfrontOk: "yes", trialWork: "no", isCrypto: "no",
  extra: "",
};

export function BookingModal({ open, onClose }: Props) {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<BookingAnswers>(empty);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<Eligibility | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("menu-open");
    return () => document.documentElement.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    if (open) { setStep(0); setA(empty); setResult(null); setSubmitted(false); setError(null); }
  }, [open]);

  const service = SERVICES.find((s) => s.key === a.service)!;
  const update = <K extends keyof BookingAnswers>(k: K, v: BookingAnswers[K]) => setA((p) => ({ ...p, [k]: v }));

  const canNext = () => {
    switch (step) {
      case 0: return !!a.service;
      case 1: return a.name.trim().length > 1 && /^.+@.+\..+$/.test(a.email) && a.phone.trim().length >= 7;
      case 2: return (a.problem?.trim().length ?? 0) >= 20;
      case 3: return a.budget > 0 && a.timelineWeeks > 0;
      case 4: return !!a.upfrontOk && !!a.trialWork && !!a.isCrypto;
      default: return true;
    }
  };

  const runEval = () => setResult(evaluate(a));

  const submit = async () => {
    setSubmitting(true); setError(null);
    const evalResult = result ?? evaluate(a);
    const { error: e } = await supabase.from("bookings").insert({
      name: a.name, email: a.email, company: a.company || null,
      service: service.label,
      budget: `$${a.budget.toLocaleString()}`,
      timeline: `${a.timelineWeeks} weeks`,
      scope: a.scope || a.problem || null,
      red_flags: evalResult.flags.map((f) => `[${f.level}] ${f.message}`),
      verdict: evalResult.verdict,
      score: evalResult.score,
      answers: JSON.parse(JSON.stringify(a)),
    });
    if (e) { setSubmitting(false); setError(e.message); return; }

    // Fire-and-forget owner ping; never blocks or fails the submission.
    try {
      await notifyWhatsApp({
        data: {
          name: a.name, email: a.email, phone: a.phone || null, company: a.company || null,
          service: service.label,
          budget: `$${a.budget.toLocaleString()}`,
          timeline: `${a.timelineWeeks} weeks`,
          verdict: evalResult.verdict,
          score: evalResult.score,
          flags: evalResult.flags.map((f) => `[${f.level}] ${f.message}`),
        },
      });
    } catch { /* notification is best-effort */ }

    setSubmitting(false);
    setSubmitted(true);

  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-stretch justify-center overflow-y-auto bg-[#1B1B1B]/90 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="intake-title"
      onKeyDown={(e) => { if (e.key === "Escape") onClose(); }}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="my-6 mx-4 flex w-full max-w-3xl flex-col border border-border bg-background text-foreground shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-3">
            <img src={formLogo.url} alt="Kestine Andrew's" className="h-8 w-auto" />
            <div>
              <p className="tick-label">[ INTAKE / DISCOVERY ]</p>
              <p id="intake-title" className="font-display text-xs uppercase tracking-[0.22em]">Book A Call</p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="p-1 text-muted-foreground hover:text-foreground"><X className="h-5 w-5" /></button>
        </div>


        {/* Progress */}
        {!submitted && !result && (
          <div className="grid grid-cols-6 border-b border-border">
            {STEPS.map((s, i) => (
              <div key={s} className={`px-2 py-2 text-center text-[10px] uppercase tracking-[0.18em] ${i === step ? "bg-foreground text-background" : i < step ? "text-foreground" : "text-muted-foreground"}`}>
                {String(i + 1).padStart(2, "0")}<span className="hidden sm:inline"> · {s}</span>
              </div>
            ))}
          </div>
        )}

        <div className="max-h-[70vh] overflow-y-auto px-6 py-8">
          <AnimatePresence mode="wait">
            {submitted ? (
              <Screen key="done">
                <p className="tick-label">[ TRANSMISSION SENT ]</p>
                <h3 className="mt-4 display-lg">Thanks, {a.name.split(" ")[0]}.</h3>
                <p className="mt-4 max-w-md text-sm text-muted-foreground">
                  {result?.verdict === "fit"
                    ? "You're a fit. Your submission is queued for review — once approved you'll receive my direct line and call link."
                    : result?.verdict === "adjust"
                    ? "Your inquiry was received. If you adjust the flagged items and reply, it can move to approval."
                    : "Your inquiry was received but isn't a fit right now. Best of luck with the build."}
                </p>

                <div className="mt-8 border border-primary bg-primary/10 p-5">
                  <p className="tick-label !text-primary">[ RESPONSE WINDOW ]</p>
                  <p className="mt-2 text-sm leading-relaxed">
                    Enquiry received. I respond within <span className="font-bold text-primary">12 hours</span> at{" "}
                    <span className="text-foreground">{a.email}</span> or <span className="text-foreground">{a.phone}</span>.
                  </p>
                </div>

                <div className="mt-6 border border-border bg-foreground/[0.03] p-5">
                  <p className="tick-label flex items-center gap-2">
                    <Lock className="h-3 w-3" /> [ CONTACT CHANNELS — LOCKED ]
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-muted-foreground">
                    <li className="flex items-center justify-between gap-4 border-b border-border/60 pb-2">
                      <span>WhatsApp direct line</span><span className="font-mono">•••• •• ••••</span>
                    </li>
                    <li className="flex items-center justify-between gap-4 border-b border-border/60 pb-2">
                      <span>Zoom discovery room</span><span className="font-mono">••••••••••</span>
                    </li>
                    <li className="flex items-center justify-between gap-4">
                      <span>Calendar slot</span><span className="font-mono">••••••••</span>
                    </li>
                  </ul>
                  <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground/80">
                    Channels unlock after manual approval.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/237680266954?text=${encodeURIComponent(`Hi Kestine — I just submitted an enquiry for ${service.label}. Name: ${a.name}. Budget: $${a.budget.toLocaleString()}, timeline: ${a.timelineWeeks} weeks.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="glow-cta inline-flex items-center gap-3 border border-primary bg-primary px-6 py-3 text-xs uppercase tracking-[0.22em] text-primary-foreground"
                  >
                    Confirm on WhatsApp <ArrowRight className="h-4 w-4" />
                  </a>
                  <button onClick={onClose} className="inline-flex items-center gap-3 border border-foreground bg-foreground px-6 py-3 text-xs uppercase tracking-[0.22em] text-background">Close <Check className="h-4 w-4" /></button>
                </div>
              </Screen>

            ) : result ? (
              <ResultScreen result={result} onBack={() => setResult(null)} onSubmit={submit} submitting={submitting} error={error} />
            ) : (
              <Screen key={`step-${step}`}>
                {step === 0 && (
                  <div>
                    <p className="tick-label">[ 01 / SERVICE ]</p>
                    <h3 className="mt-3 display-lg">What are we building?</h3>
                    <div className="mt-8 grid gap-3 sm:grid-cols-2">
                      {SERVICES.map((s) => (
                        <button key={s.key} onClick={() => update("service", s.key as ServiceKey)} className={`border p-4 text-left transition ${a.service === s.key ? "border-primary bg-primary/10" : "border-border hover:border-foreground"}`}>
                          <div className="flex items-center justify-between">
                            <p className="tick-label">{s.code}</p>
                            {s.upcoming && <span className="tick-label !text-primary">UPCOMING</span>}
                          </div>
                          <p className="mt-2 font-display text-sm uppercase">{s.label}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{s.short}</p>
                          <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">From ${s.minBudget.toLocaleString()} · {s.minWeeks}w minimum</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <p className="tick-label">[ 02 / ABOUT YOU ]</p>
                    <h3 className="mt-3 display-lg">Who's asking?</h3>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      <Field label="Name *" value={a.name} onChange={(v) => update("name", v)} />
                      <Field label="Email *" type="email" value={a.email} onChange={(v) => update("email", v)} />
                      <Field label="WhatsApp / Phone *" type="tel" value={a.phone} onChange={(v) => update("phone", v)} placeholder="e.g. +237 6XX XXX XXX" />
                      <Field label="Company / Project" value={a.company ?? ""} onChange={(v) => update("company", v)} />
                      <Field label="Who's the audience?" value={a.audience ?? ""} onChange={(v) => update("audience", v)} placeholder="e.g. B2B SaaS founders" />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <p className="tick-label">[ 03 / PROJECT ]</p>
                    <h3 className="mt-3 display-lg">The problem.</h3>
                    <p className="mt-3 text-sm text-muted-foreground">Written brief helps me price accurately. Bullet points work.</p>
                    <div className="mt-6 space-y-4">
                      <Field label={`What problem are you solving? * (min 20 chars — ${a.problem?.length ?? 0})`} textarea value={a.problem ?? ""} onChange={(v) => update("problem", v)} placeholder="What exists today, what's broken, what success looks like." />
                      <Field label="Rough scope / deliverables" textarea value={a.scope ?? ""} onChange={(v) => update("scope", v)} placeholder="e.g. logo, brand book, 5-page site" />
                      <Choice label="Do you have a written brief?" value={a.hasBrief} onChange={(v) => update("hasBrief", v as "yes" | "partial" | "no")} options={[["yes", "Yes"], ["partial", "Partial"], ["no", "Not yet"]]} />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <p className="tick-label">[ 04 / BUDGET & TIME ]</p>
                    <h3 className="mt-3 display-lg">Numbers.</h3>
                    <p className="mt-3 text-sm text-muted-foreground">Floor for {service.label}: ${service.minBudget.toLocaleString()} · {service.minWeeks} weeks min.</p>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <Field label="Budget (USD) *" type="number" value={a.budget ? String(a.budget) : ""} onChange={(v) => update("budget", parseInt(v || "0"))} placeholder="e.g. 5000" />
                      <Field label="Timeline (weeks) *" type="number" value={a.timelineWeeks ? String(a.timelineWeeks) : ""} onChange={(v) => update("timelineWeeks", parseInt(v || "0"))} placeholder={`min ${service.minWeeks}`} />
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <p className="tick-label">[ 05 / WORKING STYLE ]</p>
                    <h3 className="mt-3 display-lg">Ground rules.</h3>
                    <div className="mt-6 space-y-5">
                      <Choice label="50% deposit upfront to start?" value={a.upfrontOk} onChange={(v) => update("upfrontOk", v as "yes" | "maybe" | "no")} options={[["yes", "Yes"], ["maybe", "Maybe"], ["no", "No"]]} />
                      <Choice label="Are you expecting trial / spec work?" value={a.trialWork} onChange={(v) => update("trialWork", v as "yes" | "no")} options={[["no", "No"], ["yes", "Yes"]]} />
                      <Choice label="Is this a crypto / token project?" value={a.isCrypto} onChange={(v) => update("isCrypto", v as "yes" | "no")} options={[["no", "No"], ["yes", "Yes"]]} />
                      <Field label="Anything else I should know?" textarea value={a.extra ?? ""} onChange={(v) => update("extra", v)} />
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div>
                    <p className="tick-label">[ 06 / REVIEW ]</p>
                    <h3 className="mt-3 display-lg">Ready?</h3>
                    <p className="mt-3 text-sm text-muted-foreground">I'll evaluate against scope, budget, timeline and the working-style rules.</p>
                    <dl className="mt-6 grid gap-3 border border-border p-5 text-sm sm:grid-cols-2">
                      <Row k="Service" v={service.label} />
                      <Row k="Name" v={a.name} />
                      <Row k="Email" v={a.email} />
                      <Row k="Phone" v={a.phone} />
                      <Row k="Budget" v={`$${a.budget.toLocaleString()}`} />
                      <Row k="Timeline" v={`${a.timelineWeeks} weeks`} />
                      <Row k="Brief" v={a.hasBrief ?? "—"} />
                    </dl>
                  </div>
                )}
              </Screen>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {!submitted && !result && (
          <div className="flex items-center justify-between border-t border-border px-6 py-4">
            <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground disabled:opacity-30">
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            {step < STEPS.length - 1 ? (
              <button onClick={() => canNext() && setStep((s) => s + 1)} disabled={!canNext()} className="glow-cta inline-flex items-center gap-3 border border-foreground bg-foreground px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-background disabled:opacity-40">
                Next <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button onClick={runEval} className="glow-cta inline-flex items-center gap-3 border border-primary bg-primary px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-primary-foreground">
                Evaluate Fit <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}

function Screen({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
      {children}
    </motion.div>
  );
}

function Field({ label, value, onChange, type = "text", textarea, placeholder }: { label: string; value: string; onChange: (v: string) => void; type?: string; textarea?: boolean; placeholder?: string }) {
  const cls = "mt-2 w-full border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none";
  return (
    <label className="block">
      <span className="tick-label">{label}</span>
      {textarea ? (
        <textarea rows={4} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={cls} />
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={cls} />
      )}
    </label>
  );
}

function Choice<T extends string>({ label, value, onChange, options }: { label: string; value: T | undefined; onChange: (v: T) => void; options: [T, string][] }) {
  return (
    <div>
      <p className="tick-label">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map(([k, v]) => (
          <button key={k} onClick={() => onChange(k)} className={`border px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${value === k ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:border-foreground"}`}>{v}</button>
        ))}
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return <div className="flex items-center justify-between border-b border-border/50 pb-2"><span className="tick-label">{k}</span><span className="font-display text-xs uppercase">{v}</span></div>;
}

function ResultScreen({ result, onBack, onSubmit, submitting, error }: { result: Eligibility; onBack: () => void; onSubmit: () => void; submitting: boolean; error: string | null }) {
  const title = result.verdict === "fit" ? "You're a fit." : result.verdict === "adjust" ? "Close — a few adjustments." : "Not a fit right now.";
  const accent = result.verdict === "fit" ? "bg-foreground text-background" : result.verdict === "adjust" ? "bg-primary/10 border border-primary text-foreground" : "bg-primary text-primary-foreground";
  return (
    <Screen>
      <p className="tick-label">[ EVALUATION / VERDICT ]</p>
      <div className={`mt-4 inline-flex items-center gap-3 px-4 py-2 ${accent}`}>
        {result.verdict === "fit" ? <Check className="h-4 w-4" /> : result.verdict === "adjust" ? <AlertTriangle className="h-4 w-4" /> : <ShieldAlert className="h-4 w-4" />}
        <span className="text-[11px] uppercase tracking-[0.22em]">{title}</span>
      </div>
      <h3 className="mt-6 display-lg">Fit score: {result.score}/100</h3>
      <p className="mt-3 text-sm text-muted-foreground">Evaluated against the {result.service.label} floor (${result.service.minBudget.toLocaleString()} · {result.service.minWeeks} weeks minimum).</p>

      {result.flags.length > 0 && (
        <ul className="mt-6 space-y-3">
          {result.flags.map((f, i) => (
            <li key={i} className="border border-border p-4">
              <div className="flex items-start gap-3">
                <span className={`mt-0.5 grid h-5 w-5 place-items-center text-[10px] font-bold ${f.level === "red" ? "bg-primary text-primary-foreground" : "bg-foreground text-background"}`}>{f.level === "red" ? "!" : "?"}</span>
                <div>
                  <p className="text-sm">{f.message}</p>
                  {f.fix && <p className="mt-1 text-xs text-muted-foreground">Fix: {f.fix}</p>}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {error && <p className="mt-4 text-xs text-primary">Couldn't submit: {error}</p>}

      <div className="mt-8 flex flex-wrap gap-3">
        <button onClick={onBack} className="inline-flex items-center gap-2 border border-border px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-foreground hover:border-foreground">
          <ArrowLeft className="h-4 w-4" /> Adjust Answers
        </button>
        <button onClick={onSubmit} disabled={submitting} className="glow-cta inline-flex items-center gap-3 border border-primary bg-primary px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-primary-foreground disabled:opacity-70">
          {submitting ? <DotLoader tone="invert" label="Transmitting" /> : <><Check className="h-4 w-4" />{result.verdict === "declined" ? "Submit Anyway" : "Send Inquiry"}</>}
        </button>

      </div>
    </Screen>
  );
}
