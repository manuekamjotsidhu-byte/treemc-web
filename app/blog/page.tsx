import React from "react";
import ArticleBrowser from "../../src/components/ArticleBrowser";
import { ARTICLES } from "../../src/data/articles";

export const metadata = {
  title: "Blog — Hosting Benchmarks, VPS & Minecraft Guides | TreeMC",
  description: "Read TreeMC articles on Cloud VPS regions, Windows RDP vs Linux VPS, and Minecraft server sizing.",
};

export default function BlogIndexPage() {
  const posts = ARTICLES.filter((a) => a.kind === "blog");
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-10 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">TreeMC Blog</span>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">
          Hosting <span className="serif-it font-normal">insights</span> &amp; articles
        </h1>
      </div>

      <ArticleBrowser articles={posts} base="/blog" action="Read article" />
    </div>
  );
}
