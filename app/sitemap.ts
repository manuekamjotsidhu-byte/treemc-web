import type { MetadataRoute } from "next";
import { ARTICLES, isIndexable, articlePath } from "../src/data/articles";
import { SITE_URL } from "../src/lib/seo";

const PAGES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/minecraft-hosting", priority: 0.9 },
  { path: "/vps", priority: 0.9 },
  { path: "/vps/amd-epyc", priority: 0.8 },
  { path: "/vps/intel-xeon", priority: 0.8 },
  { path: "/rdp-hosting", priority: 0.8 },
  { path: "/bot-hosting", priority: 0.8 },
  { path: "/game-hosting", priority: 0.8 },
  { path: "/rust-hosting", priority: 0.8 },
  { path: "/webhosting", priority: 0.7 },
  { path: "/vds-hosting", priority: 0.7 },
  { path: "/pricing", priority: 0.7 },
  { path: "/games", priority: 0.5 },
  { path: "/locations", priority: 0.5 },
  { path: "/about", priority: 0.5 },
  { path: "/support", priority: 0.5 },
  { path: "/contact", priority: 0.5 },
  { path: "/guides", priority: 0.6 },
  { path: "/blog", priority: 0.6 },
  { path: "/sla", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
  { path: "/privacy", priority: 0.3 },
  { path: "/refund-policy", priority: 0.3 },
  { path: "/aup", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...PAGES.map((p) => ({ url: SITE_URL + p.path, lastModified, priority: p.priority })),
    ...ARTICLES.filter(isIndexable).map((a) => ({ url: SITE_URL + articlePath(a), lastModified, priority: 0.5 })),
  ];
}
