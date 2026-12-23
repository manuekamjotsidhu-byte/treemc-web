import catalog from "../data/catalog.json";
import type { PickerPlan } from "../components/PlanPicker";
import { MC_CPUS, inRegion, orderUrl } from "./order";

const FAMILIES = {
  xeon: { label: "Intel Xeon", plans: catalog.mcBudget },
  epyc: { label: "AMD EPYC", plans: catalog.mcPerf },
  ryzen: { label: "Ryzen 9 9950X", plans: catalog.mcRyzen },
};

/** Every Minecraft plan we sell, in each country that sells it. */
export const MINECRAFT_PLANS: PickerPlan[] = (["India", "Dubai"] as const).flatMap((country) =>
  MC_CPUS[country].flatMap((cpu) =>
    FAMILIES[cpu].plans.map((base) => {
      const p = inRegion(base as (typeof catalog.mcBudget)[number], country);
      return { id: `${p.id}-${cpu}-${country}`, name: p.name, price: p.price, ram: p.ram, cpu: p.cpu, storage: p.nvme, backups: p.backups, popular: Boolean((base as { popular?: boolean }).popular), cpuModel: FAMILIES[cpu].label, country, url: orderUrl(p, country) };
    })
  )
);
