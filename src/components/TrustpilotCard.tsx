import React from "react";
import { ArrowUpRight, Star } from "lucide-react";

const TRUSTPILOT_URL = "https://www.trustpilot.com/review/treemchost.pro";

export default function TrustpilotCard() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6" aria-label="TreeMC on Trustpilot">
      <div className="card-clean flex flex-col items-center rounded-3xl p-8 text-center sm:p-10">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Customer reviews</span>
        <h2 className="mt-1 text-3xl font-extrabold sm:text-4xl">TreeMC on <span className="serif-it font-normal">Trustpilot</span></h2>
        <span className="mt-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#00b67a]" aria-hidden="true">
          <Star className="h-8 w-8 fill-white text-white" />
        </span>
        <p className="mt-4 max-w-md text-sm text-[var(--muted)]">Read what customers say about TreeMC Host, or share your own experience.</p>
        <a href={TRUSTPILOT_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-6 py-3 text-sm font-bold transition hover:-translate-y-0.5">
          View us on Trustpilot <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
