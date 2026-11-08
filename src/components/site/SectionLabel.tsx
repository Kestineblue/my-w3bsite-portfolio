import type { ReactNode } from "react";

export function SectionLabel({ id, children, right }: { id: string; children: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-4">
      <p className="tick-label flex items-center gap-3">
        <span className="inline-block h-1.5 w-1.5 bg-primary" aria-hidden />
        {id === "SECTION 01" ? "[SECTION 02] ABOUT ME" : id === "SECTION 02" ? "[SECTION 04] TESTIMONIALS" : id === "SECTION 04" ? "[SECTION 05] RESULTS" : id === "SECTION 05" ? "[SECTION 06] PROCESS" : id === "SECTION 08" ? "[SECTION 07] DOCUMENTING THE PROCESS" : id === "SECTION 09" ? "[SECTION 08] FAQ" : id === "TESTIMONIAL" ? "[TESTIMONIAL]" : `[${id}] ${children}`}
      </p>
      {right ? <p className="tick-label hidden sm:block">{right === "02 CLIENTS" ? "PAST CLIENTS" : right === "MEASURED / TO DATE" ? "METRICS / TO DATE" : right === "WORKFLOW / 07 STEPS" ? "WORKFLOW" : right === "PROJECT BRIEF" ? "THE PROBLEM" : right === "CLIENT WORD" ? "CLIENTS REMARK" : right}</p> : null}
    </div>
  );
}
