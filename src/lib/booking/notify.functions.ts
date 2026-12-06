import { createServerFn } from "@tanstack/react-start";

export type NotifyPayload = {
  name: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  budget: string;
  timeline: string;
  scope: string;
  verdict: string;
  score: number;
  flags: string[];
};

const OWNER_EMAIL = "mebunekestine23@gmail.com";

function esc(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function buildHtml(payload: NotifyPayload) {
  const row = (key: string, value: string) => `<tr><td style="padding:6px 12px 6px 0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#777;vertical-align:top">${key}</td><td style="padding:6px 0;font-size:14px;color:#1B1B1B">${value}</td></tr>`;
  const flags = payload.flags.length ? `<tr><td style="padding:6px 12px 6px 0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#777;vertical-align:top">Notes</td><td style="padding:6px 0;font-size:13px;color:#F4011B">${payload.flags.map(esc).join("<br/>")}</td></tr>` : "";
  return `<div style="font-family:monospace;background:#E7E7E7;padding:32px"><div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #d4d4d4"><div style="background:#F4011B;padding:16px 24px"><span style="color:#ffffff;font-size:12px;letter-spacing:3px;text-transform:uppercase">New Enquiry — ${esc(payload.verdict.toUpperCase())}</span></div><table style="padding:24px;width:100%;border-collapse:collapse">${row("Name", esc(payload.name))}${row("Email", esc(payload.email))}${row("WhatsApp", esc(payload.phone))}${row("Country", esc(payload.country))}${row("Service", esc(payload.service))}${row("Budget", esc(payload.budget))}${row("Timeline", esc(payload.timeline))}${row("Project", esc(payload.scope))}${flags}</table><div style="padding:0 24px 24px;font-size:11px;color:#777">Submitted via the enquiry form · review in your dashboard</div></div></div>`;
}

export const notifyOwner = createServerFn({ method: "POST" })
  .inputValidator((data: NotifyPayload) => data)
  .handler(async ({ data }) => {
    const lovKey = process.env["LOVABLE_API_KEY"];
    const resendKey = process.env["RESEND_API_KEY"];
    if (!resendKey) return { sent: false, reason: "not_configured" as const };

    const viaGateway = Boolean(lovKey);
    const url = viaGateway ? "https://connector-gateway.lovable.dev/resend/emails" : "https://api.resend.com/emails";
    const headers: Record<string, string> = viaGateway
      ? { "Content-Type": "application/json", Authorization: `Bearer ${lovKey}`, "X-Connection-Api-Key": resendKey }
      : { "Content-Type": "application/json", Authorization: `Bearer ${resendKey}` };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers,
        redirect: "manual",
        body: JSON.stringify({
          from: "Noteworthy Dev <onboarding@resend.dev>",
          to: [OWNER_EMAIL],
          subject: `New enquiry — ${data.name} · ${data.service} (${data.verdict})`,
          html: buildHtml(data),
        }),
      });
      if (!response.ok) {
        console.error("[notify] send failed", response.status);
        return { sent: false, reason: "send_failed" as const };
      }
      return { sent: true as const };
    } catch (error) {
      console.error("[notify] error", error instanceof Error ? error.message : "unknown error");
      return { sent: false, reason: "error" as const };
    }
  });
