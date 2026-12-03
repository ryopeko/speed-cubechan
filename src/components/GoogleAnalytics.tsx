import Script from "next/script";
import { analyticsEnabled, gtagInitScript, gtagSrc } from "@/lib/analytics";
import { GA_MEASUREMENT_ID } from "@/lib/site";

/** Google Analytics 4 (gtag.js). Renders nothing in dev or without an ID. */
export default function GoogleAnalytics() {
  if (!analyticsEnabled(GA_MEASUREMENT_ID, process.env.NODE_ENV)) return null;
  return (
    <>
      <Script src={gtagSrc(GA_MEASUREMENT_ID)} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {gtagInitScript(GA_MEASUREMENT_ID)}
      </Script>
    </>
  );
}
