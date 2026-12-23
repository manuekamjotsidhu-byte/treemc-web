"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const FAQ: { topic: string; q: string; a: string; guide?: string }[] = [
  { topic: "Ordering", q: "How do I order a server?", a: "Press Order now on a plan, choose any options, check out and pay the invoice.", guide: "order-your-first-server" },
  { topic: "Billing", q: "How can I pay?", a: "Pay in rupees by UPI or FamPay. For other ways to pay, choose the Discord option on the invoice.", guide: "pay-invoices-and-renew" },
  { topic: "Billing", q: "My payment is still pending. What now?", a: "Do not pay twice. Open a ticket with the invoice number and payment reference.", guide: "pay-invoices-and-renew" },
  { topic: "Billing", q: "Can I get a refund?", a: "The refund policy sets out what qualifies and how long you have to ask." },
  { topic: "Panel", q: "Where do I manage my game server?", a: "At panel.treemchost.pro, where you have the console, files, backups and more.", guide: "game-panel-basics" },
  { topic: "Panel", q: "How do I upload large files?", a: "Use SFTP with the details shown in your server's Settings page.", guide: "upload-files-with-sftp" },
  { topic: "Minecraft", q: "How do I change the Minecraft version?", a: "Back up first, then use the version changer on supported servers.", guide: "change-minecraft-version" },
  { topic: "Minecraft", q: "Can Bedrock players join my Java server?", a: "Yes, with GeyserMC and Floodgate.", guide: "setup-geysermc-java-bedrock-crossplay" },
  { topic: "VPS and RDP", q: "How do I connect to my VPS?", a: "Use the login details from your service page and connect with SSH.", guide: "connect-to-linux-vps" },
  { topic: "VPS and RDP", q: "How do I connect to Windows RDP?", a: "Use Remote Desktop Connection, or Microsoft's remote desktop app on other devices.", guide: "connect-to-windows-rdp" },
];

export default function HelpCenter() {
  const [query, setQuery] = useState("");
  const shown = FAQ.filter((f) => `${f.topic} ${f.q} ${f.a}`.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div>
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search questions" aria-label="Search questions" className="field w-full" />
      <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]" data-faq>
        {shown.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex min-h-[60px] cursor-pointer list-none items-center gap-6 py-4 font-medium [&::-webkit-details-marker]:hidden">
              <span className="flex-1">{f.q}</span>
              <span className="hidden text-sm font-normal text-[var(--muted)] sm:block">{f.topic}</span>
              <ChevronDown className="h-5 w-5 shrink-0 text-[var(--muted)] transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="max-w-2xl pb-5 leading-relaxed text-[var(--muted)]">
              <p>{f.a}</p>
              <Link href={f.guide ? `/guides/${f.guide}` : "/refund-policy"} className="link inline-flex min-h-[44px] items-center">{f.guide ? "Read the guide" : "Read the refund policy"}</Link>
            </div>
          </details>
        ))}
        {shown.length === 0 && <p className="py-6 text-[var(--muted)]">No question matches that search. Try another word, or contact us below.</p>}
      </div>
    </div>
  );
}
