import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProfile } from "@/features/auth/api/auth.api";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { QUERY_KEYS } from "@/config/constants";

export const useUpdateProfile = () => {
  const setUser = useAuthStore((state) => state.setUser);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfile,
    onSuccess: async (user) => {
      // A refetch already in flight could bring back the old name.
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.currentUser });
      queryClient.setQueryData(QUERY_KEYS.currentUser, user);
      setUser(user);
      // Posts, comments and member lists also show the user's name.
      void queryClient.invalidateQueries();
    },
  });
};
