import React from "react";
import { notFound } from "next/navigation";
import { GAMES_CATALOG } from "../../../src/data/games";
import GameDetailClient from "../../../src/components/GameDetailClient";
import JsonLd from "../../../src/components/JsonLd";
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
      <GameDetailClient game={game} />
    </>
  );
}
