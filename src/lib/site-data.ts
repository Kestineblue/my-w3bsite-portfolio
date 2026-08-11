export const capabilities = [
  { code: "C/01", title: "Brand Identity", desc: "Logos, type, color and guidelines that make a brand recognizable.", outcomes: ["Recognition", "Positioning", "Consistency"], deliverables: ["Logo system", "Type & color", "Brand book", "Motion"], upcoming: false },
  { code: "C/02", title: "Web Development", desc: "Fast, SEO-friendly websites and apps built to last.", outcomes: ["Sub-second loads", "Top SEO", "Easy updates"], deliverables: ["Custom build", "CMS", "Performance"], upcoming: false },
  { code: "C/03", title: "Mobile Apps", desc: "Cross-platform apps that feel native on iOS and Android.", outcomes: ["Engaged users", "Reliable ships", "Scalable code"], deliverables: ["iOS / Android", "Design + dev", "Store assets"], upcoming: false },
  { code: "C/04", title: "Software", desc: "Internal tools, APIs and platforms built like infrastructure.", outcomes: ["Leverage", "Custom workflows", "Long-term value"], deliverables: ["Backends", "Dashboards", "Integrations"], upcoming: false },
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

export type Project = {
  slug: string; num: string; title: string; category: string; year: string;
  summary: string; color: string; cover: string;
  liveUrl?: string;
  gallery?: { url: string; caption: string }[];
};

export const projects: Project[] = [
  { slug: "atlas-foundry", num: "P/01", title: "Atlas Foundry", category: "Brand + Web", year: "2025", summary: "Identity and editorial site for a structural engineering studio.", color: "#F4011B", cover: atlasCover.url, liveUrl: "https://enerblock.net/en/", gallery: atlasGallery },
  { slug: "northwind-os",  num: "P/02", title: "Northwind OS",   category: "Software",   year: "2025", summary: "An internal platform replacing seven disconnected tools.", color: "#7C7C7C", cover: northwindCover.url },
  { slug: "halftone-co",   num: "P/03", title: "Halftone & Co.", category: "Brand + Motion", year: "2024", summary: "Identity, motion and launch campaign for a print studio.", color: "#E7E7E7", cover: halftoneCover.url, gallery: halftoneGallery },
  { slug: "vector-fitness",num: "P/04", title: "Vector Fitness", category: "Mobile App",  year: "2024", summary: "Cross-platform training app with an adaptive programming engine.", color: "#F4011B", cover: vectorCover.url },
];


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
