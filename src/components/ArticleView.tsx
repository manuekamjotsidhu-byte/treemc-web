import Link from "next/link";
import JsonLd from "./JsonLd";
import { ARTICLES, isIndexable, articlePath, type Article } from "../data/articles";
import { SITE_URL, SITE_NAME, LOGO, abs, breadcrumbLd } from "../lib/seo";

const PRODUCT_LINKS: Record<string, { href: string; label: string }> = {
  "Minecraft Guide": { href: "/minecraft-hosting", label: "Minecraft server hosting" },
  Minecraft: { href: "/minecraft-hosting", label: "Minecraft server hosting" },
  "Cloud VPS": { href: "/vps", label: "Cloud VPS hosting" },
  "VPS Guide": { href: "/vps", label: "Cloud VPS hosting" },
  "VPS & VDS": { href: "/vps", label: "Cloud VPS hosting" },
  Security: { href: "/vps", label: "Cloud VPS hosting" },
  "Windows RDP": { href: "/rdp-hosting", label: "Windows RDP hosting" },
  "RDP Guide": { href: "/rdp-hosting", label: "Windows RDP hosting" },
  "Bot Guide": { href: "/bot-hosting", label: "Discord bot hosting" },
  Bots: { href: "/bot-hosting", label: "Discord bot hosting" },
  "Game Guide": { href: "/game-hosting", label: "Game server hosting" },
  Games: { href: "/game-hosting", label: "Game server hosting" },
  "Web Guide": { href: "/webhosting", label: "Web hosting" },
  Web: { href: "/webhosting", label: "Web hosting" },
  "VDS Guide": { href: "/vds-hosting", label: "VDS hosting" },
};

export default function ArticleView({ article }: { article: Article }) {
  const section = article.kind === "blog" ? { path: "/blog", name: "Blog" } : { path: "/guides", name: "Guides" };
  const path = articlePath(article);
  const product = article.slug === "rust-server-setup" || article.slug === "rust-hosting-guide" ? { href: "/rust-hosting", label: "Rust server hosting" } : PRODUCT_LINKS[article.category];
  const related = ARTICLES.filter((a) => a.slug !== article.slug && isIndexable(a) && (a.category === article.category || a.kind === article.kind)).sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category)).slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <JsonLd
        data={[
          breadcrumbLd([{ name: section.name, path: section.path }, { name: article.title, path }]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.summary,
            mainEntityOfPage: SITE_URL + path,
            author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
            publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: abs(LOGO) } },
          },
        ]}
      />
      <Link href={section.path} className="link inline-flex min-h-[44px] items-center text-sm">All {section.name.toLowerCase()}</Link>
      <h1 className="h2 mt-4 sm:text-[2.75rem]">{article.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">{article.summary}</p>
      <p className="mt-4 text-sm text-[var(--muted)]">{article.category}, {article.readTime}</p>
      <hr className="my-10 border-[var(--border)]" />
      <div className="space-y-10">
        {article.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl">{s.heading}</h2>
            <p className="mt-3 whitespace-pre-line break-words leading-[1.75]">{s.body}</p>
          </section>
        ))}
      </div>
      {(product || related.length > 0) && (
        <aside className="mt-12 border-t border-[var(--border)] pt-8">
          {product && (
            <p>
              Related service: <Link href={product.href} className="link">{product.label}</Link>
            </p>
          )}
          {related.length > 0 && (
            <>
              <h2 className="mt-8 text-xl">Keep reading</h2>
              <ul className="mt-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={articlePath(r)} className="link inline-flex min-h-[44px] items-center">{r.title}</Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </aside>
      )}
    </article>
  );
}
