import mebu04 from "../assets/work/mebu-hair/mebu-hair-04-free-cosmetic-set-mockup-1d.webp.asset.json";
import mebu09 from "../assets/work/mebu-hair/mebu-hair-09-imagery2358046.webp.asset.json";
import mebu10 from "../assets/work/mebu-hair/mebu-hair-10-imagery23580800.webp.asset.json";
import mebu07 from "../assets/work/mebu-hair/mebu-hair-07-instagram-mockup-with-realistic-shadow.webp.asset.json";
import mebu02 from "../assets/work/mebu-hair/mebu-hair-02-free-shopping-bag-mockup-psd1.webp.asset.json";
import mebu08 from "../assets/work/mebu-hair/mebu-hair-08-sign-mockup-1.webp.asset.json";
import mk09 from "../assets/work/mk-forex/mk-forex-09-logo-pre.webp.asset.json";
import mk11 from "../assets/work/mk-forex/mk-forex-11-logo2.webp.asset.json";
import mk12 from "../assets/work/mk-forex/mk-forex-12-logo3.webp.asset.json";
import mk07 from "../assets/work/mk-forex/mk-forex-07-free-iphone-pro-in-woman-hands-mockup.webp.asset.json";
import mk05 from "../assets/work/mk-forex/mk-forex-05-free-cap-mockup-anagram-design.webp.asset.json";
import mkAnimation from "../assets/work/mk-forex/mk-forex-logo-animation.mp4.asset.json";
import best06 from "../assets/work/best-nation/best-nation-06-free-shipping-cosd.webp.asset.json";
import best02 from "../assets/work/best-nation/best-nation-02-12.webp.asset.json";
import best07 from "../assets/work/best-nation/best-nation-07-hall-logo-mockup-1.webp.asset.json";
import best08 from "../assets/work/best-nation/best-nation-08-shipping-bag-mockup-1.webp.asset.json";
import best05 from "../assets/work/best-nation/best-nation-05-free-business-card-mockup-3.webp.asset.json";
import best03 from "../assets/work/best-nation/best-nation-03-19-free-baseball-cap-mockup.webp.asset.json";
import anointed06 from "../assets/work/anointed/anointed-06-sdsa20.webp.asset.json";
import anointed10 from "../assets/work/anointed/anointed-10-oi.webp.asset.json";
import anointed05 from "../assets/work/anointed/anointed-05-sdsa16.webp.asset.json";
import anointed08 from "../assets/work/anointed/anointed-08-soap-mockup.webp.asset.json";
import anointed01 from "../assets/work/anointed/anointed-01-digital-screen-mockasfg.webp.asset.json";
import anointed04 from "../assets/work/anointed/anointed-04-redfox-t-shirt-david.webp.asset.json";

export const capabilities = [
  {
    code: "C/01",
    title: "Custom Software Development",
    offer: "Workflow / platform build",
    bestFor: "Teams replacing manual work or connecting disconnected business tools.",
    desc: "Internal tools, APIs and business platforms built around the way your team actually works.",
    outcomes: ["Less repetitive work", "Connected workflows", "Maintainable systems"],
    stack: ["Python", "Django", "Node.js", "SQL", "React"],
  },
  {
    code: "C/02",
    title: "Mobile App Development",
    offer: "Mobile product / MVP",
    bestFor: "Founders and businesses turning a product idea into an iOS or Android app.",
    desc: "Mobile apps with focused features, considered user flows and a technical foundation for future updates.",
    outcomes: ["Focused product scope", "Consistent app experience", "Maintainable code"],
    stack: ["React Native", "TypeScript", "JavaScript", "SQL"],
  },
  {
    code: "C/03",
    title: "Web Development",
    offer: "Business website / web app",
    bestFor: "Businesses that need a clearer website or a custom web application.",
    desc: "Custom websites and web apps built around your content, customer journey and business goals.",
    outcomes: ["Clearer path to enquiry", "Performance-focused build", "Search-ready structure"],
    stack: ["React", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    code: "C/04",
    title: "Brand Identity Design",
    offer: "Brand launch / refresh",
    bestFor: "Businesses launching a brand or bringing an existing identity into focus.",
    desc: "A recognizable visual identity, from your logo to the guidelines your team uses every day.",
    outcomes: ["Clearer positioning", "Brand recognition", "Consistent visuals"],
    stack: ["FIGMA", "Adobe CC"],
  },
  {
    code: "C/05",
    title: "SEO & Paid Ads",
    offer: "Search visibility / campaigns",
    bestFor: "Businesses with an offer ready to reach people through search and paid campaigns.",
    desc: "Technical SEO, search optimization and Google or Meta campaigns aligned with your audience and offer.",
    outcomes: ["Search visibility", "Relevant audience reach", "Measurable campaign performance"],
    stack: ["Search Console", "Google Ads", "Meta Ads"],
  },
];

export type ProjectStatus = "Completed" | "Concept" | "In progress" | "In development";
export type GalleryItem = { url: string; caption: string; kind?: "image" | "video" };
export type Project = {
  slug: string;
  num: string;
  title: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  cover?: string;
  coverAlt?: string;
  gallery: GalleryItem[];
  brief: {
    client: string;
    scope: string;
    body: string;
    challenge?: string;
    whatIDid?: string;
    keyChoices?: string;
    stack?: string;
    features?: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "mebu-hair",
    num: "01",
    title: "Mebu Hair",
    category: "Brand Identity",
    status: "Completed",
    summary: "Brand identity for a hairstylist, shown on packaging, social media, signage and merchandise mock-ups.",
    cover: mebu04.url,
    coverAlt: "Mebu Hair logo and visual identity on cosmetic packaging mock-ups",
    brief: {
      client: "Hairstylist",
      scope: "Logo, visual identity and mock-ups",
      body: "A hairstylist wanted to produce hair products and brand her service on social media. She already had ideas, including colours.",
      whatIDid: "Designed the logo and visual identity, then showed it on product packaging, social posts, signage and merchandise mock-ups.",
      keyChoices: "A line-drawn face with flowing hair, repeated strands as a pattern, and magenta with deep plum.",
    },
    gallery: [
      { url: mebu09.url, caption: "Mebu Hair logo on white" },
      { url: mebu10.url, caption: "Repeated hair-strand pattern mock-up" },
      { url: mebu07.url, caption: "Social media presentation mock-up" },
      { url: mebu02.url, caption: "Shopping bag mock-up" },
      { url: mebu08.url, caption: "Signage mock-up" },
    ],
  },
  {
    slug: "mk-forex",
    num: "02",
    title: "MK Forex",
    category: "Brand Identity",
    status: "Completed",
    summary: "A distinct logo and identity for a forex educator, built around discipline and focus.",
    cover: mk09.url,
    coverAlt: "MK Forex brand board with striped logo, navy and cyan palette and mock-ups",
    brief: {
      client: "Forex educator",
      scope: "Logo, visual identity, animation and mock-ups",
      body: "He wanted to be recognisable on social media, in his content and on his Telegram and WhatsApp teaching channels.",
      whatIDid: "Created a distinct logo and identity, a short logo animation and mock-ups.",
      keyChoices: "A sharp striped mark, navy and cyan with a green accent, and the line “Discipline & Focus”.",
    },
    gallery: [
      { url: mk11.url, caption: "MK Forex logo on white" },
      { url: mk12.url, caption: "MK Forex logo on navy" },
      { url: mkAnimation.url, caption: "Short MK Forex logo animation", kind: "video" },
      { url: mk07.url, caption: "Mobile screen mock-up" },
      { url: mk05.url, caption: "Cap mock-up" },
    ],
  },
  {
    slug: "best-nation-multi-services",
    num: "03",
    title: "Best Nation Multi-Services",
    category: "Brand Identity",
    status: "Completed",
    summary: "A fresh identity for a Dubai business covering shipping, freight, flights and visa processing.",
    cover: best06.url,
    coverAlt: "Best Nation Multi-Services logo on a shipping container mock-up",
    brief: {
      client: "Dubai multi-services business",
      scope: "Logo and visual identity",
      body: "The client offers shipping and freight, plus flight tickets and visa processing. They wanted to look professional, fresh, approachable and different.",
      challenge: "One identity had to cover two very different kinds of service.",
      whatIDid: "Built the logo around simple shapes with rounded corners, in blue, white and black with a touch of green.",
    },
    gallery: [
      { url: best02.url, caption: "Best Nation logo on white" },
      { url: best07.url, caption: "Exterior signage mock-up" },
      { url: best08.url, caption: "Shipping bag mock-up" },
      { url: best05.url, caption: "Business card mock-up" },
      { url: best03.url, caption: "Cap mock-up" },
    ],
  },
  {
    slug: "anointed",
    num: "04",
    title: "Anointed",
    category: "Men's Skincare",
    status: "Concept",
    summary: "A self-initiated men's skincare concept in black, gold and cream.",
    cover: anointed06.url,
    coverAlt: "Anointed men's skincare packaging concept in black, gold and cream",
    brief: {
      client: "Self-initiated concept",
      scope: "Identity, packaging and campaign mock-ups",
      body: "Where I live, many men see skincare products as feminine. I set out to make a brand men would feel comfortable using.",
      whatIDid: "Designed the identity, packaging and campaign mock-ups.",
      keyChoices: "Black, gold and cream, a four-point mark, “Made for men” and “Real Men do Skincare”.",
    },
    gallery: [
      { url: anointed10.url, caption: "Anointed identity concept" },
      { url: anointed05.url, caption: "Skincare bottle mock-up" },
      { url: anointed08.url, caption: "Soap packaging mock-up" },
      { url: anointed01.url, caption: "Digital campaign screen mock-up" },
      { url: anointed04.url, caption: "T-shirt mock-up" },
    ],
  },
  {
    slug: "haven",
    num: "05",
    title: "Haven",
    category: "Real Estate + Hospitality",
    status: "In progress",
    summary: "A real estate and hospitality platform for Cameroonian users, currently in progress.",
    brief: {
      client: "Cameroonian users",
      scope: "Real estate and hospitality platform",
      body: "Haven is an in-progress real estate and hospitality platform built for Cameroonian users.",
      stack: "React, FastAPI, PostgreSQL, Google Maps API",
      features: [
        "User sign-in",
        "Property and service listings",
        "Locations on Google Maps",
        "MTN Mobile Money and Orange Money payments via Campay in test mode",
      ],
    },
    gallery: [],
  },
];

// Intentionally empty and hidden until real client quotes and measured results are supplied.
export const testimonials: never[] = [];
export const results: never[] = [];

export const whoIHelp = [
  { num: "01", title: "Small and medium businesses", desc: "For local teams ready to improve how they work, look or reach customers." },
  { num: "02", title: "International startups", desc: "For founders turning a clear problem into a focused digital product." },
  { num: "03", title: "Diaspora founders", desc: "For entrepreneurs building across borders and working remotely." },
];

export const process = [
  { step: "01", title: "DISCOVERY", desc: "You  the client explain the problem and constraints." },
  { step: "02", title: "SOLUTION", desc: "Options, scope, timeline and price, in writing." },
  { step: "03", title: "AGREEMENT", desc: "A contract and invoice. 50% upfront, or 100% for some projects." },
  { step: "04", title: "BUILDING", desc: "Updates every few days or weekly, as agreed." },
  { step: "05", title: "Launch", desc: "Balance on delivery, plus the agreed updates and fixes." },
];

export const pricing = [
  { service: "Custom software", usd: "$20,000", fcfa: "12,000,000 FCFA", note: "Starting from" },
  { service: "Mobile apps", usd: "$10,000", fcfa: "6,000,000 FCFA", note: "Starting from" },
  { service: "Websites", usd: "$2,000", fcfa: "1,200,000 FCFA", note: "Starting from" },
  { service: "SEO and ads", usd: "$500 / month", fcfa: "300,000 FCFA / month", note: "Starting from · Ad spend is separate" },
  { service: "Brand identity", usd: "Quoted per project", fcfa: "", note: "Scoped around your brief" },
];

export const faqs = [
  { q: "How do I start?", a: "Send an inquiry. After sending it, you can book a Google Meet call." },
  { q: "What is included?", a: "Scope and deliverables are agreed in writing before work begins." },
  { q: "How long will it take?", a: "The timeline is set in your proposal, based on scope." },
  { q: "Who do you work with?", a: "Small and medium businesses, startups and diaspora founders." },
  { q: "Do you work internationally?", a: "Yes. I am based in Cameroon and work remotely." },
  { q: "How does payment work?", a: "Usually 50% upfront and 50% on delivery. Some projects are paid fully upfront." },
  { q: "What if the scope changes?", a: "Extra work is quoted and charged separately." },
  { q: "Do you support after launch?", a: "Agreed updates and fixes are stated before the project starts." },
  { q: "Can you guarantee rankings or ad results?", a: "No. I can explain the work and what will be measured." },
];
