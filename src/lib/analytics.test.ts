import { describe, expect, it } from "vitest";
import { analyticsEnabled, gtagInitScript, gtagSrc } from "./analytics";

describe("analytics", () => {
  it("loads only in production builds with a measurement ID", () => {
    expect(analyticsEnabled("G-TEST123", "production")).toBe(true);
    expect(analyticsEnabled("G-TEST123", "development")).toBe(false);
    expect(analyticsEnabled("G-TEST123", "test")).toBe(false);
    expect(analyticsEnabled("", "production")).toBe(false);
  });

  it("points gtag.js at the measurement ID", () => {
    expect(gtagSrc("G-TEST123")).toBe("https://www.googletagmanager.com/gtag/js?id=G-TEST123");
  });

  it("configures the measurement ID in the init script", () => {
    const script = gtagInitScript("G-TEST123");
    expect(script).toContain("window.dataLayer = window.dataLayer || [];");
    expect(script).toContain(`gtag('config', "G-TEST123");`);
  });
});
