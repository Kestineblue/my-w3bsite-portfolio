import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Conversation, ConversationContent, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { PromptInput, PromptInputTextarea, PromptInputFooter, PromptInputSubmit } from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { ArrowLeft, ArrowRight, Check, Copy, Pencil, RotateCcw, X } from "lucide-react";
import type { UIMessage, ChatStatus } from "ai";
import { supabase } from "@/integrations/supabase/client";
import { notifyOwner } from "@/lib/booking/notify.functions";
import { SERVICES, budgetLabel, buildEnquirySummary, evaluate, resultMessage, timelineLabel, type BookingAnswers } from "@/lib/booking/eligibility";
import { CHAT_FIELDS, LEVELS, INITIAL_ANSWERS, applyChatAnswer, validateChatAnswer } from "@/lib/booking/chat-flow";
import { DotLoader } from "./DotLoader";
import formLogo from "@/assets/form-logo.png.asset.json";

const SESSION_KEY = "kestine-enquiry-completion";
const CALENDAR_EMBED = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3EE3ON1uZu0TAvQpe1Nxtwc24sKsnHTi1jFsJhXRg8PqELQ1LeUsd2QvWjfAxVh3XcF1j9LoBX?gv=true";
const CALENDAR_FALLBACK = "https://calendar.app.google/EWTmpvqoai3Y7hYB6";

const message = (role: "user" | "assistant", text: string): UIMessage => ({
  id: crypto.randomUUID(),
  role,
  parts: [{ type: "text", text }],
});
const initialMessage: UIMessage = {
  id: "welcome",
  role: "assistant",
  parts: [{ type: "text", text: CHAT_FIELDS[0]?.question ?? "What would you like to build?" }],
};

type SavedCompletion = { answers: BookingAnswers; bookingRevealed: boolean };

export function BookingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const notify = useServerFn(notifyOwner);
  const [answers, setAnswers] = useState(INITIAL_ANSWERS);
  const [index, setIndex] = useState(0);
  const [messages, setMessages] = useState<UIMessage[]>([initialMessage]);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState<ChatStatus>("ready");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailSent, setEmailSent] = useState(true);
  const [bookingRevealed, setBookingRevealed] = useState(false);
  const [editingFromReview, setEditingFromReview] = useState(false);
  const [copied, setCopied] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const busy = useRef(false);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const field = CHAT_FIELDS[index];
  const level = submitted ? LEVELS.length - 1 : (field?.level ?? LEVELS.length - 1);
  const review = index >= CHAT_FIELDS.length;
  const result = review && answers.service ? evaluate(answers) : null;
  const service = SERVICES.find((item) => item.key === answers.service);
  const generating = status === "submitted" || status === "streaming";
  const summary = submitted && result ? buildEnquirySummary(answers, result) : "";
  const whatsappUrl = `https://wa.me/237680266954?text=${encodeURIComponent(summary)}`;
  const emailUrl = `mailto:mebunekestine23@gmail.com?subject=${encodeURIComponent(`Project enquiry from ${answers.name}`)}&body=${encodeURIComponent(summary)}`;

  useEffect(() => {
    if (!open) return;
    try {
      const saved = sessionStorage.getItem(SESSION_KEY);
      if (!saved) return;
      const completion = JSON.parse(saved) as SavedCompletion;
      if (!completion.answers?.service) return;
      evaluate(completion.answers);
      setAnswers(completion.answers);
      setIndex(CHAT_FIELDS.length);
      setSubmitted(true);
      setBookingRevealed(Boolean(completion.bookingRevealed));
    } catch {
      sessionStorage.removeItem(SESSION_KEY);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => textarea.current?.focus(), 100);
    return () => {
      clearTimeout(timer);
      abortRef.current?.abort();
    };
  }, [open]);

  useEffect(() => {
    if (!generating && !submitted) textarea.current?.focus();
  }, [generating, index, submitted]);

  const saveCompletion = (nextAnswers: BookingAnswers, revealed: boolean) => {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ answers: nextAnswers, bookingRevealed: revealed } satisfies SavedCompletion));
  };

  const restart = () => {
    abortRef.current?.abort();
    busy.current = false;
    sessionStorage.removeItem(SESSION_KEY);
    setAnswers(INITIAL_ANSWERS);
    setIndex(0);
    setMessages([initialMessage]);
    setDraft("");
    setError(null);
    setStatus("ready");
    setSubmitted(false);
    setBookingRevealed(false);
    setEditingFromReview(false);
    setCopied(false);
  };

  const stop = () => abortRef.current?.abort();

  const send = async (raw: string) => {
    if (busy.current || !field) return;
    const value = raw.trim();
    const validation = validateChatAnswer(index, value);
    if (validation) return setError(validation);
    if (field.key === "service" && !SERVICES.some((item) => item.key === value || item.label.toLowerCase() === value.toLowerCase())) {
      return setError("Choose a service below.");
    }

    const selected = field.key === "service" ? SERVICES.find((item) => item.key === value || item.label.toLowerCase() === value.toLowerCase()) : undefined;
    const nextAnswers = applyChatAnswer(answers, index, selected?.key ?? value);
    const displayValue = selected?.label ?? field.options?.find(([key, label]) => key === value || label.toLowerCase() === value.toLowerCase())?.[1] ?? value;
    const nextIndex = editingFromReview ? CHAT_FIELDS.length : index + 1;
    const nextQuestion = editingFromReview
      ? "Updated. Review your details below before saving your enquiry."
      : CHAT_FIELDS[nextIndex]?.question ?? "Your project brief is ready. Review your details below before saving your enquiry.";

    setAnswers(nextAnswers);
    setIndex(nextIndex);
    setEditingFromReview(false);
    setDraft("");
    setError(null);
    setMessages((previous) => [...previous, message("user", displayValue)]);
    textarea.current?.focus();

    if (!field.ai) {
      setMessages((previous) => [...previous, message("assistant", selected ? `${selected.label} — got it. ${nextQuestion}` : nextQuestion)]);
      return;
    }

    busy.current = true;
    setStatus("submitted");
    const id = crypto.randomUUID();
    const controller = new AbortController();
    abortRef.current = controller;
    let reply = "";
    const updateReply = (text: string) => setMessages((previous) => {
      const entry: UIMessage = { id, role: "assistant", parts: [{ type: "text", text }] };
      return previous.some((item) => item.id === id) ? previous.map((item) => item.id === id ? entry : item) : [...previous, entry];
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
          context: JSON.stringify({ problem: nextAnswers.problem }),
        }),
      });
      if (!response.ok || !response.body) throw new Error("The assistant is unavailable. Continue with the guided enquiry.");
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
    } catch (cause) {
      updateReply(reply ? `${reply}\n\n${nextQuestion}` : nextQuestion);
      if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : "Assistant unavailable. Continue with the guided enquiry.");
      setStatus("ready");
    } finally {
      busy.current = false;
      abortRef.current = null;
      textarea.current?.focus();
    }
  };

  const edit = (fieldIndex: number) => {
    const target = CHAT_FIELDS[fieldIndex];
    if (!target) return;
    setIndex(fieldIndex);
    setEditingFromReview(true);
    setError(null);
    setDraft(String(answers[target.key] ?? ""));
    setMessages((previous) => [...previous, message("assistant", `Let’s update that. ${target.question}`)]);
  };

  const goBack = () => {
    if (index <= 0 || review) return;
    const previousIndex = index - 1;
    const target = CHAT_FIELDS[previousIndex];
    if (!target) return;
    setIndex(previousIndex);
    setDraft(String(answers[target.key] ?? ""));
    setEditingFromReview(false);
    setError(null);
    setMessages((previous) => [...previous, message("assistant", target.question)]);
  };

  const submit = async () => {
    if (busy.current || submitted || !result || !service) return;
    busy.current = true;
    setSubmitting(true);
    setError(null);
    try {
      const { error: insertError } = await supabase.from("bookings").insert({
        name: answers.name,
        email: answers.email,
        company: null,
        service: service.label,
        budget: budgetLabel(answers.budget),
        timeline: timelineLabel(answers.timeline),
        scope: answers.problem,
        red_flags: result.flags.map((flag) => flag.message),
        verdict: result.verdict,
        score: result.score,
        answers: JSON.parse(JSON.stringify(answers)),
      });
      if (insertError) throw new Error("Your enquiry couldn’t be saved. Please try again.");

      window.__lovableEvents?.track?.("project.discovery_call_requested", { service: answers.service, verdict: result.verdict });
      setSubmitted(true);
      setBookingRevealed(false);
      saveCompletion(answers, false);
      try {
        const notification = await notify({ data: {
          name: answers.name,
          email: answers.email,
          phone: answers.phone,
          country: answers.country,
          service: service.label,
          budget: budgetLabel(answers.budget),
          timeline: timelineLabel(answers.timeline),
          scope: answers.problem,
          verdict: result.verdict,
          score: result.score,
          flags: result.flags.map((flag) => flag.message),
        } });
        setEmailSent(notification.sent);
      } catch {
        setEmailSent(false);
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Request failed. Please try again.");
    } finally {
      setSubmitting(false);
      busy.current = false;
    }
  };

  const revealBooking = () => {
    setBookingRevealed(true);
    saveCompletion(answers, true);
  };

  const copyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setError("Copying failed. Select and copy your answers from the review instead.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => { if (!next && !submitting) { stop(); onClose(); } }}>
      <DialogContent
        className="enquiry-chat flex h-dvh w-screen max-w-none flex-col gap-0 overflow-hidden rounded-none border-border bg-background p-0 text-foreground sm:h-[min(900px,96dvh)] sm:max-h-[96dvh] sm:w-[calc(100%-1rem)] sm:max-w-4xl [&>button:last-child]:hidden"
        onOpenAutoFocus={(event) => { event.preventDefault(); if (!submitted) textarea.current?.focus(); }}
      >
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <img src={formLogo.url} alt="Kestine Andrew’s" className="h-9 w-auto" />
            <div><DialogTitle className="font-display text-base uppercase">Let’s build your project</DialogTitle><DialogDescription className="mt-1 text-xs text-muted-foreground">Discovery enquiry · Replies within 24 hours</DialogDescription></div>
          </div>
          <div className="flex shrink-0 gap-1">
            <Button variant="ghost" size="icon" onClick={restart} disabled={submitting} title="Start over" aria-label="Start over"><RotateCcw /></Button>
            <Button variant="ghost" size="icon" onClick={() => { stop(); onClose(); }} disabled={submitting} title="Close enquiry" aria-label="Close enquiry"><X /></Button>
          </div>
        </header>

        <div className="shrink-0 border-b border-border px-4 py-4 sm:px-6">
          <div className="mb-3 flex justify-between text-xs"><span className="font-display uppercase">LEVEL</span><span>{submitted ? 100 : Math.round((index / CHAT_FIELDS.length) * 100)}%</span></div>
          <Progress value={submitted ? 100 : (index / CHAT_FIELDS.length) * 100} className="h-1.5 rounded-none bg-border/30" />
          <ol className="mt-3 hidden grid-cols-5 gap-2 sm:grid">
            {LEVELS.map((name, itemIndex) => <li key={name} className={`flex items-center gap-1.5 text-[10px] ${itemIndex <= level ? "text-foreground" : "text-muted-foreground"}`}>{itemIndex < level ? <Check className="h-3 w-3 text-primary" /> : <span>{itemIndex + 1}.</span>}{name}</li>)}
          </ol>
        </div>

        {submitted && result ? (
          <div className="flex-1 overflow-y-auto px-5 py-8 sm:px-8 sm:py-10">
            <Check className="h-9 w-9 text-primary" />
            <p className="tick-label mt-5">{result.verdict === "declined" ? "Not a fit yet" : result.verdict}</p>
            <h2 className="mt-3 max-w-2xl font-display text-2xl uppercase leading-tight sm:text-3xl">{resultMessage(result.verdict)}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Your enquiry is saved. Kestine will respond within <strong className="text-foreground">24 hours</strong>.</p>
            {!emailSent && <p role="status" className="mt-3 text-xs text-muted-foreground">Your enquiry is saved, but the owner email notification was not delivered.</p>}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild><a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={revealBooking}>Send on WhatsApp <ArrowRight /></a></Button>
              <Button asChild variant="outline"><a href={emailUrl} onClick={revealBooking}>Send by email <ArrowRight /></a></Button>
              <Button variant="ghost" onClick={copyEnquiry}><Copy /> {copied ? "Copied" : "Copy my enquiry"}</Button>
            </div>

            {bookingRevealed && (
              <section className="mt-9 border-t border-border pt-7" aria-label="Book a Google Meet call">
                <h3 className="font-display text-xl uppercase">Now pick a time for a Google Meet call</h3>
                <p className="mt-2 text-sm text-muted-foreground">Choose an available time below. Your send buttons remain above if you need to try again.</p>
                <div className="mt-5 max-w-full overflow-auto border border-border bg-surface">
                  <iframe src={CALENDAR_EMBED} title="Google Calendar appointment schedule" width="100%" height="600" frameBorder="0" className="min-w-[320px]" />
                </div>
                <a href={CALENDAR_FALLBACK} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-foreground underline underline-offset-4 hover:text-primary">Open booking page <ArrowRight className="h-3 w-3" /></a>
              </section>
            )}
          </div>
        ) : (
          <>
            <Conversation className="min-h-0 flex-1" aria-label="Enquiry conversation">
              <ConversationContent className="gap-6 px-4 py-6 sm:px-8">
                {messages.map((item) => (
                  <Message key={item.id} from={item.role}>
                    <MessageContent className={item.role === "user" ? "group-[.is-user]:rounded-sm group-[.is-user]:bg-foreground group-[.is-user]:text-background" : "leading-relaxed"}>
                      {item.parts.map((part, partIndex) => part.type === "text" ? <MessageResponse key={partIndex}>{part.text}</MessageResponse> : null)}
                    </MessageContent>
                  </Message>
                ))}
                {status === "submitted" && <Shimmer className="text-sm">Considering your project…</Shimmer>}
                {!generating && field?.key === "service" && (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {SERVICES.map((item) => (
                      <Button key={item.key} variant="outline" className="h-auto min-h-20 justify-start whitespace-normal px-4 py-3 text-left" onClick={() => void send(item.key)}>
                        <div><span className="text-xs text-primary">{item.code}</span><p className="mt-1 font-display text-sm uppercase">{item.label}</p><p className="mt-1 text-xs text-muted-foreground">{item.short}</p></div>
                      </Button>
                    ))}
                  </div>
                )}
                {!generating && field?.options && <div className="flex flex-wrap gap-2">{field.options.map(([key, label]) => <Button key={key} variant="outline" onClick={() => void send(key)}>{label}</Button>)}</div>}
                {review && !generating && result && (
                  <section aria-label="Review your enquiry" className="border-t border-border pt-6">
                    <h2 className="font-display text-xl uppercase">Your project brief</h2>
                    <p className="mt-2 text-xs text-muted-foreground">Use the pencil to go back and edit any answer. Your result appears after the enquiry is saved.</p>
                    <dl className="mt-4 divide-y divide-border/40">
                      {CHAT_FIELDS.map((item, fieldIndex) => (
                        <div key={item.key} className="flex items-start justify-between gap-3 py-3">
                          <div className="min-w-0"><dt className="text-[10px] uppercase text-muted-foreground">{item.key.replace(/([A-Z])/g, " $1")}</dt><dd className="mt-1 whitespace-pre-wrap break-words text-sm">{item.key === "service" ? service?.label : item.key === "budget" ? budgetLabel(answers.budget) : item.key === "timeline" ? timelineLabel(answers.timeline) : item.options?.find(([key]) => key === answers[item.key])?.[1] ?? String(answers[item.key] || "—")}</dd></div>
                          <Button size="icon-sm" variant="ghost" title={`Edit ${item.key}`} aria-label={`Edit ${item.key}`} onClick={() => edit(fieldIndex)}><Pencil /></Button>
                        </div>
                      ))}
                    </dl>
                  </section>
                )}
              </ConversationContent>
              <ConversationScrollButton />
            </Conversation>
            <footer className="shrink-0 border-t border-border p-4 sm:px-6">
              {error && <p role="alert" className="mb-3 text-xs text-primary">{error}</p>}
              {review && !generating ? (
                <div className="flex justify-end"><Button onClick={() => void submit()} disabled={submitting}>{submitting ? <DotLoader tone="invert" label="Saving" /> : <>Save and see my result <ArrowRight /></>}</Button></div>
              ) : (
                <PromptInput onSubmit={({ text }) => send(text)} className="w-full">
                  <PromptInputTextarea ref={textarea} value={draft} onChange={(event) => setDraft(event.target.value)} disabled={generating} aria-label="Your answer" placeholder={field?.options ? "Choose an option above" : "Your answer…"} className="min-h-14 max-h-28 bg-background text-foreground" />
                  <PromptInputFooter className="justify-between">
                    <div>{index > 0 && <Button type="button" variant="ghost" size="sm" onClick={goBack} disabled={generating}><ArrowLeft /> Back</Button>}</div>
                    <PromptInputSubmit status={status} onStop={stop} disabled={!generating && (!draft.trim() || Boolean(field?.options))} className="h-9 w-9" />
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
