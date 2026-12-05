import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Headset, ReceiptText, Rocket, ShieldCheck, Wallet } from "lucide-react";
import { ARTICLES } from "../data/articles";
import catalog from "../data/catalog.json";

const REASONS = [
  { icon: Rocket, title: "Order and go", text: "Choose a plan, pick your software and manage it from the panel." },
  { icon: ShieldCheck, title: "DDoS protection", text: "Protection is included with our hosting plans." },
  { icon: Wallet, title: "Pay your way", text: "UPI and FamPay for INR, with other options through Discord." },
  { icon: ReceiptText, title: "Clear billing", text: "Invoices, renewals and services in one client area." },
  { icon: Headset, title: "Real support", text: "Open a ticket or ask the team on Discord." },
  { icon: BookOpen, title: "Guides for each service", text: "Step-by-step help for games, bots, web, VPS and RDP." },
];

export function WhyTreeMC() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h2 className="mb-8 text-center text-3xl font-extrabold sm:text-4xl">Why <span className="serif-it font-normal">TreeMC</span></h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {REASONS.map((r) => (
          <div key={r.title} className="card-clean rounded-3xl p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><r.icon className="h-5 w-5" /></span>
            <h3 className="mt-4 text-base font-bold">{r.title}</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HelpAndCommunity() {
  const picks = ["order-your-first-server", "change-minecraft-version", "connect-to-linux-vps"];
  const guides = ARTICLES.filter((a) => picks.includes(a.slug));
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-3xl font-extrabold">Start with a <span className="serif-it font-normal">guide</span></h2>
        <Link href="/guides" className="inline-flex items-center gap-1 text-sm font-bold hover:underline">All guides <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {guides.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="card-clean rounded-3xl p-6 transition hover:-translate-y-0.5">
            <span className="text-xs font-semibold text-[var(--muted)]">{g.category} · {g.readTime}</span>
            <h3 className="mt-2 text-base font-bold">{g.title}</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">{g.summary}</p>
          </Link>
        ))}
      </div>
      <div className="card-clean mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6">
        <div><h3 className="text-lg font-extrabold">Join the TreeMC Discord</h3><p className="text-sm text-[var(--muted)]">Ask questions, get support and hear about new plans.</p></div>
        <a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="btn-lime rounded-xl px-5 py-3 text-sm font-bold">Join Discord ↗</a>
      </div>
    </section>
  );
}
