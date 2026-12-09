import React from "react";
import ArticleBrowser from "../../src/components/ArticleBrowser";
import { ARTICLES } from "../../src/data/articles";

import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import PageIntro from "../../src/components/PageIntro";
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
      <PageIntro kicker="Blog" title={<>Hosting <span className="serif-it">insights &amp; articles</span></>} text="Articles on Minecraft servers, VPS, bots and running your own hosting." />
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <JsonLd data={breadcrumbLd([{ name: "Blog", path: "/blog" }])} />

      <ArticleBrowser articles={posts} base="/blog" action="Read article" />
    </div>
    </>
  );
}
