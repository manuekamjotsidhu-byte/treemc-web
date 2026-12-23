import React from "react";
import { Box, Cpu, Globe } from "lucide-react";

export function MinecraftExtras() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      {/* Three steps to play */}
      <section>
        <div className="text-center mb-8">
          <span className="inline-block rounded-lg bg-[#d4f45a] px-3 py-1 text-xs font-bold text-[#18240a]">
            How to start
          </span>
          <h2 className="font-pixel mt-3 text-2xl sm:text-3xl font-semibold tracking-tight">
            Three steps to play
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            { num: "1", title: "Pick a plan", desc: "Choose your location, then a processor and plan size.", icon: Cpu },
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
                  <Icon className="h-5 w-5 text-lime-700 dark:text-[var(--lime)]" />
                </div>
                <h3 className="text-base font-bold">{step.title}</h3>
                <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>

      </section>
    </div>
  );
}
