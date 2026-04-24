import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { QUERY_KEYS } from "@/config/constants";
import { rejectJoinRequest } from "../api/home.api";
import type { JoinRequest } from "@/features/batches/types";

export const useRejectJoinRequest = () => {
  const queryClient = useQueryClient();

  return useMutation<JoinRequest, AxiosError, string>({
    mutationFn: (requestId: string) => rejectJoinRequest(requestId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.joinRequests });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.joinRequestsCount });
    },
    onError: (error) => {
      console.error(
        "Reject join request failed:",
        error?.response?.data || error.message,
      );
    },
  });
};

export default useRejectJoinRequest;
