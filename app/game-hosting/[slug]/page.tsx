import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GAMES_CATALOG } from "../../../src/data/games";
import PageIntro from "../../../src/components/PageIntro";
import PlanPicker from "../../../src/components/PlanPicker";
import SectionHead from "../../../src/components/SectionHead";
import Price from "../../../src/components/Price";
import CtaBanner from "../../../src/components/CtaBanner";
import JsonLd from "../../../src/components/JsonLd";
import { MINECRAFT_PLANS } from "../../../src/lib/minecraft-plans";
import { breadcrumbLd, pageMeta, productLd } from "../../../src/lib/seo";

export function generateStaticParams() {
  return GAMES_CATALOG.map((g) => ({ slug: g.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = GAMES_CATALOG.find((g) => g.id === slug);
  if (!game) return {};
  return pageMeta({
    title: `${game.name} Server Hosting – India & Dubai | TreeMC Host`,
    description: game.longDesc,
    path: `/game-hosting/${game.id}`,
    image: game.img,
  });
}

export default async function GameSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = GAMES_CATALOG.find((g) => g.id === slug);
  if (!game) notFound();
  const lowest = game.plans.length ? Math.min(...game.plans.map((p) => p.price)) : game.startingPrice;
  const plans = game.id === "minecraft" ? MINECRAFT_PLANS : game.plans.map((p) => ({ ...p, sub: undefined }));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Game Hosting", path: "/game-hosting" },
            { name: game.name, path: `/game-hosting/${game.id}` },
          ]),
          productLd({
            name: `${game.name} server hosting`,
            description: game.longDesc,
            path: `/game-hosting/${game.id}`,
            prices: game.plans.length ? game.plans.map((p) => p.price) : [game.startingPrice],
            image: game.img,
          }),
        ]}
      />
      <PageIntro title={`${game.name} hosting`} text={game.longDesc} image={game.img} imageAlt={`${game.name} artwork`}>
        <p>
          From <strong className="font-semibold"><Price inr={lowest} /></strong> a month
        </p>
      </PageIntro>
      <section className="section">
        <PlanPicker plans={plans} />
      </section>
      <section className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="section">
          <SectionHead title="What you get" action={<Link href={`/guides/${game.guideSlug}`} className="link inline-flex min-h-[44px] items-center">Read the setup guide</Link>} />
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {game.features.map((f) => (
              <li key={f} className="border-t border-[var(--border)] py-4">{f}</li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBanner title="Looking for another game?" href="/game-hosting" action="See all games" />
    </>
  );
}
