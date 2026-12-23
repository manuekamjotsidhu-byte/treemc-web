import React from "react";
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
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <JsonLd data={breadcrumbLd([{ name: "Blog", path: "/blog" }])} />
      <div className="mb-10 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">TreeMC Blog</span>
        <h1 className="mt-2 text-3xl font-semibold sm:text-5xl">
          Hosting <span className="serif-it font-normal">insights</span> &amp; articles
        </h1>
      </div>

      <ArticleBrowser articles={posts} base="/blog" action="Read article" />
    </div>
  );
}
