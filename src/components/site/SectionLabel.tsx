import type { ReactNode } from "react";

export function SectionLabel({ id, children, right }: { id: string; children: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
      <p className="tick-label flex items-center gap-3">
        <span className="inline-block h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden />
        [{id}] {children}
      </p>
      {right ? <p className="tick-label hidden sm:block">{right}</p> : null}
    </div>
  );
}
