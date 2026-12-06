import { BUDGET_RANGES, TIMELINE_OPTIONS, type BookingAnswers } from "./eligibility";

export const INITIAL_ANSWERS: BookingAnswers = {
  service: "",
  name: "",
  email: "",
  phone: "",
  country: "",
  problem: "",
  budget: "",
  timeline: "",
  upfrontOk: "",
};

export const LEVELS = ["Service", "Contact", "Project", "Budget & time", "Review"];

type Field = {
  key: keyof BookingAnswers;
  level: number;
  question: string;
  options?: [string, string][];
  ai?: boolean;
};

export const CHAT_FIELDS: Field[] = [
  { key: "service", level: 0, question: "Hi, I’m Kestine’s project assistant. What would you like to build?" },
  { key: "name", level: 1, question: "What’s your name?" },
  { key: "email", level: 1, question: "Which email should Kestine reply to?" },
  { key: "phone", level: 1, question: "What’s your WhatsApp number, including the country code?" },
  { key: "country", level: 1, question: "Which country are you in?" },
  {
    key: "problem",
    level: 2,
    question: "Describe your project in at least two sentences. What exists today, and what needs to change?",
    ai: true,
  },
  {
    key: "budget",
    level: 3,
    question: "Which budget range have you set aside, in USD?",
    options: BUDGET_RANGES.map((range) => [range.key, range.label]),
  },
  {
    key: "timeline",
    level: 3,
    question: "What timeline do you have in mind?",
    options: TIMELINE_OPTIONS.map((option) => [option.key, option.label]),
  },
  {
    key: "upfrontOk",
    level: 3,
    question: "Does the usual 50% deposit to start work for you?",
    options: [["yes", "Yes"], ["maybe", "Let’s discuss"], ["no", "No"]],
  },
];

export function validateChatAnswer(index: number, value: string): string | null {
  const field = CHAT_FIELDS[index];
  if (!field) return "This enquiry is ready for review.";
  const text = value.trim();
  if (!text) return "Please add an answer.";
  if (field.key === "name" && text.length < 2) return "Please enter your name.";
  if (field.key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return "Please enter a valid email address.";
  if (field.key === "phone" && text.replace(/\D/g, "").length < 7) return "Please enter a valid WhatsApp number.";
  if (field.key === "country" && text.length < 2) return "Please enter your country.";
  if (field.key === "problem" && text.length < 20) return "Please add a little more detail (at least 20 characters).";
  if (field.options && !field.options.some(([key, label]) => text === key || text.toLowerCase() === label.toLowerCase())) {
    return "Please choose one of the options below.";
  }
  return null;
}

export function applyChatAnswer(answers: BookingAnswers, index: number, value: string): BookingAnswers {
  const field = CHAT_FIELDS[index];
  if (!field) return answers;
  const matched = field.options?.find(([key, label]) => value === key || value.toLowerCase() === label.toLowerCase());
  return { ...answers, [field.key]: matched?.[0] ?? value.trim() };
}
