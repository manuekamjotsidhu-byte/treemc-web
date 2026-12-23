import React from "react";
import PageIntro from "../../src/components/PageIntro";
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
    <>
      <JsonLd data={breadcrumbLd([{ name: "Guides", path: "/guides" }])} />
      <PageIntro title="Guides" text="Step-by-step setup for game servers, VPS, Windows RDP, bots and websites." />
      <ArticleBrowser articles={guides} base="/guides" />
    </>
  );
}
