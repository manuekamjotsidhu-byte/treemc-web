import Link from "next/link";
import catalog from "../../src/data/catalog.json";
import JsonLd from "../../src/components/JsonLd";
import Price from "../../src/components/Price";
import PlanSpecs from "../../src/components/PlanSpecs";
import ServiceHeroBanner from "../../src/components/ServiceHeroBanner";
import { FaqSection, CtaBanner } from "../../src/components/ServiceDetails";
import { orderUrl } from "../../src/lib/order";
import { pageMeta, breadcrumbLd, productLd } from "../../src/lib/seo";

export const metadata = pageMeta({
  title: "Rust Server Hosting – DDoS-Protected Rust Servers from ₹399",
  description: "Rust server hosting with 8 GB or 16 GB of RAM, NVMe storage, DDoS protection and an instant panel. From ₹399 per month, with a setup and wipe guide.",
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
    <div>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Game Hosting", path: "/game-hosting" }, { name: "Rust Hosting", path: "/rust-hosting" }]),
          productLd({ name: "Rust server hosting", description: "Rust game servers with NVMe storage, DDoS protection and the Pterodactyl panel.", path: "/rust-hosting", prices: plans.map((p) => p.price), image: "/images/rust-banner.webp" }),
        ]}
      />
      <ServiceHeroBanner
        badge="Rust · uMod (Oxide) plugins"
        title={<>Rust <span className="serif-it">server hosting</span></>}
        subtitle="Dedicated Rust servers with NVMe storage, DDoS protection and a panel for console, files and backups."
        image="/images/rust-banner.webp"
      />
      <div id="plans" className="scroll-mt-20" />

      <div className="mx-auto grid max-w-4xl gap-5 px-4 pt-10 sm:grid-cols-2 sm:px-6">
        {plans.map((p) => (
          <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
            <h2 className="text-lg">{p.name}</h2>
            <p className="mt-3 text-3xl font-extrabold"><Price inr={p.price} /><span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
            <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.storage], ["shield", "Protection", p.protection]]} />
            <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-6xl space-y-8 px-4 pt-12 sm:px-6">
        <section>
          <h2 className="text-xl font-extrabold">Choosing between Starter and Pro</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Rust is memory-hungry, and the map is rebuilt at every wipe. Start with Rust Starter (8 GB) for a small community or a trial, and choose Rust Pro (16 GB) for larger maps, more players or more plugins. Both sizes are also offered on AMD Ryzen™ 9 9950X in Delhi at a higher price. Watch the memory and CPU graphs in the panel during your first busy evening: a server that sits at the limit needs the bigger plan, one that stays far below it does not.</p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold">What the panel gives you</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">You manage the server in the TreeMC panel: live console, startup settings (name, description, map size and seed), a file manager and SFTP, backups and scheduled tasks. Sub-user accounts let your admins help without sharing your password.</p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold">Set up and run it well</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Our <Link href="/guides/rust-server-setup" className="font-bold hover:underline">Rust server setup guide</Link> covers first start, settings, plugins and wipes, and the <Link href="/blog/rust-hosting-guide" className="font-bold hover:underline">Rust plan guide</Link> helps you size a plan. Other games, including Counter-Strike: GO, Garry&apos;s Mod, Team Fortress 2 and ARK, are on the <Link href="/game-hosting" className="font-bold hover:underline">game server hosting page</Link>.</p>
        </section>
      </div>
      <FaqSection items={FAQ} title="Rust hosting FAQ" />
      <CtaBanner />
    </div>
  );
}
