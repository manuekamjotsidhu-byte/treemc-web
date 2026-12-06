import catalog from "../../src/data/catalog.json";
import JsonLd from "../../src/components/JsonLd";
import { pageMeta, breadcrumbLd, productLd } from "../../src/lib/seo";

export const metadata = pageMeta({
  title: "Windows RDP Hosting India – Windows Server from ₹685/mo",
  description: "Windows RDP hosting in India (Noida): Windows Server remote desktop with ECC RAM and NVMe SSD, 1 Gbps port and DDoS protection. Plans from ₹685 per month.",
  path: "/rdp-hosting",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Windows RDP Hosting", path: "/rdp-hosting" }]), productLd({ name: "Windows RDP hosting", description: "Windows Server remote desktop servers in India with ECC memory, NVMe SSD storage and a 1 Gbps port.", path: "/rdp-hosting", prices: catalog.rdpPlans.map((p) => p.price), image: "/images/rdp-service.webp" }), ]} />
      {children}
    </>
  );
}
