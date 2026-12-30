import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { Sidebar } from "@/components/layout/Sidebar";

let pathname = "/home/student";

vi.mock("next/navigation", () => ({
  usePathname: () => pathname,
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock("@/features/auth/hooks/useLogout", () => ({
  useLogout: () => ({ mutate: vi.fn(), isPending: false }),
}));

describe("Sidebar", () => {
  beforeEach(() => {
    pathname = "/home/student";
  });

  it("links to settings", () => {
    render(<Sidebar />);
    const settings = screen.getByRole("link", { name: "Settings" });
    expect(settings).toHaveAttribute("href", "/home/settings");
    expect(settings).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("marks only settings as current on the settings page", () => {
    pathname = "/home/settings";
    render(<Sidebar />);
    expect(screen.getByRole("link", { current: "page" })).toHaveTextContent(
      "Settings",
    );
  });
});
