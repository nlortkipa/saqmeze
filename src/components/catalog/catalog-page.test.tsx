// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";
import { categories, categoryIds, services } from "@/lib/services";
import {
  CatalogPage,
  CatalogLoading,
  MissingCategory,
  catalogMetadata,
  generateStaticParams,
  getCategory,
  SearchResults,
} from "./catalog-page";

afterEach(cleanup);

it("builds a page and a localized link for every category", () => {
  render(<CatalogPage locale="ka" section="categories" />);
  expect(generateStaticParams()).toEqual(categoryIds.map((slug) => ({ slug })));
  for (const slug of categoryIds) {
    expect(
      screen
        .getByRole("link", { name: categories[slug].ka })
        .getAttribute("href"),
    ).toBe("/categories/" + slug);
    expect(getCategory(slug)).toBe(slug);
  }
  expect(() => getCategory("constructor")).toThrow();
  expect(catalogMetadata("en", "photography").alternates?.languages).toEqual({
    ka: "/categories/photography",
    en: "/en/categories/photography",
    "x-default": "/categories/photography",
  });
});

it.each(categoryIds)(
  "shows only %s services and links back to categories",
  (section) => {
    render(<CatalogPage locale="en" section={section} />);
    expect(
      screen.getByRole("heading", { level: 1, name: categories[section].en }),
    ).toBeDefined();
    const crumb = within(
      screen.getByRole("navigation", { name: "Breadcrumb" }),
    );
    expect(
      crumb.getByRole("link", { name: "Categories" }).getAttribute("href"),
    ).toBe("/en/categories");
    expect(
      screen
        .getAllByRole("listitem")
        .map((item) => within(item).getByRole("button").textContent),
    ).toEqual(
      services.filter((s) => s.category === section).map((s) => s.title.en),
    );
  },
);

it("lets clients compare price or delivery time and restore the default order", async () => {
  const user = userEvent.setup();
  render(<CatalogPage locale="en" section="services" />);
  const select = screen.getByRole("combobox", { name: "Sort by" });
  const first = () => screen.getAllByRole("listitem")[0].textContent;
  expect(screen.getAllByRole("listitem")).toHaveLength(services.length);
  await user.selectOptions(select, "price");
  expect(first()).toContain("Translation");
  await user.selectOptions(select, "days");
  expect(first()).toContain("CV editing");
  await user.selectOptions(select, "default");
  expect(first()).toContain("Logo design");
});

it("keeps the submitted query in the field and language switch with bilingual results", async () => {
  const user = userEvent.setup();
  render(
    await SearchResults({
      locale: "ka",
      searchParams: Promise.resolve({ q: ["  Portrait  ", "extra"] }),
    }),
  );
  expect(screen.getByRole<HTMLInputElement>("searchbox").value).toBe(
    "Portrait",
  );
  expect(
    screen.getByRole("button", { name: "პორტრეტული ფოტოსესია" }),
  ).toBeDefined();
  expect(screen.getAllByRole("listitem")).toHaveLength(1);
  await user.click(screen.getByRole("button", { name: /ენის შეცვლა/ }));
  expect(
    screen.getByRole("link", { name: "English" }).getAttribute("href"),
  ).toBe("/en/search?q=Portrait");
});

it("offers all services for empty searches and a way back for unmatched searches", async () => {
  const { rerender } = render(
    await SearchResults({ locale: "en", searchParams: Promise.resolve({}) }),
  );
  expect(screen.getAllByRole("listitem")).toHaveLength(services.length);
  rerender(
    await SearchResults({
      locale: "en",
      searchParams: Promise.resolve({ q: "missing".repeat(100) }),
    }),
  );
  expect(screen.getByRole<HTMLInputElement>("searchbox").value).toHaveLength(
    100,
  );
  expect(
    screen.getByRole("heading", { name: "No services found" }),
  ).toBeDefined();
  expect(
    screen.getByRole("link", { name: "All services" }).getAttribute("href"),
  ).toBe("/en/services");
  expect(screen.queryByRole("listitem")).toBeNull();
});

it.each([
  ["ka", "კატეგორია ვერ მოიძებნა", "კატეგორიები", "/categories"],
  ["en", "Category not found", "Categories", "/en/categories"],
] as const)(
  "returns users to the %s catalog from an invalid category",
  (locale, heading, label, url) => {
    render(<MissingCategory locale={locale} />);
    const main = within(screen.getByRole("main"));
    expect(main.getByRole("heading", { name: heading })).toBeDefined();
    expect(main.getByRole("link", { name: label }).getAttribute("href")).toBe(
      url,
    );
  },
);

it.each([
  ["ka", "search", "ძიების შედეგები", "იტვირთება სერვისები…"],
  ["en", "categories", "Categories", "Loading services…"],
] as const)(
  "announces the %s %s page while content loads",
  (locale, page, title, status) => {
    render(<CatalogLoading locale={locale} page={page} />);
    expect(
      screen.getByRole("heading", { level: 1, name: title }),
    ).toBeDefined();
    expect(screen.getByRole("status").textContent).toBe(status);
  },
);
