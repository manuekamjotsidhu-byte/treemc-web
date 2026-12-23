import React from "react";
import PageIntro from "../../src/components/PageIntro";
import ArticleBrowser from "../../src/components/ArticleBrowser";
import { ARTICLES } from "../../src/data/articles";

import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "Hosting Blog – VPS, Minecraft & Server Tips | TreeMC Host",
  description: "Articles on choosing a VPS region and CPU, Windows RDP vs Linux VPS, Minecraft server sizing and keeping your server secure.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const posts = ARTICLES.filter((a) => a.kind === "blog");
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Blog", path: "/blog" }])} />
      <PageIntro title="Blog" text="Help with choosing plans, hardware and locations." />
      <ArticleBrowser articles={posts} base="/blog" />
    </>
  );
}
