import catalog from "./catalog.json";

export type GameSubGroup = "Minecraft" | "Survival & Sandbox" | "FPS & Source" | "Roleplay & Racing";
export type Software = {
  name: string;
  img: string;
  group: "Games" | "Bots" | "Web";
  subGroup?: GameSubGroup;
  text: string;
  href: string;
  guide: string;
};

const mc = "/game-hosting/minecraft";
const gh = (slug: string) => `/game-hosting/${slug}`;
const bot = "/bot-hosting";
const web = "/webhosting";

const g = (subGroup: GameSubGroup, name: string, img: string, text: string, href: string, guide: string): Software => ({
  group: "Games",
  subGroup,
  name,
  img: `/software/${img}`,
  text,
  href,
  guide,
});

const s = (group: "Bots" | "Web", name: string, img: string, text: string, href: string, guide: string): Software => ({
  group,
  name,
  img: `/software/${img}`,
  text,
  href,
  guide,
});

export const SOFTWARE: Software[] = [
  // Games -> Minecraft subcategory
  g("Minecraft", "Paper", "paper.png", "Fast plugin server for survival and minigames.", mc, "install-minecraft-plugins"),
  g("Minecraft", "Purpur", "purpur.png", "Paper with many more gameplay settings.", mc, "change-minecraft-version"),
  g("Minecraft", "Fabric", "fabric.png", "Lightweight mod loader.", mc, "install-mods-and-modpacks"),
  g("Minecraft", "Forge", "forge.png", "Classic loader for large modpacks.", mc, "install-mods-and-modpacks"),
  g("Minecraft", "Vanilla", "vanilla.png", "The official Minecraft server.", mc, "change-minecraft-version"),
  g("Minecraft", "Spigot", "spigot.png", "Long-standing plugin server.", mc, "install-minecraft-plugins"),
  g("Minecraft", "Velocity", "velocity.png", "Modern proxy for server networks.", mc, "velocity-proxy-network"),
  g("Minecraft", "BungeeCord", "bungeecord.png", "Established network proxy.", mc, "velocity-proxy-network"),
  g("Minecraft", "Bedrock", "bedrock.png", "For phone, console and Windows players.", mc, "bedrock-dedicated-server"),

  // Games -> Survival & Sandbox subcategory
  g("Survival & Sandbox", "Palworld", "palworld.jpg", "Multiplayer monster-taming survival worlds.", gh("palworld"), "rust-server-setup"),
  g("Survival & Sandbox", "Rust", "rust.webp", "Survival servers with plugins and wipes.", gh("rust"), "rust-server-setup"),
  g("Survival & Sandbox", "Valheim", "valheim.jpg", "Viking co-op survival and exploration.", gh("valheim"), "rust-server-setup"),
  g("Survival & Sandbox", "Terraria (TShock / tModLoader)", "terraria.jpg", "Classic 2D sandbox & modded worlds.", gh("terraria"), "rust-server-setup"),
  g("Survival & Sandbox", "ARK: Survival Evolved", "ark.jpg", "Dinosaur survival worlds.", gh("ark"), "ark-server-setup"),
  g("Survival & Sandbox", "Project Zomboid", "zomboid.jpg", "Hardcore zombie survival multiplayer.", gh("project-zomboid"), "rust-server-setup"),
  g("Survival & Sandbox", "V Rising", "vrising.jpg", "Vampire survival and castle building.", gh("v-rising"), "rust-server-setup"),
  g("Survival & Sandbox", "Satisfactory", "satisfactory.jpg", "Co-op 3D factory building servers.", gh("satisfactory"), "rust-server-setup"),
  g("Survival & Sandbox", "Factorio", "factorio.jpg", "Automated factory multiplayer.", gh("factorio"), "rust-server-setup"),
  g("Survival & Sandbox", "Unturned", "unturned.jpg", "Low-poly zombie survival sandbox.", gh("unturned"), "rust-server-setup"),

  // Games -> FPS & Source subcategory
  g("FPS & Source", "Counter-Strike 2", "cs2.jpg", "Dedicated 128-tick / Source 2 competitive servers.", gh("cs2"), "source-game-servers"),
  g("FPS & Source", "Counter-Strike: Global Offensive", "cs.jpg", "Classic Source engine shooter server.", gh("csgo"), "source-game-servers"),
  g("FPS & Source", "Garry's Mod", "gmod.jpg", "Sandbox and roleplay servers.", gh("gmod"), "source-game-servers"),
  g("FPS & Source", "Team Fortress 2", "tf2.jpg", "Class-based team shooter.", gh("tf2"), "source-game-servers"),
  g("FPS & Source", "Left 4 Dead 2", "l4d2.jpg", "Co-op campaign and versus servers.", gh("l4d2"), "source-game-servers"),
  g("FPS & Source", "Insurgency", "insurgency.jpg", "Tactical shooter server.", gh("insurgency"), "source-game-servers"),

  // Games -> Roleplay & Racing subcategory
  g("Roleplay & Racing", "FiveM (GTA V RP)", "fivem.png", "Custom GTA V multiplayer roleplay frameworks.", gh("fivem"), "source-game-servers"),
  g("Roleplay & Racing", "BeamMP (BeamNG.drive)", "beammp.jpg", "Multiplayer soft-body physics driving servers.", gh("beammp"), "source-game-servers"),

  // Bots
  s("Bots", "Node.js", "nodedotjs.svg", "JavaScript and TypeScript bots.", bot, "host-discord-bot-24-7"),
  s("Bots", "Python", "python.svg", "discord.py and other Python bots.", bot, "python-bot-hosting"),
  s("Bots", "Java", "java.svg", "Bots built on the JVM.", bot, "host-discord-bot-24-7"),
  s("Bots", "Bun", "bun.svg", "Fast JavaScript runtime.", bot, "host-discord-bot-24-7"),
  s("Bots", "Deno", "deno.svg", "Secure TypeScript runtime.", bot, "host-discord-bot-24-7"),
  s("Bots", "Go", "go.svg", "Compiled Go services.", bot, "host-discord-bot-24-7"),
  s("Bots", "Lavalink", "lavalink.png", "Audio server for music bots.", bot, "lavalink-music-server"),
  s("Bots", "Telegram (Python)", "telegram-python.png", "Telegram bots in Python.", bot, "python-bot-hosting"),
  s("Bots", "Telegram (Node.js)", "telegram-node.png", "Telegram bots in Node.js.", bot, "host-discord-bot-24-7"),

  // Web
  s("Web", "PHP-FPM + Nginx", "php-nginx.png", "WordPress, Laravel and PHP apps.", web, "wordpress-on-web-hosting"),
  s("Web", "Nginx Static", "nginx.svg", "HTML and built front ends.", web, "deploy-a-website"),
  s("Web", "Node.js Web / Next.js", "nextdotjs.svg", "Server-rendered apps and APIs.", web, "deploy-a-website"),
  s("Web", "LumenWeb", "lumen.svg", "Lightweight PHP framework projects.", web, "deploy-a-website"),
];

export const BILLING = catalog.billingUrl;
