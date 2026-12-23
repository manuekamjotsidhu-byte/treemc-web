import React from "react";
import SectionHead from "./SectionHead";

/** What a service includes. Plain text on purpose: only facts a customer can check. */
export default function Features({ title = "What you get", items, children }: { title?: string; items: [title: string, text: React.ReactNode][]; children?: React.ReactNode }) {
  return (
    <section className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="section">
        <SectionHead title={title} />
        <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([t, d]) => (
            <div key={t}>
              <dt className="text-lg font-semibold">{t}</dt>
              <dd className="mt-2 leading-relaxed text-[var(--muted)]">{d}</dd>
            </div>
          ))}
        </dl>
        {children}
      </div>
    </section>
  );
}
