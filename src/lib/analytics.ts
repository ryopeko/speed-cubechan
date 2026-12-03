/** URL of the Google tag (gtag.js) for a GA4 measurement ID. */
export const gtagSrc = (id: string) => `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;

/**
 * Inline script that sets up gtag and configures the measurement ID. Page
 * views on client-side navigation are sent by GA4's enhanced measurement
 * (browser history events), so no per-route code is needed.
 */
export const gtagInitScript = (id: string) =>
  [
    "window.dataLayer = window.dataLayer || [];",
    "function gtag(){dataLayer.push(arguments);}",
    "gtag('js', new Date());",
    `gtag('config', ${JSON.stringify(id)});`,
  ].join("\n");

/** Whether to load analytics: only in production builds, and only with an ID. */
export const analyticsEnabled = (id: string, nodeEnv: string | undefined) => id !== "" && nodeEnv === "production";
