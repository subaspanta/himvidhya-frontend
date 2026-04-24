import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { QUERY_KEYS } from "@/config/constants";
import { getJoinRequestsCount } from "../api/home.api";

export const useGetJoinRequestsCount = (
  options?: Omit<UseQueryOptions<number, AxiosError>, "queryKey" | "queryFn">,
) => {
  return useQuery<number, AxiosError>({
    queryKey: QUERY_KEYS.joinRequestsCount,
    queryFn: getJoinRequestsCount,
    ...options,
  });
};

export default useGetJoinRequestsCount;
