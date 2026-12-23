import React from "react";
import catalog from "../data/catalog.json";

const CHANNELS = [
  { title: "Support ticket", text: "Best for billing and problems with a service. Include the service name and, for payments, the invoice number.", href: `${catalog.billingUrl}/tickets/create`, label: "Open a ticket", main: true },
  { title: "Discord", text: "Ask the team and other customers, and hear about changes.", href: catalog.discordUrl, label: "Join Discord" },
  { title: "Email", text: "For anything that does not fit a ticket.", href: `mailto:${catalog.email}`, label: catalog.email },
];

export default function ContactChannels() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {CHANNELS.map((c) => (
        <div key={c.title} className="card-clean flex flex-col rounded-xl p-6">
          <h3 className="text-lg font-semibold">{c.title}</h3>
          <p className="mb-6 mt-2 leading-relaxed text-[var(--muted)]">{c.text}</p>
          <a href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`btn mt-auto w-full ${c.main ? "btn-primary" : "btn-secondary"}`}>{c.label}</a>
        </div>
      ))}
    </div>
  );
}
