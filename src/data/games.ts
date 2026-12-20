import catalog from "./catalog.json";
import gamePlans from "./game-plans.json";
import { inRegion, orderUrl } from "../lib/order";

export type Platform = "PC" | "Mobile" | "Console";
export type GameType = "minecraft" | "survival" | "fps" | "roleplay";

export interface GamePlanCard {
  id: string;
  name: string;
  badge: string;
  subtitle: string;
  price: number;
  ram: string;
  cpu: string;
  cpuModel?: string;
  location?: string;
  country?: string;
  backups?: number;
  storage: string;
  extra?: string;
  url: string;
}

export interface GameEntry {
  id: string;
  name: string;
  desc: string;
  longDesc: string;
  img: string;
  type: GameType;
  typeLabel: string;
  platforms: Platform[];
  startingPrice: number;
  popularity: number;
  guideSlug: string;
  features: string[];
  plans: GamePlanCard[];
}

const fpsAll = catalog.fpsPlans as any[];
const rustAll = catalog.rustPlans as any[];
const gp = gamePlans as Record<string, GamePlanCard[]>;

const toCard = (p: any, badge: string, subtitle: string): GamePlanCard => ({
  id: p.id,
  name: p.name,
  badge: p.location || badge,
  subtitle,
  price: p.price,
  ram: p.ram,
  cpu: p.cpu,
  cpuModel: p.cpuModel,
  location: p.location || badge,
  storage: p.storage || p.nvme,
  url: orderUrl(p),
});

export const GAMES_CATALOG: GameEntry[] = [
  {
    id: "minecraft",
    name: "Minecraft",
    desc: "Deploy Java & Bedrock editions with Paper, Purpur, Fabric, Forge, Velocity & crossplay.",
    longDesc: "Run survival SMPs, modded Fabric/Forge networks, or Java + Bedrock crossplay via GeyserMC & Floodgate on Intel Xeon, AMD EPYC, and Ryzen 9 9950X nodes in India and Dubai.",
    img: "/software/paper.png",
    type: "minecraft",
    typeLabel: "Minecraft",
    platforms: ["PC", "Mobile", "Console"],
    startingPrice: 89,
    popularity: 100,
    guideSlug: "setup-geysermc-java-bedrock-crossplay",
    features: ["Paper, Purpur, Fabric, Forge, Velocity & Bedrock", "1-click plugin & modpack installer", "Automated backups & SFTP", "Sub-user permissions & DDoS protection"],
    plans: [
      ...(catalog.mcBudget as any[]).map((p) => {
        const ind = inRegion(p, "India");
        return { id: `${p.id}-in-xeon`, name: ind.name, badge: "Noida, India", subtitle: "Java & Bedrock", price: ind.price, ram: ind.ram, cpu: ind.cpu, cpuModel: "Intel Xeon", location: "Noida, India", country: "India", backups: ind.backups, storage: ind.nvme, url: orderUrl(p, "India") };
      }),
      ...(catalog.mcPerf as any[]).map((p) => {
        const ind = inRegion(p, "India");
        return { id: `${p.id}-in-epyc`, name: ind.name, badge: "Delhi, India", subtitle: "Java & Bedrock", price: ind.price, ram: ind.ram, cpu: ind.cpu, cpuModel: "AMD EPYC", location: "Delhi, India", country: "India", backups: ind.backups, storage: ind.nvme, url: orderUrl(p, "India") };
      }),
      ...(catalog.mcRyzen as any[]).map((p) => ({
        id: `${p.id}-in-ryzen`, name: p.name, badge: "Delhi, India", subtitle: "Java & Bedrock", price: p.price, ram: p.ram, cpu: p.cpu, cpuModel: "Ryzen 9 9950X", location: "Delhi, India", country: "India", backups: p.backups, storage: p.nvme, url: orderUrl(p, "India"),
      })),
      ...(catalog.mcBudget as any[]).map((p) => ({
        id: `${p.id}-ae-xeon`, name: p.name, badge: "Dubai, UAE", subtitle: "Java & Bedrock", price: p.price, ram: p.ram, cpu: p.cpu, cpuModel: "Intel Xeon", location: "Dubai, UAE", country: "Dubai", backups: p.backups, storage: p.nvme, url: orderUrl(p, "Dubai"),
      })),
      ...(catalog.mcPerf as any[]).map((p) => ({
        id: `${p.id}-ae-epyc`, name: p.name, badge: "Dubai, UAE", subtitle: "Java & Bedrock", price: p.price, ram: p.ram, cpu: p.cpu, cpuModel: "AMD EPYC", location: "Dubai, UAE", country: "Dubai", backups: p.backups, storage: p.nvme, url: orderUrl(p, "Dubai"),
      })),
    ],
  },
  {
    id: "fivem",
    name: "GTA V FiveM",
    desc: "Host custom RP communities with txAdmin, high tickrate support, and DDoS protection.",
    longDesc: "Dedicated FiveM servers pre-configured for txAdmin, ESX/QBCore frameworks, custom MLOs, and low-latency Indian & Middle East routing.",
    img: "/software/fivem.png",
    type: "roleplay",
    typeLabel: "Roleplay & Racing",
    platforms: ["PC"],
    startingPrice: 279,
    popularity: 95,
    guideSlug: "source-game-servers",
    features: ["txAdmin web panel & console", "ESX / QBCore / vRP ready", "MariaDB database included", "Always-on DDoS mitigation"],
    plans: gp.fivem,
  },
  {
    id: "palworld",
    name: "Palworld",
    desc: "High-RAM capacity tuned for 32-player co-op worlds and automated SteamCMD updates.",
    longDesc: "High-memory Palworld dedicated servers built to prevent memory-leak crashes during large base raids and 32-player sessions.",
    img: "/software/palworld.jpg",
    type: "survival",
    typeLabel: "Survival & Sandbox",
    platforms: ["PC", "Console"],
    startingPrice: 349,
    popularity: 92,
    guideSlug: "rust-server-setup",
    features: ["Automated SteamCMD updates", "Full PalWorldSettings.ini editor", "Up to 32-player co-op worlds", "Scheduled world backups"],
    plans: gp.palworld,
  },
  {
    id: "rust",
    name: "Rust",
    desc: "Brutal PvP survival with enterprise DDoS protection, uMod/Oxide support, and wipe tools.",
    longDesc: "High-clock Rust dedicated servers in India and Dubai with Oxide/uMod plugin support, custom map seeds, and automated wipe scheduling.",
    img: "/software/rust.webp",
    type: "survival",
    typeLabel: "Survival & Sandbox",
    platforms: ["PC"],
    startingPrice: 349,
    popularity: 90,
    guideSlug: "rust-server-setup",
    features: ["Oxide / uMod 1-click support", "Custom map size & seed config", "RCON & automated wipe ready", "Enterprise DDoS protection"],
    plans: rustAll.map((p) => toCard(p, "Rust", "Oxide / uMod Ready")),
  },
  {
    id: "cs2",
    name: "Counter-Strike 2 (CS2)",
    desc: "Dedicated Source 2 competitive & practice servers with low-latency routing and workshop maps.",
    longDesc: "Host 5v5 scrims, retake/DM practice, or community Surf/KZ servers on Counter-Strike 2 with Steam Workshop support and GSLT integration.",
    img: "/software/cs2.jpg",
    type: "fps",
    typeLabel: "Shooters & Source",
    platforms: ["PC"],
    startingPrice: 249,
    popularity: 88,
    guideSlug: "source-game-servers",
    features: ["Source 2 dedicated SteamCMD egg", "Workshop map collection support", "CounterStrikeSharp / Metamod ready", "Low-ping India & Dubai routing"],
    plans: gp.cs2,
  },
  {
    id: "valheim",
    name: "Valheim",
    desc: "Norse co-op survival with seamless crossplay across Steam and Xbox plus world persistence.",
    longDesc: "Always-online Valheim dedicated worlds in India and Dubai with crossplay toggle, BepInEx mod support, and automatic world saves.",
    img: "/software/valheim.jpg",
    type: "survival",
    typeLabel: "Survival & Sandbox",
    platforms: ["PC", "Console"],
    startingPrice: 219,
    popularity: 84,
    guideSlug: "rust-server-setup",
    features: ["Steam & Xbox crossplay ready", "BepInEx / Valheim Plus compatible", "Automated world backups", "Instant SteamCMD updates"],
    plans: gp.valheim,
  },
  {
    id: "terraria",
    name: "Terraria / tModLoader",
    desc: "2D sandbox adventure with TShock & tModLoader support, instant setup, and 24/7 uptime.",
    longDesc: "Choose between lightweight TShock servers for vanilla/plugin play or tModLoader servers for Calamity, Thorium, and modded worlds.",
    img: "/software/terraria.jpg",
    type: "survival",
    typeLabel: "Survival & Sandbox",
    platforms: ["PC", "Mobile", "Console"],
    startingPrice: 119,
    popularity: 82,
    guideSlug: "rust-server-setup",
    features: ["TShock & tModLoader eggs available", "Custom world seed & difficulty", "24/7 persistent world hosting", "Full SFTP world upload"],
    plans: gp.terraria,
  },
  {
    id: "ark",
    name: "ARK: Survival Evolved",
    desc: "Dinosaur survival worlds with cluster support, Steam Workshop mods, and NVMe storage.",
    longDesc: "Dedicated ARK: Survival Evolved servers with fast NVMe map loading, Steam Workshop mod IDs, and full INI configuration.",
    img: "/software/ark.jpg",
    type: "survival",
    typeLabel: "Survival & Sandbox",
    platforms: ["PC", "Console"],
    startingPrice: 249,
    popularity: 80,
    guideSlug: "ark-server-setup",
    features: ["Steam Workshop mod ID support", "Full GameUserSettings.ini control", "Fast Gen4 NVMe map loading", "Automated backups & DDoS protection"],
    plans: fpsAll.filter((p) => p.id.startsWith("fps-")).map((p) => toCard(p, "ARK / Source", p.games)),
  },
  {
    id: "project-zomboid",
    name: "Project Zomboid",
    desc: "Hardcore isometric zombie survival with Steam Workshop integration and custom sandbox presets.",
    longDesc: "Host persistent Knox Country survival servers with automated Workshop mod downloads, SandboxVars tuning, and scheduled restarts.",
    img: "/software/zomboid.jpg",
    type: "survival",
    typeLabel: "Survival & Sandbox",
    platforms: ["PC"],
    startingPrice: 349,
    popularity: 78,
    guideSlug: "rust-server-setup",
    features: ["Automatic Steam Workshop mods", "Full SandboxVars.lua config", "Admin & whitelist management", "High-RAM NVMe stability"],
    plans: gp["project-zomboid"],
  },
  {
    id: "v-rising",
    name: "V Rising",
    desc: "Vampire survival with fast-paced action combat, castle building, and low-latency servers.",
    longDesc: "Dedicated V Rising PvP and PvE servers with custom ServerGameSettings.json presets, clan size limits, and castle raid windows.",
    img: "/software/vrising.jpg",
    type: "survival",
    typeLabel: "Survival & Sandbox",
    platforms: ["PC", "Console"],
    startingPrice: 379,
    popularity: 76,
    guideSlug: "rust-server-setup",
    features: ["PvP / PvE & Brutal difficulty presets", "Custom clan & raid schedule config", "Automated world saves", "Low-latency India routing"],
    plans: gp["v-rising"],
  },
  {
    id: "satisfactory",
    name: "Satisfactory",
    desc: "Co-op 3D factory building optimization with dedicated high-clock cores and auto-saves.",
    longDesc: "Dedicated Satisfactory 1.0+ servers engineered for massive late-game factories with fast auto-save performance and 24/7 uptime.",
    img: "/software/satisfactory.jpg",
    type: "survival",
    typeLabel: "Survival & Sandbox",
    platforms: ["PC"],
    startingPrice: 379,
    popularity: 74,
    guideSlug: "rust-server-setup",
    features: ["Satisfactory 1.0+ dedicated egg", "High-clock CPU for large factories", "SFTP save upload support", "24/7 persistent world"],
    plans: gp.satisfactory,
  },
  {
    id: "factorio",
    name: "Factorio",
    desc: "Automated factory multiplayer with low tick-time overhead and instant mod syncing.",
    longDesc: "Low-latency Factorio headless servers supporting Space Age, overhaul mods, custom mapgen settings, and headless UPS optimization.",
    img: "/software/factorio.jpg",
    type: "survival",
    typeLabel: "Survival & Sandbox",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 70,
    guideSlug: "rust-server-setup",
    features: ["Factorio Space Age compatible", "Full server-settings.json control", "Mod portal & save upload via SFTP", "60 UPS performance focus"],
    plans: gp.factorio,
  },
  {
    id: "unturned",
    name: "Unturned",
    desc: "Zombie survival sandbox with RocketMod / OpenMod support and Steam Workshop maps.",
    longDesc: "Dedicated Unturned servers with Workshop map/mod installation, RocketMod/OpenMod plugin support, and custom loot tables.",
    img: "/software/unturned.jpg",
    type: "survival",
    typeLabel: "Survival & Sandbox",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 68,
    guideSlug: "rust-server-setup",
    features: ["RocketMod & OpenMod ready", "WorkshopDownloadConfig.json support", "Custom Commands.dat configuration", "DDoS protected"],
    plans: gp.unturned,
  },
  {
    id: "gmod",
    name: "Garry's Mod",
    desc: "DarkRP, TTT, and sandbox servers with FastDL and Steam Workshop collection support.",
    longDesc: "Run DarkRP, Trouble in Terrorist Town, Murder, or Sandbox servers with automated Workshop collection mounting and Lua error logging.",
    img: "/software/gmod.jpg",
    type: "fps",
    typeLabel: "Shooters & Source",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 66,
    guideSlug: "source-game-servers",
    features: ["Workshop collection ID auto-mount", "DarkRP / TTT / Sandbox ready", "MySQL database included", "SourceMod & ULX compatible"],
    plans: fpsAll.filter((p) => p.id.startsWith("fps-")).map((p) => toCard(p, "Source Engine", p.games)),
  },
  {
    id: "l4d2",
    name: "Left 4 Dead 2",
    desc: "Co-op campaign and Versus servers with SourceMod plugin support.",
    longDesc: "Dedicated Left 4 Dead 2 campaign, Realism, and 4v4 Versus servers with custom tickrate and SourceMod competitive configs.",
    img: "/software/l4d2.jpg",
    type: "fps",
    typeLabel: "Shooters & Source",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 64,
    guideSlug: "source-game-servers",
    features: ["Co-op, Realism & Versus modes", "SourceMod & MetaMod ready", "Custom campaign VPK upload", "Low-ping India node"],
    plans: gp.l4d2,
  },
  {
    id: "csgo",
    name: "Counter-Strike: GO",
    desc: "Classic 128-tick Source engine shooter server with SourceMod & GOTV support.",
    longDesc: "Legacy CS:GO community servers for HvH, surf, zombie escape, or classic 128-tick matches with full SourceMod support.",
    img: "/software/cs.jpg",
    type: "fps",
    typeLabel: "Shooters & Source",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 62,
    guideSlug: "source-game-servers",
    features: ["128-tickrate support", "SourceMod & MetaMod ready", "GOTV & Workshop maps", "DDoS protection included"],
    plans: fpsAll.filter((p) => p.id.startsWith("fps-")).map((p) => toCard(p, "Source Engine", p.games)),
  },
  {
    id: "tf2",
    name: "Team Fortress 2",
    desc: "Community MvM, Jump, and casual rotation servers with instant SourceMod setup.",
    longDesc: "Host TF2 MvM, Class Wars, Trade, or Jump servers with SourceMod plugins, FastDL, and automated SteamCMD updates.",
    img: "/software/tf2.jpg",
    type: "fps",
    typeLabel: "Shooters & Source",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 60,
    guideSlug: "source-game-servers",
    features: ["MvM, Jump & Community modes", "SourceMod & MetaMod support", "GSLT & Workshop ready", "Always-on DDoS protection"],
    plans: fpsAll.filter((p) => p.id.startsWith("fps-")).map((p) => toCard(p, "Source Engine", p.games)),
  },
  {
    id: "insurgency",
    name: "Insurgency",
    desc: "Tactical Source-engine FPS dedicated server with custom theater & coop configs.",
    longDesc: "Dedicated Insurgency tactical co-op and PvP servers with custom theater scripts, Workshop maps, and SourceMod administration.",
    img: "/software/insurgency.jpg",
    type: "fps",
    typeLabel: "Shooters & Source",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 56,
    guideSlug: "source-game-servers",
    features: ["Co-op & PvP playlists", "Custom theater script support", "Workshop map integration", "DDoS protected"],
    plans: fpsAll.filter((p) => p.id.startsWith("fps-")).map((p) => toCard(p, "Source Engine", p.games)),
  },
  {
    id: "beammp",
    name: "BeamMP (BeamNG.drive)",
    desc: "Multiplayer soft-body physics driving servers with custom vehicle & map mods.",
    longDesc: "Host BeamNG.drive multiplayer sessions with BeamMP, custom mod folders, ServerConfig.toml tuning, and low-latency routing.",
    img: "/software/beammp.jpg",
    type: "roleplay",
    typeLabel: "Roleplay & Racing",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 54,
    guideSlug: "source-game-servers",
    features: ["BeamMP official server egg", "Custom vehicle & map mods via SFTP", "ServerConfig.toml editor", "24/7 uptime & DDoS protection"],
    plans: gp.beammp,
  },
];
