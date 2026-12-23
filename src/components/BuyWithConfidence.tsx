import React from "react";
import Link from "next/link";
import { Activity, ArrowUpRight, Headset, ReceiptText, RotateCcw } from "lucide-react";

// Keep these in step with /refund-policy and /sla.
const FACTS = [
  { icon: Activity, title: "Check our uptime yourself", text: "Our public status page shows what is online right now, before you spend anything.", link: "Open status page", href: "https://status.treemchost.pro" },
  { icon: RotateCcw, title: "Written refund rules", text: "Ask within 24 hours of your first payment if a fault on our side stops the service working, or if we cannot deliver it.", link: "Read the refund policy", href: "/refund-policy" },
  { icon: ReceiptText, title: "Outages add days", text: "Qualifying downtime extends your renewal date. The SLA lists how much, and what is not covered.", link: "Read the SLA", href: "/sla" },
  { icon: Headset, title: "Talk to us first", text: "Ask on Discord, open a ticket or email support@treemchost.pro. You do not need an order to ask a question.", link: "Contact us", href: "/contact" },
];

export default function BuyWithConfidence() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6" aria-labelledby="buy-with-confidence">
      <h2 id="buy-with-confidence" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        Check us <span className="serif-it font-normal">before you pay</span>
      </h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FACTS.map((f) => {
          const external = f.href.startsWith("http");
          return (
            <div key={f.title} className="card-clean flex flex-col rounded-2xl p-6">
              <f.icon className="h-5 w-5 text-lime-700 dark:text-[var(--lime)]" aria-hidden="true" />
              <h3 className="mt-4 text-base font-bold">{f.title}</h3>
              <p className="mt-1 flex-1 text-sm text-[var(--muted)]">{f.text}</p>
              <Link href={f.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-4 inline-flex min-h-[44px] items-center gap-1 text-sm font-bold hover:underline">
                {f.link} {external && <ArrowUpRight className="h-4 w-4" />}
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
