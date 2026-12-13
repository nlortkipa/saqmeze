// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";

import Home, { metadata } from "./page";
import EnglishHome, { metadata as englishMetadata } from "../en/page";
import { viewport } from "./layout";

afterEach(cleanup);

it("serves Georgian at the root and links both language versions", () => {
  render(<Home />);
  expect(
    screen.getByRole("heading", {
      level: 1,
      name: "იპოვე ფრილანსერი შენი პროექტისთვის",
    }),
  ).toBeDefined();
  expect(
    screen.getByRole("searchbox", { name: "რა სერვისს ეძებ?" }),
  ).toBeDefined();
  expect(
    screen
      .getByRole("link", { name: "დაქირავება" })
      .getAttribute("aria-current"),
  ).toBe("page");
  expect(
    screen.getByRole("link", { name: "მუშაობა" }).getAttribute("href"),
  ).toBe("/work");
  expect(
    screen.getByRole("heading", { name: "გააფორმე შეკვეთა" }),
  ).toBeDefined();
  const header = within(screen.getByRole("banner"));
  expect(
    header.getByRole("link", { name: "შესვლა" }).getAttribute("href"),
  ).toBe("/login");
  expect(
    header.getByRole("link", { name: "რეგისტრაცია" }).getAttribute("href"),
  ).toBe("/signup");
  expect(metadata.alternates?.canonical).toBe("/");
  expect(metadata.alternates?.languages).toEqual({
    ka: "/",
    en: "/en",
    "x-default": "/",
  });
  expect(viewport.colorScheme).toBe("only light");
});

it("keeps English navigation and account links under /en", async () => {
  const user = userEvent.setup();
  render(<EnglishHome />);
  expect(englishMetadata.alternates?.canonical).toBe("/en");
  expect(
    screen.getByRole("heading", {
      level: 1,
      name: "Find a freelancer for your project",
    }),
  ).toBeDefined();
  const header = within(screen.getByRole("banner"));
  expect(
    header.getByRole("link", { name: "Log in" }).getAttribute("href"),
  ).toBe("/en/login");
  expect(
    header.getByRole("link", { name: "Sign up" }).getAttribute("href"),
  ).toBe("/en/signup");
  expect(header.queryByRole("navigation")).toBeNull();

  const question = screen.getByText("What is saqmeze?");
  await user.click(question);
  expect(question.closest("details")?.open).toBe(true);
  await user.click(question);
  expect(question.closest("details")?.open).toBe(false);
});
