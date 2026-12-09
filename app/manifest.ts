import type { MetadataRoute } from "next";
import { SITE_NAME } from "../src/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "TreeMC",
    description: "Minecraft and game server hosting, cloud VPS, Windows RDP, bot and web hosting.",
    start_url: "/",
    display: "standalone",
    background_color: "#050a14",
    theme_color: "#050a14",
    icons: [{ src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }],
  };
}
