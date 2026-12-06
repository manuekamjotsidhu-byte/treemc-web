import catalog from "../../src/data/catalog.json";
import JsonLd from "../../src/components/JsonLd";
import { pageMeta, breadcrumbLd, productLd } from "../../src/lib/seo";

export const metadata = pageMeta({
  title: "Game Server Hosting – Rust, CS:GO, Garry’s Mod, TF2 & ARK",
  description: "Game server hosting for Rust, CS:GO, Garry’s Mod, Team Fortress 2, ARK and Insurgency with DDoS protection and an instant panel. From ₹249 per month.",
  path: "/game-hosting",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Game Hosting", path: "/game-hosting" }]), productLd({ name: "Game server hosting", description: "Rust and Source-engine game servers with DDoS protection, NVMe storage and the Pterodactyl panel.", path: "/game-hosting", prices: [...catalog.rustPlans, ...catalog.fpsPlans].map((p) => p.price), image: "/images/rust-banner.webp" }), ]} />
      {children}
    </>
  );
}
