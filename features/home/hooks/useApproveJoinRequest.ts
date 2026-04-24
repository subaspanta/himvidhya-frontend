import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { QUERY_KEYS } from "@/config/constants";
import { approveJoinRequest } from "../api/home.api";
import type { JoinRequest } from "@/features/batches/types";

export const useApproveJoinRequest = () => {
  const queryClient = useQueryClient();

  return useMutation<JoinRequest, AxiosError, string>({
    mutationFn: (requestId: string) => approveJoinRequest(requestId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.joinRequests });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.joinRequestsCount });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.enrolledClasses });
    },
    onError: (error) => {
      console.error(
        "Approve join request failed:",
        error?.response?.data || error.message,
      );
    },
  });
};

export default useApproveJoinRequest;
