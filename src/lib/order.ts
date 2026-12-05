import catalog from "../data/catalog.json";

/** Link straight to the checkout of one exact product in billing. */
export function orderUrl(plan: { billingUrl?: string } | undefined, region?: "India" | "Dubai"): string {
  let url = plan?.billingUrl;
  if (!url) return catalog.billingUrl;
  // The catalogue stores the Dubai Minecraft products; India has its own.
  if (region === "India") {
    url = url
      .replace("/minecraft-dubai-intel/mc-dubai-intel-mc-", "/minecraft-india-intel/mc-india-mc-")
      .replace("/minecraft-dubai-epyc/mc-dubai-epyc-mc-", "/minecraft-india-epyc/mc-india-mc-");
  }
  return `${url}/checkout`;
}
