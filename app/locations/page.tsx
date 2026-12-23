import React from "react";
import PageIntro from "../../src/components/PageIntro";
import LocationsMapSection from "../../src/components/LocationsMapSection";
import { CtaBanner } from "../../src/components/ServiceDetails";
import PopularPlans from "../../src/components/PopularPlans";

import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "Server Locations – India, Dubai, Germany, Singapore, USA, Canada",
  description: "Where TreeMC Host servers run: Noida / Delhi in India, Dubai, Germany, Singapore, USA and Canada. See which services are available in each location.",
  path: "/locations",
});

export default function LocationsPage() {
  const rows = [
    ["India", "/flags/india.png", "Minecraft, VPS, VDS, Windows RDP"],
    ["Dubai (UAE)", "/flags/dubai.png", "Minecraft and game servers"],
    ["Singapore", "/flags/singapore.png", "Cloud VPS"],
    ["Germany", "/flags/germany.png", "Cloud VPS"],
    ["USA", "/flags/usa.webp", "Cloud VPS"],
    ["Canada", "/flags/canada.png", "Cloud VPS"],
  ];
  return (
    <div>
      <JsonLd data={breadcrumbLd([{ name: "Locations", path: "/locations" }])} />
      <PageIntro kicker="Network" title={<>Server <span className="serif-it font-normal">locations</span></>} text="Choose the region closest to your players, visitors or customers." />
      <div className="mx-auto grid max-w-5xl gap-4 px-4 pt-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {rows.map(([name, flag, services]) => (
          <div key={name} className="card-clean flex items-center gap-4 rounded-3xl p-5">
            <img width="56" height="36" loading="lazy" decoding="async" src={flag} alt={`${name} flag`} className="h-9 w-14 rounded-lg object-cover shadow" />
            <div><h2 className="text-base font-semibold">{name}</h2><p className="text-xs text-[var(--muted)]">{services}</p></div>
          </div>
        ))}
      </div>
      <LocationsMapSection />
      <PopularPlans />
      <CtaBanner />
    </div>
  );
}
