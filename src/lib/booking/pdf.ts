export type BookingPdfData = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  service: string;
  budget: string | null;
  timeline: string | null;
  scope: string | null;
  red_flags: string[] | null;
  verdict: string;
  score: number;
  status?: string;
  approved?: boolean;
  viewed_at?: string | null;
  contacted_at?: string | null;
  handled_at?: string | null;
  created_at: string;
  answers: Record<string, unknown>;
};

const RED: [number, number, number] = [244, 1, 27];
const DARK: [number, number, number] = [27, 27, 27];
const GREY: [number, number, number] = [124, 124, 124];
const LIGHT: [number, number, number] = [231, 231, 231];

const M = 16; // margin mm
const W = 210;
const H = 297;

function label(v: string) {
  return v.replace(/[_-]/g, " ").toUpperCase();
}

function stringify(value: unknown): string {
  if (value == null) return "—";
  if (Array.isArray(value)) return value.length ? value.map(stringify).join(", ") : "—";
  if (typeof value === "object") return JSON.stringify(value);
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return String(value);
}

/** Generates and downloads a branded one-page-plus booking summary PDF. */
export async function downloadBookingPdf(b: BookingPdfData) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  let y = 0;

  const header = () => {
    doc.setFillColor(...RED);
    doc.rect(0, 0, W, 34, "F");
    doc.setTextColor(...LIGHT);
    doc.setFont("courier", "bold");
    doc.setFontSize(18);
    doc.text("BOOKING SUMMARY", M, 17);
    doc.setFont("courier", "normal");
    doc.setFontSize(8);
    doc.text("KESTINE ANDREW'S / NOTEWORTHY DEV", M, 24);
    doc.text(`REF ${b.id.slice(0, 8).toUpperCase()}`, W - M, 17, { align: "right" });
    doc.text(new Date(b.created_at).toISOString().slice(0, 16).replace("T", " "), W - M, 24, {
      align: "right",
    });
    y = 34 + 12;
  };

  const footer = () => {
    const pages = doc.getNumberOfPages();
    for (let p = 1; p <= pages; p++) {
      doc.setPage(p);
      doc.setDrawColor(...LIGHT);
      doc.setLineWidth(0.3);
      doc.line(M, H - 14, W - M, H - 14);
      doc.setFont("courier", "normal");
      doc.setFontSize(7);
      doc.setTextColor(...GREY);
      doc.text("CONFIDENTIAL — INTERNAL RECORD", M, H - 9);
      doc.text(`PAGE ${p} / ${pages}`, W - M, H - 9, { align: "right" });
    }
  };

  const ensure = (need: number) => {
    if (y + need > H - 22) {
      doc.addPage();
      y = M + 6;
    }
  };

  const sectionTitle = (n: string, t: string) => {
    ensure(16);
    doc.setFont("courier", "normal");
    doc.setFontSize(7);
    doc.setTextColor(...RED);
    doc.text(`[ ${n} ]`, M, y);
    doc.setFont("courier", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...DARK);
    doc.text(t.toUpperCase(), M, y + 6);
    doc.setDrawColor(...DARK);
    doc.setLineWidth(0.4);
    doc.line(M, y + 8.5, W - M, y + 8.5);
    y += 14;
  };

  const field = (k: string, v: string) => {
    const lines = doc.splitTextToSize(v || "—", W - M * 2 - 42);
    ensure(lines.length * 4.6 + 3);
    doc.setFont("courier", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...GREY);
    doc.text(label(k), M, y);
    doc.setFontSize(9);
    doc.setTextColor(...DARK);
    doc.text(lines, M + 42, y);
    y += lines.length * 4.6 + 3;
  };

  header();

  // Verdict block
  const verdictText = b.verdict.toUpperCase();
  doc.setFillColor(...(b.verdict === "declined" ? RED : DARK));
  doc.rect(M, y - 6, W - M * 2, 20, "F");
  doc.setFont("courier", "bold");
  doc.setFontSize(14);
  doc.setTextColor(...LIGHT);
  doc.text(verdictText, M + 5, y + 4);
  doc.setFont("courier", "normal");
  doc.setFontSize(9);
  doc.text(`FIT SCORE ${b.score} / 100`, W - M - 5, y + 4, { align: "right" });
  y += 26;

  sectionTitle("01", "Contact");
  field("Name", b.name);
  field("Email", b.email);
  field("Company", b.company ?? "—");

  y += 4;
  sectionTitle("02", "Project");
  field("Service", b.service);
  field("Budget", b.budget ?? "—");
  field("Timeline", b.timeline ?? "—");
  field("Scope", b.scope ?? "—");

  y += 4;
  sectionTitle("03", "Risk Flags");
  if (b.red_flags?.length) {
    for (const f of b.red_flags) {
      const lines = doc.splitTextToSize(f, W - M * 2 - 6);
      ensure(lines.length * 4.6 + 2);
      doc.setFont("courier", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...RED);
      doc.text("×", M, y);
      doc.setTextColor(...DARK);
      doc.text(lines, M + 6, y);
      y += lines.length * 4.6 + 2;
    }
  } else {
    doc.setFont("courier", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...GREY);
    doc.text("None recorded.", M, y);
    y += 6;
  }

  y += 4;
  sectionTitle("04", "Lifecycle");
  field("Stage", (b.status ?? "new").toUpperCase());
  field("Access", b.approved ? "APPROVED — credentials released" : "LOCKED — credentials withheld");
  field("Created", new Date(b.created_at).toLocaleString());
  field("Viewed", b.viewed_at ? new Date(b.viewed_at).toLocaleString() : "—");
  field("Contacted", b.contacted_at ? new Date(b.contacted_at).toLocaleString() : "—");
  field("Handled", b.handled_at ? new Date(b.handled_at).toLocaleString() : "—");

  y += 4;
  sectionTitle("05", "Full Questionnaire");
  const entries = Object.entries(b.answers ?? {});
  if (entries.length === 0) {
    doc.setFont("courier", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...GREY);
    doc.text("No additional answers.", M, y);
    y += 6;
  } else {
    for (const [k, v] of entries) field(k, stringify(v));
  }

  footer();

  const safe = b.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  doc.save(`booking-${safe}-${b.id.slice(0, 8)}.pdf`);
}
