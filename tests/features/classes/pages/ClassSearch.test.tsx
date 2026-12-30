import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import StudentDashboardPage from "@/features/classes/pages/StudentDashboardPage";
import TeacherDashboardPage from "@/features/classes/pages/TeacherDashboardPage";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { apiClient } from "@/shared/api/axiosClient";
import type { Role } from "@/features/auth/types/domain.types";

let status = "";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(status ? { status } : {}),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => "/home",
}));
vi.mock("@/components/layout/RightAside", () => ({ default: () => null }));
vi.mock("@/shared/api/axiosClient", () => ({ apiClient: { get: vi.fn() } }));

const get = vi.mocked(apiClient.get);

const classDTO = (id: string, name: string, classStatus = "active") => ({
  id,
  name,
  subject: "Maths",
  description: "",
  college: "",
  semester: "",
  code: "ABC123",
  studentCount: 0,
  lastActivity: null,
  status: classStatus,
  createdAt: "2026-01-01T00:00:00.000Z",
  owner: {
    _id: "owner-1",
    name: "Owner",
    email: "owner@example.com",
    role: "teacher",
    avatar: null,
  },
});

const allClasses = [
  classDTO("1", "Algebra One"),
  classDTO("2", "Cell Biology"),
  classDTO("3", "Algebra Old", "archived"),
];

const searches = () =>
  get.mock.calls
    .map(([, config]) => (config?.params as { q?: string } | undefined)?.q)
    .filter(Boolean);

function renderPage(role: Role) {
  useAuthStore.getState().setUser({
    id: "user-1",
    name: "Tara",
    email: "tara@example.com",
    role,
    avatar: null,
    isVerified: true,
    isActive: true,
  });
  const Page = role === "teacher" ? TeacherDashboardPage : StudentDashboardPage;
  render(
    <QueryClientProvider
      client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}
    >
      <Page />
    </QueryClientProvider>,
  );
  return userEvent.setup();
}

beforeEach(() => {
  status = "";
  get.mockReset();
  get.mockImplementation(async (_url, config) => {
    const q = (config?.params as { q?: string } | undefined)?.q?.toLowerCase();
    if (q === "broken") throw new Error("offline");
    return {
      data: {
        classes: q
          ? allClasses.filter((c) => c.name.toLowerCase().includes(q))
          : allClasses,
      },
    };
  });
});

describe.each<Role>(["teacher", "student"])("%s class search", (role) => {
  it("sends one search after typing stops and shows the matches", async () => {
    const user = renderPage(role);
    await screen.findByText("Cell Biology");

    await user.type(
      screen.getByRole("searchbox", { name: "Search classes" }),
      " algebra ",
    );

    await waitFor(() =>
      expect(screen.queryByText("Cell Biology")).not.toBeInTheDocument(),
    );
    expect(screen.getByText("Algebra One")).toBeInTheDocument();
    expect(searches()).toEqual(["algebra"]);
    // The greeting counts every active class, not only the matches.
    expect(screen.getByText(/2 active/)).toBeInTheDocument();
  });

  it("explains an empty result and can clear the search", async () => {
    const user = renderPage(role);
    await screen.findByText("Cell Biology");
    const box = screen.getByRole("searchbox", { name: "Search classes" });

    await user.type(box, "history");
    await screen.findByText("No classes found");
    await user.click(screen.getByRole("button", { name: "Clear Search" }));

    expect(await screen.findByText("Cell Biology")).toBeInTheDocument();
    expect(box).toHaveValue("");
  });

  it("shows only archived matches in the archived view", async () => {
    status = "archived";
    const user = renderPage(role);
    await screen.findByText("Algebra Old");

    await user.type(
      screen.getByRole("searchbox", { name: "Search classes" }),
      "algebra",
    );

    await waitFor(() => expect(searches()).toEqual(["algebra"]));
    expect(await screen.findByText("Algebra Old")).toBeInTheDocument();
    expect(screen.queryByText("Algebra One")).not.toBeInTheDocument();
  });

  it("offers a retry when the search fails", async () => {
    const user = renderPage(role);
    await screen.findByText("Cell Biology");

    await user.type(
      screen.getByRole("searchbox", { name: "Search classes" }),
      "broken",
    );

    expect(
      await screen.findByText("Unable to load your classes."),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
  });
});
