import { Link } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Plus, Mail, Calendar, Play } from "lucide-react";
import portrait from "../assets/portrait.jpg";
import { Nav } from "../components/site/Nav";
import { SectionLabel } from "../components/site/SectionLabel";
import { Reveal } from "../components/site/Reveal";
import { Counter } from "../components/site/Counter";
import {
  capabilities, projects, results, process, investment, faqs,
} from "../lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kestine Andrew's — Building Brands, Designing Systems, Shipping Software" },
      { name: "description", content: "Personal practice of Kestine Andrew's (Noteworthy Dev / Noteworthy Designer). Brand identity, web design, software engineering, motion and VR." },
      { property: "og:title", content: "Kestine Andrew's — Noteworthy Dev & Designer" },
      { property: "og:description", content: "Building brands. Designing systems. Shipping software." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Tick({ children }: { children: React.ReactNode }) {
  return <span className="tick-label">{children}</span>;
}

function Home() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Introduction />
        <SelectedWork />
        <Results />
        <Process />
        <Investment />
        <AboutMe />
        <Content />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border blueprint pt-24">
      <div className="pointer-events-none absolute inset-0">
        <Plus className="absolute left-8 top-24 h-3 w-3 text-muted-foreground/40" />
        <Plus className="absolute right-8 top-24 h-3 w-3 text-muted-foreground/40" />
        <Plus className="absolute bottom-8 left-8 h-3 w-3 text-muted-foreground/40" />
        <Plus className="absolute bottom-8 right-8 h-3 w-3 text-muted-foreground/40" />
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12 lg:pb-24 lg:pt-16">
        <div className="flex flex-col">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <Tick>[ INDEX / 00 — PERSONAL PRACTICE ]</Tick>
            <span className="tick-label hidden sm:block">EST. 2019 / EN</span>
          </div>

          <Reveal>
            <h1 className="display-xl mt-10">
              Building Brands.<br />
              Designing Systems.<br />
              <span className="text-primary">Shipping Software.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-10 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I help ambitious companies build stronger brands, better digital products,
              and scalable software solutions — designed, engineered and shipped with care.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#contact" className="group inline-flex items-center gap-3 border border-primary bg-primary px-6 py-4 text-xs uppercase tracking-[0.22em] text-primary-foreground transition hover:bg-foreground hover:border-foreground hover:text-background">
                <Calendar className="h-4 w-4" /> Book Discovery Call
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href="#work" className="group inline-flex items-center gap-3 border border-foreground px-6 py-4 text-xs uppercase tracking-[0.22em] text-foreground transition hover:bg-foreground hover:text-background">
                View Projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>

        </div>

        <Reveal delay={0.15} className="relative">
          <div className="relative aspect-[4/5] w-full border border-border bg-surface">
            <img src={portrait} alt="Halftone portrait of Kestine Andrew's" width={1024} height={1280} className="h-full w-full object-cover mix-blend-screen opacity-90 grayscale contrast-125" />
            <div className="absolute inset-0 ring-1 ring-inset ring-primary/30" />
            <div className="absolute -left-px -top-px flex items-center gap-2 bg-primary px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-primary-foreground">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-foreground" /> Available
            </div>
            <div className="absolute -bottom-px -right-px bg-foreground px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-background">
              K · A / 2026
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <Tick>SUBJECT — K. ANDREW'S</Tick>
            <Tick>K · A / 2026</Tick>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["NOTEWORTHY DEV", "BRAND IDENTITY", "WEB DEVELOPMENT", "SOFTWARE ENGINEERING", "MOBILE APPS", "MOTION — SOON", "NOTEWORTHY DESIGNER"];
  return (
    <div className="overflow-hidden border-b border-border bg-foreground py-3 text-background">
      <div className="flex animate-[scroll_38s_linear_infinite] gap-12 whitespace-nowrap [--gap:3rem] [animation-direction:normal]">
        {[...items, ...items, ...items].map((w, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-sm font-bold uppercase tracking-widest">
            {w} <Plus className="h-3 w-3 text-primary" />
          </span>
        ))}
      </div>
      <style>{`@keyframes scroll{from{transform:translateX(0)}to{transform:translateX(-33.333%)}}`}</style>
    </div>
  );
}

/* ---------- INTRODUCTION ---------- */
function Introduction() {
  return (
    <section id="introduction" className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 01" right="INTRODUCTION">Who · Why · What</SectionLabel>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal>
            <p className="font-display text-xs uppercase tracking-[0.22em] text-muted-foreground">A personal practice</p>
            <p className="mt-3 font-display text-xs uppercase tracking-[0.22em] text-primary">— operated like a studio</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="display-lg">
              I'm Kestine — a designer and software engineer who treats every project
              like infrastructure. <span className="text-muted-foreground">Strategy first, systems always, shipped with discipline.</span>
            </p>
            <p className="mt-10 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I build brands that earn trust, websites that move people to act, and software that quietly
              compounds value over years. The work is precise because the process is.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- ABOUT ME (bio + capabilities) ---------- */
function AboutMe() {
  return (
    <section id="about" className="border-b border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 02" right="ORIGIN · CAPABILITIES">About Me</SectionLabel>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal>
            <div className="sticky top-24 space-y-6">
              <p className="font-display text-xs uppercase tracking-[0.22em] text-muted-foreground">Practitioner</p>
              <p className="display-lg">Kestine Andrew's</p>
              <p className="text-sm text-muted-foreground">Designer · Engineer · Maker. Independent practice serving founders, studios and operators who care about how things are built.</p>
              <ul className="space-y-2 border-t border-border pt-6 text-sm">
                <li className="flex justify-between"><span className="tick-label">Discipline</span> <span>Design + Engineering</span></li>
                <li className="flex justify-between"><span className="tick-label">Modus</span> <span>Systems Thinking</span></li>
                <li className="flex justify-between"><span className="tick-label">Bias</span> <span>Execution</span></li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-8 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p><span className="text-foreground">It started with a pencil.</span> Drawing was the first system I learned — proportion, weight, repetition. Creativity wasn't a feeling, it was a craft you practiced.</p>
              <p>Graphic design was the natural next step. I learned how visual systems hold a brand together, how a single grid can produce a hundred consistent surfaces, how restraint reads as confidence.</p>
              <p><span className="text-foreground">Software was inevitable.</span> The same instincts — composition, hierarchy, repetition — translated cleanly into code. Components became my new typography; architecture became my new layout.</p>
              <p>Today I operate at the seam between the two: <span className="text-foreground">brands that ship as software</span>, software that earns trust like a brand.</p>
              <p className="border-l-2 border-primary pl-5 text-foreground">Attention to detail. Discipline. Execution. The same three things, every project.</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-24 flex items-center justify-between border-b border-border pb-4">
          <p className="tick-label flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 bg-primary" aria-hidden />
            [ CAPABILITIES / {capabilities.length.toString().padStart(2, "0")} ] What I Build
          </p>
          <p className="tick-label hidden sm:block">FIVE DISCIPLINES</p>
        </div>

        <div className="mt-8 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <Reveal key={c.code} delay={(i % 3) * 0.05} className="group relative flex flex-col bg-background p-8 transition-colors hover:bg-surface">
              <div className="flex items-center justify-between">
                <Tick>[{c.code}]</Tick>
                {c.upcoming ? (
                  <span className="border border-primary px-2 py-0.5 text-[9px] uppercase tracking-[0.22em] text-primary">Upcoming</span>
                ) : (
                  <Plus className="h-3 w-3 text-muted-foreground/60 transition group-hover:rotate-90 group-hover:text-primary" />
                )}
              </div>
              <h3 className="mt-8 font-display text-2xl font-bold uppercase leading-none">{c.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>

              <div className="mt-8 space-y-4 border-t border-border pt-6">
                <div>
                  <Tick>Outcomes</Tick>
                  <ul className="mt-2 space-y-1 text-sm">{c.outcomes.map((o) => <li key={o}>· {o}</li>)}</ul>
                </div>
                <div>
                  <Tick>Deliverables</Tick>
                  <ul className="mt-2 space-y-1 text-sm">{c.deliverables.map((o) => <li key={o}>· {o}</li>)}</ul>
                </div>
              </div>

              <a href="#contact" className="mt-8 inline-flex items-center justify-between border-t border-border pt-5 text-[11px] uppercase tracking-[0.22em] text-foreground transition group-hover:text-primary">
                {c.upcoming ? "Join the waitlist" : "Discuss this capability"} <ArrowUpRight className="h-4 w-4" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- SELECTED WORK ---------- */
function SelectedWork() {
  return (
    <section id="work" className="border-b border-border bg-foreground text-background">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex items-center justify-between border-b border-background/20 pb-4">
          <p className="tick-label flex items-center gap-3 !text-background/60">
            <span className="inline-block h-1.5 w-1.5 bg-primary" aria-hidden />
            [SECTION 03] Selected Work
          </p>
          <p className="tick-label hidden !text-background/60 sm:block">CASE STUDIES / {projects.length.toString().padStart(2, "0")}</p>
        </div>

        <div className="mt-12 grid gap-px bg-background/15 sm:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.05}>
              <Link to="/work/$slug" params={{ slug: p.slug }} className="group relative block bg-foreground p-8 transition-colors hover:bg-background hover:text-foreground sm:p-12">
                <div className="flex items-center justify-between text-background/60 group-hover:text-muted-foreground">
                  <Tick>[CASE STUDY · {p.num}]</Tick>
                  <Tick>{p.year}</Tick>
                </div>

                <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden border border-background/20 group-hover:border-border" style={{ background: `linear-gradient(135deg, ${p.color}, #1B1B1B)` }}>
                  <div className="absolute inset-0 mix-blend-overlay opacity-40 blueprint" />
                  <div className="absolute bottom-3 left-3 bg-background px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-foreground">{p.category}</div>
                </div>

                <div className="mt-8 flex items-end justify-between gap-6">
                  <div>
                    <h3 className="font-display text-3xl font-bold uppercase leading-none sm:text-4xl">{p.title}</h3>
                    <p className="mt-3 max-w-md text-sm text-background/70 group-hover:text-muted-foreground">{p.summary}</p>
                  </div>
                  <ArrowUpRight className="h-7 w-7 flex-none transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- RESULTS ---------- */
function Results() {
  return (
    <section id="results" className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 04" right="MEASURED / TO DATE">Results</SectionLabel>
        <div className="mt-12 grid grid-cols-2 gap-px bg-border lg:grid-cols-4">
          {results.map((r) => (
            <Reveal key={r.label} className="bg-background p-8 sm:p-10">
              <p className="display-xl !text-[clamp(3rem,7vw,6rem)] text-primary"><Counter value={r.value} /></p>
              <p className="mt-4 border-t border-border pt-4 text-xs uppercase tracking-[0.22em] text-muted-foreground">{r.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PROCESS ---------- */
function Process() {
  return (
    <section id="process" className="border-b border-border blueprint">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 05" right="WORKFLOW / 07 STEPS">Process</SectionLabel>
        <div className="mt-12 grid gap-px bg-border">
          {process.map((s) => (
            <Reveal key={s.step}>
              <div className="group grid grid-cols-[auto_1fr] items-center gap-6 bg-background px-2 py-8 transition-colors hover:bg-surface sm:grid-cols-[auto_1fr_auto] sm:gap-12 sm:px-6 sm:py-12">
                <p className="font-display text-5xl font-bold text-muted-foreground transition-colors group-hover:text-primary sm:text-7xl lg:text-8xl">
                  {s.step}
                </p>
                <div className="min-w-0">
                  <p className="tick-label">STEP {s.step}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase sm:text-3xl">{s.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{s.desc}</p>
                </div>
                <ArrowRight className="hidden h-6 w-6 text-muted-foreground transition group-hover:translate-x-2 group-hover:text-primary sm:block" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- INVESTMENT ---------- */
function Investment() {
  return (
    <section id="investment" className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 06" right="USD / FIXED SCOPE">Investment</SectionLabel>

        <div className="mt-12 overflow-hidden border border-border">
          {investment.map((row, i) => (
            <Reveal key={row.service}>
              <div className={`grid grid-cols-[1fr_auto] items-baseline gap-6 px-6 py-7 sm:grid-cols-[1.2fr_1fr_auto] sm:gap-10 sm:px-10 ${i ? "border-t border-border" : ""} hover:bg-surface transition-colors`}>
                <h3 className="font-display text-xl font-bold uppercase sm:text-2xl">{row.service}</h3>
                <p className="hidden text-sm text-muted-foreground sm:block">{row.note}</p>
                <p className="text-right font-display text-lg font-bold uppercase text-primary sm:text-xl">{row.range}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-xs uppercase tracking-[0.22em] text-muted-foreground">
          * Final pricing depends on project scope and complexity.
        </p>
      </div>
    </section>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section id="about" className="border-b border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 07" right="ORIGIN / TRAJECTORY">About</SectionLabel>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal>
            <div className="sticky top-24 space-y-6">
              <p className="font-display text-xs uppercase tracking-[0.22em] text-muted-foreground">Practitioner</p>
              <p className="display-lg">Kestine Andrew's</p>
              <p className="text-sm text-muted-foreground">Designer · Engineer · Maker. Independent practice serving founders, studios and operators who care about how things are built.</p>
              <ul className="space-y-2 border-t border-border pt-6 text-sm">
                <li className="flex justify-between"><span className="tick-label">Discipline</span> <span>Design + Engineering</span></li>
                <li className="flex justify-between"><span className="tick-label">Modus</span> <span>Systems Thinking</span></li>
                <li className="flex justify-between"><span className="tick-label">Bias</span> <span>Execution</span></li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-8 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p><span className="text-foreground">It started with a pencil.</span> Drawing was the first system I learned — proportion, weight, repetition. Creativity wasn't a feeling, it was a craft you practiced.</p>
              <p>Graphic design was the natural next step. I learned how visual systems hold a brand together, how a single grid can produce a hundred consistent surfaces, how restraint reads as confidence.</p>
              <p><span className="text-foreground">Software was inevitable.</span> The same instincts — composition, hierarchy, repetition — translated cleanly into code. Components became my new typography; architecture became my new layout.</p>
              <p>Today I operate at the seam between the two: <span className="text-foreground">brands that ship as software</span>, software that earns trust like a brand. Every decision is measured against a business outcome, and every detail is built like it will last for a decade.</p>
              <p className="border-l-2 border-primary pl-5 text-foreground">Attention to detail. Discipline. Execution. The same three things, every project.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- CONTENT / YouTube ---------- */
function Content() {
  const videos = [
    { t: "Designing An Identity System", len: "12:42", tag: "Brand" },
    { t: "Shipping A SaaS In 30 Days",   len: "18:05", tag: "Build" },
    { t: "Process Behind A Case Study",  len: "09:18", tag: "Process" },
  ];
  return (
    <section id="content" className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 08" right="YOUTUBE / COMING SOON">Documenting The Process</SectionLabel>

        <div className="mt-12 grid gap-px bg-border md:grid-cols-3">
          {videos.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.05}>
              <div className="group relative flex aspect-video flex-col justify-between bg-background p-6 transition-colors hover:bg-surface">
                <div className="absolute inset-0 -z-10 blueprint opacity-50" />
                <div className="flex items-center justify-between">
                  <Tick>[EP / {String(i + 1).padStart(2, "0")}]</Tick>
                  <Tick>{v.tag}</Tick>
                </div>
                <div className="self-start grid h-14 w-14 place-items-center border border-foreground transition group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <Play className="h-5 w-5" />
                </div>
                <div className="flex items-end justify-between gap-4">
                  <h3 className="font-display text-lg font-bold uppercase leading-tight">{v.t}</h3>
                  <span className="tick-label">{v.len}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-8">
          <p className="max-w-xl text-sm text-muted-foreground">A YouTube channel documenting the design, engineering and shipping of real projects. New episodes drop monthly.</p>
          <a href="#contact" className="inline-flex items-center gap-3 border border-foreground px-5 py-3 text-[11px] uppercase tracking-[0.22em] hover:bg-foreground hover:text-background">
            Subscribe <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  return (
    <section id="faq" className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 09" right="FREQUENTLY ASKED">FAQ</SectionLabel>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal>
            <p className="display-lg">Answers, before<br />the call.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="divide-y divide-border border-y border-border">
              {faqs.map((f, i) => (
                <li key={f.q}>
                  <details className="group">
                    <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 transition-colors hover:text-primary">
                      <span className="flex items-baseline gap-5">
                        <span className="tick-label w-10">Q/{String(i + 1).padStart(2, "0")}</span>
                        <span className="font-display text-lg font-bold uppercase sm:text-xl">{f.q}</span>
                      </span>
                      <Plus className="h-5 w-5 flex-none transition group-open:rotate-45" />
                    </summary>
                    <p className="pb-6 pl-[3.5rem] pr-8 text-sm text-muted-foreground">{f.a}</p>
                  </details>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
function Contact() {
  return (
    <section id="contact" className="relative border-b border-border bg-primary text-primary-foreground">
      <div className="absolute inset-0 opacity-30 mix-blend-overlay" aria-hidden>
        <div className="h-full w-full" style={{
          backgroundImage: "linear-gradient(to right, rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.18) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }} />
      </div>
      <div className="relative mx-auto max-w-[1400px] px-5 py-28 sm:px-8 sm:py-40">
        <div className="flex items-center justify-between border-b border-primary-foreground/30 pb-4">
          <p className="tick-label !text-primary-foreground/80 flex items-center gap-3">
            <span className="h-1.5 w-1.5 bg-primary-foreground" /> [SECTION 10] Contact
          </p>
          <p className="tick-label hidden !text-primary-foreground/80 sm:block">END / TRANSMISSION</p>
        </div>

        <Reveal>
          <h2 className="display-xl mt-10">
            Let's build something<br />that lasts.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-xl text-base text-primary-foreground/85 sm:text-lg">
            Tell me about your company, your timeline and what you want to build.
            Every project starts with a conversation.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-wrap gap-3">
            <a href="https://cal.com/" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 border border-primary-foreground bg-primary-foreground px-7 py-5 text-xs uppercase tracking-[0.22em] text-primary transition hover:bg-background hover:text-foreground hover:border-background">
              <Calendar className="h-4 w-4" /> Book A Call <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href="mailto:hello@noteworthy.dev" className="group inline-flex items-center gap-3 border border-primary-foreground px-7 py-5 text-xs uppercase tracking-[0.22em] text-primary-foreground transition hover:bg-primary-foreground hover:text-primary">
              <Mail className="h-4 w-4" /> Send Email <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-6 border-t border-primary-foreground/30 pt-8 sm:grid-cols-3">
          {[
            ["EMAIL", "hello@noteworthy.dev"],
            ["BOOKING", "Q3 — Q4 / 2026"],
            ["WORLDWIDE", "Async + weekly syncs"],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="tick-label !text-primary-foreground/70">{k}</p>
              <p className="mt-2 font-display text-sm uppercase">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-12 sm:px-8 sm:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-7 w-7 place-items-center bg-primary text-[10px] font-bold text-primary-foreground">K</span>
            <span className="font-display text-sm font-bold uppercase tracking-wider">Kestine Andrew's</span>
          </div>
          <p className="mt-4 max-w-sm text-xs text-muted-foreground">Noteworthy Dev · Noteworthy Designer. Personal practice operating like a studio.</p>
        </div>
        <div>
          <p className="tick-label">Practice</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#capabilities" className="hover:text-primary">Capabilities</a></li>
            <li><a href="#work" className="hover:text-primary">Work</a></li>
            <li><a href="#process" className="hover:text-primary">Process</a></li>
          </ul>
        </div>
        <div>
          <p className="tick-label">Studio</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#investment" className="hover:text-primary">Investment</a></li>
            <li><a href="#about" className="hover:text-primary">About</a></li>
            <li><a href="#faq" className="hover:text-primary">FAQ</a></li>
          </ul>
        </div>
        <div>
          <p className="tick-label">Elsewhere</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="mailto:hello@noteworthy.dev" className="hover:text-primary">Email</a></li>
            <li><a href="#" className="hover:text-primary">YouTube</a></li>
            <li><a href="#" className="hover:text-primary">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-5 py-5 sm:px-8">
          <p className="tick-label">© {new Date().getFullYear()} KESTINE ANDREW'S — ALL SYSTEMS RESERVED</p>
          <p className="tick-label">v1.0.0 / BUILD STABLE</p>
        </div>
      </div>
    </footer>
  );
}
