import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";
import type { ClassCard } from "@/features/classes/types";
import { getEnrolledClasses } from "../api/classes.api";
import { QUERY_KEYS } from "@/config/constants";

export const useGetEnrolledClasses = (
  options?: Omit<
    UseQueryOptions<ClassCard[], AxiosError>,
    "queryKey" | "queryFn"
  >,
  query = "",
) => {
  return useQuery<ClassCard[], AxiosError>({
    queryKey: query
      ? QUERY_KEYS.enrolledClassesSearch(query)
      : QUERY_KEYS.enrolledClasses,
    queryFn: () => getEnrolledClasses(query),
    ...options,
  });
};
