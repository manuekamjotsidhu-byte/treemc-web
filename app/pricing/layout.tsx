import JsonLd from "../../src/components/JsonLd";
import { pageMeta, breadcrumbLd } from "../../src/lib/seo";

export const metadata = pageMeta({
  title: "Pricing – Minecraft, VPS, RDP, Bot & Web Hosting Plans",
  description: "Compare TreeMC Host prices: Minecraft servers from ₹89, VPS from ₹359, Windows RDP from ₹685, bot hosting from ₹49 and web hosting from ₹59 per month.",
  path: "/pricing",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Pricing", path: "/pricing" }]), ]} />
      {children}
    </>
  );
}
