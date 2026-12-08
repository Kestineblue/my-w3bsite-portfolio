import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import { LazyBookingModal, preloadBookingModal } from "../components/site/LazyBookingModal";
import { Nav } from "../components/site/Nav";
import { SectionLabel } from "../components/site/SectionLabel";
import { Reveal } from "../components/site/Reveal";
import { Badge } from "../components/ui/badge";
import { projects } from "../lib/site-data";
import { SITE_URL } from "../lib/seo";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData, params }) => {
    const project = loaderData?.project;
    const title = project ? `${project.title} | ${project.category} Case Study — Kestine Andrew's` : "Case Study — Kestine Andrew's";
    const image = project?.cover ? `${SITE_URL}${project.cover}` : null;
    return {
      meta: [
        { title },
        { name: "description", content: project?.summary ?? "Selected case study by Kestine Andrew's." },
        { property: "og:title", content: title },
        { property: "og:description", content: project?.summary ?? "Selected case study by Kestine Andrew's." },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `${SITE_URL}/work/${params.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
        ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/work/${params.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-dvh bg-background"><Nav /><main className="mx-auto max-w-[1400px] px-8 pt-40 text-center"><p className="tick-label">[NOT FOUND]</p><h1 className="display-xl mt-4">Case Study Missing</h1><p className="mt-4 text-sm text-muted-foreground">This project does not exist or has been retired.</p><Link to="/" className="mt-8 inline-block border border-foreground px-6 py-3 text-xs uppercase tracking-[0.2em]">← Return Home</Link></main></div>
  ),
  component: CaseStudy,
});

function CaseStudy() {
  const { project } = Route.useLoaderData();
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  useEffect(() => { preloadBookingModal(); }, []);
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Nav onBook={() => setEnquiryOpen(true)} />
      {enquiryOpen && (
        <Suspense fallback={null}>
          <LazyBookingModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
        </Suspense>
      )}
      <main className="pt-20">
        <section className="border-b border-border blueprint">
          <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
            <Link to="/" search={{ enquiry: undefined }} className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /> All Work</Link>
            <div className="mt-10 flex items-center justify-between gap-4 border-b border-border pb-6">
              <p className="tick-label">[CASE STUDY {project.num}]</p>
              <Badge variant="outline">{project.status}</Badge>
            </div>
            <Reveal><h1 className="display-xl mt-10">{project.title}</h1></Reveal>
            <Reveal delay={0.1}><p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{project.summary}</p></Reveal>
          </div>
        </section>

        {project.cover && (
          <section className="border-b border-border">
            <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16">
              <div className="aspect-[16/9] overflow-hidden border border-border bg-surface">
                <img src={project.cover} alt={project.coverAlt ?? `${project.title} case study cover`} width={1600} height={900} className="h-full w-full object-contain" />
              </div>
            </div>
          </section>
        )}

        <section className="border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24">
            <SectionLabel id="CASE / BRIEF">The Brief</SectionLabel>
            <div className="mt-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <Reveal>
                <dl className="grid gap-px bg-border text-sm">
                  {[["Client", project.brief.client], ["Scope", project.brief.scope], ...(project.brief.stack ? [["Stack", project.brief.stack]] : [])].map(([key, value]) => (
                    <div key={key} className="bg-background px-5 py-4"><dt className="tick-label">{key}</dt><dd className="mt-2 leading-relaxed">{value}</dd></div>
                  ))}
                </dl>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  <p>{project.brief.body}</p>
                  {project.brief.challenge && <p><strong className="text-foreground">Challenge: </strong>{project.brief.challenge}</p>}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {(project.brief.whatIDid || project.brief.keyChoices) && (
          <section className="border-b border-border bg-surface">
            <div className={`mx-auto grid max-w-[1400px] gap-px bg-border ${project.brief.whatIDid && project.brief.keyChoices ? "md:grid-cols-2" : ""}`}>
              {project.brief.whatIDid && <InfoBlock number="01" title="What I did" body={project.brief.whatIDid} />}
              {project.brief.keyChoices && <InfoBlock number="02" title="Key choices" body={project.brief.keyChoices} />}
            </div>
          </section>
        )}

        {project.brief.features && (
          <section className="border-b border-border bg-surface">
            <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24">
              <SectionLabel id="CASE / STATUS">What works now</SectionLabel>
              <ul className="mt-10 grid gap-px bg-border sm:grid-cols-2">
                {project.brief.features.map((feature, index) => <li key={feature} className="bg-background p-6 text-sm leading-relaxed"><span className="tick-label mr-3">[{String(index + 1).padStart(2, "0")}]</span>{feature}</li>)}
              </ul>
              <p className="mt-6 text-sm text-muted-foreground">Payment integrations are in test mode. Screenshots and a demo login are still to be added.</p>
            </div>
          </section>
        )}

        {project.gallery.length > 0 && (
          <section className="border-b border-border">
            <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24">
              <SectionLabel id="CASE / WORK">Selected Work</SectionLabel>
              <div className="mt-10 grid gap-px bg-border sm:grid-cols-2">
                {project.gallery.map((item, index) => (
                  <Reveal key={item.url} delay={(index % 2) * 0.05} className="bg-background">
                    <figure className="flex h-full flex-col">
                      <div className="aspect-[4/3] overflow-hidden bg-surface">
                        {item.kind === "video" ? (
                          <video src={item.url} controls playsInline preload="metadata" className="h-full w-full object-contain" aria-label={`${project.title} — ${item.caption}`} />
                        ) : (
                          <img src={item.url} alt={`${project.title} — ${item.caption}`} loading="lazy" decoding="async" className="h-full w-full object-contain" />
                        )}
                      </div>
                      <figcaption className="flex items-center justify-between gap-4 border-t border-border p-5"><span className="text-xs text-muted-foreground">{item.caption}</span><span className="tick-label">[{String(index + 1).padStart(2, "0")}]</span></figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6 px-5 py-16 sm:px-8 sm:py-24">
            <h2 className="display-lg max-w-2xl">Have a project in mind?</h2>
            <button type="button" onClick={() => { window.__lovableEvents?.track?.("project.enquiry_button_clicked", { source: "case_study" }); setEnquiryOpen(true); }} className="group inline-flex items-center gap-3 border border-primary-foreground bg-primary-foreground px-6 py-4 text-xs uppercase tracking-[0.22em] text-primary hover:border-background hover:bg-background hover:text-foreground">
              Start your enquiry <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

function InfoBlock({ number, title, body }: { number: string; title: string; body: string }) {
  return (
    <Reveal className="bg-background p-8 sm:p-12">
      <p className="tick-label">[{number}]</p>
      <h2 className="mt-6 font-display text-2xl font-bold uppercase">{title}</h2>
      <p className="mt-5 text-base leading-relaxed text-muted-foreground">{body}</p>
    </Reveal>
  );
}
