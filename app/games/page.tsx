import React from "react";
import PageIntro from "../../src/components/PageIntro";
import SoftwareLibrary from "../../src/components/SoftwareLibrary";
import PopularPlans from "../../src/components/PopularPlans";

export const metadata = { title: "Games & Software | TreeMC", description: "Minecraft software, game servers, bot runtimes and web stacks you can host on TreeMC." };

export default function GamesPage() {
  return (
    <div>
      <PageIntro kicker="Library" title={<>Games &amp; <span className="serif-it font-normal">software</span></>} text="Everything you can choose when ordering a game, bot or web plan." />
      <SoftwareLibrary heading={false} />
      <PopularPlans />
    </div>
  );
}
