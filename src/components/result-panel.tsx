"use client";

import type { ReactNode } from "react";
import { Check, Trophy } from "lucide-react";
import { useResultScroll } from "./result-scroll";

export function ResultPanel({ title, success, children }: { title: string; success?: boolean; children: ReactNode }) {
  const resultRef = useResultScroll(true);
  return (
    <section className="completion-panel" aria-live="polite" ref={resultRef} tabIndex={-1}>
      <div className="result-medallion" aria-hidden="true">
        {success ? <Trophy size={25} /> : <Check size={25} />}
      </div>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
