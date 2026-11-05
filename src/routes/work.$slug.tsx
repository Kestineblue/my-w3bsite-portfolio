import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Nav } from "../components/site/Nav";
import { SectionLabel } from "../components/site/SectionLabel";
import { Reveal } from "../components/site/Reveal";
import { projects } from "../lib/site-data";
import { SITE_URL } from "../lib/seo";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData, params }) => ({
    meta: [
      { title: `${loaderData?.project.title ?? "Case Study"} | ${loaderData?.project.category ?? "Selected Work"} — Kestine Andrew's` },
      { name: "description", content: loaderData?.project.summary ?? "Case study" },
      { property: "og:title", content: `${loaderData?.project.title ?? "Selected Work"} — Kestine Andrew's Case Study` },
      { property: "og:description", content: loaderData?.project.summary ?? "" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(loaderData?.project.cover.startsWith("https://") ? [
        { property: "og:image", content: loaderData.project.cover },
        { name: "twitter:image", content: loaderData.project.cover },
      ] : []),
      { property: "og:url", content: `${SITE_URL}/work/${params.slug}` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/work/${params.slug}` }],
  }),
  notFoundComponent: () => (
    <div className="min-h-dvh bg-background"><Nav /><main className="mx-auto max-w-[1400px] px-8 pt-40 text-center"><p className="tick-label">[ NOT FOUND ]</p><h1 className="display-xl mt-4">Case Study Missing</h1><p className="mt-4 text-sm text-muted-foreground">This project doesn't exist or has been retired.</p><Link to="/" className="mt-8 inline-block border border-foreground px-6 py-3 text-xs uppercase tracking-[0.2em]">← Return Home</Link></main></div>
  ),
  errorComponent: () => (
    <div className="min-h-dvh bg-background"><Nav /><main className="mx-auto max-w-[1400px] px-8 pt-40 text-center"><p className="tick-label">[ SYSTEM / FAULT ]</p><h1 className="display-xl mt-4">Case Study Failed To Load</h1><Link to="/" className="mt-8 inline-block border border-foreground px-6 py-3 text-xs uppercase tracking-[0.2em]">← Return Home</Link></main></div>
  ),
  component: CaseStudy,
});

const blocks = [
  { id: "CS/01", title: "Challenge",   body: "What was at stake, what was unclear, and what success had to look like before any work began." },
  { id: "CS/02", title: "Research",    body: "Stakeholder interviews, market and competitor mapping, audit of existing systems and a clear definition of constraints." },
  { id: "CS/03", title: "Strategy",    body: "A written direction — positioning, voice, audience, technical posture — that every later decision had to defend." },
  { id: "CS/04", title: "Design",      body: "Visual system, typography, layout grids, motion language and the editorial rhythm of the final surfaces." },
  { id: "CS/05", title: "Development", body: "Production engineering: architecture, performance budget, accessibility, deployment and the operating handover." },
  { id: "CS/06", title: "Outcome",     body: "Measured results, qualitative impact and the parts of the system designed to keep compounding." },
];

function CaseStudy() {
  const { project } = Route.useLoaderData();
  return (
    <div className="min-h-dvh bg-background">
      <Nav />
      <main className="pt-24">
        <section className="border-b border-border blueprint">
          <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
            <Link to="/" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-primary">
              <ArrowLeft className="h-4 w-4" /> All Work
            </Link>
            <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
              <p className="tick-label">[CASE STUDY · {project.num}] · {project.category} · {project.year}</p>
              <p className="tick-label">CLIENT — CONFIDENTIAL</p>
            </div>
            <Reveal>
              <h1 className="display-xl mt-10">{project.title}</h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-2xl text-base text-muted-foreground sm:text-lg">{project.summary}</p>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="group mt-8 inline-flex items-center gap-3 border border-foreground px-6 py-4 text-[11px] uppercase tracking-[0.22em] hover:bg-foreground hover:text-background">
                  Visit Live Site <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </Reveal>
          </div>
        </section>

        <section className="border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8">
            <div className="relative aspect-[16/8] w-full overflow-hidden border border-border" style={{ backgroundColor: "#1B1B1B" }}>
              <img src={project.cover} alt={`${project.title} — ${project.category} case study cover`} width={1600} height={1000} decoding="async" className="h-full w-full object-cover" />
              <div className="pointer-events-none absolute inset-0 opacity-30 blueprint mix-blend-overlay" />
            </div>

          </div>
        </section>

        {project.brief && (
          <section className="border-b border-border">
            <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8">
              <SectionLabel id="CASE / BRIEF" right="PROJECT BRIEF">The Brief</SectionLabel>
              <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
                <Reveal>
                  <dl className="grid gap-px bg-border text-sm">
                    {[
                      ["Client", project.brief.client],
                      ["Scope", project.brief.scope],
                      ["Timeline", project.brief.timeline],
                      ["Role", project.brief.role],
                      ["Stack", project.brief.stack],
                    ].map(([k, v]) => (
                      <div key={k} className="flex flex-wrap items-baseline justify-between gap-3 bg-background px-5 py-4">
                        <dt className="tick-label">{k}</dt>
                        <dd className="text-right">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{project.brief.body}</p>
                </Reveal>
              </div>
            </div>
          </section>
        )}


        {project.gallery && project.gallery.length > 0 && (
          <section className="border-b border-border">
            <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8">
              <SectionLabel id="CASE / ARTIFACTS" right={`${String(project.gallery.length).padStart(2, "0")} ITEMS`}>Selected Artifacts</SectionLabel>
              <div className="mt-12 grid gap-px bg-border sm:grid-cols-2">
                {project.gallery.map((g: { url: string; caption: string }, i: number) => (
                  <Reveal key={g.url} delay={(i % 2) * 0.05} className="bg-background">
                    <figure className="flex h-full flex-col">
                      <div className="aspect-[4/3] w-full overflow-hidden" style={{ backgroundColor: "#1B1B1B" }}>
                        <img src={g.url} alt={`${project.title} — ${g.caption}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]" />
                      </div>
                      <figcaption className="flex items-center justify-between gap-4 border-t border-border p-5">
                        <span className="text-xs text-muted-foreground">{g.caption}</span>
                        <span className="tick-label">[{String(i + 1).padStart(2, "0")}]</span>
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8">
            <SectionLabel id="CASE / STRUCTURE" right="06 BLOCKS">Anatomy</SectionLabel>
            <div className="mt-12 grid gap-px bg-border md:grid-cols-2">
              {blocks.map((b, i) => (
                <Reveal key={b.id} delay={(i % 2) * 0.05} className="bg-background p-8 sm:p-10">
                  <p className="tick-label">[{b.id}]</p>
                  <h3 className="mt-6 font-display text-2xl font-bold uppercase">{b.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{b.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {project.testimonial && (
          <section className="border-b border-border bg-surface">
            <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8">
              <SectionLabel id="CASE / TESTIMONIAL" right="CLIENT WORD">What They Said</SectionLabel>
              <Reveal>
                <blockquote className="mt-12 max-w-4xl border-l-2 border-primary pl-6 font-display text-2xl uppercase leading-tight sm:text-3xl">
                  “{project.testimonial.quote}”
                </blockquote>
                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border pt-6">
                  <p className="font-display text-sm uppercase tracking-[0.12em]">{project.testimonial.author}</p>
                  <span className="tick-label">{project.testimonial.role}</span>
                </div>
              </Reveal>
            </div>
          </section>
        )}


        <section className="border-b border-border bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6 px-5 py-16 sm:px-8 sm:py-24">
            <h2 className="display-lg max-w-2xl">Want a system like this?</h2>
            <Link to="/" search={{ book: "1" }} onClick={() => window.__lovableEvents?.track?.("project.enquiry_button_clicked", { source: "case_study" })} className="group inline-flex items-center gap-3 border border-primary-foreground bg-primary-foreground px-6 py-4 text-xs uppercase tracking-[0.22em] text-primary hover:bg-background hover:text-foreground hover:border-background">
              Start A Project <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
