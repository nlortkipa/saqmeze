// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";
import EnglishWork, { metadata as englishMetadata } from "../../en/work/page";
import Work, { metadata } from "./page";

afterEach(cleanup);

it("takes Georgian freelancers from listing a service to receiving and delivering orders", async () => {
  const user = userEvent.setup();
  render(<Work />);
  expect(metadata.alternates?.canonical).toBe("/work");
  expect(metadata.alternates?.languages).toEqual({
    ka: "/work",
    en: "/en/work",
    "x-default": "/work",
  });
  const hero = within(
    screen.getByRole("region", { name: "შესთავაზე სხვებს შენი სერვისი" }),
  );
  expect(
    hero.getByRole("link", { name: "მუშაობა" }).getAttribute("aria-current"),
  ).toBe("page");
  expect(
    hero.getByRole("link", { name: "დაქირავება" }).getAttribute("href"),
  ).toBe("/");
  expect(
    hero.getByRole("link", { name: "სერვისის დამატება" }).getAttribute("href"),
  ).toBe("/work/signup");
  const guide = within(screen.getByRole("region", { name: "როგორ მუშაობს" }));
  expect(
    guide.getAllByRole("heading", { level: 3 }).map((el) => el.textContent),
  ).toEqual(["განათავსე სერვისი", "მიიღე შეკვეთა", "ჩააბარე ნამუშევარი"]);
  const header = within(screen.getByRole("banner"));
  expect(
    header.getByRole("link", { name: "შესვლა" }).getAttribute("href"),
  ).toBe("/work/login");
  await user.click(header.getByRole("button", { name: /ენის შეცვლა/ }));
  expect(
    header.getByRole("link", { name: "English" }).getAttribute("href"),
  ).toBe("/en/work");
  expect(
    screen.getAllByRole("link", { name: "სერვისის დამატება" }),
  ).toHaveLength(1);
  expect(screen.queryByRole("textbox")).toBeNull();
});

it("offers the same service listing flow in English with a link back to the client catalog", () => {
  render(<EnglishWork />);
  expect(englishMetadata.alternates?.canonical).toBe("/en/work");
  expect(
    screen.getByRole("heading", {
      level: 1,
      name: "Sell your services on your terms",
    }),
  ).toBeDefined();
  expect(screen.getByRole("link", { name: "Hire" }).getAttribute("href")).toBe(
    "/en",
  );
  expect(
    screen.getByRole("heading", { name: "Receive an order" }),
  ).toBeDefined();
  expect(
    screen.getByRole("link", { name: "Create a service" }).getAttribute("href"),
  ).toBe("/en/work/signup");
  expect(screen.queryByRole("searchbox")).toBeNull();
});
