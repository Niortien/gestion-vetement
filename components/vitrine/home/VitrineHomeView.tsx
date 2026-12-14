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
import { SaisonGuirlande } from "@/components/common/saison/SaisonGuirlande";

export function VitrineHomeView() {
  return (
    <>
      <HomeHero />
      <SaisonBand />
      <HomeFacts />
      <HomeNouveautes />
      <HomePromoSection />
      <SaisonGuirlande className="-mb-16 md:-mb-20" />
      <HomeCategories />
      <HomeLookbookBand />
      <SaisonGuirlande className="-mb-10 md:-mb-16" />
      <HomeCollection />
      <HomeWhatsappCta />
    </>
  );
}
