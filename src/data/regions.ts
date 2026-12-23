/** The six countries we sell in. Services and processors come from the plan catalogue. */
export interface Region {
  name: string;
  flag: string;
  services: string;
  cpus: string;
  href: string;
  /** marker position on the world map */
  x: string;
  y: string;
}

export const REGIONS: Region[] = [
  { name: "India", flag: "/flags/india.png", services: "Minecraft, game servers, VPS, VDS, Windows RDP", cpus: "Intel Xeon, AMD EPYC, AMD Ryzen 9", href: "/minecraft-hosting", x: "70.5%", y: "44%" },
  { name: "Dubai", flag: "/flags/dubai.png", services: "Minecraft, game servers", cpus: "Intel Xeon, AMD EPYC", href: "/minecraft-hosting", x: "62.5%", y: "44%" },
  { name: "Germany", flag: "/flags/germany.png", services: "Cloud VPS", cpus: "Intel Xeon Gold, AMD EPYC, AMD Ryzen 9", href: "/vps", x: "51.5%", y: "28%" },
  { name: "Singapore", flag: "/flags/singapore.png", services: "Cloud VPS", cpus: "AMD EPYC", href: "/vps", x: "77.5%", y: "58%" },
  { name: "USA", flag: "/flags/usa.webp", services: "Cloud VPS, bots, web hosting", cpus: "AMD EPYC, AMD Ryzen", href: "/vps", x: "23%", y: "36%" },
  { name: "Canada", flag: "/flags/canada.png", services: "Cloud VPS", cpus: "AMD EPYC", href: "/vps", x: "25%", y: "24%" },
];
