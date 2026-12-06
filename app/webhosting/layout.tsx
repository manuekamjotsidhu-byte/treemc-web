import catalog from "../../src/data/catalog.json";
import JsonLd from "../../src/components/JsonLd";
import { pageMeta, breadcrumbLd, productLd } from "../../src/lib/seo";

export const metadata = pageMeta({
  title: "Web Hosting – PHP, Nginx & Next.js on NVMe from ₹59/mo",
  description: "Fast NVMe web hosting for PHP-FPM, Nginx and Next.js sites with databases, backups and the Pterodactyl panel. Starter Web from ₹59 and Pro Web from ₹119 per month.",
  path: "/webhosting",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Web Hosting", path: "/webhosting" }]), productLd({ name: "Web hosting", description: "NVMe web hosting for PHP-FPM, Nginx and Next.js applications with databases and backups.", path: "/webhosting", prices: catalog.webPlans.map((p) => p.price), image: "/images/vps.webp" }), ]} />
      {children}
    </>
  );
}
