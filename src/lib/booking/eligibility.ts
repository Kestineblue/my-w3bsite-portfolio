export type ServiceKey = "brand" | "web" | "app" | "software" | "seo-ads";

export const SERVICES: {
  key: ServiceKey;
  code: string;
  label: string;
  short: string;
  minBudget: number;
  minWeeks: number;
  upcoming?: boolean;
}[] = [
  { key: "brand",    code: "S/01", label: "Brand Identity",        short: "Logo, type, color and guidelines.", minBudget: 500,  minWeeks: 3 },
  { key: "web",      code: "S/02", label: "Web Development",       short: "Marketing sites, CMS, editorial builds.", minBudget: 3000, minWeeks: 4 },
  { key: "app",      code: "S/03", label: "Mobile App",            short: "Cross-platform iOS + Android.",           minBudget: 5000, minWeeks: 12 },
  { key: "software", code: "S/04", label: "Software / Platform",   short: "Dashboards, APIs, internal tools.",      minBudget: 5000, minWeeks: 12 },
  { key: "seo-ads",  code: "S/05", label: "SEO & Ads",            short: "Search optimization and paid ad campaigns.", minBudget: 500, minWeeks: 3 },
];

export type BookingAnswers = {
  service: ServiceKey;
  name: string;
  email: string;
  phone: string;
  company?: string;
  audience?: string;
  problem?: string;
  budget: number; // USD
  timelineWeeks: number;
  scope?: string;
  hasBrief?: "yes" | "partial" | "no";
  upfrontOk?: "yes" | "maybe" | "no";
  trialWork?: "yes" | "no";
  isCrypto?: "yes" | "no";
  extra?: string;
};

export type EligibilityFlag = { level: "red" | "amber"; message: string; fix?: string };
export type Eligibility = {
  verdict: "fit" | "adjust" | "declined";
  score: number;
  flags: EligibilityFlag[];
  service: (typeof SERVICES)[number];
};

export function evaluate(answers: BookingAnswers): Eligibility {
  const service = SERVICES.find((s) => s.key === answers.service);
  if (!service) throw new Error("Select a supported service.");
  const flags: EligibilityFlag[] = [];
  let score = 100;

  if (answers.isCrypto === "yes") {
    flags.push({ level: "red", message: "Crypto / token / speculative finance projects aren't a fit." });
    score -= 100;
  }
  if (answers.trialWork === "yes") {
    flags.push({ level: "red", message: "Trial or spec work isn't offered. Paid discovery only." });
    score -= 60;
  }
  if (answers.upfrontOk === "no") {
    flags.push({ level: "red", message: "A 50% upfront is required to start.", fix: "Change to Yes on the deposit question." });
    score -= 50;
  } else if (answers.upfrontOk === "maybe") {
    flags.push({ level: "amber", message: "Deposit terms unclear — 50% upfront is required." });
    score -= 15;
  }

  if (answers.budget < service.minBudget) {
    flags.push({
      level: "red",
      message: `Budget below floor for ${service.label} ($${service.minBudget.toLocaleString()}+).`,
      fix: `Increase budget to at least $${service.minBudget.toLocaleString()}.`,
    });
    score -= 40;
  } else if (answers.budget < service.minBudget * 1.5) {
    flags.push({ level: "amber", message: "Budget is at the floor. Scope will need to stay tight." });
    score -= 8;
  }

  if (answers.timelineWeeks < service.minWeeks) {
    flags.push({
      level: "red",
      message: `Timeline under minimum for ${service.label} (${service.minWeeks} weeks).`,
      fix: `Extend timeline to ${service.minWeeks}+ weeks.`,
    });
    score -= 35;
  } else if (answers.timelineWeeks < service.minWeeks + 2) {
    flags.push({ level: "amber", message: "Timeline is tight. Expect a lean scope." });
    score -= 5;
  }

  if (answers.hasBrief === "no") {
    flags.push({ level: "amber", message: "No written brief yet — a paid discovery will define scope." });
    score -= 10;
  }

  const combined = `${answers.problem ?? ""} ${answers.scope ?? ""} ${answers.extra ?? ""}`.toLowerCase();
  const beggingHits = ["asap", "urgent", "cheap", "budget is small", "small budget", "please", "beg", "free", "discount"];
  if (beggingHits.some((w) => combined.includes(w))) {
    flags.push({ level: "amber", message: "Language suggests pressure / discount asks. Keep it factual." });
    score -= 8;
  }
  if (["mlm", "pyramid", "get rich", "scam"].some((w) => combined.includes(w))) {
    flags.push({ level: "red", message: "Project category isn't a fit." });
    score -= 100;
  }
  if ((answers.problem?.trim().length ?? 0) < 30) {
    flags.push({ level: "amber", message: "Brief is thin — add more detail on the problem." });
    score -= 5;
  }

  score = Math.max(0, Math.min(100, score));
  const hardRed = flags.some((f) => f.level === "red" && !f.fix);
  const fixableRed = flags.some((f) => f.level === "red" && f.fix);

  let verdict: Eligibility["verdict"] = "fit";
  if (hardRed || score < 40) verdict = "declined";
  else if (fixableRed || score < 70) verdict = "adjust";

  return { verdict, score, flags, service };
}
