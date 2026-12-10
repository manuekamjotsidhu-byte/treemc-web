import React from "react";
import { Box, Cpu, Globe } from "lucide-react";

export function MinecraftExtras() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      {/* Three steps to play */}
      <section>
        <div className="mb-8">
          <p className="kicker">How to start</p>
          <h2 className="mt-1 text-3xl sm:text-4xl">Three steps <span className="serif-it">to play</span></h2>
        </div>
        <ol className="grid gap-5 md:grid-cols-3">
          {[
            { title: "Pick a plan", desc: "Choose your location, then a processor and plan size.", icon: Cpu },
            { title: "Order in billing", desc: "Select your Minecraft egg (Paper, Purpur, Fabric, Forge, Bedrock) & pay via UPI.", icon: Box },
            { title: "Share your IP", desc: "Send your server address to friends and start building right away.", icon: Globe },
          ].map((step, i) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="card-clean rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <span className="display text-4xl text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</span>
                  <Icon className="h-5 w-5 text-[var(--muted)]" />
                </div>
                <h3 className="mt-4 text-base font-bold">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{step.desc}</p>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
