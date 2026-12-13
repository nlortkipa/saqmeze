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
    expect(
      screen.queryByLabelText(password)?.getAttribute("autocomplete"),
    ).toBe(page === "login" ? "current-password" : undefined);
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
    expect(email.form?.getAttribute("method")).toBe("dialog");
    expect([...new FormData(email.form!).keys()]).toEqual([]);
    if (page === "login") {
      await user.type(screen.getByLabelText("Password"), "sample-value{Enter}");
      expect(screen.getByRole("status").textContent).toContain(
        "No information was sent.",
      );
    } else {
      await user.keyboard("{Enter}");
      const code = screen.getByLabelText<HTMLInputElement>("Six-digit code");
      expect(document.activeElement).toBe(code);
      expect(code.autocomplete).toBe("one-time-code");
      expect([...new FormData(code.form!).keys()]).toEqual([]);
      await user.type(code, "123{Enter}");
      expect(screen.getByRole("alert")).toBeDefined();
      await user.clear(code);
      await user.type(code, "654321{Enter}");
      expect(code.getAttribute("aria-invalid")).toBe("true");
      await user.clear(code);
      await user.paste("123456");
      expect(screen.queryByRole("alert")).toBeNull();
      await user.keyboard("{Enter}");
      expect(screen.getByRole("status").textContent).toContain(
        "No account was created.",
      );
    }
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

it("validates signup email, supports corrections and forgets the pending code when hidden", async () => {
  const user = userEvent.setup();
  const signup = (mode: "visible" | "hidden") => (
    <Activity mode={mode}>
      <Account locale="ka" page="signup" mode="work" />
    </Activity>
  );
  const { rerender } = render(signup("visible"));
  await user.type(screen.getByLabelText("ელფოსტა"), "name{Enter}");
  expect(screen.getByRole("alert")).toBeDefined();
  await user.keyboard("@example.com");
  await user.click(screen.getByRole("button", { name: "გაგრძელება" }));
  expect(screen.getByText("name@example.com")).toBeDefined();
  await user.click(screen.getByRole("button", { name: "ელფოსტის შეცვლა" }));
  const email = screen.getByLabelText<HTMLInputElement>("ელფოსტა");
  expect(email.value).toBe("name@example.com");
  await user.clear(email);
  await user.type(email, "new@example.com{Enter}");
  expect(screen.getByText("new@example.com")).toBeDefined();
  await user.type(screen.getByLabelText("ექვსნიშნა კოდი"), "123");
  rerender(signup("hidden"));
  rerender(signup("visible"));
  expect(screen.getByLabelText<HTMLInputElement>("ელფოსტა").value).toBe("");
});

it("clears an edited address when leaving signup", async () => {
  const user = userEvent.setup();
  const signup = (mode: "visible" | "hidden") => (
    <Activity mode={mode}>
      <Account locale="en" page="signup" mode="hire" />
    </Activity>
  );
  const { rerender } = render(signup("visible"));
  await user.type(screen.getByLabelText("Email"), "name@example.com{Enter}");
  await user.click(screen.getByRole("button", { name: "Change email" }));
  await user.type(screen.getByLabelText("Email"), "x");
  rerender(signup("hidden"));
  rerender(signup("visible"));
  expect(screen.getByLabelText<HTMLInputElement>("Email").value).toBe("");
});
