import catalog from "../data/catalog.json";
import { GAMES_CATALOG } from "../data/games";

const min = (prices: number[]) => Math.min(...prices);

/** Lowest monthly price of each service, always read from the plans so pages cannot disagree. */
export const STARTING = {
  minecraft: min([...catalog.mcBudget, ...catalog.mcPerf, ...catalog.mcRyzen].map((p) => p.price)),
  games: min(GAMES_CATALOG.filter((g) => g.id !== "minecraft").flatMap((g) => g.plans.map((p) => p.price))),
  rust: min(catalog.rustPlans.map((p) => p.price)),
  vps: min(catalog.vpsPlans.map((p) => p.expectedSellingPrice)),
  vds: min(catalog.vdsPlans.map((p) => p.price)),
  rdp: min(catalog.rdpPlans.map((p) => p.price)),
  bot: min(catalog.botPlans.map((p) => p.price)),
  web: min(catalog.webPlans.map((p) => p.price)),
};
