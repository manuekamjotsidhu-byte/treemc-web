import catalog from "../../src/data/catalog.json";
import JsonLd from "../../src/components/JsonLd";
import { pageMeta, breadcrumbLd, productLd } from "../../src/lib/seo";

export const metadata = pageMeta({
  title: "Minecraft Server Hosting India – Java & Bedrock from ₹89",
  description: "Cheap Minecraft server hosting in India (Noida/Delhi) and Dubai: Java & Bedrock, NVMe SSD, DDoS protection, backups and an instant Pterodactyl panel from ₹89/month.",
  path: "/minecraft-hosting",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Minecraft Hosting", path: "/minecraft-hosting" }]), productLd({ name: "Minecraft server hosting", description: "Java and Bedrock Minecraft servers on Intel Xeon and AMD EPYC with NVMe storage, DDoS protection and the Pterodactyl panel.", path: "/minecraft-hosting", prices: [...catalog.mcBudget, ...catalog.mcPerf].map((p) => p.price), image: "/images/minecraft-banner.webp" }), ]} />
      {children}
    </>
  );
}
