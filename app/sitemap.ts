import type { MetadataRoute } from "next";
import { ARTICLES, isIndexable, articlePath } from "../src/data/articles";
import { GAMES_CATALOG } from "../src/data/games";
import { SITE_URL } from "../src/lib/seo";

const PAGES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/game-hosting", priority: 0.9, changeFrequency: "weekly" },
  { path: "/minecraft-hosting", priority: 0.9, changeFrequency: "weekly" },
  { path: "/vps", priority: 0.9, changeFrequency: "weekly" },
  { path: "/vps/amd-epyc", priority: 0.8, changeFrequency: "weekly" },
  { path: "/vps/intel-xeon", priority: 0.8, changeFrequency: "weekly" },
  { path: "/rdp-hosting", priority: 0.8, changeFrequency: "weekly" },
  { path: "/bot-hosting", priority: 0.8, changeFrequency: "weekly" },
  { path: "/rust-hosting", priority: 0.8, changeFrequency: "weekly" },
  { path: "/webhosting", priority: 0.7, changeFrequency: "weekly" },
  { path: "/vds-hosting", priority: 0.7, changeFrequency: "weekly" },
  { path: "/pricing", priority: 0.8, changeFrequency: "weekly" },
  { path: "/games", priority: 0.6, changeFrequency: "weekly" },
  { path: "/locations", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about", priority: 0.5, changeFrequency: "monthly" },
  { path: "/support", priority: 0.5, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.5, changeFrequency: "monthly" },
  { path: "/guides", priority: 0.6, changeFrequency: "weekly" },
  { path: "/blog", priority: 0.6, changeFrequency: "weekly" },
  { path: "/sla", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/refund-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/aup", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...PAGES.map((p) => ({ url: SITE_URL + p.path, lastModified, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...GAMES_CATALOG.map((g) => ({
      url: `${SITE_URL}/game-hosting/${g.id}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: g.popularity >= 88 ? 0.85 : 0.75,
    })),
    ...ARTICLES.filter(isIndexable).map((a) => ({ url: SITE_URL + articlePath(a), lastModified, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
