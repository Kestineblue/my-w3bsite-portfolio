export const capabilities = [
  { code: "C/01", title: "Brand Identity", desc: "Logos, type, color and guidelines that make a brand recognizable.", outcomes: ["Recognition", "Positioning", "Consistency"], deliverables: ["Logo system", "Type & color", "Brand book"], stack: ["Adobe CC", "Canva", "Affinity"], upcoming: false },
  { code: "C/02", title: "Web Development", desc: "Fast, SEO-friendly websites and apps built to last.", outcomes: ["Sub-second loads", "Top SEO", "Easy updates"], deliverables: ["Custom build", "CMS", "Performance"], stack: ["React", "Next.js", "TypeScript", "Tailwind CSS"], upcoming: false },
  { code: "C/03", title: "Mobile Apps", desc: "Cross-platform apps that feel native on iOS and Android.", outcomes: ["Engaged users", "Reliable ships", "Scalable code"], deliverables: ["iOS / Android", "Design + dev", "Store assets"], stack: ["React Native", "Flutter", "Swift / Kotlin", "Firebase / Supabase", "Django REST + SQL"], upcoming: false },
  { code: "C/04", title: "Software", desc: "Internal tools, APIs and platforms built like infrastructure.", outcomes: ["Leverage", "Custom workflows", "Long-term value"], deliverables: ["Backends", "Dashboards", "Integrations"], stack: ["Python", "Django", "PostgreSQL", "SQL"], upcoming: false },
  { code: "C/05", title: "SEO & Ads", desc: "Search optimization and paid campaigns focused on reaching the right audience.", outcomes: ["Search visibility", "Relevant traffic", "Measurable leads"], deliverables: ["SEO audit", "Search optimization", "Ad campaigns", "Performance reports"], stack: ["Search Console", "GA4", "Google Ads", "Meta Ads"], upcoming: false },
];

import atlasCover from "../assets/work/atlas-foundry.jpg.asset.json";
import northwindCover from "../assets/work/northwind-os.jpg.asset.json";
import halftoneCover from "../assets/work/halftone-co.jpg.asset.json";
import vectorCover from "../assets/work/vector-fitness.jpg.asset.json";
import ht1 from "../assets/work/halftone/sdssq.png.asset.json";
import ht2 from "../assets/work/halftone/sdsss.png.asset.json";
import ht3 from "../assets/work/halftone/soap_mockupq.webp.asset.json";
import ht4 from "../assets/work/halftone/t--shirt-on-the-floor-mockup.webp.asset.json";
import ht5 from "../assets/work/halftone/zveryy.png.asset.json";
import at1 from "../assets/work/atlas/Screenshot_from_2026-08-10_09-35-51.png.asset.json";
import at2 from "../assets/work/atlas/Screenshot_from_2026-08-10_09-36-37.png.asset.json";
import at3 from "../assets/work/atlas/Screenshot_from_2026-08-10_09-39-43.png.asset.json";
import nw1 from "../assets/work/northwind/nw-1.webp.asset.json";
import nw2 from "../assets/work/northwind/nw-2.webp.asset.json";
import nw3 from "../assets/work/northwind/nw-3.webp.asset.json";
import nw4 from "../assets/work/northwind/nw-4.webp.asset.json";
import nw5 from "../assets/work/northwind/nw-5.webp.asset.json";
import nw6 from "../assets/work/northwind/nw-6.webp.asset.json";

const halftoneGallery = [
  { url: ht1.url, caption: "Body cream — primary packaging" },
  { url: ht2.url, caption: "Body cream — light colorway" },
  { url: ht3.url, caption: "Organic coconut soap — carton & bar emboss" },
  { url: ht4.url, caption: "Studio apparel — logo application" },
  { url: ht5.url, caption: "Campaign still — face cream" },
];

const atlasGallery = [
  { url: at1.url, caption: "Hero — grid system and wordmark" },
  { url: at2.url, caption: "System page — technical drawing detail" },
  { url: at3.url, caption: "Product index — editorial rows" },
];

const northwindGallery = [
  { url: nw6.url, caption: "Revenue analysis — autopilot pricing report" },
  { url: nw5.url, caption: "Assistant — natural language console" },
  { url: nw4.url, caption: "Operations chat — schedule and SOP revisions" },
  { url: nw1.url, caption: "Agent run — reasoning steps surfaced to the operator" },
  { url: nw3.url, caption: "Generated artifacts — pricing, marketing and service SOPs" },
  { url: nw2.url, caption: "Integration map — one layer over existing tools" },
];

export type Testimonial = {
  quote: string; author: string; role: string; project: string; projectSlug: string;
};

export type Project = {
  slug: string; num: string; title: string; category: string; year: string;
  summary: string; color: string; cover: string;
  brief?: { client: string; scope: string; timeline: string; role: string; stack: string; body: string };
  liveUrl?: string;
  gallery?: { url: string; caption: string }[];
  testimonial?: { quote: string; author: string; role: string };
};

export const projects: Project[] = [
  {
    slug: "atlas-foundry", num: "P/01", title: "Atlas Foundry", category: "Brand + Web", year: "2025",
    summary: "Identity and editorial site for a structural engineering studio.",
    color: "#F4011B", cover: atlasCover.url, liveUrl: "https://enerblock.net/en/", gallery: atlasGallery,
    brief: {
      client: "Structural engineering studio",
      scope: "Brand identity + marketing site",
      timeline: "8 weeks",
      role: "Strategy, design, build",
      stack: "React · Tailwind · Headless CMS",
      body: "The studio had serious engineering credentials and a website that read like a brochure. The brief: build an identity and a site that feel like the systems they design — precise, gridded, technical — and make every page load fast enough to survive site-office internet.",
    },
    testimonial: {
      quote: "He turned a technical, hard-to-explain business into something clients understand in thirty seconds. The site does the selling now.",
      author: "Daniel O.",
      role: "Managing Director, Atlas Foundry",
    },
  },
  {
    slug: "northwind-os", num: "P/02", title: "Northwind OS", category: "Software", year: "2025",
    summary: "An internal platform replacing seven disconnected tools.",
    color: "#7C7C7C", cover: northwindCover.url, gallery: northwindGallery,
    brief: {
      client: "Hospitality group",
      scope: "Internal operations platform",
      timeline: "14 weeks",
      role: "Product design, frontend, API layer",
      stack: "React · TypeScript · Postgres · Task queue",
      body: "Pricing, marketing, staffing and housekeeping each lived in a different tool, and the team stitched them together by hand every morning. Northwind OS sits above those tools: one console that reads the data, drafts the decision, shows its reasoning, and waits for a human to approve.",
    },
    testimonial: {
      quote: "We stopped opening seven tabs every morning. The reasoning being visible is what made the team actually trust it.",
      author: "Marta L.",
      role: "Operations Lead, Northwind",
    },
  },
  {
    slug: "halftone-co", num: "P/03", title: "Halftone & Co.", category: "Brand + Motion", year: "2024",
    summary: "Identity, motion and launch campaign for a print studio.",
    color: "#E7E7E7", cover: halftoneCover.url, gallery: halftoneGallery,
    brief: {
      client: "Personal care & print studio",
      scope: "Identity, packaging, launch campaign",
      timeline: "6 weeks",
      role: "Brand design, art direction",
      stack: "Identity system · Packaging · Motion",
      body: "A new product line with no visual language and a fixed launch date. The brief was a single system flexible enough to run across jars, cartons, apparel and campaign stills without redrawing anything twice.",
    },
    testimonial: {
      quote: "Every product we've added since fits the system without a redesign. That's what we paid for.",
      author: "Grace N.",
      role: "Founder, Halftone & Co.",
    },
  },
  {
    slug: "vector-fitness", num: "P/04", title: "Vector Fitness", category: "Mobile App", year: "2024",
    summary: "Cross-platform training app with an adaptive programming engine.",
    color: "#F4011B", cover: vectorCover.url,
    brief: {
      client: "Independent training brand",
      scope: "Cross-platform mobile app",
      timeline: "12 weeks",
      role: "Product design, mobile build",
      stack: "React Native · Node · Postgres",
      body: "Coaching capacity was capped by hours in the day. The app encodes the coach's programming logic so plans adapt to logged performance, and keeps the coach in the loop only where judgement is actually needed.",
    },
    testimonial: {
      quote: "It shipped on time and it holds up. Clients stay on program because the app adjusts instead of nagging.",
      author: "Chris B.",
      role: "Head Coach, Vector Fitness",
    },
  },
];

export const testimonials: Testimonial[] = projects
  .filter((p) => p.testimonial)
  .map((p) => ({ ...p.testimonial!, project: p.title, projectSlug: p.slug }));


export const results = [
  { value: "20+",  label: "Brands Created" },
  { value: "50+",  label: "Design Deliverables" },
  { value: "6+",  label: "Software Projects" },
  { value: "100%", label: "Custom Solutions" },
];

export const process = [
  { step: "01", title: "Discovery",  desc: "Audit context, goals and constraints." },
  { step: "02", title: "Strategy",   desc: "Turn ambition into a concrete plan." },
  { step: "03", title: "Proposal",   desc: "Scope, timeline and deliverables — written." },
  { step: "04", title: "Execution",  desc: "Design and engineering sprints, weekly artifacts." },
  { step: "05", title: "Review",     desc: "Tight feedback loops against the brief." },
  { step: "06", title: "Delivery",   desc: "Launch, handover and docs." },
  { step: "07", title: "Support",    desc: "Ongoing iteration and care." },
];

export const faqs = [
  { q: "How do projects start?", a: "A discovery call, a written proposal, then a signed agreement. Clear scope before any work begins." },
  { q: "How long do projects take?", a: "Brand: 3–6 weeks. Web: 4–10 weeks. Software: 8–16+ weeks. Exact timeline in the proposal." },
  { q: "What industries do you work with?", a: "Architecture, engineering, fitness, manufacturing, finance, creative studios and founders building something new." },
  { q: "Do you work internationally?", a: "Yes. Most clients are remote. Async-first with weekly syncs in your timezone." },
];
