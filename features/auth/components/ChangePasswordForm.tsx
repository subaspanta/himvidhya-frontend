"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import PasswordField from "@/components/ui/PasswordField";
import { extractErrorMessage } from "@/shared/utils";
import { useChangePassword } from "../hooks/useChangePassword";
import {
  changePasswordFormSchema,
  type ChangePasswordFormData,
} from "../types/form.schemas";

export function ChangePasswordForm() {
  const { mutate, isPending } = useChangePassword();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordFormSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  const onSubmit = ({ currentPassword, newPassword }: ChangePasswordFormData) =>
    mutate(
      { currentPassword, newPassword },
      {
        onSuccess: () => {
          reset();
          toast.success("Password changed. Other devices were signed out.");
        },
        onError: (error) => {
          const message = extractErrorMessage(
            error,
            "Could not change your password.",
          );
          // The API answers 400 only when the current password is wrong.
          if (error instanceof AxiosError && error.response?.status === 400) {
            setError("currentPassword", { message }, { shouldFocus: true });
          } else {
            toast.error(message);
          }
        },
      },
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <PasswordField
        label="Current password"
        autoComplete="current-password"
        required
        error={errors.currentPassword?.message}
        {...register("currentPassword")}
      />
      <div className="space-y-2">
        <PasswordField
          label="New password"
          autoComplete="new-password"
          required
          error={errors.newPassword?.message}
          {...register("newPassword")}
        />
        <p className="text-sm text-muted-foreground">
          At least 8 characters, with an uppercase letter, a number and a
          special character.
        </p>
      </div>
      <PasswordField
        label="Confirm new password"
        autoComplete="new-password"
        required
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />
      <Button type="submit" disabled={isPending}>
        {isPending ? "Changing..." : "Change password"}
      </Button>
    </form>
  );
}
