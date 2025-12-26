"use client";

import Script from "next/script";

interface TrackingScriptsProps {
  gaId?: string;
  fbPixelId?: string;
  gadsConversionId?: string;
}

export function TrackingScripts({
  gaId,
  fbPixelId,
  gadsConversionId,
}: TrackingScriptsProps) {
  // Use project-specific IDs or fallback to env defaults
  const finalGaId = gaId || process.env.NEXT_PUBLIC_GA_ID;
  const finalFbPixelId = fbPixelId || process.env.NEXT_PUBLIC_FB_PIXEL_ID;

  return (
    <>
      {/* Google Analytics */}
      {finalGaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${finalGaId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${finalGaId}');
              ${gadsConversionId ? `gtag('config', '${gadsConversionId.split('/')[0]}');` : ''}
            `}
          </Script>
        </>
      )}

      {/* Facebook Pixel */}
      {finalFbPixelId && (
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${finalFbPixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}
    </>
  );
}

// Helper to track conversions (call from forms)
export function trackConversion(
  eventName: string,
  data?: Record<string, unknown>,
  gadsConversionId?: string
) {
  if (typeof window === "undefined") return;

  // GA4 event
  if (window.gtag) {
    window.gtag("event", eventName, data);

    // Google Ads conversion
    if (gadsConversionId) {
      window.gtag("event", "conversion", {
        send_to: gadsConversionId,
        ...data,
      });
    }
  }

  // Facebook Pixel event
  if (window.fbq) {
    const fbEvent = eventName === "generate_lead" ? "Lead" : eventName;
    window.fbq("track", fbEvent, data);
  }
}

// Type declarations
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}
