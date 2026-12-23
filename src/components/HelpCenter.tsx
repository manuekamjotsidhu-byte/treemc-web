"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, Mail, MessageSquare, Search, Ticket } from "lucide-react";
import catalog from "../data/catalog.json";

const FAQ = [
  ["Ordering", "How do I order a server?", "Press Order Now on a plan, choose any options, check out and pay the invoice.", "order-your-first-server"],
  ["Billing", "How can I pay?", "UPI and FamPay for INR. For PKR and other methods choose the Discord option on the invoice.", "pay-invoices-and-renew"],
  ["Billing", "My payment is still pending. What now?", "Do not pay twice. Open a ticket with the invoice number and payment reference.", "pay-invoices-and-renew"],
  ["Billing", "Can I get a refund?", "Eligibility and conditions are set out in the refund policy.", ""],
  ["Panel", "Where do I manage my game server?", "At panel.treemchost.pro, where you have the console, files, backups and more.", "game-panel-basics"],
  ["Panel", "How do I upload large files?", "Use SFTP with the details shown in your server's Settings page.", "upload-files-with-sftp"],
  ["Minecraft", "How do I change the Minecraft version?", "Back up, then use the Version tab on supported servers.", "change-minecraft-version"],
  ["Minecraft", "Can Bedrock players join my Java server?", "Yes, with GeyserMC and Floodgate.", "setup-geysermc-java-bedrock-crossplay"],
  ["VPS & RDP", "How do I connect to my VPS?", "Use the login details from your service page and connect with SSH.", "connect-to-linux-vps"],
  ["VPS & RDP", "How do I connect to Windows RDP?", "Use Remote Desktop Connection, or Microsoft's remote desktop app on other devices.", "connect-to-windows-rdp"],
];

export default function HelpCenter() {
  const [q, setQ] = useState("");
  const shown = FAQ.filter((f) => f.join(" ").toLowerCase().includes(q.trim().toLowerCase()));
  const contacts = [
    { icon: Ticket, title: "Open a ticket", text: "Best for billing and service problems.", href: `${catalog.billingUrl}/tickets/create` },
    { icon: MessageSquare, title: "Discord", text: "Chat with the team and community.", href: catalog.discordUrl },
    { icon: Mail, title: "Email", text: catalog.email, href: `mailto:${catalog.email}` },
    { icon: BookOpen, title: "Guides", text: "Step-by-step instructions.", href: "/guides" },
  ];
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {contacts.map((c) => (
          <a key={c.title} href={c.href} className="card-clean rounded-3xl p-5 transition hover:-translate-y-0.5">
            <c.icon className="h-6 w-6 text-emerald-500" />
            <h2 className="mt-3 text-base font-semibold">{c.title}</h2>
            <p className="mt-1 break-words text-xs text-[var(--muted)]">{c.text}</p>
          </a>
        ))}
      </div>
      <label className="card-clean mt-10 flex items-center gap-2 rounded-2xl px-4 py-3">
        <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions" aria-label="Search questions" className="w-full bg-transparent text-sm outline-none" />
      </label>
      <div className="mt-4 space-y-3">
        {shown.map(([topic, question, answer, guide]) => (
          <details key={question} className="card-clean rounded-2xl p-4">
            <summary className="cursor-pointer text-sm font-bold">{question} <span className="ml-1 text-xs font-medium text-[var(--muted)]">{topic}</span></summary>
            <p className="mt-2 text-sm text-[var(--muted)]">{answer}</p>
            <Link href={guide ? `/guides/${guide}` : "/refund-policy"} className="mt-2 inline-block text-xs font-bold hover:underline">{guide ? "Read the guide →" : "Read the refund policy →"}</Link>
          </details>
        ))}
        {shown.length === 0 && <p className="text-center text-sm text-[var(--muted)]">No match. Open a ticket or ask on Discord.</p>}
      </div>
    </div>
  );
}
