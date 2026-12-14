import { LookbookHeader } from "./LookbookHeader";
import { LookbookRack } from "./LookbookRack";
import { LookbookPhotoUpload } from "./LookbookPhotoUpload";
import { SaisonGuirlande } from "@/components/common/saison/SaisonGuirlande";

export function LookbookView() {
  return (
    <>
      <SaisonGuirlande className="-mb-8 md:-mb-10" />
      <LookbookHeader />
      <LookbookRack />
      <LookbookPhotoUpload />
    </>
  );
}
