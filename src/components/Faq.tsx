import React from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  q: string;
  a: React.ReactNode;
}

/** Native details elements: every answer is in the page and opens without JavaScript. */
export default function Faq({ items, title = "Questions and answers" }: { items: FaqItem[]; title?: string }) {
  return (
    <section className="section" data-faq>
      <div className="grid gap-x-16 lg:grid-cols-[1fr_2fr]">
        <h2 className="h2 mb-8 max-w-xs self-start lg:sticky lg:top-28">{title}</h2>
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {items.map((it, i) => (
            <details key={it.q} className="group" open={i === 0}>
              <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-4 font-medium [&::-webkit-details-marker]:hidden">
                {it.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-[var(--muted)] transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="max-w-2xl pb-6 leading-relaxed text-[var(--muted)]">{it.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
