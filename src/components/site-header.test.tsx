// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { SiteHeader } from "./site-header";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("applies the translucent header state only while scrolled", () => {
  vi.stubGlobal("scrollY", 42);
  render(<SiteHeader mode="hire" page="home" locale="ka" />);
  const header = screen.getByRole("banner");
  expect(header.hasAttribute("data-scrolled")).toBe(true);
  vi.stubGlobal("scrollY", 0);
  fireEvent.scroll(window);
  expect(header.hasAttribute("data-scrolled")).toBe(false);
  vi.stubGlobal("scrollY", 1);
  fireEvent.scroll(window);
  expect(header.hasAttribute("data-scrolled")).toBe(true);
});

it.each([
  ["home", "/en"],
  ["categories", "/en/categories"],
  ["categories/design", "/en/categories/design"],
  ["services", "/en/services"],
  ["login", "/en/login"],
  ["signup", "/en/signup"],
  ["forgot-password", "/en/forgot-password"],
] as const)("offers the same %s page in English", async (page, href) => {
  const user = userEvent.setup();
  render(<SiteHeader mode="hire" locale="ka" page={page} />);
  const toggle = screen.getByRole("button", { name: "ქარ, ენის შეცვლა" });
  await user.click(toggle);
  expect(
    screen.getByRole("link", { name: "English" }).getAttribute("href"),
  ).toBe(href);
  expect(
    screen.getByRole("link", { name: "ქართული" }).getAttribute("aria-current"),
  ).toBe("page");
  await user.tab();
  await user.keyboard("{Escape}");
  expect(document.activeElement).toBe(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
});

it("returns from English to the matching Georgian route and dismisses on outside click", async () => {
  const user = userEvent.setup();
  render(<SiteHeader mode="hire" locale="en" page="login" />);
  await user.click(screen.getByRole("button", { name: "EN, Change language" }));
  expect(
    screen.getByRole("link", { name: "ქართული" }).getAttribute("href"),
  ).toBe("/login");
  await user.click(document.body);
  expect(screen.queryByRole("link", { name: "ქართული" })).toBeNull();
});

it("shows only the language picker and account links", () => {
  render(<SiteHeader mode="hire" locale="ka" page="home" />);
  expect(screen.queryByRole("navigation")).toBeNull();
  expect(screen.queryByRole("button", { name: "მთავარი მენიუ" })).toBeNull();
  expect(
    screen.getByRole("link", { name: "რეგისტრაცია" }).getAttribute("href"),
  ).toBe("/signup");
});
