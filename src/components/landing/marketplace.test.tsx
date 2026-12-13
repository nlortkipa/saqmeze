// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";
import { Hero } from "./hero";
import { Marketplace } from "./marketplace";

afterEach(cleanup);

it.each([
  ["ka", "", "ძებნა", "ლოგოს დიზაინი", "ყველას ნახვა", "პროგრამირება"],
  ["en", "/en", "Search", "Logo design", "View all", "Development"],
] as const)(
  "links %s searches, categories and both view-all actions to distinct pages",
  (locale, prefix, search, term, more, category) => {
    render(
      <>
        <Hero mode="hire" locale={locale} />
        <Marketplace locale={locale} />
      </>,
    );
    const form = screen.getByRole("search");
    expect(form.getAttribute("action")).toBe(prefix + "/search");
    expect(within(form).getByRole("searchbox").getAttribute("name")).toBe("q");
    expect(
      within(form).getByRole("button", { name: search }).getAttribute("type"),
    ).toBe("submit");
    expect(screen.queryByRole("link", { name: term })).toBeNull();
    expect(
      screen
        .getAllByRole("link", { name: more })
        .map((a) => a.getAttribute("href")),
    ).toEqual([prefix + "/categories", prefix + "/services"]);
    expect(
      screen.getByRole("link", { name: category }).getAttribute("href"),
    ).toBe(prefix + "/categories/development");
    expect(screen.queryByText(/მარიამი|Mariam/)).toBeNull();
  },
);

it("shows featured listings and opens a localized service preview with a sign-up link", async () => {
  const user = userEvent.setup();
  render(<Marketplace locale="en" />);
  const categories = within(
    screen.getByRole("region", { name: /categories/i }),
  );
  expect(categories.getAllByRole("listitem")).toHaveLength(6);

  // jsdom doesn't implement the native dialog methods.
  const dialog = screen.getByRole<HTMLDialogElement>("dialog", {
    hidden: true,
  });
  dialog.showModal = () => {
    dialog.open = true;
  };
  dialog.close = () => {
    dialog.open = false;
  };
  await user.click(screen.getByRole("button", { name: "Website development" }));
  expect(screen.getByRole("dialog", { name: "Website development" })).toBe(
    dialog,
  );
  expect(within(dialog).getByText("₾800")).toBeDefined();
  expect(within(dialog).getByText("10 days")).toBeDefined();
  expect(
    within(dialog)
      .getByRole("link", { name: "Sign up to order" })
      .getAttribute("href"),
  ).toBe("/en/signup");
  await user.click(within(dialog).getByRole("button", { name: "Close" }));
  expect(dialog.open).toBe(false);
  expect(within(dialog).queryByText("Website development")).toBeNull();
});

it("reopens the same listing immediately after Escape, even before the close event", async () => {
  const user = userEvent.setup();
  render(<Marketplace locale="en" />);
  const dialog = screen.getByRole<HTMLDialogElement>("dialog", {
    hidden: true,
  });
  dialog.showModal = () => {
    dialog.open = true;
  };
  dialog.close = () => {
    dialog.open = false;
  };

  await user.click(screen.getByRole("button", { name: "Logo design" }));
  fireEvent(dialog, new Event("cancel", { cancelable: true }));
  expect(dialog.open).toBe(false);
  const featured = within(
    screen.getByRole("region", { name: "Featured services" }),
  );
  await user.click(featured.getByRole("button", { name: "Logo design" }));
  fireEvent(dialog, new Event("close"));
  expect(screen.getByRole("dialog", { name: "Logo design" })).toBe(dialog);
});
