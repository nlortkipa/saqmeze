// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Logo } from "./logo";

afterEach(cleanup);

describe("Logo", () => {
  it("is an image named saqmeze by default", () => {
    render(<Logo />);

    const logo = screen.getByRole("img", { name: "saqmeze" });
    expect(logo.getAttribute("fill")).toBe("currentColor");
    expect(logo.querySelectorAll("path")).toHaveLength(2);
  });

  it("accepts a custom accessible name and SVG props", () => {
    render(<Logo title="saqmeze home" className="h-8 w-auto" />);

    const logo = screen.getByRole("img", { name: "saqmeze home" });
    expect(logo.getAttribute("class")).toBe("h-8 w-auto");
  });
});
