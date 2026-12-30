import { readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AppLogo } from "@/features/landing";

const H_PATH = "M9 24V8M23 24V8M9 18L16 12L23 18";

describe("AppLogo", () => {
  it("shows the H mark in the surrounding text colour beside the name", () => {
    const { container } = render(<AppLogo />);
    const path = container.querySelector("svg path");
    expect(path).toHaveAttribute("d", H_PATH);
    expect(path).toHaveAttribute("stroke", "currentColor");
    expect(screen.getByText("HimVidhya")).toBeInTheDocument();
  });

  it("uses the same mark for the browser tab icon", () => {
    expect(readFileSync("public/HimVidhya.svg", "utf8")).toContain(H_PATH);
  });
});
