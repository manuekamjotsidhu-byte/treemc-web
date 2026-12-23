import React from "react";
import Link from "next/link";
import SectionHead from "./SectionHead";

// Keep these in step with /refund-policy and /sla.
const FACTS = [
  { title: "Check our uptime yourself", text: "Our public status page shows what is online right now, before you spend anything.", link: "Open the status page", href: "https://status.treemchost.pro" },
  { title: "Written refund rules", text: "Ask within 24 hours of your first payment if a fault on our side stops the service working, or if we cannot deliver it.", link: "Read the refund policy", href: "/refund-policy" },
  { title: "Outages add days", text: "Qualifying downtime extends your renewal date. The SLA lists how much, and what is not covered.", link: "Read the SLA", href: "/sla" },
];

export default function BuyWithConfidence() {
  return (
    <section className="section">
      <SectionHead title="Check us before you pay" />
      <div className="grid gap-10 md:grid-cols-3">
        {FACTS.map((f) => (
          <div key={f.title} className="border-t border-[var(--border-strong)] pt-5">
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 leading-relaxed text-[var(--muted)]">{f.text}</p>
            <Link href={f.href} {...(f.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="link mt-3 inline-flex min-h-[44px] items-center">{f.link}</Link>
          </div>
        ))}
      </div>
    </section>
  );
}
