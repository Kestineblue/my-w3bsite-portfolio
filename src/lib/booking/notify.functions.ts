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

const OWNER_EMAIL = "mebunekestine23@gmail.com";

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function buildHtml(p: NotifyPayload) {
  const row = (k: string, v: string) =>
    `<tr><td style="padding:6px 12px 6px 0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#888;vertical-align:top">${k}</td><td style="padding:6px 0;font-size:14px;color:#1B1B1B">${v}</td></tr>`;
  const flags = p.flags.length
    ? `<tr><td style="padding:6px 12px 6px 0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#888;vertical-align:top">Flags</td><td style="padding:6px 0;font-size:13px;color:#F4011B">${p.flags.map(esc).join("<br/>")}</td></tr>`
    : "";
  return `
  <div style="font-family:monospace;background:#E7E7E7;padding:32px">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #d4d4d4">
      <div style="background:#F4011B;padding:16px 24px">
        <span style="color:#ffffff;font-size:12px;letter-spacing:3px;text-transform:uppercase">New Booking — ${esc(p.verdict.toUpperCase())} (${p.score}/100)</span>
      </div>
      <table style="padding:24px;width:100%;border-collapse:collapse">
        ${row("Name", esc(p.name))}
        ${row("Email", esc(p.email))}
        ${p.phone ? row("Phone", esc(p.phone)) : ""}
        ${p.company ? row("Company", esc(p.company)) : ""}
        ${row("Service", esc(p.service))}
        ${row("Budget", esc(p.budget))}
        ${row("Timeline", esc(p.timeline))}
        ${flags}
      </table>
      <div style="padding:0 24px 24px;font-size:11px;color:#888">Submitted via the intake form · review in your dashboard</div>
    </div>
  </div>`;
}

/**
 * Emails a booking summary to the owner via Resend (connector gateway).
 * Silently no-ops when credentials are missing, so a submission
 * never fails because of notification problems.
 */
export const notifyWhatsApp = createServerFn({ method: "POST" })
  .inputValidator((data: NotifyPayload) => data)
  .handler(async ({ data }) => {
    const lovKey = process.env["LOVABLE_API_KEY"];
    const resendKey = process.env["RESEND_API_KEY"];
    if (!resendKey) return { sent: false, reason: "not_configured" as const };

    // On Lovable: route through the connector gateway.
    // Elsewhere: set RESEND_API_KEY to your own Resend key (re_...) and omit LOVABLE_API_KEY.
    const viaGateway = Boolean(lovKey);
    const url = viaGateway
      ? "https://connector-gateway.lovable.dev/resend/emails"
      : "https://api.resend.com/emails";
    const headers: Record<string, string> = viaGateway
      ? { "Content-Type": "application/json", Authorization: `Bearer ${lovKey}`, "X-Connection-Api-Key": resendKey }
      : { "Content-Type": "application/json", Authorization: `Bearer ${resendKey}` };

    try {
      const res = await fetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify({
          from: "Noteworthy Dev <onboarding@resend.dev>",
          to: [OWNER_EMAIL],
          subject: `New booking — ${data.name} · ${data.service} (${data.verdict}, ${data.score}/100)`,
          html: buildHtml(data),
        }),
      });
      if (!res.ok) {
        console.error("[notify] send failed", res.status, await res.text());
        return { sent: false, reason: "send_failed" as const };
      }
      return { sent: true as const };
    } catch (err) {
      console.error("[notify] error", err);
      return { sent: false, reason: "error" as const };
    }
  });
