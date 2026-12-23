import HomeClient from "../src/components/HomeClient";
import JsonLd from "../src/components/JsonLd";
import { faqLd, pageMeta } from "../src/lib/seo";

const HOME_FAQ_LD = [
  { q: "Where are TreeMC servers located?", a: "We operate Cloud VPS in India, Germany, Singapore, USA, and Canada; Minecraft & Game servers in India (Noida / Delhi) and Dubai (UAE); and Windows RDP / VDS in India." },
  { q: "Are DDoS protection and NVMe SSDs included?", a: "Yes. Every plan includes always-on L3/L4/L7 DDoS mitigation and enterprise Gen4 NVMe SSD storage at no extra cost." },
  { q: "Can I upgrade my plan or switch currencies?", a: "Yes. Use the currency selector in the header for live INR, USD, EUR, GBP, PKR, AED, SGD, CAD, and AUD pricing, and upgrade your resources anytime via Discord." },
  { q: "How fast is provisioning?", a: "Minecraft, Bot Hosting, and Web Hosting deploy automatically via Pterodactyl Panel. Cloud VPS, VDS, and Windows RDP are provisioned rapidly with full root or admin access." },
];

export const metadata = pageMeta({
  title: "TreeMC Host – Minecraft, Game Server & VPS Hosting in India",
  description:
    "TreeMC Host: Minecraft and game server hosting, cloud VPS, Windows RDP, Discord bot and web hosting. Servers in India, Dubai, Germany, Singapore, USA and Canada.",
  path: "/",
});

export default function Page() {
  return (
    <>
      <JsonLd data={faqLd(HOME_FAQ_LD)} />
      <HomeClient />
    </>
  );
}
