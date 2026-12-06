import { describe, expect, test } from "vitest";
import { buildEnquirySummary, evaluate, hasTwoSentences, SERVICES, type BookingAnswers } from "./eligibility";

const BASE: BookingAnswers = {
  service: "web",
  name: "Test Visitor",
  email: "visitor@example.com",
  phone: "+237600000000",
  country: "Cameroon",
  problem: "I need a new website for my business. It should present our services and collect enquiries.",
  budget: "2000-4999",
  timeline: "4-plus",
  upfrontOk: "yes",
};

describe("enquiry result rules", () => {
  test("uses the supplied starting budgets", () => {
    expect(Object.fromEntries(SERVICES.map((service) => [service.key, service.minBudget]))).toEqual({ web: 2000, app: 10000, software: 20000, "seo-ads": 500, brand: null });
  });

  test("Fit requires the starting budget, four weeks or flexible timing, two sentences and deposit agreement", () => {
    expect(evaluate(BASE).verdict).toBe("fit");
  });

  test("Declined applies below half the website starting price", () => {
    expect(evaluate({ ...BASE, budget: "500-999" }).verdict).toBe("declined");
  });

  test("Declined applies below half the mobile starting price", () => {
    expect(evaluate({ ...BASE, service: "app", budget: "2000-4999" }).verdict).toBe("declined");
  });

  test("Declined applies below half the software starting price", () => {
    expect(evaluate({ ...BASE, service: "software", budget: "5000-9999" }).verdict).toBe("declined");
  });

  test("Declined applies below half the SEO starting price", () => {
    expect(evaluate({ ...BASE, service: "seo-ads", budget: "under-250" }).verdict).toBe("declined");
  });

  test("Adjust applies between half the starting price and the starting price", () => {
    expect(evaluate({ ...BASE, budget: "1000-1999" }).verdict).toBe("adjust");
  });

  test("Brand identity does not score budget", () => {
    expect(evaluate({ ...BASE, service: "brand", budget: "under-250" }).verdict).toBe("fit");
  });

  test("A timeline under four weeks is Adjust", () => {
    expect(evaluate({ ...BASE, timeline: "under-4" }).verdict).toBe("adjust");
  });

  test("A flexible timeline can be Fit", () => {
    expect(evaluate({ ...BASE, timeline: "flexible" }).verdict).toBe("fit");
  });

  test("A one-sentence description is Adjust", () => {
    expect(evaluate({ ...BASE, problem: "I need a new website for my growing business." }).verdict).toBe("adjust");
    expect(hasTwoSentences(BASE.problem)).toBe(true);
  });

  test("Deposit uncertainty or refusal is Adjust", () => {
    expect(evaluate({ ...BASE, upfrontOk: "maybe" }).verdict).toBe("adjust");
    expect(evaluate({ ...BASE, upfrontOk: "no" }).verdict).toBe("adjust");
  });

  test("The visitor summary labels a declined result Not a fit yet", () => {
    const answers = { ...BASE, budget: "under-250" as const };
    const result = evaluate(answers);
    expect(buildEnquirySummary(answers, result)).toContain("Result: Not a fit yet");
    expect(buildEnquirySummary(answers, result)).toContain("Country: Cameroon");
  });
});
