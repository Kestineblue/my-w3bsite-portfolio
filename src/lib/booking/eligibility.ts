export type ServiceKey = "software" | "app" | "web" | "brand" | "seo-ads";
export type BudgetRange = "under-250" | "250-499" | "500-999" | "1000-1999" | "2000-4999" | "5000-9999" | "10000-19999" | "20000-plus";
export type Timeline = "under-4" | "4-plus" | "flexible";
export type Deposit = "yes" | "maybe" | "no";

export const SERVICES: {
  key: ServiceKey;
  code: string;
  label: string;
  short: string;
  minBudget: number | null;
}[] = [
  { key: "software", code: "01", label: "Custom Software Development", short: "Workflow tools, APIs and connected business platforms.", minBudget: 20000 },
  { key: "app", code: "02", label: "Mobile App Development", short: "Focused mobile products and MVPs for iOS / Android.", minBudget: 10000 },
  { key: "web", code: "03", label: "Web Development", short: "Fast, search-ready business websites and web apps.", minBudget: 2000 },
  { key: "brand", code: "04", label: "Brand Identity Design", short: "Logo, visual system and practical brand guidelines.", minBudget: null },
  { key: "seo-ads", code: "05", label: "SEO & Paid Ads", short: "Search optimization, Google Ads and Meta campaigns.", minBudget: 500 },
];

export const BUDGET_RANGES: { key: BudgetRange; label: string; min: number; max: number | null }[] = [
  { key: "under-250", label: "Under $250", min: 0, max: 249 },
  { key: "250-499", label: "$250–$499", min: 250, max: 499 },
  { key: "500-999", label: "$500–$999", min: 500, max: 999 },
  { key: "1000-1999", label: "$1,000–$1,999", min: 1000, max: 1999 },
  { key: "2000-4999", label: "$2,000–$4,999", min: 2000, max: 4999 },
  { key: "5000-9999", label: "$5,000–$9,999", min: 5000, max: 9999 },
  { key: "10000-19999", label: "$10,000–$19,999", min: 10000, max: 19999 },
  { key: "20000-plus", label: "$20,000+", min: 20000, max: null },
];

export const TIMELINE_OPTIONS: { key: Timeline; label: string }[] = [
  { key: "under-4", label: "Under 4 weeks" },
  { key: "4-plus", label: "4 weeks or more" },
  { key: "flexible", label: "Flexible" },
];

export type BookingAnswers = {
  service: ServiceKey | "";
  name: string;
  email: string;
  phone: string;
  country: string;
  problem: string;
  budget: BudgetRange | "";
  timeline: Timeline | "";
  upfrontOk: Deposit | "";
};

export type EligibilityFlag = { level: "red" | "amber"; message: string };
export type Eligibility = {
  verdict: "fit" | "adjust" | "declined";
  score: number;
  flags: EligibilityFlag[];
  service: (typeof SERVICES)[number];
};

export function budgetLabel(value: BookingAnswers["budget"]): string {
  return BUDGET_RANGES.find((range) => range.key === value)?.label ?? "Not supplied";
}

export function timelineLabel(value: BookingAnswers["timeline"]): string {
  return TIMELINE_OPTIONS.find((option) => option.key === value)?.label ?? "Not supplied";
}

export function hasTwoSentences(value: string): boolean {
  return value.split(/[.!?]+/).map((part) => part.trim()).filter(Boolean).length >= 2;
}

export function evaluate(answers: BookingAnswers): Eligibility {
  const service = SERVICES.find((item) => item.key === answers.service);
  if (!service) throw new Error("Select a supported service.");

  const flags: EligibilityFlag[] = [];
  const range = BUDGET_RANGES.find((item) => item.key === answers.budget);
  const timelineOkay = answers.timeline === "4-plus" || answers.timeline === "flexible";
  const descriptionOkay = hasTwoSentences(answers.problem);
  const depositOkay = answers.upfrontOk === "yes";
  const belowHalf = service.minBudget !== null && range?.max !== null && range !== undefined && range.max < service.minBudget / 2;

  if (belowHalf) {
    flags.push({ level: "red", message: "This budget is below half the usual starting price." });
    return { verdict: "declined", score: 20, flags, service };
  }

  if (service.minBudget !== null && (!range || range.min < service.minBudget)) {
    flags.push({ level: "amber", message: `The usual starting price is $${service.minBudget.toLocaleString()}.` });
  }
  if (!timelineOkay) flags.push({ level: "amber", message: "The timeline is under four weeks." });
  if (!descriptionOkay) flags.push({ level: "amber", message: "Add at least two sentences about the project." });
  if (!depositOkay) flags.push({ level: "amber", message: "The usual 50% deposit still needs discussion." });

  const budgetOkay = service.minBudget === null || (range !== undefined && range.min >= service.minBudget);
  const fit = budgetOkay && timelineOkay && descriptionOkay && depositOkay;
  return { verdict: fit ? "fit" : "adjust", score: fit ? 100 : 60, flags, service };
}

export function resultMessage(verdict: Eligibility["verdict"]): string {
  if (verdict === "fit") return "Looks like a good fit. Send me your enquiry.";
  if (verdict === "declined") return "This budget is below my usual starting price. You can still send it, and I'll tell you if a smaller first step makes sense.";
  return "We may need to adjust the scope, budget or timeline. Send it and let's talk.";
}

export function buildEnquirySummary(answers: BookingAnswers, result: Eligibility): string {
  const visitorResult = result.verdict === "declined" ? "Not a fit yet" : result.verdict === "fit" ? "Fit" : "Adjust";
  return [
    `Name: ${answers.name}`,
    `Country: ${answers.country}`,
    `Service: ${result.service.label}`,
    `Budget: ${budgetLabel(answers.budget)}`,
    `Timeline: ${timelineLabel(answers.timeline)}`,
    `Project: ${answers.problem}`,
    `Result: ${visitorResult}`,
  ].join("\n");
}
