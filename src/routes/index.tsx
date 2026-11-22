import { Link, createFileRoute } from "@tanstack/react-router";

import { ArrowUpRight, ArrowRight, Plus, Mail, Calendar, Play } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import portrait from "../assets/portrait.jpg";
import wordmarkRed from "../assets/wordmark-red.png.asset.json";
import { Nav } from "../components/site/Nav";
import { SectionLabel } from "../components/site/SectionLabel";
import { Reveal } from "../components/site/Reveal";
import { TextReveal } from "../components/site/TextReveal";
import { DotGridWave } from "../components/site/DotGridWave";
import { Counter } from "../components/site/Counter";
const BookingModal = lazy(() => import("../components/site/BookingModal").then((m) => ({ default: m.BookingModal })));
import { LiteYouTube } from "../components/site/LiteYouTube";
import { Button } from "../components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { SITE_URL } from "../lib/seo";

import {
  capabilities, projects, results, process, faqs, testimonials,
} from "../lib/site-data";


export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { book?: string } => ({
    book: typeof search.book === "string" ? search.book : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Kestine Andrew's | Brand Design & Software Development" },
      { name: "description", content: "Brand identity design, custom websites, mobile apps and business software by Kestine Andrew's. SEO and paid ads for your next launch. Discuss your project." },
      { property: "og:title", content: "Kestine Andrew's | Brand Design & Software Development" },
      { property: "og:description", content: "Build a clearer brand, a useful product or a better business workflow. Explore five project-focused services and selected work." },
      { name: "twitter:title", content: "Kestine Andrew's | Brand Design & Software Development" },
      { name: "twitter:description", content: "Brand identity, websites, mobile apps, custom software, SEO and paid ads. Explore the work and discuss your project." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${SITE_URL}/` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Design and development services by Kestine Andrew's",
        itemListElement: capabilities.map((service, index) => ({
          "@type": "ListItem", position: index + 1,
          item: { "@type": "Service", name: service.title, description: service.desc,
            provider: { "@type": "Person", name: "Kestine Andrew's" },
            url: `${SITE_URL}/#about` },
        })),
      }),
    }],
  }),
  component: Home,
});

function Tick({ children }: { children: React.ReactNode }) {
  return <span className="tick-label">{children}</span>;
}

function Home() {
  const search = Route.useSearch();
  const [bookingOpen, setBookingOpen] = useState(search.book === "1");
  useEffect(() => { if (search.book === "1") setBookingOpen(true); }, [search.book]);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Nav onBook={() => setBookingOpen(true)} />
      {bookingOpen && <Suspense fallback={null}><BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} /></Suspense>}
      <main id="main">
        <Hero onBook={() => { window.__lovableEvents?.track?.("project.enquiry_button_clicked", { source: "hero" }); setBookingOpen(true); }} />
        <Marquee />
        <SelectedWork />
        <AboutMe onBook={() => { window.__lovableEvents?.track?.("project.enquiry_button_clicked", { source: "services" }); setBookingOpen(true); }} />
        <Testimonials />

        <Process />
        <Content />
        <FAQ />
        <Contact onBook={() => { window.__lovableEvents?.track?.("project.enquiry_button_clicked", { source: "contact" }); setBookingOpen(true); }} />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- HERO ---------- */
function Hero({ onBook }: { onBook: () => void }) {
  const openBooking = onBook;
  return (
    <section className="relative isolate overflow-hidden border-b border-[#1B1B1B]/40 bg-[#F4011B] pt-24 text-[#E7E7E7]">
      <DotGridWave />

      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(to right, rgba(231,231,231,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(231,231,231,0.08) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
      </div>
      <div className="pointer-events-none absolute inset-0">
        <Plus className="absolute left-8 top-24 h-3 w-3 text-[#E7E7E7]/60" />
        <Plus className="absolute right-8 top-24 h-3 w-3 text-[#E7E7E7]/60" />
        <Plus className="absolute bottom-8 left-8 h-3 w-3 text-[#E7E7E7]/60" />
        <Plus className="absolute bottom-8 right-8 h-3 w-3 text-[#E7E7E7]/60" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 pt-10 sm:px-8 lg:pt-16">
        {/* Floating side cards (desktop) */}
        <div className="pointer-events-none absolute inset-0 hidden 2xl:block" aria-hidden="true">
          {projects.slice(0, 4).map((p, i) => {
            const pos = ["left-0 top-6 -rotate-3", "right-0 top-10 rotate-3", "-left-6 top-[22rem] rotate-2", "-right-6 top-[24rem] -rotate-2"][i];
            return (
              <div key={p.slug} className={`absolute w-52 border border-[#E7E7E7]/40 bg-[#1B1B1B] p-2 shadow-2xl ${pos}`}>
                <img src={p.cover} alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <div className="flex items-center justify-between px-1 pt-2 text-[0.62rem] uppercase tracking-[0.18em] text-[#E7E7E7]/80">
                  <span>{p.title}</span><span>{p.category}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
          <span className="border border-[#E7E7E7]/40 px-3 py-1 text-[0.72rem] uppercase tracking-[0.18em] text-[#E7E7E7]/85">PERSONAL PRACTICE · EST. 2022</span>

          <TextReveal
            as="h1"
            className="display-xl mt-8 text-[#E7E7E7]"
            lines={[
              "BUILDING SOFTWARE.",
              "CRAFTING BRANDS.",
              <span className="text-[#1B1B1B]">THROUGH SYSTEMS.</span>,
            ]}
            stagger={0.12}
          />

          <TextReveal
            as="p"
            className="mt-8 max-w-xl text-base leading-relaxed text-[#E7E7E7]/90 sm:text-lg"
            delay={0.35}
            stagger={0.06}
            duration={0.7}
            lines={[
              "Brand identity, websites, mobile apps and custom software.",
              "I turn business goals into products people can use.",
            ]}
          />

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button type="button" onClick={openBooking} variant="outline" className="glow-cta group h-auto rounded-none border-foreground bg-foreground px-6 py-4 text-xs uppercase tracking-[0.22em] text-background hover:border-background hover:bg-background hover:text-foreground">
                <Calendar className="h-4 w-4" /> Discuss Your Project
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
              <a href="#work" className="group inline-flex items-center gap-3 border border-[#E7E7E7] px-6 py-4 text-xs uppercase tracking-[0.22em] text-[#E7E7E7] transition hover:bg-[#E7E7E7] hover:text-[#1B1B1B]">
                View Projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Showcase panel straddling into the dark band */}
        <Reveal delay={0.3}>
          <div className="relative z-10 mx-auto mt-16 max-w-5xl border border-[#E7E7E7]/40 bg-[#1B1B1B] p-2 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#7C7C7C]/50 px-2 pb-2 text-[0.62rem] uppercase tracking-[0.18em] text-[#7C7C7C]">
              <span>SELECTED WORK / {projects[0]?.title}</span><span>{projects[0]?.category} · {projects[0]?.year}</span>
            </div>
            <img src={projects[0]?.cover} alt={`${projects[0]?.title} project preview`} className="mt-2 aspect-[16/8] w-full object-cover" />
          </div>
        </Reveal>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[#1B1B1B] sm:h-56" aria-hidden="true" />
    </section>
  );
}

function Marquee() {
  const items = ["NOTEWORTHY DEV", "BRAND IDENTITY", "\n", "WEB DEVELOPMENT", "SOFTWARE ENGINEERING", "MOBILE APPS", "SEO & ADS", "NOTEWORTHY DESIGNER"];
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

/* ---------- ABOUT ME (bio + capabilities) ---------- */
function AboutMe({ onBook }: { onBook: () => void }) {
  const openBooking = onBook;
  return (

    <section id="about" className="border-b border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 01" right="WHO · WHY · WHAT / CAPABILITIES">About Me</SectionLabel>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal>
            <div className="sticky top-24 space-y-6">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-border bg-foreground">
                <img src={portrait} alt="Portrait of Kestine Andrew" width={1024} height={1280} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </div>
              <p className="font-display text-xs uppercase tracking-[0.22em] text-muted-foreground">Personal practice</p>
              <p className="display-lg">Kestine Andrew's</p>
              <p className="text-sm text-muted-foreground">Independent engineer and designer. I build brands, websites and software for founders and established businesses.</p>
              <ul className="space-y-2 border-t border-border pt-6 text-sm">
                <li className="flex justify-between"><span className="tick-label">Discipline</span> <span>Engineering + Design</span></li>
                <li className="flex justify-between"><span className="tick-label">Modus</span> <span>Systems Thinking</span></li>
                <li className="flex justify-between"><span className="tick-label">Bias</span> <span>Execution</span></li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-8 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p className="display-lg !text-[clamp(2rem,4.5vw,4rem)] !leading-[0.98] text-foreground">
                EVERY PROJECT FOLLOWS 3 STEPS.
                <span className="text-muted-foreground">&nbsp;DISCOVERY FIRST. THEN STRATEGY. AND EXECUTION.</span>
              </p>
              <p>Your brand should be recognizable. Your software should solve a real problem. I bring design and engineering together to build both.</p>
              <p>
                <span className="text-foreground">Start with the problem.</span>&nbsp;We define your audience, goals and constraints before choosing the direction. You know what is being built and why.
              </p>
              <p>
                <span className="text-foreground">Build for the people using it.</span>&nbsp;I choose tools to suit the project, with attention to usability, security, performance and future maintenance.
              </p>
              <p className="border-l-2 border-primary pl-5 text-foreground">Detail. Strategy. Execution. For every project.</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-24 flex items-center justify-between border-b border-border pb-4">
          <p className="tick-label flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 bg-primary" aria-hidden />
            [ SERVICES / 03 ] PROJECT-FOCUSED SERVICES
          </p>
          <p className="tick-label hidden sm:block">FIVE DISCIPLINES</p>
        </div>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">Choose the service that matches your next step. Each project is scoped around your goals, with deliverables and a quote agreed before work begins.</p>
        <div className="mt-8 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <Reveal key={c.code} delay={(i % 3) * 0.05} className="group relative flex flex-col bg-background p-8 transition-colors hover:bg-surface">
              <div className="flex items-center justify-between">
                <Tick>{c.code.replace("C/", "")}</Tick>
                {c.upcoming ? (
                  <span className="border border-primary px-2 py-0.5 text-[9px] uppercase tracking-[0.22em] text-primary">Upcoming</span>
                ) : (
                  <Plus className="h-3 w-3 text-muted-foreground/60 transition group-hover:rotate-90 group-hover:text-primary" />
                )}
              </div>
              <h3 className="mt-8 font-display text-2xl font-bold uppercase leading-none">{c.title}</h3>
              <p className="mt-3 text-xs uppercase text-primary">{c.offer}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>

              <div className="mt-8 space-y-4 border-t border-border pt-6">
                <div>
                  <Tick>Best For</Tick>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.bestFor}</p>
                </div>
                <div>
                  <Tick>Project Focus</Tick>
                  <ul className="mt-2 space-y-1 text-sm">{c.outcomes.map((o) => <li key={o}>· {o}</li>)}</ul>
                </div>
                <div>
                  <Tick>Stack</Tick>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {c.stack.map((s) => (
                      <li key={s} className="border border-border px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{s}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <Button type="button" onClick={openBooking} variant="link" className="mt-auto h-auto justify-between whitespace-normal rounded-none border-t border-border px-0 pt-5 text-left text-[11px] uppercase text-foreground hover:no-underline group-hover:text-primary">
                {c.upcoming ? "Join the waitlist" : "Discuss Your Project"} <ArrowUpRight className="h-4 w-4" />
              </Button>

            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  const track = [...testimonials, ...testimonials];
  return (
    <section id="testimonials" className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 sm:pt-32">
          <SectionLabel id="SECTION 02" right="PAST CLIENTS">Testimonials</SectionLabel>
      </div>
      <div className="group mt-12 overflow-hidden pb-24 sm:pb-32">
        <div className="flex w-max gap-px bg-border animate-[t-scroll_46s_linear_infinite] group-hover:[animation-play-state:paused]">
          {track.map((t, i) => (
            <div
              key={`${t.projectSlug}-${i}`}
              className="flex h-full w-[86vw] flex-col bg-background p-8 sm:w-[520px] sm:p-10"
              aria-hidden={i >= testimonials.length}
            >
              <p className="tick-label">[{String((i % testimonials.length) + 1).padStart(2, "0")}]</p>
              <blockquote className="mt-6 whitespace-normal border-l-2 border-primary pl-5 text-base leading-relaxed text-foreground sm:text-lg">
                “{t.quote}”
              </blockquote>
              <div className="mt-auto flex items-end justify-between gap-4 border-t border-border pt-6">
                <div>
                  <p className="font-display text-sm uppercase tracking-[0.12em]">{t.author}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{t.role}</p>
                </div>
                <Link to="/work/$slug" params={{ slug: t.projectSlug }} className="tick-label inline-flex items-center gap-2 hover:text-primary">
                  {t.project} <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        <style>{`@keyframes t-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}@media (prefers-reduced-motion: reduce){.animate-\\[t-scroll_46s_linear_infinite\\]{animation:none}}`}</style>
      </div>

      {/* RESULTS — merged below testimonials */}
      <div id="results" className="border-t border-border">
        <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
          <SectionLabel id="SECTION 04" right="METRICS / TO DATE">Results</SectionLabel>
          <div className="mt-12 grid grid-cols-2 gap-px bg-border lg:grid-cols-4">
            {results.map((r) => (
              <Reveal key={r.label} className="bg-background p-8 sm:p-10">
                <p className="display-xl !text-[clamp(3rem,7vw,6rem)] text-primary"><Counter value={r.value} /></p>
                <p className="mt-4 border-t border-border pt-4 text-xs uppercase tracking-[0.22em] text-muted-foreground">{r.label}</p>
              </Reveal>
            ))}
          </div>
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
            [SECTION 01] SELECTED WORK
          </p>
          <p className="tick-label hidden !text-background/60 sm:block">CASE STUDIES / {projects.length.toString().padStart(2, "0")}</p>
        </div>

        <div className="mt-12 grid gap-px bg-background/15 sm:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.05}>
              <Link to="/work/$slug" params={{ slug: p.slug }} className="group relative block bg-foreground p-8 transition-colors hover:bg-background hover:text-foreground sm:p-12">
                <div className="flex items-center justify-between text-background/60 group-hover:text-muted-foreground">
                  <Tick>[CASE STUDY · {p.num.replace("P/", "")}]</Tick>
                  <Tick>{p.year}</Tick>
                </div>

                <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden border border-background/20 group-hover:border-border" style={{ backgroundColor: "#1B1B1B" }}>
                  <img src={p.cover} alt={`${p.title} — ${p.category} case study cover`} width={1600} height={1000} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                  <div className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-30 blueprint" />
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

/* ---------- PROCESS ---------- */
function Process() {
  return (
    <section id="process" className="border-b border-border blueprint">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 05" right="WORKFLOW">Process</SectionLabel>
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

/* ---------- CONTENT / YouTube ---------- */
function Content() {
  const videos: { t: string; len: string; tag: string; id?: string }[] = [
    { t: "Designing An Identity System", len: "12:42", tag: "Brand", id: "7fEcIr9Pcv4" },
    { t: "Shipping A SaaS In 30 Days",   len: "18:05", tag: "Build", id: "4lrLJbGa91Y" },
    { t: "Process Behind A Case Study",  len: "09:18", tag: "Process", id: "zGaT3ansmPI" },
  ];
  return (
    <section id="content" className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 08" right="YOUTUBE / COMING SOON">Documenting The Process</SectionLabel>

        <div className="mt-12 grid gap-px bg-border md:grid-cols-3">
          {videos.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.05}>
              <div className="group relative flex aspect-video flex-col justify-between bg-background p-6 transition-colors hover:bg-surface">
                {v.id ? (
                  <div className="absolute inset-0">
                    <LiteYouTube id={v.id} title={v.t} />
                  </div>
                ) : null}
                <div className="absolute inset-0 -z-10 blueprint opacity-50" />
                <div className={`flex items-center justify-between ${v.id ? "pointer-events-none relative z-10" : ""}`}>
                  <Tick>[EP / {String(i + 1).padStart(2, "0")}]</Tick>
                  <Tick>{v.tag}</Tick>
                </div>
                {v.id ? null : (
                  <div className="self-start grid h-14 w-14 place-items-center border border-foreground transition group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <Play className="h-5 w-5" />
                  </div>
                )}
                <div className={`flex items-end justify-between gap-4 ${v.id ? "pointer-events-none relative z-10 bg-background/70 p-2 backdrop-blur-sm" : ""}`}>
                  <h3 className="font-display text-lg font-bold uppercase leading-tight">{v.t}</h3>
                  <span className="tick-label">{v.len}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>


        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-8">
          <p className="max-w-xl text-sm text-muted-foreground">Design and development videos selected for reference.</p>
          <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 border border-foreground px-5 py-3 text-[11px] uppercase tracking-[0.22em] hover:bg-foreground hover:text-background">
            Explore YouTube <ArrowUpRight className="h-4 w-4" />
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
            <Accordion type="single" collapsible className="border-y border-border">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={f.q} className="border-border">
                  <AccordionTrigger className="gap-6 py-6 hover:text-primary hover:no-underline [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-foreground">
                    <span className="flex items-baseline gap-5">
                      <span className="tick-label w-10">Q/{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-lg font-bold uppercase sm:text-xl">{f.q}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pl-[3.5rem] pr-8 text-sm text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
function Contact({ onBook }: { onBook: () => void }) {
  const openBooking = onBook;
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
            <span className="h-1.5 w-1.5 bg-primary-foreground" /> [SECTION 9] CONTACT
          </p>
          <p className="tick-label hidden !text-primary-foreground/80 sm:block">END / TRANSMISSION</p>
        </div>

        <Reveal>
          <h2 className="display-xl mt-10">
            Let's build something<br />that lasts.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-xl text-base text-primary-foreground/85 sm:text-lg whitespace-pre-line">
            Tell me what you want to build, who it is for and what needs to change.
            {"\n"}I respond to enquiries within 24 hours.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-wrap gap-3">
            <Button type="button" onClick={openBooking} variant="outline" className="group h-auto rounded-none border-primary-foreground bg-primary-foreground px-7 py-5 text-xs uppercase text-primary hover:border-background hover:bg-background hover:text-foreground">
              <Calendar className="h-4 w-4" /> Start Your Enquiry <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
            <a href="mailto:mebunekestine23@gmail.com" className="group inline-flex items-center gap-3 border border-primary-foreground px-7 py-5 text-xs uppercase tracking-[0.22em] text-primary-foreground transition hover:bg-primary-foreground hover:text-primary">
              <Mail className="h-4 w-4" /> Send Email <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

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
          <img src={wordmarkRed.url} alt="Kestine Andrew's" className="h-9 w-auto object-contain" />
          <p className="mt-4 max-w-sm text-xs text-muted-foreground">Project-centered design and engineering.</p>
        </div>
        <div>
          <p className="tick-label">Practice</p>
          <ul className="mt-3 space-y-2 text-sm text-foreground/60">
            <li><a href="#about" className="hover:text-primary">About Me</a></li>
            <li><a href="#work" className="hover:text-primary">Work</a></li>
            <li><a href="#process" className="hover:text-primary">Process</a></li>
          </ul>
        </div>
        <div>
          <p className="tick-label">Studio</p>
          <ul className="mt-3 space-y-2 text-sm text-foreground/60">
            <li><a href="#results" className="hover:text-primary">Results</a></li>
            <li><a href="#contact" className="hover:text-primary">Contact</a></li>
            <li><a href="#faq" className="hover:text-primary">FAQ</a></li>
          </ul>
        </div>
        <div>
          <p className="tick-label">Socials</p>
          <ul className="mt-3 space-y-2 text-sm text-foreground/60">
            <li><a href="mailto:mebunekestine23@gmail.com" className="hover:text-primary">Email</a></li>
            <li><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="hover:text-primary">LinkedIn</a></li>
            <li><a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" className="hover:text-primary">TikTok</a></li>
            <li><a href="https://www.youtube.com/" target="_blank" rel="noreferrer" className="hover:text-primary">YouTube</a></li>
            <li><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="hover:text-primary">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-5 py-5 sm:px-8">
          <p className="tick-label">© {new Date().getFullYear()} KESTINE ANDREW'S — ALL SYSTEMS RESERVED</p>
          {/* Discreet owner entry point — looks like a build tag to visitors. */}
          <Link to="/auth" aria-label="Owner access" className="tick-label transition-colors hover:!text-primary">v1.0.0 / BUILD STABLE</Link>

        </div>
      </div>
    </footer>
  );
}
