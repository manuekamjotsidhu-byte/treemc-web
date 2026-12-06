import React from "react";
import { notFound } from "next/navigation";
import { ARTICLES, isIndexable } from "../../../src/data/articles";
import ArticleView from "../../../src/components/ArticleView";
import { pageMeta } from "../../../src/lib/seo";

export function generateStaticParams() {
  return ARTICLES.filter((a) => a.kind === "blog").map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = ARTICLES.find((a) => a.kind === "blog" && a.slug === slug);
  return item ? pageMeta({ title: `${item.title} | TreeMC`, description: item.summary, path: `/blog/${item.slug}`, noindex: !isIndexable(item) }) : {};
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.kind === "blog" && a.slug === slug);
  if (!article) return notFound();
  return <ArticleView article={article} />;
}
