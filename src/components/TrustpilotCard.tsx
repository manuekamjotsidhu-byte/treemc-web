import React from "react";
import { ArrowUpRight, Star } from "lucide-react";

const TRUSTPILOT_URL = "https://www.trustpilot.com/review/treemchost.pro";

export default function TrustpilotCard() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6" aria-label="TreeMC on Trustpilot">
      <div className="card-clean flex flex-col items-center justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:p-8">
        <div className="flex items-center gap-4 text-left">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#00b67a]" aria-hidden="true">
            <Star className="h-6 w-6 fill-white text-white" />
          </span>
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Customer reviews</span>
            <h2 className="mt-0.5 text-xl font-semibold sm:text-2xl">TreeMC on Trustpilot</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">Read verified customer feedback or leave a review.</p>
          </div>
        </div>
        <a href={TRUSTPILOT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-sm font-bold transition hover:-translate-y-0.5">
          View on Trustpilot <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
