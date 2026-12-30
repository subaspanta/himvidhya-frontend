import { useMutation } from "@tanstack/react-query";
import { changePassword } from "@/features/auth/api/auth.api";

export const useChangePassword = () =>
  useMutation({ mutationFn: changePassword });
