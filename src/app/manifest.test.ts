import { existsSync } from "node:fs";
import { join } from "node:path";

import { expect, it } from "vitest";

import manifest from "./manifest";

it("names the app and points at icons that exist in public/", () => {
  const result = manifest();

  expect(result.name).toBe("saqmeze");
  expect(result.icons?.length).toBeGreaterThan(0);
  for (const icon of result.icons ?? []) {
    expect(existsSync(join(process.cwd(), "public", icon.src))).toBe(true);
  }
});

it("starts in Georgian with a light browser theme", () => {
  const result = manifest();
  expect(result.start_url).toBe("/");
  expect(result.lang).toBe("ka");
  expect(result.background_color).toBe("#ffffff");
  expect(result.theme_color).toBe("#ffffff");
});
