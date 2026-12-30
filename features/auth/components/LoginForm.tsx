"use client";

import React from "react";
import { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import TextField from "@/components/ui/text-field";
import PasswordField from "@/components/ui/PasswordField";
import toast from "react-hot-toast";
import type { LoginFormData } from "../types/form.types";
import type { LoginFormProps } from "../types/ui.types";
import { useLogin } from "../hooks/useLogin";
import { DEMO_ACCOUNTS } from "@/config/constants";

export const LoginForm: React.FC<LoginFormProps> = ({
  navigation,
  onSuccess,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>();
  const { mutate, isPending: isLoading, error: authError } = useLogin();

  const onSubmit = (data: LoginFormData) => {
    mutate(data, {
      onSuccess: (userData) => {
        toast.success("Logged in successfully");
        navigation.close();
        onSuccess?.(userData);
      },
      onError: (error) => {
        toast.error(
          error instanceof AxiosError
            ? error.response?.data?.message || error.message
            : "Login failed. Please try again.",
        );
      },
    });
  };

  const fillDemoCredentials = (role: keyof typeof DEMO_ACCOUNTS) => {
    const account = DEMO_ACCOUNTS[role];
    setValue("email", account.email, { shouldValidate: true });
    setValue("password", account.password, { shouldValidate: true });
  };

  return (
    <div className="space-y-8 text-foreground">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold font-heading leading-tight tracking-tight text-foreground">
          Welcome back
        </h2>
        <p className="text-base leading-relaxed text-muted-foreground">
          Sign in to continue to{" "}
          <span className="text-primary font-bold">HimVidhya</span>
        </p>
      </div>
      <fieldset className="space-y-3 rounded-lg border border-border bg-muted/35 p-4">
        <legend className="px-1 text-sm font-semibold text-foreground">
          Explore the demo
        </legend>
        <p className="text-sm text-muted-foreground">
          Choose a role to fill the public demo credentials.
        </p>
        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => fillDemoCredentials("teacher")}
          >
            Use teacher demo
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => fillDemoCredentials("student")}
          >
            Use student demo
          </Button>
        </div>
      </fieldset>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <TextField
          label="Email"
          {...register("email")}
          error={errors.email?.message}
          required
        />
        <PasswordField
          label="Password"
          {...register("password")}
          error={errors.password?.message}
          required
        />
        {authError && (
          <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-md text-sm text-destructive text-center font-medium">
            {authError instanceof AxiosError
              ? authError.response?.data?.message || authError.message
              : "An unexpected error occurred"}
          </div>
        )}

        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Signing In..." : "Sign In"}
        </Button>
        <div className="flex justify-between mt-2">
          <Button type="button" variant="link" onClick={navigation.toRegister}>
            Register
          </Button>
          <Button
            type="button"
            variant="link"
            onClick={navigation.toForgotPassword}
          >
            Forgot Password?
          </Button>
        </div>
      </form>
    </div>
  );
};
