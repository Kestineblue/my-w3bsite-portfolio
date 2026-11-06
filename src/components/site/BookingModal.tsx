import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { ArrowLeft, ArrowRight, Check, Pencil, RotateCcw, X } from "lucide-react";
import type { UIMessage, ChatStatus } from "ai";
import { supabase } from "@/integrations/supabase/client";
import { notifyWhatsApp } from "@/lib/booking/notify.functions";
import { SERVICES, evaluate } from "@/lib/booking/eligibility";
import {
  CHAT_FIELDS,
  LEVELS,
  INITIAL_ANSWERS,
  applyChatAnswer,
  validateChatAnswer,
} from "@/lib/booking/chat-flow";
import { DotLoader } from "./DotLoader";
import formLogo from "@/assets/form-logo.png.asset.json";

const message = (role: "user" | "assistant", text: string): UIMessage => ({
  id: crypto.randomUUID(),
  role,
  parts: [{ type: "text", text }],
});
const initialMessage: UIMessage = {
  id: "welcome",
  role: "assistant",
  parts: [{ type: "text", text: CHAT_FIELDS[0].question }],
};

export function BookingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [answers, setAnswers] = useState(INITIAL_ANSWERS);
  const [index, setIndex] = useState(0);
  const [messages, setMessages] = useState<UIMessage[]>([initialMessage]);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState<ChatStatus>("ready");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailSent, setEmailSent] = useState(true);
  const abortRef = useRef<AbortController | null>(null);
  const busy = useRef(false);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const field = CHAT_FIELDS[index];
  const level = submitted ? 5 : (field?.level ?? 5);
  const review = index >= CHAT_FIELDS.length;
  const result = review ? evaluate(answers) : null;
  const service = SERVICES.find((s) => s.key === answers.service);
  const generating = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => textarea.current?.focus(), 100);
    return () => {
      clearTimeout(timer);
      abortRef.current?.abort();
    };
  }, [open]);
  useEffect(() => {
    if (!generating) textarea.current?.focus();
  }, [generating, index]);

  const restart = () => {
    abortRef.current?.abort();
    busy.current = false;
    setAnswers(INITIAL_ANSWERS);
    setIndex(0);
    setMessages([initialMessage]);
    setDraft("");
    setError(null);
    setStatus("ready");
    setSubmitted(false);
  };
  const stop = () => {
    abortRef.current?.abort();
  };

  const send = async (raw: string) => {
    if (busy.current || !field) return;
    const value = raw.trim();
    const validation = validateChatAnswer(index, value);
    if (validation) {
      setError(validation);
      return;
    }
    if (
      field.key === "service" &&
      !SERVICES.some((s) => s.key === value || s.label.toLowerCase() === value.toLowerCase())
    ) {
      setError("Choose a service below.");
      return;
    }
    const selected =
      field.key === "service"
        ? SERVICES.find((s) => s.key === value || s.label.toLowerCase() === value.toLowerCase())
        : undefined;
    const nextAnswers = applyChatAnswer(answers, index, selected?.key ?? value);
    const displayValue =
      selected?.label ??
      field.options?.find(
        ([k, label]) => k === value || label.toLowerCase() === value.toLowerCase(),
      )?.[1] ??
      value;
    const nextIndex = index + 1;
    const nextQuestion =
      CHAT_FIELDS[nextIndex]?.question ??
      "Your project brief is ready. Review your details below before sending your request.";
    setAnswers(nextAnswers);
    setIndex(nextIndex);
    setDraft("");
    setError(null);
    setMessages((prev) => [...prev, message("user", displayValue)]);
    textarea.current?.focus();
    if (!field.ai || value === "Skip") {
      setMessages((prev) => [
        ...prev,
        message(
          "assistant",
          selected ? `${selected.label} — got it. ${nextQuestion}` : nextQuestion,
        ),
      ]);
      return;
    }
    busy.current = true;
    setStatus("submitted");
    const id = crypto.randomUUID();
    const controller = new AbortController();
    abortRef.current = controller;
    let reply = "";
    const updateReply = (text: string) =>
      setMessages((prev) => {
        const existing = prev.some((m) => m.id === id);
        const entry: UIMessage = { id, role: "assistant", parts: [{ type: "text", text }] };
        return existing ? prev.map((m) => (m.id === id ? entry : m)) : [...prev, entry];
      });
    try {
      const response = await fetch("/api/public/enquiry-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          service: nextAnswers.service,
          answer: value,
          nextQuestion,
          context: JSON.stringify({
            problem: nextAnswers.problem,
            audience: nextAnswers.audience,
            scope: nextAnswers.scope,
            extra: nextAnswers.extra,
          }),
        }),
      });
      if (!response.ok || !response.body) throw new Error("The AI assistant is unavailable.");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let done = false;
      while (true) {
        const chunk = await reader.read();
        if (chunk.done) break;
        buffer += decoder.decode(chunk.value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const event: { delta?: string; error?: string; done?: boolean } = JSON.parse(line);
          if (event.error) throw new Error(event.error);
          if (event.delta) {
            reply += event.delta;
            setStatus("streaming");
            updateReply(reply);
          }
          if (event.done) done = true;
        }
      }
      if (!done) throw new Error("The reply was interrupted.");
      setStatus("ready");
    } catch (e) {
      updateReply(reply ? `${reply}\n\n${nextQuestion}` : nextQuestion);
      if (!controller.signal.aborted)
        setError(
          e instanceof Error
            ? e.message
            : "AI reply unavailable. Continue with the guided enquiry.",
        );
      setStatus("ready");
    } finally {
      busy.current = false;
      abortRef.current = null;
      textarea.current?.focus();
    }
  };

  const edit = (fieldIndex: number) => {
    setIndex(fieldIndex);
    setError(null);
    setDraft(String(answers[CHAT_FIELDS[fieldIndex].key] ?? ""));
    setMessages((prev) => [
      ...prev,
      message("assistant", `Let’s update that. ${CHAT_FIELDS[fieldIndex].question}`),
    ]);
  };
  const submit = async () => {
    if (busy.current || submitted || !result || !service) return;
    busy.current = true;
    setSubmitting(true);
    setError(null);
    try {
      const { error: insertError } = await supabase
        .from("bookings")
        .insert({
          name: answers.name,
          email: answers.email,
          company: answers.company || null,
          service: service.label,
          budget: `$${answers.budget.toLocaleString()}`,
          timeline: `${answers.timelineWeeks} weeks`,
          scope: answers.scope || answers.problem || null,
          red_flags: result.flags.map((f) => `[${f.level}] ${f.message}`),
          verdict: result.verdict,
          score: result.score,
          answers: JSON.parse(JSON.stringify(answers)),
        });
      if (insertError) throw new Error("Your request couldn’t be saved. Please try again.");
      window.__lovableEvents?.track?.("project.discovery_call_requested", {
        service: answers.service,
        verdict: result.verdict,
      });
      setSubmitted(true);
      try {
        const notification = await notifyWhatsApp({
          data: {
            name: answers.name,
            email: answers.email,
            phone: answers.phone,
            company: answers.company || null,
            service: service.label,
            budget: `$${answers.budget.toLocaleString()}`,
            timeline: `${answers.timelineWeeks} weeks`,
            verdict: result.verdict,
            score: result.score,
            flags: result.flags.map((f) => `[${f.level}] ${f.message}`),
          },
        });
        setEmailSent(notification.sent);
      } catch {
        setEmailSent(false);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed. Please try again.");
    } finally {
      setSubmitting(false);
      busy.current = false;
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next && !submitting) {
          stop();
          onClose();
        }
      }}
    >
      <DialogContent
        className="enquiry-chat flex h-[min(850px,94dvh)] max-h-[94dvh] w-[calc(100%-1rem)] max-w-4xl flex-col gap-0 overflow-hidden rounded-none border-border bg-background p-0 text-foreground [&>button:last-child]:hidden"
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          textarea.current?.focus();
        }}
      >
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <img src={formLogo.url} alt="Kestine Andrew’s" className="h-9 w-auto" />
            <div>
              <DialogTitle className="font-display text-base uppercase">
                Let’s build your project
              </DialogTitle>
              <DialogDescription className="mt-1 text-xs text-muted-foreground">
                Kestine’s project assistant · Discovery enquiry
              </DialogDescription>
            </div>
          </div>
          <div className="flex shrink-0 gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={restart}
              disabled={submitting || submitted}
              title="Start over"
              aria-label="Start over"
            >
              <RotateCcw />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                stop();
                onClose();
              }}
              disabled={submitting}
              title="Close enquiry"
              aria-label="Close enquiry"
            >
              <X />
            </Button>
          </div>
        </header>
        <div className="shrink-0 border-b border-border px-4 py-4 sm:px-6">
          <div className="mb-3 flex justify-between text-xs">
            <span className="font-display uppercase">
              Level {level + 1} / 6 · {LEVELS[level]}
            </span>
            <span>{submitted ? 100 : Math.round((index / CHAT_FIELDS.length) * 100)}%</span>
          </div>
          <Progress
            value={submitted ? 100 : (index / CHAT_FIELDS.length) * 100}
            className="h-1.5 rounded-none bg-border/30"
          />
          <ol className="mt-3 hidden grid-cols-6 gap-2 sm:grid">
            {LEVELS.map((name, i) => (
              <li
                key={name}
                className={`flex items-center gap-1.5 text-[10px] ${i <= level ? "text-foreground" : "text-muted-foreground"}`}
              >
                {i < level ? <Check className="h-3 w-3 text-primary" /> : <span>{i + 1}.</span>}
                {name}
              </li>
            ))}
          </ol>
        </div>
        {submitted ? (
          <div className="flex-1 overflow-auto px-6 py-10">
            <Check className="h-9 w-9 text-primary" />
            <h2 className="mt-5 font-display text-3xl uppercase">
              Thanks, {answers.name.split(" ")[0]}.
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              Your request has been received for manual review. Kestine will respond within{" "}
              <strong>12 hours</strong> by email or phone.
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              Call details are shared after approval.
            </p>
            {!emailSent && (
              <p role="status" className="mt-4 text-xs text-muted-foreground">
                Your request is saved. The email notification wasn’t delivered.
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <a
                  href={`https://wa.me/237680266954?text=${encodeURIComponent(`Hi Kestine — I just submitted an enquiry for ${service?.label}. Name: ${answers.name}. Budget: $${answers.budget}, timeline: ${answers.timelineWeeks} weeks.`)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Confirm on WhatsApp <ArrowRight />
                </a>
              </Button>
              <Button variant="outline" onClick={onClose} disabled={submitting}>
                Close
              </Button>
            </div>
          </div>
        ) : (
          <>
            <Conversation className="min-h-0 flex-1" aria-label="Enquiry conversation">
              <ConversationContent className="gap-6 px-4 py-6 sm:px-8">
                {messages.map((m) => (
                  <Message key={m.id} from={m.role}>
                    <MessageContent
                      className={
                        m.role === "user"
                          ? "group-[.is-user]:bg-foreground group-[.is-user]:text-background group-[.is-user]:rounded-sm"
                          : "leading-relaxed"
                      }
                    >
                      {m.parts.map((part, i) =>
                        part.type === "text" ? (
                          <MessageResponse key={i}>{part.text}</MessageResponse>
                        ) : null,
                      )}
                    </MessageContent>
                  </Message>
                ))}
                {status === "submitted" && (
                  <Shimmer className="text-sm">Considering your project…</Shimmer>
                )}
                {!generating && field?.key === "service" && (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {SERVICES.map((s) => (
                      <Button
                        key={s.key}
                        variant="outline"
                        className="h-auto min-h-20 justify-start whitespace-normal px-4 py-3 text-left"
                        onClick={() => void send(s.key)}
                      >
                        <div>
                          <span className="text-xs text-primary">{s.code}</span>
                          <p className="mt-1 font-display text-sm uppercase">{s.label}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{s.short}</p>
                        </div>
                      </Button>
                    ))}
                  </div>
                )}
                {!generating && field?.options && (
                  <div className="flex flex-wrap gap-2">
                    {field.options.map(([key, label]) => (
                      <Button key={key} variant="outline" onClick={() => void send(key)}>
                        {label}
                      </Button>
                    ))}
                  </div>
                )}
                {!generating && field?.optional && (
                  <div>
                    <Button variant="ghost" onClick={() => void send("Skip")}>
                      Skip <ArrowRight />
                    </Button>
                  </div>
                )}
                {review && !generating && result && (
                  <section aria-label="Review your enquiry" className="border-t border-border pt-6">
                    <h2 className="font-display text-xl uppercase">Your project brief</h2>
                    <dl className="mt-4 divide-y divide-border/40">
                      {CHAT_FIELDS.map((f, i) => (
                        <div key={f.key} className="flex items-start justify-between gap-3 py-2">
                          <div className="min-w-0">
                            <dt className="text-[10px] uppercase text-muted-foreground">
                              {f.key.replace(/([A-Z])/g, " $1")}
                            </dt>
                            <dd className="mt-1 break-words text-sm">
                              {f.key === "service"
                                ? service?.label
                                : (f.options?.find(([k]) => k === answers[f.key])?.[1] ??
                                  String(answers[f.key] || "—"))}
                            </dd>
                          </div>
                          <Button
                            size="icon-sm"
                            variant="ghost"
                            title={`Edit ${f.key}`}
                            aria-label={`Edit ${f.key}`}
                            onClick={() => edit(i)}
                          >
                            <Pencil />
                          </Button>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-5 border-t border-border pt-5">
                      <p className="font-display text-sm uppercase">
                        {result.verdict === "fit"
                          ? "Ready for review"
                          : result.verdict === "adjust"
                            ? "Some details need discussion"
                            : "May not be a fit"}{" "}
                        · {result.score}/100
                      </p>
                      {result.flags.map((f, i) => (
                        <p key={i} className="mt-2 text-xs leading-relaxed text-muted-foreground">
                          {f.message} {f.fix}
                        </p>
                      ))}
                      <p className="mt-3 text-xs">
                        This is a preliminary assessment. Kestine makes the final decision.
                      </p>
                    </div>
                  </section>
                )}
              </ConversationContent>
              <ConversationScrollButton />
            </Conversation>
            <footer className="shrink-0 border-t border-border p-4 sm:px-6">
              {error && (
                <p role="alert" className="mb-3 text-xs text-primary">
                  {error}
                </p>
              )}
              {review && !generating ? (
                <div className="flex flex-wrap justify-between gap-3">
                  <Button variant="outline" onClick={() => edit(5)} disabled={submitting}>
                    <ArrowLeft /> Adjust details
                  </Button>
                  <Button onClick={() => void submit()} disabled={submitting}>
                    {submitting ? (
                      <DotLoader tone="invert" label="Sending" />
                    ) : (
                      <>
                        Send discovery request <ArrowRight />
                      </>
                    )}
                  </Button>
                </div>
              ) : (
                <PromptInput onSubmit={({ text }) => send(text)} className="w-full">
                  <PromptInputTextarea
                    ref={textarea}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    disabled={generating}
                    aria-label="Your answer"
                    placeholder={
                      field?.key === "budget"
                        ? "Budget in USD"
                        : field?.key === "timelineWeeks"
                          ? "Number of weeks"
                          : "Your answer…"
                    }
                    className="min-h-14 max-h-28 bg-background text-foreground"
                  />
                  <PromptInputFooter className="justify-between">
                    <span className="text-[10px] text-muted-foreground">
                      Replies within 12 hours
                    </span>
                    <PromptInputSubmit
                      status={status}
                      onStop={stop}
                      disabled={!generating && !draft.trim()}
                      className="h-9 w-9"
                    />
                  </PromptInputFooter>
                </PromptInput>
              )}
            </footer>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
