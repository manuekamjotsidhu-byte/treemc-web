/** Intel Xeon processors behind the India VPS and VDS plans. Keep in step with cpuModels in catalog.json. */
export const INDIA_XEON_CPUS = [
  "Intel® Xeon® E5-2673 v4 (2.30 GHz) (Noida)",
  "Intel® Xeon® E5-2682 v4 (2.50 GHz) (Noida)",
  "Intel® Xeon® Platinum 8168 (2.70 GHz) (Noida)",
  "Intel® Xeon® Platinum 8269CY (2.50 GHz) (Noida)",
  "Intel® Xeon® E5-2696 v4 (2.20 GHz) (Noida)",
  "Intel® Xeon® Gold 6154 (3.00 GHz) (Noida)",
];

/** "Intel® Xeon® Gold 6154 (3.00 GHz) (Noida)" -> brand, model, clock and place. */
export function parseCpu(full: string) {
  const notes = [...full.matchAll(/\(([^)]+)\)/g)].map((m) => m[1]);
  const name = full.replace(/\s*\([^)]*\)/g, "").trim();
  const brand = name.match(/^(Intel® Xeon®|AMD EPYC™|EPYC|AMD Ryzen™|Ryzen 9|Xeon)\s+(?=\S)/)?.[1] ?? "";
  return {
    brand,
    model: name.slice(brand.length).trim(),
    clock: notes.find((n) => n.endsWith("GHz")),
    place: notes.find((n) => !n.endsWith("GHz")),
  };
}
