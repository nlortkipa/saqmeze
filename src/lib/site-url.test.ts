import { describe, expect, it } from "vitest";

import { siteUrl } from "./site-url";

describe("siteUrl", () => {
  it("uses the Vercel production host over https", () => {
    expect(
      siteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "saqmeze.vercel.app" }).href,
    ).toBe("https://saqmeze.vercel.app/");
  });

  it("falls back to the local dev server", () => {
    expect(siteUrl({}).href).toBe("http://localhost:3000/");
    expect(siteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "  " }).href).toBe(
      "http://localhost:3000/",
    );
  });
});
