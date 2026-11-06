import { describe, expect, test } from "vitest";
import {
  applyChatAnswer,
  CHAT_FIELDS,
  INITIAL_ANSWERS,
  LEVELS,
  validateChatAnswer,
} from "./chat-flow";

describe("level-based enquiry", () => {
  test("offers the five existing services through one session", () => {
    expect(applyChatAnswer(INITIAL_ANSWERS, 0, "seo-ads").service).toBe("seo-ads");
    expect(LEVELS.length).toBe(6);
    expect(CHAT_FIELDS.at(-1)?.level).toBe(4);
  });
  test("requires visitor email and phone contacts", () => {
    expect(validateChatAnswer(2, "bad-email")).not.toBeNull();
    expect(validateChatAnswer(2, "visitor@example.com")).toBeNull();
    expect(validateChatAnswer(3, "123")).not.toBeNull();
    expect(validateChatAnswer(3, "+237680266954")).toBeNull();
  });
  test("budget and timeline answers remain numeric for eligibility", () => {
    const answers = applyChatAnswer(applyChatAnswer(INITIAL_ANSWERS, 9, "6000"), 10, "14");
    expect(answers.budget).toBe(6000);
    expect(answers.timelineWeeks).toBe(14);
    expect(validateChatAnswer(9, "-50")).not.toBeNull();
  });
});
