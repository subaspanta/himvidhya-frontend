import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "@/features/auth/components/LoginForm";

const mutate = vi.fn();

vi.mock("@/features/auth/hooks/useLogin", () => ({
  useLogin: () => ({
    mutate,
    isPending: false,
    error: null,
  }),
}));

const navigation = {
  toLogin: vi.fn(),
  toRegister: vi.fn(),
  toForgotPassword: vi.fn(),
  close: vi.fn(),
};

describe("LoginForm", () => {
  beforeEach(() => {
    mutate.mockClear();
  });

  it("fills the public teacher demo credentials", async () => {
    const user = userEvent.setup();
    render(<LoginForm navigation={navigation} />);

    await user.click(screen.getByRole("button", { name: "Use teacher demo" }));

    expect(screen.getByLabelText(/^email/i)).toHaveValue(
      "demo.teacher@himvidhya.app",
    );
    expect(screen.getByLabelText(/^password/i)).toHaveValue("DemoTeacher123!");
  });

  it("fills the public student demo credentials", async () => {
    const user = userEvent.setup();
    render(<LoginForm navigation={navigation} />);

    await user.click(screen.getByRole("button", { name: "Use student demo" }));

    expect(screen.getByLabelText(/^email/i)).toHaveValue(
      "demo.student@himvidhya.app",
    );
    expect(screen.getByLabelText(/^password/i)).toHaveValue("DemoStudent123!");
  });
});
