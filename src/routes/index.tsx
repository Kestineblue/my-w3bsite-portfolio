import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import portrait from "../assets/portrait.jpg";
import wordmarkRed from "../assets/wordmark-red.png.asset.json";
import socialPreview from "../assets/social-preview.jpg.asset.json";
import { Nav } from "../components/site/Nav";
import { SectionLabel } from "../components/site/SectionLabel";
import { Reveal } from "../components/site/Reveal";
import { TextReveal } from "../components/site/TextReveal";
import { DotGridWave } from "../components/site/DotGridWave";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { SITE_URL } from "../lib/seo";
import { capabilities, projects, process, pricing, faqs, whoIHelp } from "../lib/site-data";

const BookingModal = lazy(() => import("../components/site/BookingModal").then((module) => ({ default: module.BookingModal })));
const DESCRIPTION = "Custom software, mobile apps and fast, SEO-ready websites for startups, SMEs and diaspora founders. Based in Cameroon, working worldwide. Send an inquiry.";
const SOCIAL_IMAGE = `${SITE_URL}${socialPreview.url}`;

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { enquiry?: string } => ({
    enquiry: typeof search.enquiry === "string" ? search.enquiry : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Kestine Andrew's | Full-Stack & Mobile Developer, Cameroon" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Kestine Andrew's | Full-Stack & Mobile Developer, Cameroon" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: SOCIAL_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Kestine Andrew's | Full-Stack & Mobile Developer, Cameroon" },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Design and development services by Kestine Andrew's",
        itemListElement: capabilities.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            name: service.title,
            description: service.desc,
            provider: { "@type": "Person", name: "Kestine Andrew's" },
            url: `${SITE_URL}/#services`,
          },
        })),
      }),
    }],
  }),
  component: Home,
});

function Home() {
  const search = Route.useSearch();
  const [enquiryOpen, setEnquiryOpen] = useState(search.enquiry === "1");
  useEffect(() => {
    if (search.enquiry === "1") setEnquiryOpen(true);
  }, [search.enquiry]);

  const openEnquiry = (source: string) => {
    window.__lovableEvents?.track?.("project.enquiry_button_clicked", { source });
    setEnquiryOpen(true);
  };

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Nav onBook={() => openEnquiry("navigation")} />
      {enquiryOpen && (
        <Suspense fallback={null}>
          <BookingModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
        </Suspense>
      )}
      <main id="main">
        <Hero onEnquire={() => openEnquiry("hero")} />
        <WhoIHelp />
        <Services onEnquire={() => openEnquiry("services")} />
        <SelectedWork />
        <Process />
        <Pricing onEnquire={() => openEnquiry("pricing")} />
        <AboutMe />
        <FAQ />
        <Contact onEnquire={() => openEnquiry("contact")} />
      </main>
      <Footer />
    </div>
  );
}

function Hero({ onEnquire }: { onEnquire: () => void }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-foreground/30 bg-primary text-primary-foreground">
      <DotGridWave />
      <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(231,231,231,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(231,231,231,0.08)_1px,transparent_1px)] bg-[size:56px_56px]" />
      </div>
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-24 lg:pt-36">
        <div className="relative z-10">
          <TextReveal
            as="p"
            className="tick-label !text-primary-foreground"
            lines={["Full-stack and mobile developer · Based in Cameroon, working worldwide"]}
          />
          <TextReveal
            as="h1"
            className="mt-7 font-display text-[clamp(2.55rem,5.4vw,5.5rem)] font-bold uppercase leading-[0.96] tracking-[-0.02em]"
            delay={0.08}
            lines={[
              "I help businesses",
              "run smoothly, get found",
              "with ease, and look",
              <span className="text-background">unforgettable.</span>,
            ]}
          />
          <TextReveal
            as="p"
            className="mt-7 max-w-2xl text-base leading-relaxed text-primary-foreground sm:text-lg"
            delay={0.3}
            lines={[
              "Custom software, mobile apps and fast, search-ready websites",
              "with a distinct brand identity, for growing businesses,",
              "startups and diaspora founders.",
            ]}
          />
          <Reveal delay={0.38}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button type="button" onClick={onEnquire} variant="outline" size="lg" className="glow-cta border-background bg-background text-foreground hover:border-primary-foreground hover:bg-primary-foreground">
                Send an inquiry <ArrowUpRight />
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <a href="#work">View projects <ArrowRight /></a>
              </Button>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.18} className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden border border-primary-foreground/50 bg-background shadow-2xl">
            <img
              src={portrait}
              alt="Kestine Andrew's, full-stack developer and brand designer"
              width={1024}
              height={1280}
              className="h-full w-full object-cover object-center"
              fetchPriority="high"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-primary-foreground/40 bg-background/90 px-4 py-3 text-primary-foreground">
              <span className="tick-label !text-primary-foreground">Kestine Andrew's</span>
              <span className="tick-label !text-primary-foreground">Cameroon · Worldwide</span>
            </div>
          </div>
          <Plus className="absolute -left-3 -top-3 h-5 w-5 text-primary-foreground" aria-hidden />
          <Plus className="absolute -bottom-3 -right-3 h-5 w-5 text-primary-foreground" aria-hidden />
        </Reveal>
      </div>
    </section>
  );
}

function WhoIHelp() {
  return (
    <section id="who-i-help" className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24">
        <SectionLabel id="SECTION 01">Who I work with</SectionLabel>
        <div className="mt-10 grid gap-px bg-border md:grid-cols-3">
          {whoIHelp.map((item, index) => (
            <Reveal key={item.num} delay={index * 0.05} className="bg-background p-7 sm:p-9">
              <p className="tick-label">[{item.num}]</p>
              <h2 className="mt-7 font-display text-2xl font-bold uppercase leading-tight">{item.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services({ onEnquire }: { onEnquire: () => void }) {
  return (
    <section id="services" className="border-b border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 02">Services</SectionLabel>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">Choose the service that matches your next step. Deliverables and a written quote are agreed before work begins.</p>
        <div className="mt-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-6">
          {capabilities.map((capability, index) => (
            <Reveal
              key={capability.code}
              delay={(index % 3) * 0.05}
              className={`group flex flex-col bg-background p-7 transition-colors hover:bg-surface sm:p-8 ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${index === capabilities.length - 1 ? "sm:col-span-2" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className="tick-label">{capability.code.replace("C/", "")}</span>
                <Plus className="h-3 w-3 text-muted-foreground transition group-hover:rotate-90 group-hover:text-primary" aria-hidden />
              </div>
              <h3 className="mt-8 font-display text-2xl font-bold uppercase leading-none">{capability.title}</h3>
              <p className="mt-3 text-xs uppercase text-primary">{capability.offer}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{capability.desc}</p>
              <div className="mb-9 mt-8 space-y-5 border-t border-border pt-6">
                <div>
                  <span className="tick-label">Best for</span>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{capability.bestFor}</p>
                </div>
                <ul className="space-y-1 text-sm text-foreground">{capability.outcomes.map((outcome) => <li key={outcome}>· {outcome}</li>)}</ul>
                <ul className="flex flex-wrap gap-1.5">
                  {capability.stack.map((item) => <li key={item} className="border border-border px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{item}</li>)}
                </ul>
              </div>
              <Button type="button" onClick={onEnquire} size="lg" className="glow-cta mt-auto w-full justify-between">
                Start your enquiry <ArrowUpRight />
              </Button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SelectedWork() {
  return (
    <section id="work" className="border-b border-border bg-foreground text-background">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="border-b border-background/30 pb-4">
          <p className="tick-label flex items-center gap-3 !text-background/80"><span className="h-1.5 w-1.5 bg-primary" />[SECTION 03] Selected Work</p>
        </div>
        <div className="mt-12 grid gap-px bg-background/20 sm:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 0.05} className={index === projects.length - 1 ? "sm:col-span-2" : ""}>
              <Link to="/work/$slug" params={{ slug: project.slug }} className="group block h-full bg-foreground p-6 transition-colors hover:bg-background hover:text-foreground sm:p-9">
                <div className="flex items-center justify-between gap-4">
                  <span className="tick-label !text-background/70 group-hover:!text-muted-foreground">[CASE STUDY · {project.num}]</span>
                  <Badge variant="outline" className="border-background/40 text-background group-hover:border-border group-hover:text-foreground">{project.status}</Badge>
                </div>
                {project.cover ? (
                  <div className="relative mt-7 aspect-[16/10] overflow-hidden border border-background/20 bg-background group-hover:border-border">
                    <img src={project.cover} alt={project.coverAlt ?? `${project.title} case study`} width={1600} height={1000} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]" />
                  </div>
                ) : (
                  <div className="blueprint mt-7 flex aspect-[16/5] items-end justify-between border border-background/20 bg-background p-7 text-primary-foreground">
                    <span className="font-display text-4xl font-bold sm:text-6xl">HAVEN</span>
                    <span className="tick-label !text-primary-foreground">BUILD IN PROGRESS</span>
                  </div>
                )}
                <div className="mt-7 flex items-end justify-between gap-6">
                  <div>
                    <h2 className="font-display text-3xl font-bold uppercase leading-none sm:text-4xl">{project.title}</h2>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-background/80 group-hover:text-muted-foreground">{project.summary}</p>
                  </div>
                  <ArrowUpRight className="h-7 w-7 shrink-0 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="border-b border-border blueprint">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 04">Process</SectionLabel>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {process.map((step) => (
            <Reveal key={step.step}>
              <div className="grid grid-cols-[3rem_1fr] gap-5 py-7 sm:grid-cols-[6rem_12rem_1fr] sm:items-center sm:gap-8 sm:px-4">
                <p className="font-display text-3xl font-bold text-primary sm:text-5xl">{step.step}</p>
                <h2 className="font-display text-xl font-bold uppercase sm:text-2xl">{step.title}</h2>
                <p className="col-start-2 text-sm leading-relaxed text-muted-foreground sm:col-start-3">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground">Scope changes are quoted as extra work.</p>
      </div>
    </section>
  );
}

function Pricing({ onEnquire }: { onEnquire: () => void }) {
  return (
    <section id="pricing" className="border-b border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 05">Starting prices</SectionLabel>
        <div className="mt-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-5">
          {pricing.map((item, index) => (
            <Reveal key={item.service} delay={index * 0.04} className="flex h-full flex-col bg-background p-6">
              <span className="tick-label">[{String(index + 1).padStart(2, "0")}]</span>
              <h2 className="mt-7 font-display text-xl font-bold uppercase">{item.service}</h2>
              <p className="mt-8 font-display text-2xl font-bold text-primary">{item.usd}</p>
              {item.fcfa && <p className="mt-2 text-sm text-foreground">{item.fcfa}</p>}
              <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">{item.note}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-border pt-7 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">Your written proposal confirms the scope, timeline and price before work begins.</p>
          <Button type="button" onClick={onEnquire}>Start your enquiry <ArrowUpRight /></Button>
        </div>
      </div>
    </section>
  );
}

function AboutMe() {
  return (
    <section id="about" className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 06">About Me</SectionLabel>
        <div className="mt-12 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="aspect-square overflow-hidden border border-border bg-foreground">
              <img src={portrait} alt="Kestine Andrew's, full-stack developer and brand designer" width={1024} height={1024} loading="lazy" decoding="async" className="h-full w-full scale-110 object-cover object-[center_20%]" />
            </div>
            <p className="display-lg mt-6">Kestine Andrew's</p>
            <p className="mt-3 text-sm text-muted-foreground">Independent engineer and designer. Based in Cameroon, working worldwide.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-7 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <h2 className="display-lg !text-[clamp(2rem,4.5vw,4rem)] text-foreground">Design and engineering, <span className="text-primary">working together.</span></h2>
              <p>Your brand should be recognizable. Your software should solve a real problem. I bring design and engineering together to build both.</p>
              <p><span className="text-foreground">Start with the problem.</span> We define your audience, goals and constraints before choosing the direction. You know what is being built and why.</p>
              <p><span className="text-foreground">Build for the people using it.</span> I choose tools to suit the project, with attention to usability, security, performance and future maintenance.</p>
              <p className="border-l-2 border-primary pl-5 text-foreground">Detail. Strategy. Execution. For every project.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <SectionLabel id="SECTION 07">FAQ</SectionLabel>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal><h2 className="display-lg">Answers, before<br />the call.</h2></Reveal>
          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="border-y border-border">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.q} value={faq.q} className="border-border">
                  <AccordionTrigger className="gap-6 py-6 text-left hover:text-primary hover:no-underline [&>svg]:h-5 [&>svg]:w-5">
                    <span className="flex items-baseline gap-5">
                      <span className="tick-label w-10 shrink-0">Q/{String(index + 1).padStart(2, "0")}</span>
                      <span className="font-display text-lg font-bold uppercase sm:text-xl">{faq.q}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pl-[3.75rem] pr-8 text-sm leading-relaxed text-muted-foreground">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact({ onEnquire }: { onEnquire: () => void }) {
  return (
    <section id="contact" className="relative border-b border-border bg-primary text-primary-foreground">
      <div className="blueprint absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="border-b border-primary-foreground/40 pb-4"><p className="tick-label !text-primary-foreground">[SECTION 08] Contact</p></div>
        <Reveal><h2 className="display-xl mt-10">Let's build something<br />that lasts.</h2></Reveal>
        <Reveal delay={0.1}>
          <p className="mt-9 max-w-xl whitespace-pre-line text-base leading-relaxed text-primary-foreground sm:text-lg">Tell me what you want to build, who it is for and what needs to change.{"\n"}I respond to enquiries within 24 hours.</p>
        </Reveal>
        <Reveal delay={0.18}>
          <Button type="button" onClick={onEnquire} variant="outline" size="lg" className="mt-10 border-primary-foreground bg-primary-foreground text-primary hover:border-background hover:bg-background hover:text-foreground">
            Start your enquiry <ArrowUpRight />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-12 sm:grid-cols-3 sm:px-8">
        <div>
          <img src={wordmarkRed.url} alt="Kestine Andrew's" className="h-9 w-auto object-contain" />
          <p className="mt-4 text-sm text-muted-foreground">Based in Cameroon.<br />Working worldwide.</p>
        </div>
        <div>
          <p className="tick-label">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><a href="#work" className="hover:text-primary">Work</a></li>
            <li><a href="#services" className="hover:text-primary">Services</a></li>
            <li><a href="#process" className="hover:text-primary">Process</a></li>
          </ul>
        </div>
        <div>
          <p className="tick-label">Practice</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><a href="#about" className="hover:text-primary">About</a></li>
            <li><a href="#pricing" className="hover:text-primary">Pricing</a></li>
            <li><a href="#contact" className="hover:text-primary">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1400px] justify-center px-5 py-5 text-center sm:px-8">
          <p className="tick-label">© {new Date().getFullYear()} KESTINE ANDREW'S — ALL SYSTEMS RESERVED</p>
        </div>
      </div>
    </footer>
  );
}
