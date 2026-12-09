import React from "react";
import ArticleBrowser from "../../src/components/ArticleBrowser";
import { ARTICLES } from "../../src/data/articles";

import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import PageIntro from "../../src/components/PageIntro";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "Hosting Guides – Minecraft, VPS, RDP & Discord Bot Setup",
  description: "Step-by-step setup guides for Minecraft plugins and crossplay, Linux VPS, Windows RDP, Discord bots, game servers and web hosting on TreeMC Host.",
  path: "/guides",
});

export default function GuidesIndexPage() {
  const guides = ARTICLES.filter((a) => a.kind === "guide");
  return (
    <>
      <PageIntro kicker="Guides" title={<>Setup <span className="serif-it">guides &amp; tutorials</span></>} text="Step-by-step setup help for Minecraft, VPS, Windows RDP, bots and web hosting." />
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <JsonLd data={breadcrumbLd([{ name: "Guides", path: "/guides" }])} />

      <ArticleBrowser articles={guides} base="/guides" action="Open guide" />
    </div>
    </>
  );
}
