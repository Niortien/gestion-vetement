"use client";

import { HomeHero } from "./HomeHero";
import { HomeFacts } from "./HomeFacts";
import { HomeNouveautes } from "./HomeNouveautes";
import { HomeCollection } from "./HomeCollection";
import { HomeCategories } from "./HomeCategories";
import { HomePromoSection } from "./HomePromoSection";
import { HomeLookbookBand } from "./HomeLookbookBand";
import { HomeWhatsappCta } from "./HomeWhatsappCta";
import { SaisonBand } from "@/components/vitrine/saison/SaisonBand";

export function VitrineHomeView() {
  return (
    <>
      <HomeHero />
      <SaisonBand />
      <HomeFacts />
      <HomeNouveautes />
      <HomePromoSection />
      <HomeCategories />
      <HomeLookbookBand />
      <HomeCollection />
      <HomeWhatsappCta />
    </>
  );
}
