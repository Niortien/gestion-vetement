import { MarqueHero } from "./MarqueHero";
import { MarqueStory } from "./MarqueStory";
import { MarqueValues } from "./MarqueValues";
import { MarqueContact } from "./MarqueContact";
import { SaisonGuirlande } from "@/components/common/saison/SaisonGuirlande";

export function MarqueView() {
  return (
    <>
      <MarqueHero />
      <SaisonGuirlande className="-mb-10 md:-mb-16" />
      <MarqueStory />
      <MarqueValues />
      <MarqueContact />
    </>
  );
}
