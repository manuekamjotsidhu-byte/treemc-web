import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Cpu, Landmark, MessageSquare, ShieldCheck, Zap } from "lucide-react";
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
    { id: "paypal", label: "PayPal" },
    { id: "netbanking", label: "Net Banking" },
    { id: "usdt", label: "USDT" },
    { id: "eth", label: "Ethereum" },
  ];

  return (
    <div className="space-y-20 py-12">
      {/* 1. Metrics Strip with Left Lime Bar */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="card-clean rounded-3xl p-6 sm:p-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { val: "6+", lbl: "server regions worldwide" },
              { val: "99.99%", lbl: "uptime target" },
              { val: "~19 ms", lbl: "average ping in India" },
              { val: "24/7", lbl: "support on Discord" },
            ].map((m) => (
              <div key={m.lbl} className="border-l-2 border-[#c3e840] pl-4">
                <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink)]">{m.val}</div>
                <div className="mt-1 text-xs sm:text-sm text-[var(--muted)]">{m.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. [ How to order ] Online in three steps */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <span className="serif-it text-sm text-[var(--muted)]">[ How to order ]</span>
          <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight">
            Online in <span className="serif-it font-normal">three steps</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[var(--muted)]">
            Choose your resources, pick your server egg or OS, and deploy automatically via billing or Discord.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Step 01 */}
          <div className="card-clean rounded-3xl p-5 flex flex-col justify-between">
            <div className="rounded-2xl border-2 border-blue-500/70 bg-[var(--surface)] p-4 shadow-sm">
              <div className="flex items-center justify-between text-xs font-bold mb-3">
                <span>TreeMC Discord</span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] text-emerald-600 dark:text-emerald-400">
                  ● 24/7 Online
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between rounded-lg border border-[var(--border)] px-3 py-2">
                  <span className="text-[var(--muted)]"># welcome</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">✓ Joined</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[var(--border)] px-3 py-2">
                  <span className="text-[var(--muted)]"># create-ticket</span>
                  <span className="font-semibold">Open</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[var(--border)] px-3 py-2">
                  <span className="text-[var(--muted)]"># giveaways</span>
                  <span className="text-[var(--muted)]">Plan help</span>
                </div>
              </div>
            </div>
            <div className="mt-5">
              <div className="flex items-baseline gap-2">
                <span className="serif-it text-lg text-[var(--muted)]">01.</span>
                <h3 className="text-base font-bold">Pick a plan or join Discord</h3>
              </div>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Browse Minecraft, Rust, FPS games, Cloud VPS, Windows RDP, Bot, or Web Hosting.
              </p>
            </div>
          </div>

          {/* Step 02 */}
          <div className="card-clean rounded-3xl p-5 flex flex-col justify-between">
            <div className="rounded-2xl border-2 border-blue-500/70 bg-[var(--surface)] p-4 shadow-sm space-y-2 text-xs">
              {[
                { k: "Service", v: "Minecraft · Paper" },
                { k: "Plan", v: "Sprout (2 GB)" },
                { k: "Location", v: "Noida / Dubai" },
                { k: "Price", v: "₹89 / month" },
              ].map((row) => (
                <div key={row.k} className="flex items-center justify-between rounded-lg border border-[var(--border)] px-3 py-2">
                  <span className="text-[var(--muted)]">{row.k}</span>
                  <span className="font-semibold">{row.v}</span>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <div className="flex items-baseline gap-2">
                <span className="serif-it text-lg text-[var(--muted)]">02.</span>
                <h3 className="text-base font-bold">Choose your egg &amp; location</h3>
              </div>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Select Paper, Purpur, Rust, CS:GO, Node.js, PHP-FPM, or Windows OS at checkout.
              </p>
            </div>
          </div>

          {/* Step 03 */}
          <div className="card-clean rounded-3xl p-5 flex flex-col justify-between">
            <div className="rounded-2xl border-2 border-blue-500/70 bg-[var(--surface)] p-4 shadow-sm text-xs">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono font-semibold text-[11px]">order-4821</span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  ● Server ready
                </span>
              </div>
              <div className="space-y-2">
                <div className="rounded-lg bg-[var(--card)] p-2.5">
                  <div className="text-[10px] font-bold text-[var(--muted)]">Checkout</div>
                  <div className="mt-0.5">Paid via UPI Instant (INR)</div>
                </div>
                <div className="rounded-lg bg-[#d4f45a]/25 p-2.5">
                  <div className="text-[10px] font-bold text-emerald-700 dark:text-lime-300">TreeMC Panel</div>
                  <div className="mt-0.5 font-medium">Deployed! Google Drive Cloud Backups active.</div>
                </div>
              </div>
            </div>
            <div className="mt-5">
              <div className="flex items-baseline gap-2">
                <span className="serif-it text-lg text-[var(--muted)]">03.</span>
                <h3 className="text-base font-bold">Instant deployment</h3>
              </div>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Pay via UPI (INR) or international methods and manage everything in Pterodactyl.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why TreeMC + Payment Methods */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Why TreeMC */}
          <div className="card-clean rounded-3xl p-6 sm:p-8">
            <span className="serif-it text-sm text-[var(--muted)]">[ Why TreeMC ]</span>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight">
              Fast, protected <span className="serif-it font-normal">and always there</span>
            </h2>
            <div className="mt-2 h-0.5 w-24 bg-[#c3e840]" />

            <div className="mt-6 space-y-5">
              {[
                { icon: Zap, title: "Fast and low latency", desc: "Choose a region near your players: India, Dubai, Singapore, Germany, USA, or Canada." },
                { icon: ShieldCheck, title: "DDoS Protected", desc: "Always-on L3/L4/L7 mitigation across all game, VPS, VDS, and RDP nodes." },
                { icon: MessageSquare, title: "24/7 Discord support", desc: "Reach our team on Discord anytime for migrations, upgrades, or custom setups." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                      <Icon className="h-4 w-4 text-blue-500" />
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
                  <Check className="h-3 w-3 text-blue-500" /> {tag}
                </span>
              ))}
            </div>
          </div>

          {/* We Accept Payment Methods */}
          <div className="card-clean rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="serif-it text-sm text-[var(--muted)]">We accept</span>
              <h2 className="mt-1 text-3xl font-extrabold tracking-tight">
                Instant INR <span className="serif-it font-normal">&amp; global payments</span>
              </h2>
              <p className="mt-2 text-xs text-[var(--muted)]">
                Pay seamlessly in INR via UPI / FamPay Instant, or use international payment methods via Discord Manual.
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

      {/* 4. [ Infrastructure ] Built on hardware you can trust */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="card-clean rounded-3xl p-6 sm:p-8">
          <span className="serif-it text-sm text-[var(--muted)]">[ Infrastructure ]</span>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight">
            Built on hardware <span className="serif-it font-normal">you can trust</span>
          </h2>
          <div className="mt-2 h-0.5 w-24 bg-[#c3e840]" />

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              { icon: Cpu, title: "Modern hardware", desc: "AMD Ryzen 9 9950X, AMD EPYC, and Intel Xeon nodes with enterprise NVMe SSDs & 1 Gbps ports." },
              { icon: ShieldCheck, title: "DDoS protection", desc: "Always-on network mitigation keeping your Minecraft, Rust, FPS, and VPS services online." },
              { icon: Zap, title: "99.99% Uptime terms", desc: "Redundant infrastructure backed by automated Google Drive cloud backups and fast support." },
            ].map((hw) => {
              const Icon = hw.icon;
              return (
                <div key={hw.title} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--card)] border border-[var(--border)] mb-3">
                    <Icon className="h-4 w-4 text-blue-500" />
                  </div>
                  <div className="text-sm font-bold">{hw.title}</div>
                  <p className="mt-1 text-xs text-[var(--muted)]">{hw.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
