"use client";

import Script from "next/script";
import { useAnalyticsConsent } from "@/hooks/useAnalyticsConsent";
import { getGtmId } from "@/lib/analytics";

/**
 * Google Tag Manager : script chargé après l'hydratation + repli <noscript> (à placer au début du <body>).
 * Chargé seulement après consentement du visiteur. N'affiche rien si l'identifiant de conteneur est invalide.
 */
export function GoogleTagManager() {
  const gtmId = getGtmId();
  const consent = useAnalyticsConsent();
  if (!gtmId || !consent) return null;

  return (
    <>
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
          title="Google Tag Manager"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
(function(){var f=document.getElementsByTagName('script')[0],j=document.createElement('script');
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=${gtmId}';f.parentNode.insertBefore(j,f);})();`}
      </Script>
    </>
  );
}
