import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Landmark, MessageSquare, ShieldCheck, Zap } from "lucide-react";
import catalog from "../data/catalog.json";

function PaymentBrandBadge({ id }: { id: string }) {
  switch (id) {
    case "upi":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M5 4l6 8-6 8h3.5l6-8-6-8H5z" fill="#097939" />
          <path d="M10.5 4l6 8-6 8H14l6-8-6-8h-3.5z" fill="#ED752E" />
        </svg>
      );
    case "gpay":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M12.2 10.2v3.8h5.3c-.2 1.2-.9 2.3-2 3l3.2 2.5c1.9-1.7 3-4.3 3-7.3 0-.7-.1-1.4-.2-2h-9.3z" fill="#4285F4" />
          <path d="M6.4 14.3l-.7.5-2.6 2C4.7 19.9 8.1 22 12.2 22c2.9 0 5.4-1 7.2-2.6l-3.2-2.5c-.9.6-2.1 1-3.9 1-3 0-5.5-2-6.4-4.7l-.5.1z" fill="#34A853" />
          <path d="M3.1 7.2C2.4 8.6 2 10.3 2 12s.4 3.4 1.1 4.8l3.3-2.5c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3L3.1 7.2z" fill="#FBBC05" />
          <path d="M12.2 6.1c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.5 2.9 15 2 12.2 2 8.1 2 4.7 4.1 3.1 7.2l3.3 2.5c.9-2.7 3.4-4.6 5.8-4.6z" fill="#EA4335" />
        </svg>
      );
    case "phonepe":
      return (
        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#5F259F] text-[9px] font-extrabold text-white">
          पे
        </span>
      );
    case "paytm":
      return (
        <span className="flex h-4 px-1 shrink-0 items-center justify-center rounded bg-[#00BAF2] text-[8px] font-extrabold tracking-tight text-white">
          Pay
        </span>
      );
    case "bhim":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M6 3l8 9-8 9h4l8-9-8-9H6z" fill="#F37021" />
          <path d="M10 3l8 9-8 9h3.5l8-9-8-9H10z" fill="#00893D" />
        </svg>
      );
    case "rupay":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M4 5h8.5c2.2 0 3.5 1.3 3.5 3.3 0 1.7-1 2.9-2.6 3.2L16.5 19h-3.2l-2.7-7H7v7H4V5zm3 2.4v2.8h5.1c.9 0 1.5-.5 1.5-1.4s-.6-1.4-1.5-1.4H7z" fill="#1A4789" />
          <path d="M17 5l4 7-4 7h2.5l4-7-4-7H17z" fill="#F37021" />
        </svg>
      );
    case "visa":
      return (
        <span className="flex h-4 px-1 shrink-0 items-center justify-center rounded bg-[#1A1F71] text-[8px] font-black italic tracking-tight text-white">
          VISA
        </span>
      );
    case "paypal":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M7.5 19H4.8l1.9-12h5.2c2.5 0 4 1.3 3.6 3.7-.4 2.6-2.4 3.9-5 3.9H8.3L7.5 19z" fill="#003087" />
          <path d="M10.2 21H7.7l1.6-10h4.5c2.1 0 3.4 1.1 3.1 3.1-.3 2.2-2 3.3-4.2 3.3h-1.8L10.2 21z" fill="#0079C1" />
        </svg>
      );
    case "pkr":
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px]" aria-hidden="true">
          <path d="M0 0h24v16H0z" fill="#01411C" />
          <path d="M0 0h6v16H0z" fill="#e8ece9" />
          <path d="M17.6 11.300A4.600 4.600 0 1 1 14.300 3.500a3.800 3.800 0 1 0 3.300 7.800z" fill="#fff" />
          <path d="M18 4l.5 1.300 1.400.1-1.100.9.4 1.300-1.200-.8-1.200.8.4-1.300-1.100-.9 1.400-.1z" fill="#fff" />
        </svg>
      );
    case "netbanking":
      return <Landmark className="h-4 w-4 shrink-0 text-slate-600 dark:text-slate-300" />;
    case "usdt":
      return (
        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#26A17B] text-[9px] font-extrabold text-white">
          ₮
        </span>
      );
    case "eth":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M12 2L5.5 12.2 12 16l6.5-3.8L12 2z" fill="#627EEA" />
          <path d="M12 17.3L5.5 13.5 12 22l6.5-8.5-6.5 3.8z" fill="#454A75" />
        </svg>
      );
    default:
      return null;
  }
}

export function LandingHighlights() {
  const paymentMethods = [
    { id: "upi", label: "UPI" },
    { id: "gpay", label: "Google Pay" },
    { id: "phonepe", label: "PhonePe" },
    { id: "paytm", label: "Paytm" },
    { id: "bhim", label: "BHIM" },
    { id: "rupay", label: "RuPay" },
    { id: "visa", label: "Visa" },
    { id: "pkr", label: "PKR (Pakistan)" },
    { id: "paypal", label: "PayPal" },
    { id: "netbanking", label: "Net Banking" },
    { id: "usdt", label: "USDT" },
    { id: "eth", label: "Ethereum" },
  ];

  return (
    <div className="space-y-20 py-12">
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">How to order</span>
          <h2 className="mt-1 text-3xl sm:text-4xl font-semibold tracking-tight">
            Online in <span className="serif-it font-normal">three steps</span>
          </h2>
        </div>
        <ol className="grid gap-5 md:grid-cols-3">
          {[
            { title: "Pick a plan", text: "Choose the service, region and size. Ask on Discord if you are unsure." },
            { title: "Choose your software", text: "Select your server software or operating system at checkout." },
            { title: "Pay and manage", text: "Pay your invoice by UPI or FamPay, then manage the service from your account and panel." },
          ].map((step, i) => (
            <li key={step.title} className="card-clean rounded-3xl p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d4f45a] text-sm font-extrabold text-[#17240c]">{i + 1}</span>
              <h3 className="mt-4 text-base font-bold">{step.title}</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 3. Why TreeMC + Payment Methods */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Why TreeMC */}
          <div className="card-clean rounded-3xl p-6 sm:p-8">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Why TreeMC</span>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight">
              Fast, protected <span className="serif-it font-normal">and always there</span>
            </h2>
            <div className="mt-6 space-y-5">
              {[
                { icon: Zap, title: "Fast and low latency", desc: "Choose a region near your players: India, Dubai, Singapore, Germany, USA, or Canada." },
                { icon: ShieldCheck, title: "DDoS Protection", desc: "Always-on L3/L4/L7 mitigation across all game, VPS, VDS, and RDP nodes." },
                { icon: MessageSquare, title: "24/7 Discord support", desc: "Reach our team on Discord anytime for migrations, upgrades, or custom setups." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                      <Icon className="h-4 w-4 text-lime-700 dark:text-[var(--lime)]" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">{item.title}</div>
                      <p className="mt-0.5 text-xs text-[var(--muted)]">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium">
              {["Scalable", "Quick setup", "Easy to manage", "Cloud Backups", "Egg Selector"].map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1">
                  <Check className="h-3 w-3 text-lime-700 dark:text-[var(--lime)]" /> {tag}
                </span>
              ))}
            </div>
          </div>

          {/* We Accept Payment Methods */}
          <div className="card-clean rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">We accept</span>
              <h2 className="mt-1 text-3xl font-semibold tracking-tight">
                Instant INR <span className="serif-it font-normal">&amp; global payments</span>
              </h2>
              <p className="mt-2 text-xs text-[var(--muted)]">
                Pay seamlessly in INR via UPI / FamPay Instant, or pay in PKR and other currencies through Discord.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {paymentMethods.map((pm) => (
                  <span
                    key={pm.id}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold shadow-sm"
                  >
                    <PaymentBrandBadge id={pm.id} /> {pm.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/pricing" className="btn-lime inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold">
                See starting plans <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={catalog.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-xs font-semibold"
              >
                Ask on Discord <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
