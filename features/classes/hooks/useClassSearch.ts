import { useState } from "react";
import { useDebouncedValue } from "@/shared/hooks/useDebouncedValue";
import { useGetEnrolledClasses } from "./useGetEnrolledClasses";

/** The user's classes, narrowed by a server search while there is search text. */
export function useClassSearch(
  options?: Parameters<typeof useGetEnrolledClasses>[0],
) {
  const [search, setSearch] = useState("");
  const debounced = useDebouncedValue(search.trim(), 300);
  // Clearing the box shows the full list at once.
  const query = search.trim() ? debounced : "";

  const all = useGetEnrolledClasses(options);
  const results = useGetEnrolledClasses(
    {
      ...options,
      enabled: Boolean(query),
      // Keep the last list on screen while the next one loads.
      placeholderData: (previous) => previous ?? all.data,
    },
    query,
  );
  const { data: classes = [], isLoading, isError, refetch } = query
    ? results
    : all;

  return {
    search,
    setSearch,
    query,
    allClasses: all.data ?? [],
    classes,
    isLoading,
    isError,
    refetch,
  };
}
