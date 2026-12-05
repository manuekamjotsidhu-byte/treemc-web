import React from "react";
import PageIntro from "../../src/components/PageIntro";
import LocationsMapSection from "../../src/components/LocationsMapSection";
import PopularPlans from "../../src/components/PopularPlans";

export const metadata = { title: "Server Locations | TreeMC", description: "TreeMC server locations in India, Dubai, Singapore, Germany, USA and Canada." };

export default function LocationsPage() {
  const rows = [
    ["India", "/flags/india.png", "Minecraft, VPS, VDS, Windows RDP"],
    ["Dubai (UAE)", "/flags/dubai.png", "Minecraft and game servers"],
    ["Singapore", "/flags/singapore.png", "Cloud VPS"],
    ["Germany", "/flags/germany.png", "Cloud VPS"],
    ["USA", "/flags/usa.png", "Cloud VPS"],
    ["Canada", "/flags/canada.png", "Cloud VPS"],
  ];
  return (
    <div>
      <PageIntro kicker="Network" title={<>Server <span className="serif-it font-normal">locations</span></>} text="Choose the region closest to your players, visitors or customers." />
      <div className="mx-auto grid max-w-5xl gap-4 px-4 pt-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {rows.map(([name, flag, services]) => (
          <div key={name} className="card-clean flex items-center gap-4 rounded-3xl p-5">
            <img src={flag} alt="" className="h-9 w-14 rounded-lg object-cover shadow" />
            <div><h2 className="text-base font-bold">{name}</h2><p className="text-xs text-[var(--muted)]">{services}</p></div>
          </div>
        ))}
      </div>
      <LocationsMapSection />
      <PopularPlans />
    </div>
  );
}
