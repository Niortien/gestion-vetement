import Script from "next/script";
import { getGaMeasurementId } from "@/lib/analytics";

/**
 * Google Analytics 4 (gtag.js), chargé après l'hydratation. GA4 mesure seul les changements de page
 * (historique du navigateur). N'affiche rien si l'identifiant de mesure est invalide.
 */
export function GoogleAnalytics() {
  const gaId = getGaMeasurementId();
  if (!gaId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
      </Script>
    </>
  );
}
