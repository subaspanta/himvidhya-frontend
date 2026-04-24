import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { QUERY_KEYS } from "@/config/constants";
import { getJoinRequests } from "../api/home.api";
import type { JoinRequest } from "@/features/batches/types";

export const useGetJoinRequests = (
  options?: Omit<
    UseQueryOptions<JoinRequest[], AxiosError>,
    "queryKey" | "queryFn"
  >,
) => {
  return useQuery<JoinRequest[], AxiosError>({
    queryKey: QUERY_KEYS.joinRequests,
    queryFn: getJoinRequests,
    ...options,
  });
};

export default useGetJoinRequests;
