import React from "react";
import Link from "next/link";
import catalog from "../../src/data/catalog.json";
import JsonLd from "../../src/components/JsonLd";
import PageIntro from "../../src/components/PageIntro";
import PlanPicker from "../../src/components/PlanPicker";
import Features from "../../src/components/Features";
import Faq from "../../src/components/Faq";
import CtaBanner from "../../src/components/CtaBanner";
import Price from "../../src/components/Price";
import { STARTING } from "../../src/lib/starting";
import { pageMeta, breadcrumbLd, productLd } from "../../src/lib/seo";

export const metadata = pageMeta({
  title: `Rust Server Hosting – DDoS-Protected Rust Servers from ₹${STARTING.rust}`,
  description: `Rust server hosting with 8 GB or 16 GB of RAM, NVMe storage, DDoS protection and an instant panel. From ₹${STARTING.rust} per month, with a setup and wipe guide.`,
  path: "/rust-hosting",
  image: "/images/rust-banner.webp",
});

const FAQ = [
  { q: "How much RAM does a Rust server need?", a: "Memory use grows with map size, player count and plugins. Rust Starter has 8 GB of RAM for small communities and Rust Pro has 16 GB for larger maps and busier servers. If memory or CPU stays at the limit in the panel, move up." },
  { q: "Can I use plugins?", a: "Rust plugins use the uMod (Oxide) framework. Install the framework, then add plugins to the oxide/plugins folder. Read our Rust setup guide for the steps." },
  { q: "How do wipes work?", a: "You decide your wipe schedule, and Rust requires an update on its monthly forced-wipe day. Take a backup before each wipe and tell players the schedule in advance." },
  { q: "Is DDoS protection included?", a: "Yes, every Rust plan includes DDoS protection." },
];

export default function RustHostingPage() {
  const plans = catalog.rustPlans;
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Game Hosting", path: "/game-hosting" }, { name: "Rust Hosting", path: "/rust-hosting" }]),
          productLd({ name: "Rust server hosting", description: "Rust game servers with NVMe storage, DDoS protection and the Pterodactyl panel.", path: "/rust-hosting", prices: plans.map((p) => p.price), image: "/images/rust-banner.webp" }),
        ]}
      />
      <PageIntro title="Rust server hosting" text={<>Rust servers in India and Dubai, from <Price inr={STARTING.rust} /> a month, with NVMe storage and DDoS protection.</>} image="/images/rust-banner.webp" imageAlt="Rust artwork" />
      <section className="section">
        <PlanPicker plans={plans} />
      </section>
      <Features
        title="Choosing and running a Rust server"
        items={[
          ["Starter or Pro", "Start with Starter (8 GB) for a small community or a trial. Choose Pro (16 GB) for larger maps, more players or more plugins. Watch the memory and CPU graphs on your first busy evening: a server that sits at the limit needs the bigger plan."],
          ["What the panel gives you", "Live console, startup settings such as name, map size and seed, a file manager, SFTP, backups and scheduled tasks. Your admins get their own accounts, so you never share a password."],
          ["Guides", <>The <Link href="/guides/rust-server-setup" className="link">setup guide</Link> covers first start, plugins and wipes. The <Link href="/blog/rust-hosting-guide" className="link">plan guide</Link> helps you size a server. More games are on the <Link href="/game-hosting" className="link">games page</Link>.</>],
        ]}
      />
      <Faq items={FAQ} />
      <CtaBanner />
    </>
  );
}
