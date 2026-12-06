import React from "react";
import { notFound } from "next/navigation";
import { ARTICLES, isIndexable } from "../../../src/data/articles";
import ArticleView from "../../../src/components/ArticleView";
import { pageMeta } from "../../../src/lib/seo";

export function generateStaticParams() {
  return ARTICLES.filter((a) => a.kind === "guide").map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = ARTICLES.find((a) => a.kind === "guide" && a.slug === slug);
  return item ? pageMeta({ title: `${item.title} | TreeMC`, description: item.summary, path: `/guides/${item.slug}`, noindex: !isIndexable(item) }) : {};
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.kind === "guide" && a.slug === slug);
  if (!article) return notFound();
  return <ArticleView article={article} />;
}
