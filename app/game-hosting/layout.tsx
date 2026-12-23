import gamePlans from "../../src/data/game-plans.json";
import catalog from "../../src/data/catalog.json";
import JsonLd from "../../src/components/JsonLd";
import { pageMeta, breadcrumbLd, productLd } from "../../src/lib/seo";

export const metadata = pageMeta({
  title: "Game Server Hosting – Minecraft, Palworld, Rust, CS2, FiveM & More",
  description: "Game server hosting for Minecraft, Palworld, Rust, Counter-Strike 2, FiveM, Valheim, Terraria, ARK, Project Zomboid, V Rising and Satisfactory with DDoS protection and instant Pterodactyl panel.",
  path: "/game-hosting",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Game Hosting", path: "/game-hosting" }]),
          productLd({
            name: "Game server hosting",
            description: "Minecraft, Palworld, Rust, CS2, FiveM, Valheim, Terraria and Source-engine game servers with DDoS protection, NVMe storage and the Pterodactyl panel.",
            path: "/game-hosting",
            prices: [...catalog.mcBudget, ...Object.values(gamePlans).flat(), ...catalog.rustPlans, ...catalog.fpsPlans].map((p) => p.price),
            image: "/images/rust-banner.webp",
          }),
        ]}
      />
      {children}
    </>
  );
}
