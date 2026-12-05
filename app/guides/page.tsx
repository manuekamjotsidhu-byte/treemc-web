import React from "react";
import ArticleBrowser from "../../src/components/ArticleBrowser";
import { ARTICLES } from "../../src/data/articles";

export const metadata = {
  title: "Guides — Setup Tutorials for Minecraft, VPS, RDP & Discord Bots | TreeMC",
  description: "Step-by-step setup guides for GeyserMC crossplay, PaperMC optimization, MetaTrader 5 on Windows RDP, Discord bots, and Linux VPS security.",
};

export default function GuidesIndexPage() {
  const guides = ARTICLES.filter((a) => a.kind === "guide");
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-10 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Documentation</span>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">
          Setup <span className="serif-it font-normal">guides</span> &amp; tutorials
        </h1>
      </div>

      <ArticleBrowser articles={guides} base="/guides" action="Open guide" />
    </div>
  );
}
