import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

import {
  categories,
  categoryIds,
  findServices,
  isCategory,
  services,
} from "./services";

it("matches service names, categories and common terms in either language", () => {
  expect(findServices("   LoGo    DESIGN  ")).toEqual(
    findServices("ლოგოს დიზაინი"),
  );
  expect(findServices("ლოგო")[0].id).toBe("design");
  expect(findServices("პროგრამირება")[0].id).toBe("development");
  expect(findServices("ვიდეო მონტაჟი")[0].id).toBe("video");
  expect(categories[findServices("photo")[0].category].ka).toBe("ფოტოგრაფია");
  expect(findServices("მარიამი")).toEqual(findServices("mariam"));
  expect(findServices("Mariam")[0].id).toBe("photography");
  expect(findServices("ტრანსპორტი")).toEqual([]);
  expect(findServices("   ")).toEqual(services);
});

it("keeps all service cards searchable by both titles and backed by local artwork", () => {
  for (const service of services) {
    for (const title of Object.values(service.title)) {
      expect(findServices(title)).toContain(service);
    }
    const file = join(
      process.cwd(),
      "public/images/services",
      service.id + ".webp",
    );
    expect(existsSync(file), file).toBe(true);
    expect(isCategory(service.category)).toBe(true);
  }
  expect(new Set(services.map((item) => item.id)).size).toBe(services.length);
});

it("supplies several local listings for each known category and rejects unknown slugs", () => {
  for (const id of categoryIds) {
    const file = join(process.cwd(), "public/images/categories", id + ".webp");
    expect(existsSync(file), file).toBe(true);
    const listings = services.filter((item) => item.category === id);
    expect(listings.length).toBeGreaterThan(1);
    for (const name of Object.values(categories[id])) {
      expect(findServices(name)).toEqual(expect.arrayContaining(listings));
    }
  }
  for (const slug of [
    "missing-category",
    "constructor",
    "toString",
    "__proto__",
  ])
    expect(isCategory(slug)).toBe(false);
});
