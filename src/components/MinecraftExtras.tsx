import React from "react";
import { ArrowUpRight, Box, Cpu, Globe, MessageSquare, ShieldCheck, Sparkles, Star } from "lucide-react";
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
            { num: "1", title: "Pick a plan", desc: "Choose an Intel Xeon or AMD EPYC plan in India or Dubai.", icon: Cpu },
            { num: "2", title: "Order in billing", desc: "Select your Minecraft egg (Paper, Purpur, Fabric, Forge, Bedrock) & pay via UPI.", icon: Box },
            { num: "3", title: "Share your IP", desc: "Send your server address to friends and start building right away.", icon: Globe },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="card-clean rounded-3xl p-6 relative overflow-hidden">
                <span className="font-pixel absolute top-4 right-5 text-3xl text-[var(--muted)]/20 select-none">
                  {step.num}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] mb-4">
                  <Icon className="h-5 w-5 text-blue-500" />
                </div>
                <h3 className="text-base font-bold">{step.title}</h3>
                <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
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
            { quote: "Smooth performance, easy-to-use Pterodactyl panel, and reliable backups. Highly recommended!", author: "Discord · AaravSMP" },
            { quote: "Best ping for our India + UAE player base. Zero lag even with 40+ players online.", author: "Discord · ZaydMC" },
            { quote: "Whenever we open a ticket for plugins or migrations, support helps us right away.", author: "Discord · KairoNetwork" },
          ].map((rev) => (
            <div key={rev.author} className="card-clean rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[var(--ink)]">&ldquo;{rev.quote}&rdquo;</p>
              </div>
              <div className="mt-4 text-xs font-medium text-[var(--muted)]">{rev.author}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Ready to build your world? CTA */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[#0d1117] p-8 sm:p-12 text-center text-white shadow-xl">
        <div className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-sky-300 mb-4">
          <Sparkles className="h-3.5 w-3.5" /> Java &amp; Bedrock · 20 TPS
        </div>
        <h2 className="font-pixel text-2xl sm:text-4xl font-bold">
          Ready to build your world?
        </h2>
        <p className="mt-2 text-sm text-slate-300">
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
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-6 py-3 text-xs font-bold text-white hover:bg-white/15"
          >
            <MessageSquare className="h-4 w-4" /> Join our Discord
          </a>
        </div>
      </section>
    </div>
  );
}
