import { createServerFn } from "@tanstack/react-start";

export type NotifyPayload = {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  service: string;
  budget: string;
  timeline: string;
  verdict: string;
  score: number;
  flags: string[];
};

function buildMessage(p: NotifyPayload) {
  return [
    `NEW BOOKING — ${p.verdict.toUpperCase()} (${p.score}/100)`,
    `${p.name} <${p.email}>${p.phone ? ` · ${p.phone}` : ""}${p.company ? ` · ${p.company}` : ""}`,
    `Service: ${p.service}`,
    `Budget: ${p.budget} · Timeline: ${p.timeline}`,
    p.flags.length ? `Flags:\n${p.flags.join("\n")}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * Pushes a booking summary to the owner's WhatsApp via the WhatsApp Cloud API.
 * Silently no-ops when the credentials are not configured, so a submission
 * never fails because of notification problems.
 */
export const notifyWhatsApp = createServerFn({ method: "POST" })
  .inputValidator((data: NotifyPayload) => data)
  .handler(async ({ data }) => {
    const token = process.env["WHATSAPP_TOKEN"];
    const phoneId = process.env["WHATSAPP_PHONE_NUMBER_ID"];
    const to = process.env["WHATSAPP_TO"] ?? "237680266954";

    if (!token || !phoneId) return { sent: false, reason: "not_configured" as const };

    try {
      const res = await fetch(`https://graph.facebook.com/v20.0/${phoneId}/messages`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to,
          type: "text",
          text: { preview_url: false, body: buildMessage(data) },
        }),
      });
      if (!res.ok) {
        console.error("[whatsapp] send failed", res.status, await res.text());
        return { sent: false, reason: "send_failed" as const };
      }
      return { sent: true as const };
    } catch (err) {
      console.error("[whatsapp] error", err);
      return { sent: false, reason: "error" as const };
    }
  });
