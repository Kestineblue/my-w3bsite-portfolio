import type { BookingAnswers } from "./eligibility";

export const INITIAL_ANSWERS: BookingAnswers = {
  service: "brand",
  name: "",
  email: "",
  phone: "",
  company: "",
  problem: "",
  audience: "",
  scope: "",
  budget: 0,
  timelineWeeks: 0,
  hasBrief: "partial",
  upfrontOk: "yes",
  trialWork: "no",
  isCrypto: "no",
  extra: "",
};
export const LEVELS = ["Service", "Contact", "Project", "Budget & time", "Working style", "Review"];
type Field = {
  key: keyof BookingAnswers;
  level: number;
  question: string;
  options?: [string, string][];
  optional?: boolean;
  ai?: boolean;
};
export const CHAT_FIELDS: Field[] = [
  {
    key: "service",
    level: 0,
    question: "Hi, I’m Kestine’s project assistant. What would you like to build?",
  },
  { key: "name", level: 1, question: "What’s your name?" },
  { key: "email", level: 1, question: "Which email should Kestine reply to?" },
  {
    key: "phone",
    level: 1,
    question: "What’s your phone or WhatsApp number, including the country code?",
  },
  { key: "company", level: 1, question: "What’s your company or project called?", optional: true },
  {
    key: "problem",
    level: 2,
    question:
      "Tell me about your project. What exists today, what needs to change, and what would success look like?",
    ai: true,
  },
  { key: "audience", level: 2, question: "Who is this for?", optional: true, ai: true },
  {
    key: "scope",
    level: 2,
    question: "Which deliverables or features do you have in mind?",
    optional: true,
    ai: true,
  },
  {
    key: "hasBrief",
    level: 2,
    question: "Do you have a written brief?",
    options: [
      ["yes", "Yes"],
      ["partial", "Partly"],
      ["no", "Not yet"],
    ],
  },
  { key: "budget", level: 3, question: "What budget have you set aside, in USD?" },
  { key: "timelineWeeks", level: 3, question: "How many weeks do you have for the project?" },
  {
    key: "upfrontOk",
    level: 4,
    question: "Are you comfortable with a 50% deposit to start?",
    options: [
      ["yes", "Yes"],
      ["maybe", "Let’s discuss"],
      ["no", "No"],
    ],
  },
  {
    key: "trialWork",
    level: 4,
    question: "Are you expecting trial or unpaid spec work?",
    options: [
      ["no", "No"],
      ["yes", "Yes"],
    ],
  },
  {
    key: "isCrypto",
    level: 4,
    question: "Is this a crypto or token project?",
    options: [
      ["no", "No"],
      ["yes", "Yes"],
    ],
  },
  {
    key: "extra",
    level: 4,
    question: "Anything else Kestine should know?",
    optional: true,
    ai: true,
  },
];
export function validateChatAnswer(index: number, value: string): string | null {
  const field = CHAT_FIELDS[index];
  if (!field) return "This enquiry is ready for review.";
  const text = value.trim();
  if (field.optional && (!text || text === "Skip")) return null;
  if (!text) return "Please add an answer.";
  if (field.key === "name" && text.length < 2) return "Please enter your name.";
  if (field.key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text))
    return "Please enter a valid email address.";
  if (field.key === "phone" && text.replace(/\D/g, "").length < 7)
    return "Please enter a valid contact number.";
  if (field.key === "problem" && text.length < 20)
    return "Please add a little more detail (at least 20 characters).";
  if (
    ["budget", "timelineWeeks"].includes(field.key) &&
    (!/^\d+(\.\d+)?$/.test(text) || Number(text) <= 0)
  )
    return "Please enter a positive number.";
  if (
    field.options &&
    !field.options.some(
      ([key, label]) => text === key || text.toLowerCase() === label.toLowerCase(),
    )
  )
    return "Please choose one of the options below.";
  return null;
}
export function applyChatAnswer(
  answers: BookingAnswers,
  index: number,
  value: string,
): BookingAnswers {
  const field = CHAT_FIELDS[index];
  if (!field) return answers;
  const matched = field.options?.find(
    ([key, label]) => value === key || value.toLowerCase() === label.toLowerCase(),
  );
  const result = ["budget", "timelineWeeks"].includes(field.key)
    ? Number(value)
    : field.optional && value === "Skip"
      ? ""
      : (matched?.[0] ?? value.trim());
  return { ...answers, [field.key]: result };
}
