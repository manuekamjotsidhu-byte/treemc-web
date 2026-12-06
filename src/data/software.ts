import catalog from "./catalog.json";

export type Software = { name: string; img: string; group: "Minecraft" | "Games" | "Bots" | "Web"; text: string; href: string; guide: string };

const mc = "/minecraft-hosting", games = "/game-hosting", bot = "/bot-hosting", web = "/webhosting";
const s = (group: Software["group"], name: string, img: string, text: string, href: string, guide: string): Software => ({ group, name, img: `/software/${img}`, text, href, guide });

export const SOFTWARE: Software[] = [
  s("Minecraft", "Paper", "paper.png", "Fast plugin server for survival and minigames.", mc, "install-minecraft-plugins"),
  s("Minecraft", "Purpur", "purpur.png", "Paper with many more gameplay settings.", mc, "change-minecraft-version"),
  s("Minecraft", "Fabric", "fabric.png", "Lightweight mod loader.", mc, "install-mods-and-modpacks"),
  s("Minecraft", "Forge", "forge.png", "Classic loader for large modpacks.", mc, "install-mods-and-modpacks"),
  s("Minecraft", "Vanilla", "vanilla.png", "The official Minecraft server.", mc, "change-minecraft-version"),
  s("Minecraft", "Spigot", "spigot.png", "Long-standing plugin server.", mc, "install-minecraft-plugins"),
  s("Minecraft", "Velocity", "velocity.png", "Modern proxy for server networks.", mc, "velocity-proxy-network"),
  s("Minecraft", "BungeeCord", "bungeecord.png", "Established network proxy.", mc, "velocity-proxy-network"),
  s("Minecraft", "Bedrock", "bedrock.png", "For phone, console and Windows players.", mc, "bedrock-dedicated-server"),
  s("Games", "Rust", "rust.webp", "Survival servers with plugins and wipes.", games, "rust-server-setup"),
  s("Games", "Counter-Strike: Global Offensive", "cs.jpg", "Source engine shooter server.", games, "source-game-servers"),
  s("Games", "Garry's Mod", "gmod.jpg", "Sandbox and roleplay servers.", games, "source-game-servers"),
  s("Games", "Team Fortress 2", "tf2.jpg", "Class-based team shooter.", games, "source-game-servers"),
  s("Games", "ARK: Survival Evolved", "ark.jpg", "Dinosaur survival worlds.", games, "ark-server-setup"),
  s("Games", "Insurgency", "insurgency.jpg", "Tactical shooter server.", games, "source-game-servers"),
  s("Bots", "Node.js", "nodedotjs.svg", "JavaScript and TypeScript bots.", bot, "host-discord-bot-24-7"),
  s("Bots", "Python", "python.svg", "discord.py and other Python bots.", bot, "python-bot-hosting"),
  s("Bots", "Java", "java.svg", "Bots built on the JVM.", bot, "host-discord-bot-24-7"),
  s("Bots", "Bun", "bun.svg", "Fast JavaScript runtime.", bot, "host-discord-bot-24-7"),
  s("Bots", "Deno", "deno.svg", "Secure TypeScript runtime.", bot, "host-discord-bot-24-7"),
  s("Bots", "Go", "go.svg", "Compiled Go services.", bot, "host-discord-bot-24-7"),
  s("Bots", "Lavalink", "lavalink.png", "Audio server for music bots.", bot, "lavalink-music-server"),
  s("Bots", "Telegram (Python)", "telegram-python.png", "Telegram bots in Python.", bot, "python-bot-hosting"),
  s("Bots", "Telegram (Node.js)", "telegram-node.png", "Telegram bots in Node.js.", bot, "host-discord-bot-24-7"),
  s("Web", "PHP-FPM + Nginx", "php-nginx.png", "WordPress, Laravel and PHP apps.", web, "wordpress-on-web-hosting"),
  s("Web", "Nginx Static", "nginx.svg", "HTML and built front ends.", web, "deploy-a-website"),
  s("Web", "Node.js Web / Next.js", "nextdotjs.svg", "Server-rendered apps and APIs.", web, "deploy-a-website"),
  s("Web", "LumenWeb", "lumen.svg", "Lightweight PHP framework projects.", web, "deploy-a-website"),
];

export const BILLING = catalog.billingUrl;
