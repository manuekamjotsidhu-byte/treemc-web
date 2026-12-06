import catalog from "../../src/data/catalog.json";
import JsonLd from "../../src/components/JsonLd";
import { pageMeta, breadcrumbLd, productLd } from "../../src/lib/seo";

export const metadata = pageMeta({
  title: "Discord Bot Hosting – 24/7 Node.js, Python & Java from ₹49",
  description: "Discord and Telegram bot hosting with 24/7 uptime-focused runtimes for Node.js, Python, Go, Java and Lavalink. NVMe storage and an instant panel from ₹49 per month.",
  path: "/bot-hosting",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Bot Hosting", path: "/bot-hosting" }]), productLd({ name: "Bot hosting", description: "Always-on bot hosting for Node.js, Python, Go and Java with NVMe storage and the Pterodactyl panel.", path: "/bot-hosting", prices: catalog.botPlans.map((p) => p.price), image: "/images/treemc-banner.webp" }), ]} />
      {children}
    </>
  );
}
