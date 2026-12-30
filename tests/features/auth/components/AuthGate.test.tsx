import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { AuthGate } from "@/features/auth/components/AuthGate";
import { useAuthStore } from "@/features/auth/store/auth.store";

const replace = vi.fn();
const router = { replace };
let pathname = "/";

vi.mock("next/navigation", () => ({
  usePathname: () => pathname,
  useRouter: () => router,
}));

const renderAt = (path: string) => {
  pathname = path.split("?")[0];
  window.history.replaceState(null, "", path);
  render(
    <AuthGate>
      <p>Page content</p>
    </AuthGate>,
  );
};

describe("AuthGate", () => {
  beforeEach(() => {
    replace.mockClear();
    useAuthStore.setState({ user: null, authChecked: false });
  });

  it("shows public pages before the session check finishes", () => {
    renderAt("/");
    expect(screen.getByText("Page content")).toBeInTheDocument();
  });

  it("hides protected pages until the session check finishes", () => {
    renderAt("/home/teacher");
    expect(screen.queryByText("Page content")).not.toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();
  });

  it("sends logged-out visitors to login and keeps the requested address", () => {
    useAuthStore.setState({ authChecked: true });
    renderAt("/home/student?status=archived");
    expect(replace).toHaveBeenCalledWith(
      `/?auth=login&redirect=${encodeURIComponent("/home/student?status=archived")}`,
    );
  });
});
