import { VitrineRoot } from "@/components/vitrine/layout/VitrineRoot";
import { VitrineNav } from "@/components/vitrine/layout/VitrineNav";
import { VitrineFooter } from "@/components/vitrine/layout/VitrineFooter";
import { VitrineDock } from "@/components/vitrine/layout/VitrineDock";
import { SaisonSiteDecor } from "@/components/vitrine/saison/SaisonSiteDecor";
import { SaisonFooterScene } from "@/components/vitrine/saison/SaisonFooterScene";
import { CookieBanner } from "@/components/common/CookieBanner";
import { GoogleAnalytics } from "@/components/common/GoogleAnalytics";
import { GoogleTagManager } from "@/components/common/GoogleTagManager";
import { CartDrawer } from "@/components/vitrine/layout/CartDrawer";

export default function VitrineLayout({ children }: { children: React.ReactNode }) {
  return (
    <VitrineRoot>
      <GoogleTagManager />
      <GoogleAnalytics />
      <CookieBanner />
      <VitrineNav />
      <SaisonSiteDecor />
      <main className="pb-20 pt-20 md:pb-0">{children}</main>
      <SaisonFooterScene />
      <VitrineFooter />
      <CartDrawer />
      <VitrineDock />
    </VitrineRoot>
  );
}
