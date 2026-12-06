import { describe, expect, test } from "vitest";
import { applyChatAnswer, CHAT_FIELDS, INITIAL_ANSWERS, LEVELS, validateChatAnswer } from "./chat-flow";

describe("guided enquiry fields", () => {
  test("collects the five services and every required contact and project field", () => {
    expect(applyChatAnswer(INITIAL_ANSWERS, 0, "seo-ads").service).toBe("seo-ads");
    expect(CHAT_FIELDS.map((field) => field.key)).toEqual(["service", "name", "email", "phone", "country", "problem", "budget", "timeline", "upfrontOk"]);
    expect(LEVELS).toEqual(["Service", "Contact", "Project", "Budget & time", "Review"]);
  });

  test("requires a valid email, WhatsApp number and country", () => {
    expect(validateChatAnswer(2, "bad-email")).not.toBeNull();
    expect(validateChatAnswer(2, "visitor@example.com")).toBeNull();
    expect(validateChatAnswer(3, "123")).not.toBeNull();
    expect(validateChatAnswer(3, "+237680266954")).toBeNull();
    expect(validateChatAnswer(4, "C")).not.toBeNull();
    expect(validateChatAnswer(4, "Cameroon")).toBeNull();
  });

  test("stores budget range, timeline and deposit choices by key", () => {
    let answers = applyChatAnswer(INITIAL_ANSWERS, 6, "2000-4999");
    answers = applyChatAnswer(answers, 7, "flexible");
    answers = applyChatAnswer(answers, 8, "yes");
    expect(answers.budget).toBe("2000-4999");
    expect(answers.timeline).toBe("flexible");
    expect(answers.upfrontOk).toBe("yes");
    expect(validateChatAnswer(6, "$20")).not.toBeNull();
  });
});
