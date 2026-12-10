import HomeClient from "../src/components/HomeClient";
import JsonLd from "../src/components/JsonLd";
import { pageMeta } from "../src/lib/seo";

export const metadata = pageMeta({
  title: "TreeMC Host – Minecraft, Game Server & VPS Hosting in India",
  description:
    "TreeMC Host: Minecraft and game server hosting, cloud VPS, Windows RDP, Discord bot and web hosting. Servers in India, Dubai, Germany, Singapore, USA and Canada.",
  path: "/",
});

export default function Page() {
  return <HomeClient />;
}
