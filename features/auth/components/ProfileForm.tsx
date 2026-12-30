"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import TextField from "@/components/ui/text-field";
import { extractErrorMessage } from "@/shared/utils";
import { useUpdateProfile } from "../hooks/useUpdateProfile";
import { profileFormSchema, type ProfileFormData } from "../types/form.schemas";
import type { User } from "../types/domain.types";

export function ProfileForm({ user }: { user: User }) {
  const { mutate, isPending } = useUpdateProfile();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: { name: user.name },
  });

  const onSubmit = (data: ProfileFormData) =>
    mutate(data, {
      onSuccess: (updated) => {
        reset({ name: updated.name });
        toast.success("Name updated");
      },
      onError: (error) =>
        toast.error(extractErrorMessage(error, "Could not update your name.")),
    });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <TextField
        label="Full name"
        autoComplete="name"
        required
        error={errors.name?.message}
        {...register("name")}
      />
      <div className="space-y-2">
        <TextField label="Email" name="email" value={user.email} readOnly />
        <p className="text-sm text-muted-foreground">
          Your email cannot be changed.
        </p>
      </div>
      <Button type="submit" disabled={isPending || !isDirty}>
        {isPending ? "Saving..." : "Save name"}
      </Button>
    </form>
  );
}
