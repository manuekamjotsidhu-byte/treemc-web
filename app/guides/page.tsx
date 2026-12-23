import React from "react";
import ArticleBrowser from "../../src/components/ArticleBrowser";
import { ARTICLES } from "../../src/data/articles";

import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "Hosting Guides – Minecraft, VPS, RDP & Discord Bot Setup",
  description: "Step-by-step setup guides for Minecraft plugins and crossplay, Linux VPS, Windows RDP, Discord bots, game servers and web hosting on TreeMC Host.",
  path: "/guides",
});

export default function GuidesIndexPage() {
  const guides = ARTICLES.filter((a) => a.kind === "guide");
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <JsonLd data={breadcrumbLd([{ name: "Guides", path: "/guides" }])} />
      <div className="mb-10 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Documentation</span>
        <h1 className="mt-2 text-3xl font-semibold sm:text-5xl">
          Setup <span className="serif-it font-normal">guides</span> &amp; tutorials
        </h1>
      </div>

      <ArticleBrowser articles={guides} base="/guides" action="Open guide" />
    </div>
  );
}
