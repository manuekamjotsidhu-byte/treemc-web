import type { Metadata } from "next";
import catalog from "../data/catalog.json";

export const SITE_URL = "https://www.treemchost.pro";
export const SITE_NAME = "TreeMC Host";
export const OG_IMAGE = "/images/og-treemc.jpg";
export const LOGO = "/treemc-icon.png";

/** Search results show about 155-160 characters; cut longer text at a word boundary. */
export function clip(text: string, max = 160): string {
  if (text.length <= max) return text;
  return text.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[,;:.\s]+$/, "") + "…";
}

type MetaInput = { title: string; description: string; path: string; image?: string; noindex?: boolean };

/** One call gives a page its title, description, canonical, Open Graph and Twitter tags. */
export function pageMeta({ title, description: rawDescription, path, image = OG_IMAGE, noindex = false }: MetaInput): Metadata {
  const url = path === "/" ? SITE_URL : SITE_URL + path;
  const description = clip(rawDescription);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: SITE_NAME, title, description, locale: "en_IN", images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  };
}

export const abs = (path: string) => (path.startsWith("http") ? path : SITE_URL + path);

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": SITE_URL + "/#organization",
    name: SITE_NAME,
    alternateName: "TreeMC",
    url: SITE_URL,
    logo: abs(LOGO),
    description: "Minecraft and game server hosting, cloud VPS, VDS, Windows RDP, bot hosting and web hosting.",
    founder: [
      { "@type": "Person", name: "Abdullah", jobTitle: "Founder & CEO" },
      { "@type": "Person", name: "Ekamjot Singh", jobTitle: "CEO & CTO" },
    ],
    sameAs: [catalog.discordUrl],
    contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", email: catalog.email, availableLanguage: ["English"] }],
  };
}

export function websiteLd() {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": SITE_URL + "/#website", url: SITE_URL, name: SITE_NAME, inLanguage: "en", publisher: { "@id": SITE_URL + "/#organization" } };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.path === "/" ? SITE_URL : SITE_URL + it.path })),
  };
}

/** Product markup built only from real catalog prices (INR per month). */
export function productLd(opts: { name: string; description: string; path: string; prices: number[]; image?: string }) {
  const prices = opts.prices.filter((p) => typeof p === "number" && p > 0);
  if (prices.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    image: abs(opts.image ?? OG_IMAGE),
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: prices.length,
      availability: "https://schema.org/InStock",
      url: abs(opts.path),
    },
  };
}

export const minPrice = (prices: number[]) => Math.min(...prices);

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: it.a,
      },
    })),
  };
}
