import React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import catalog from "../data/catalog.json";

export function MinecraftExtras() {
  return (
    <div className="space-y-16 mt-16">
      {/* Three steps to play */}
      <section>
        <div className="text-center mb-8">
          <span className="inline-block rounded-lg bg-[#d4f45a] px-3 py-1 text-xs font-bold text-[#18240a]">
            How to start
          </span>
          <h2 className="font-pixel mt-3 text-2xl sm:text-3xl font-bold tracking-tight">
            Three steps to play
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            { num: "1", title: "Pick a plan", desc: "Choose an Intel Xeon or AMD EPYC plan in India or Dubai.", color: "from-amber-400 to-yellow-600" },
            { num: "2", title: "Order in billing", desc: "Select your Minecraft egg (Paper, Purpur, Fabric, Forge, Bedrock) & pay via UPI.", color: "from-cyan-400 to-teal-600" },
            { num: "3", title: "Share your IP", desc: "Send your server address to friends and start building right away.", color: "from-emerald-400 to-green-700" },
          ].map((step) => (
            <div key={step.num} className="card-clean rounded-3xl p-6 relative overflow-hidden">
              <span className="font-pixel absolute top-4 right-5 text-3xl text-[var(--muted)]/20 select-none">
                {step.num}
              </span>
              <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${step.color} shadow-sm mb-4`} />
              <h3 className="text-base font-bold">{step.title}</h3>
              <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 card-clean rounded-2xl p-4 flex flex-wrap items-center justify-center gap-3 text-xs">
          <span className="text-[var(--muted)]">Your server address</span>
          <span className="font-pixel font-bold text-[var(--ink)]">play.treemchost.pro</span>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
            ● Online
          </span>
        </div>
      </section>

      {/* Loved by server owners */}
      <section>
        <div className="mb-6">
          <span className="inline-block rounded-lg bg-[#d4f45a] px-3 py-1 text-xs font-bold text-[#18240a]">
            Reviews
          </span>
          <h2 className="font-pixel mt-3 text-2xl sm:text-3xl font-bold tracking-tight">
            Loved by server owners
          </h2>
          <p className="mt-1.5 text-xs text-[var(--muted)]">
            Trusted by Indian and Dubai SMP communities for smooth 20 TPS performance and fast ticket support.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            { quote: "Smooth performance, easy-to-use Pterodactyl panel, and reliable backups. Highly recommended!", author: "Discord · AaravSMP", accent: "from-emerald-400 to-green-600" },
            { quote: "Best ping for our India + UAE player base. Zero lag even with 40+ players online.", author: "Discord · ZaydMC", accent: "from-cyan-400 to-blue-600" },
            { quote: "Whenever we open a ticket for plugins or migrations, support helps us right away.", author: "Discord · KairoNetwork", accent: "from-amber-400 to-orange-500" },
          ].map((rev) => (
            <div key={rev.author} className="card-clean rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${rev.accent} mb-4`} />
                <p className="text-sm leading-relaxed text-[var(--ink)]">&ldquo;{rev.quote}&rdquo;</p>
              </div>
              <div className="mt-4 text-xs font-medium text-[var(--muted)]">{rev.author}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Ready to build your world? CTA */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-sky-600 via-sky-500 to-sky-400 p-8 sm:p-12 text-center text-white shadow-lg">
        <h2 className="font-pixel text-2xl sm:text-4xl font-bold drop-shadow-sm">
          Ready to build your world?
        </h2>
        <p className="mt-2 text-sm text-white/90">
          Minecraft plans start at ₹89/month in India &amp; Dubai with Google Drive Cloud Backups.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={catalog.billingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lime inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs font-bold shadow"
          >
            Pick your plan <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={catalog.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-xs font-bold text-slate-900 shadow hover:bg-slate-100"
          >
            <MessageSquare className="h-4 w-4" /> Join our Discord
          </a>
        </div>
        <div className="mt-6 h-3 w-full rounded-b-xl bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-600 opacity-90" />
      </section>
    </div>
  );
}
