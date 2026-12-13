// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Activity } from "react";
import { afterEach, expect, it, vi } from "vitest";

import { Account } from "./account";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  [
    "ka",
    "login",
    "ანგარიშზე შესვლა",
    "Google-ით გაგრძელება",
    "ელფოსტა",
    "პაროლი",
    "/signup",
  ],
  [
    "ka",
    "signup",
    "შექმენი ანგარიში",
    "Google-ით გაგრძელება",
    "ელფოსტა",
    "პაროლი",
    "/login",
  ],
  [
    "en",
    "login",
    "Welcome back",
    "Continue with Google",
    "Email",
    "Password",
    "/en/signup",
  ],
  [
    "en",
    "signup",
    "Create an account",
    "Continue with Google",
    "Email",
    "Password",
    "/en/login",
  ],
] as const)(
  "renders the %s %s form with both options and a localized alternate link",
  (locale, page, heading, google, email, password, alternate) => {
    render(<Account mode="hire" locale={locale} page={page} />);
    expect(
      screen.getByRole("heading", { level: 1, name: heading }),
    ).toBeDefined();
    expect(screen.getByRole("button", { name: google })).toBeDefined();
    expect(
      screen.queryByText(/^(დამკვეთი|ფრილანსერი|Client|Freelancer)$/i),
    ).toBeNull();
    expect(screen.getByLabelText(email).getAttribute("type")).toBe("email");
    expect(screen.getByLabelText(password).getAttribute("autocomplete")).toBe(
      page === "login" ? "current-password" : "new-password",
    );
    expect(
      screen.getAllByRole("link").map((link) => link.getAttribute("href")),
    ).toContain(alternate);
  },
);

it("shows and hides a password without discarding the input", async () => {
  const user = userEvent.setup();
  render(<Account mode="hire" locale="ka" page="login" />);
  const password = screen.getByLabelText<HTMLInputElement>("პაროლი");
  expect(password.type).toBe("password");
  await user.type(password, "sample-value");
  await user.click(screen.getByRole("button", { name: "პაროლის ჩვენება" }));
  expect(password.type).toBe("text");
  await user.click(screen.getByRole("button", { name: "პაროლის დამალვა" }));
  expect(password.type).toBe("password");
  expect(password.value).toBe("sample-value");
  expect(
    screen
      .getByRole("link", { name: "დაგავიწყდა პაროლი?" })
      .getAttribute("href"),
  ).toBe("/forgot-password");
});

it("focuses and describes invalid fields, then clears errors as the user edits", async () => {
  const user = userEvent.setup();
  render(<Account mode="hire" locale="en" page="login" />);
  const email = screen.getByLabelText("Email");
  const password = screen.getByLabelText("Password");
  const submit = screen.getByRole("button", { name: "Log in" });

  await user.type(email, "invalid");
  await user.click(submit);
  expect(document.activeElement).toBe(email);
  expect(screen.getByRole("alert").textContent).toBe(
    "Enter a valid email address.",
  );
  expect(email.getAttribute("aria-describedby")).toBe(
    screen.getByRole("alert").id,
  );

  await user.type(email, "@example.com");
  expect(screen.queryByRole("alert")).toBeNull();
  await user.click(submit);
  expect(document.activeElement).toBe(password);
  expect(password.getAttribute("aria-invalid")).toBe("true");
  expect(screen.getByRole("alert").textContent).toBe("Enter your password.");
});

it.each(["login", "signup"] as const)(
  "keeps Google and email %s entirely local",
  async (page) => {
    const user = userEvent.setup();
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    render(<Account mode="hire" locale="en" page={page} />);
    await user.click(
      screen.getByRole("button", { name: "Continue with Google" }),
    );
    expect(screen.getByRole("status").textContent).toContain(
      "No information was sent.",
    );
    const email = screen.getByLabelText<HTMLInputElement>("Email");
    await user.type(email, "example@example.com");
    expect(screen.queryByRole("status")).toBeNull();
    await user.type(screen.getByLabelText("Password"), "sample-value{Enter}");
    expect(screen.getByRole("status").textContent).toContain(
      "No information was sent.",
    );
    expect(email.form?.getAttribute("method")).toBe("dialog");
    expect([...new FormData(email.form!).keys()]).toEqual([]);
    expect(fetch).not.toHaveBeenCalled();
  },
);

it("offers an email-only reset screen without claiming to send a message", async () => {
  const user = userEvent.setup();
  render(<Account mode="hire" locale="en" page="forgot-password" />);
  expect(screen.queryByLabelText("Password")).toBeNull();
  expect(
    screen.queryByRole("button", { name: "Continue with Google" }),
  ).toBeNull();
  expect(
    screen.getByRole("link", { name: "Back to log in" }).getAttribute("href"),
  ).toBe("/en/login");
  await user.type(screen.getByLabelText("Email"), "test@example.com");
  await user.click(screen.getByRole("button", { name: "Send reset link" }));
  expect(screen.getByRole("status").textContent).toContain(
    "No information was sent.",
  );
});

it.each([
  ["hire", "/en/login", "/signup"],
  ["work", "/en/work/login", "/work/signup"],
] as const)(
  "keeps %s navigation without asking users to choose a role at sign-up",
  async (mode, login, georgian) => {
    const user = userEvent.setup();
    render(<Account locale="en" page="signup" mode={mode} />);
    expect(screen.queryByText(/^(Client|Freelancer)$/i)).toBeNull();
    expect(screen.queryByRole("radio")).toBeNull();
    expect(
      screen.getByRole("link", { name: "Log in" }).getAttribute("href"),
    ).toBe(login);
    await user.click(screen.getByRole("button", { name: /Change language/ }));
    expect(
      screen.getByRole("link", { name: "ქართული" }).getAttribute("href"),
    ).toBe(georgian);
  },
);

it("retains freelancer context through password recovery", () => {
  const { rerender } = render(<Account locale="ka" page="login" mode="work" />);
  expect(
    screen.getByRole("link", { name: "რეგისტრაცია" }).getAttribute("href"),
  ).toBe("/work/signup");
  expect(
    screen
      .getByRole("link", { name: "დაგავიწყდა პაროლი?" })
      .getAttribute("href"),
  ).toBe("/work/forgot-password");
  rerender(<Account locale="ka" page="forgot-password" mode="work" />);
  expect(
    screen
      .getByRole("link", { name: "შესვლაზე დაბრუნება" })
      .getAttribute("href"),
  ).toBe("/work/login");
});

it("clears credentials and feedback if Next hides a visited form for later reuse", async () => {
  const user = userEvent.setup();
  const login = (mode: "visible" | "hidden") => (
    <Activity mode={mode}>
      <Account locale="en" page="login" mode="work" />
    </Activity>
  );
  const { rerender } = render(login("visible"));
  const email = screen.getByLabelText<HTMLInputElement>("Email");
  const password = screen.getByLabelText<HTMLInputElement>("Password");
  await user.type(email, "example@example.com");
  await user.type(password, "sample-value");
  await user.click(screen.getByRole("button", { name: "Show password" }));
  await user.click(screen.getByRole("button", { name: "Log in" }));
  expect(screen.getByRole("status")).toBeDefined();
  rerender(login("hidden"));
  expect(email.value).toBe("");
  expect(password.value).toBe("");
  rerender(login("visible"));
  expect(password.type).toBe("password");
  expect(screen.queryByRole("status")).toBeNull();
});
