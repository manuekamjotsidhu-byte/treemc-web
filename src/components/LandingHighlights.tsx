import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Cpu, CreditCard, MessageSquare, ShieldCheck, Zap } from "lucide-react";
import catalog from "../data/catalog.json";

export function LandingHighlights() {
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
                Pay seamlessly in INR via UPI/FamPay or use international payment methods via Discord Manual.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {[
                  "UPI Instant",
                  "Google Pay",
                  "PhonePe",
                  "Paytm",
                  "BHIM",
                  "RuPay",
                  "Visa",
                  "PayPal",
                  "Net Banking",
                  "USDT",
                  "Ethereum",
                ].map((pm) => (
                  <span
                    key={pm}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold shadow-sm"
                  >
                    <CreditCard className="h-3.5 w-3.5 text-blue-500" /> {pm}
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
