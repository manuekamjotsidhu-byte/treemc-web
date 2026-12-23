import React from "react";
import PageIntro from "../../src/components/PageIntro";
import PlanPicker from "../../src/components/PlanPicker";
import MinecraftPlanFinder from "../../src/components/MinecraftPlanFinder";
import PanelFeatures from "../../src/components/PanelFeatures";
import BuyWithConfidence from "../../src/components/BuyWithConfidence";
import Faq from "../../src/components/Faq";
import CtaBanner from "../../src/components/CtaBanner";
import Price from "../../src/components/Price";
import { MINECRAFT_PLANS } from "../../src/lib/minecraft-plans";
import { STARTING } from "../../src/lib/starting";

const FAQ = [
  { q: "Can I run both Java and Bedrock?", a: "Yes. You can run Paper, Purpur, Spigot, Fabric, Forge, Velocity or the Bedrock Dedicated Server. For Java and Bedrock players on one server, add GeyserMC and Floodgate." },
  { q: "Which processor should I pick?", a: "Intel Xeon plans cost the least for the memory and suit survival servers. AMD EPYC is the middle option for plugin servers. AMD Ryzen 9 9950X is the best fit for modpacks and busy servers." },
  { q: "Where are the Ryzen 9 plans?", a: "In India. They have the same memory, storage and backup sizes as the AMD EPYC plans and cost more." },
  { q: "Are backups and SFTP included?", a: "Yes. Every plan includes backups, SFTP access, extra accounts for your admins, and plugin and modpack installs in the panel. The number of backups is shown on each plan." },
];

export default function MinecraftPage() {
  return (
    <>
      <PageIntro title="Minecraft server hosting" text={<>Java and Bedrock servers in India and Dubai, from <Price inr={STARTING.minecraft} /> a month. Every plan includes NVMe storage and DDoS protection.</>} />
      <section id="plans" className="section">
        <PlanPicker plans={MINECRAFT_PLANS} />
      </section>
      <div className="border-t border-[var(--border)]">
        <section className="section">
          <MinecraftPlanFinder />
        </section>
      </div>
      <PanelFeatures />
      <BuyWithConfidence />
      <div className="border-t border-[var(--border)]"><Faq items={FAQ} /></div>
      <CtaBanner title="Ready to play?" href="#plans" action="Pick a plan" />
    </>
  );
}
