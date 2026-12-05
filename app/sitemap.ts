import type { MetadataRoute } from "next";
import { ARTICLES } from "../src/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.treemchost.pro";
  const pages = ["", "/pricing", "/minecraft-hosting", "/vps", "/rdp-hosting", "/bot-hosting", "/webhosting", "/vds-hosting", "/games", "/locations", "/support", "/about", "/game-hosting", "/guides", "/blog"];
  return [...pages.map((p) => ({ url: base + p })), ...ARTICLES.map((a) => ({ url: `${base}/${a.kind === "blog" ? "blog" : "guides"}/${a.slug}` }))];
}
