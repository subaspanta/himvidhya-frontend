import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AxiosError, AxiosHeaders } from "axios";
import SettingsPage from "@/features/auth/pages/SettingsPage";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { apiClient } from "@/shared/api/axiosClient";
import { QUERY_KEYS } from "@/config/constants";
import type { User } from "@/features/auth/types/domain.types";

vi.mock("@/shared/api/axiosClient", () => ({
  apiClient: { patch: vi.fn(), post: vi.fn() },
}));

const patch = vi.mocked(apiClient.patch);
const post = vi.mocked(apiClient.post);

const currentUser: User = {
  id: "user-1",
  name: "Ada Lovelace",
  email: "ada@example.com",
  role: "student",
  avatar: null,
  isVerified: false,
  isActive: true,
};

const userDTO = (name: string) => ({
  _id: "user-1",
  name,
  email: "ada@example.com",
  role: "student",
  avatar: null,
  isVerified: false,
  isActive: true,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
});

const httpError = (status: number, message: string) =>
  new AxiosError("Request failed", undefined, undefined, undefined, {
    status,
    statusText: "",
    headers: {},
    config: { headers: new AxiosHeaders() },
    data: { success: false, message },
  });

function renderPage() {
  const queryClient = new QueryClient();
  queryClient.setQueryData(QUERY_KEYS.currentUser, currentUser);
  render(
    <QueryClientProvider client={queryClient}>
      <SettingsPage />
    </QueryClientProvider>,
  );
  return { queryClient, user: userEvent.setup() };
}

beforeEach(() => {
  patch.mockReset();
  post.mockReset();
  useAuthStore.getState().setUser(currentUser);
});

describe("SettingsPage profile", () => {
  it("shows the current name, and an email that cannot be edited", () => {
    renderPage();
    expect(screen.getByLabelText(/Full name/)).toHaveValue("Ada Lovelace");
    expect(screen.getByLabelText("Email")).toHaveValue("ada@example.com");
    expect(screen.getByLabelText("Email")).toHaveAttribute("readonly");
    expect(screen.getByRole("button", { name: "Save name" })).toBeDisabled();
  });

  it("saves a new name and updates the signed-in user", async () => {
    patch.mockResolvedValue({ data: { user: userDTO("Ada King") } });
    const { queryClient, user } = renderPage();

    const field = screen.getByLabelText(/Full name/);
    await user.clear(field);
    await user.type(field, " Ada King ");
    await user.click(screen.getByRole("button", { name: "Save name" }));

    expect(patch).toHaveBeenCalledWith("/users/me", { name: "Ada King" });
    await waitFor(() =>
      expect(useAuthStore.getState().user?.name).toBe("Ada King"),
    );
    expect(queryClient.getQueryData(QUERY_KEYS.currentUser)).toMatchObject({
      name: "Ada King",
    });
    expect(field).toHaveValue("Ada King");
    expect(screen.getByRole("button", { name: "Save name" })).toBeDisabled();
  });

  it("does not send a name that is too short", async () => {
    const { user } = renderPage();
    const field = screen.getByLabelText(/Full name/);
    await user.clear(field);
    await user.type(field, "A");
    await user.click(screen.getByRole("button", { name: "Save name" }));

    expect(
      await screen.findByText("Name must be at least 2 characters"),
    ).toBeInTheDocument();
    expect(patch).not.toHaveBeenCalled();
  });
});

describe("SettingsPage password", () => {
  async function submitPasswords(
    user: ReturnType<typeof userEvent.setup>,
    [current, next, confirm]: [string, string, string],
  ) {
    await user.type(screen.getByLabelText(/Current password/), current);
    await user.type(screen.getByLabelText(/^New password/), next);
    await user.type(screen.getByLabelText(/Confirm new password/), confirm);
    await user.click(screen.getByRole("button", { name: "Change password" }));
  }

  it("changes the password and clears the form", async () => {
    post.mockResolvedValue({ data: null });
    const { user } = renderPage();

    await submitPasswords(user, ["Passw0rd!", "N3wPassw0rd!", "N3wPassw0rd!"]);

    expect(post).toHaveBeenCalledWith("/auth/change-password", {
      currentPassword: "Passw0rd!",
      newPassword: "N3wPassw0rd!",
    });
    await waitFor(() =>
      expect(screen.getByLabelText(/Current password/)).toHaveValue(""),
    );
    expect(screen.getByLabelText(/^New password/)).toHaveValue("");
  });

  it.each<[string, [string, string, string], string]>([
    [
      "different confirmation",
      ["Passw0rd!", "N3wPassw0rd!", "0therPassw0rd!"],
      "Passwords do not match",
    ],
    [
      "weak password",
      ["Passw0rd!", "longenough1!", "longenough1!"],
      "Password must include an uppercase letter",
    ],
  ])("does not send a %s", async (_label, values, message) => {
    const { user } = renderPage();
    await submitPasswords(user, values);
    expect(await screen.findByText(message)).toBeInTheDocument();
    expect(post).not.toHaveBeenCalled();
  });

  it("shows a wrong current password next to its field", async () => {
    post.mockRejectedValue(httpError(400, "Current password is incorrect"));
    const { user } = renderPage();

    await submitPasswords(user, ["Wr0ngPass!", "N3wPassw0rd!", "N3wPassw0rd!"]);

    expect(
      await screen.findByText("Current password is incorrect"),
    ).toHaveAttribute("id", "currentPassword-error");
    expect(screen.getByLabelText(/^New password/)).toHaveValue("N3wPassw0rd!");
  });
});
